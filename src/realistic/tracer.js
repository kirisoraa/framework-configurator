// Fits the path tracer's shader to this scene: the same picture for less work. The library supports lights, fog, sheen,
// thin films and any texture layout; this scene has one panorama and simple materials, so what it never uses is left out.
import * as THREE from 'three';
import { RAND } from './noise.js';
const W = 2048, SHIFT = 11; // every data texture is this wide, so finding a texel needs no division
const KEEP = [0, 1, 2, 3, 4, 5, 11, 12, 13, 14]; // texels of the library's material record that matter here

const FETCH = /* glsl */`
uniform sampler2D mats; uniform uvec4 solid; uniform float paired; uniform vec2 lens;
ivec2 cell( uint i ) { return ivec2( i & ${W - 1}u, i >> ${SHIFT}u ); }
bool isSolid( uint m ) { return m < 128u && ( solid[ m >> 5u ] >> ( m & 31u ) & 1u ) == 1u; }
`;

/* Nearest hit, and a test for shadow rays. Both children of a node are read together, the nearer one is followed and the other one waits on the stack.
   Node: xyz of the box, first w = 0 or minus the number of triangles, second w = distance to the right child or first triangle. */
const walk = (leaf, end) => /* glsl */`
  uint stack[ BVH_STACK_DEPTH ]; float waits[ BVH_STACK_DEPTH ]; int top = 0; uint node = 0u; vec2 info; vec3 inv = 1.0 / rayDirection; float far = INFINITY;
  info = vec2( texelFetch( bvh_bvhBounds, ivec2( 0, 0 ), 0 ).w, texelFetch( bvh_bvhBounds, ivec2( 1, 0 ), 0 ).w );
  for ( int guard = 0; guard < 4096; guard ++ ) {
    if ( info.x < 0.0 ) {
      for ( uint i = uint( info.y ), l = i + uint( - info.x ); i < l; i ++ ) {
        uvec4 tri = texelFetch( bvh_index, cell( i ), 0 );
        vec3 a = texelFetch( bvh_position, cell( tri.x ), 0 ).xyz, e1 = texelFetch( bvh_position, cell( tri.y ), 0 ).xyz - a, e2 = texelFetch( bvh_position, cell( tri.z ), 0 ).xyz - a;
        vec3 n = cross( e1, e2 ); float det = - dot( rayDirection, n ), k = 1.0 / det; vec3 ao = rayOrigin - a, dao = cross( ao, rayDirection );
        float u = dot( e2, dao ) * k, v = - dot( e1, dao ) * k, t = dot( ao, n ) * k;
        if ( min( min( u, v ), min( t, 1.0 - u - v ) ) >= - TRI_INTERSECT_EPSILON && t < far ) { ${leaf} }
      }
    } else {
      uint left = node + 1u, right = node + uint( info.y );
      vec4 la = texelFetch( bvh_bvhBounds, cell( left * 2u ), 0 ), lb = texelFetch( bvh_bvhBounds, cell( left * 2u + 1u ), 0 ), ra = texelFetch( bvh_bvhBounds, cell( right * 2u ), 0 ), rb = texelFetch( bvh_bvhBounds, cell( right * 2u + 1u ), 0 );
      vec3 p = ( la.xyz - rayOrigin ) * inv, q = ( lb.xyz - rayOrigin ) * inv, lo = min( p, q ), hi = max( p, q );
      float dl = max( max( lo.x, lo.y ), max( lo.z, 0.0 ) ); bool hl = min( min( hi.x, hi.y ), hi.z ) >= dl && dl <= far;
      p = ( ra.xyz - rayOrigin ) * inv; q = ( rb.xyz - rayOrigin ) * inv; lo = min( p, q ); hi = max( p, q );
      float dr = max( max( lo.x, lo.y ), max( lo.z, 0.0 ) ); bool hr = min( min( hi.x, hi.y ), hi.z ) >= dr && dr <= far;
      if ( hl || hr ) {
        bool goLeft = hl && ( ! hr || dl <= dr );
        if ( hl && hr ) { stack[ top ] = goLeft ? right : left; waits[ top ] = goLeft ? dr : dl; top ++; }
        node = goLeft ? left : right; info = goLeft ? vec2( la.w, lb.w ) : vec2( ra.w, rb.w ); continue;
      }
    }
    bool more = false; while ( top > 0 ) { top --; if ( waits[ top ] <= far ) { more = true; break; } }
    if ( ! more ) break;
    node = stack[ top ]; info = vec2( texelFetch( bvh_bvhBounds, cell( node * 2u ), 0 ).w, texelFetch( bvh_bvhBounds, cell( node * 2u + 1u ), 0 ).w );
  }
  ${end}`;
const FIRST = /* glsl */`bool _bvhIntersectFirstHit( sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents, vec3 rayOrigin, vec3 rayDirection,
  inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout float dist ) {
  vec3 best; float sign_ = 1.0; ${walk('far = t; best = n; sign_ = sign( det ); barycoord = vec3( 1.0 - u - v, u, v ); faceIndices = tri;', 'if ( far >= INFINITY ) return false; dist = far; side = sign_; faceNormal = sign_ * normalize( best ); return true;')}
}
/* 0: nothing in the way, 1: something solid, 2: only parts that let light through */
int inTheWay( sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, vec3 rayOrigin, vec3 rayDirection ) {
  int found = 0; ${walk('if ( isSolid( tri.w ) ) return 1; found = 2;', 'return found;')}
}`;

const MATERIAL = /* glsl */`Material readMaterialInfo( sampler2D tex, uint index ) {
  int y = int( index ); vec4 s0 = texelFetch( mats, ivec2( 0, y ), 0 ), s1 = texelFetch( mats, ivec2( 1, y ), 0 ), s2 = texelFetch( mats, ivec2( 2, y ), 0 ), s3 = texelFetch( mats, ivec2( 3, y ), 0 ), s4 = texelFetch( mats, ivec2( 4, y ), 0 ), s5 = texelFetch( mats, ivec2( 5, y ), 0 ), s6 = texelFetch( mats, ivec2( 6, y ), 0 ), s7 = texelFetch( mats, ivec2( 7, y ), 0 ), s8 = texelFetch( mats, ivec2( 8, y ), 0 ), s9 = texelFetch( mats, ivec2( 9, y ), 0 );
  Material m; m.color = s0.rgb; m.map = int( round( s0.a ) ); m.metalness = s1.r; m.roughness = s1.b; m.roughnessMap = int( round( s1.a ) ); m.ior = s2.r; m.transmission = s2.g; m.emissiveIntensity = s2.a; m.emissive = s3.rgb; m.emissiveMap = int( round( s3.a ) );
  m.normalMap = int( round( s4.r ) ); m.normalScale = s4.gb; m.clearcoat = s4.a; m.clearcoatRoughness = s5.g; m.specularIntensity = s6.r; m.thinFilm = bool( s6.b ); m.attenuationColor = s7.rgb; m.attenuationDistance = s7.a;
  m.opacity = s8.g; m.side = 0.0; m.matte = false; m.castShadow = true; m.fogVolume = false; m.transparent = bool( s9.a ); return m;
}`;

const SURFACE = /* glsl */`
#define SKIP_SURFACE 0
#define HIT_SURFACE 1
vec4 onFace( sampler2DArray t, int layer, SurfaceHit h ) { return h.barycoord.x * texelFetch( t, ivec3( cell( h.faceIndices.x ), layer ), 0 ) + h.barycoord.y * texelFetch( t, ivec3( cell( h.faceIndices.y ), layer ), 0 ) + h.barycoord.z * texelFetch( t, ivec3( cell( h.faceIndices.z ), layer ), 0 ); }
int getSurfaceRecord( Material material, SurfaceHit surfaceHit, sampler2DArray attributesArray, float accumulatedRoughness, inout SurfaceRecord surf ) {
  vec2 uv = vec2( 0.0 ); if ( max( max( material.map, material.roughnessMap ), max( material.emissiveMap, material.normalMap ) ) >= 0 ) uv = onFace( attributesArray, ATTR_UV, surfaceHit ).xy;
  vec4 albedo = vec4( material.color, material.opacity ); if ( material.map != - 1 ) albedo *= texture( textures, vec3( uv, material.map ) );
  // while moving, print is cut at half opacity, so light and guide describe the same point
  if ( material.transparent && albedo.a < ( paired > 0.5 ? 0.5 : rand( 3 ) ) ) return SKIP_SURFACE;
  vec3 normal = normalize( onFace( attributesArray, ATTR_NORMAL, surfaceHit ).xyz ), base = normal;
  float roughness = material.roughness; if ( material.roughnessMap != - 1 ) roughness *= texture( textures, vec3( uv, material.roughnessMap ) ).g;
  vec3 emission = material.emissiveIntensity * material.emissive; if ( material.emissiveMap != - 1 ) emission *= texture( textures, vec3( uv, material.emissiveMap ) ).xyz;
  if ( material.normalMap != - 1 ) {
    vec4 along = onFace( attributesArray, ATTR_TANGENT, surfaceHit );
    if ( length( along.xyz ) > 0.0 ) { vec3 t = normalize( along.xyz ), b = normalize( cross( normal, t ) * along.w ), n = texture( textures, vec3( uv, material.normalMap ) ).xyz * 2.0 - 1.0; n.xy *= material.normalScale; normal = mat3( t, b, normal ) * n; }
  }
  surf.volumeParticle = false; surf.faceNormal = surfaceHit.faceNormal; surf.normal = normal * surfaceHit.side; surf.metalness = material.metalness; surf.color = albedo.rgb; surf.emission = emission;
  surf.ior = material.ior; surf.transmission = material.transmission; surf.thinFilm = material.thinFilm; surf.attenuationColor = material.attenuationColor; surf.attenuationDistance = material.attenuationDistance;
  surf.clearcoatNormal = base * surfaceHit.side; surf.clearcoat = material.clearcoat; surf.specularColor = vec3( 1.0 ); surf.specularIntensity = material.specularIntensity;
  surf.roughness = roughness * roughness; surf.clearcoatRoughness = material.clearcoatRoughness * material.clearcoatRoughness;
  surf.frontFace = surfaceHit.side == 1.0 || material.transmission == 0.0; surf.eta = material.thinFilm || surf.frontFace ? 1.0 / material.ior : material.ior; surf.f0 = iorRatioToF0( surf.eta );
  surf.filteredRoughness = applyFilteredGlossy( surf.roughness, accumulatedRoughness ); surf.filteredClearcoatRoughness = applyFilteredGlossy( surf.clearcoatRoughness, accumulatedRoughness );
  surf.normalBasis = getBasisFromNormal( surf.normal ); surf.normalInvBasis = inverse( surf.normalBasis );
  if ( surf.clearcoat > 0.0 ) { surf.clearcoatBasis = getBasisFromNormal( surf.clearcoatNormal ); surf.clearcoatInvBasis = inverse( surf.clearcoatBasis ); } else { surf.clearcoatBasis = surf.normalBasis; surf.clearcoatInvBasis = surf.normalInvBasis; }
  return HIT_SURFACE;
}`;

const SHADOW = /* glsl */`bool attenuateHit( RenderState state, Ray ray, float rayDist, out vec3 color ) {
  color = vec3( 1.0 ); int way = inTheWay( bvh.position, bvh.index, bvh.bvhBounds, ray.origin, ray.direction ); if ( way != 2 ) return way == 1;
  // everything on this ray lets light through: follow it and add up the tint of the plastic
  uint keep = sobolBounceIndex; int traversals = state.traversals, clear = state.transmissiveTraversals; SurfaceHit surfaceHit; bool result = true;
  for ( int i = 0; i < traversals; i ++ ) {
    sobolBounceIndex ++; if ( ! bvhIntersectFirstHit( bvh, ray.origin, ray.direction, surfaceHit.faceIndices, surfaceHit.faceNormal, surfaceHit.barycoord, surfaceHit.side, surfaceHit.dist ) ) { result = false; break; }
    Material material = readMaterialInfo( materials, surfaceHit.faceIndices.w ); ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
    if ( ( 1.0 - material.metalness ) * material.transmission < rand( 9 ) ) {
      float alpha = material.opacity; if ( material.transparent && material.map != - 1 ) alpha *= texture( textures, vec3( onFace( attributesArray, ATTR_UV, surfaceHit ).xy, material.map ) ).a;
      if ( ! ( material.transparent && alpha < ( paired > 0.5 ? 0.5 : rand( 10 ) ) ) ) break;
    }
    if ( surfaceHit.side == - 1.0 ) color *= transmissionAttenuation( surfaceHit.dist, material.attenuationColor, material.attenuationDistance );
    if ( clear > 0 ) { i --; clear --; }
  }
  sobolBounceIndex = keep; return result;
}`;

const DIRECT = /* glsl */`vec3 directLightContribution( vec3 worldWo, SurfaceRecord surf, RenderState state, vec3 rayOrigin ) {
  vec3 envColor, envDirection, tint, sampleColor; float envPdf = sampleEquirectProbability( rand2( 7 ), envColor, envDirection ); envDirection = invEnvRotation3x3 * envDirection;
  if ( envPdf <= 0.0 || dot( surf.faceNormal, envDirection ) < 0.0 || ! isDirectionValid( envDirection, surf.normal, surf.faceNormal ) ) return vec3( 0.0 );
  float pdf = bsdfResult( worldWo, envDirection, surf, sampleColor ); if ( ! ( pdf > 0.0 && all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) ) ) ) return vec3( 0.0 );
  Ray envRay; envRay.origin = rayOrigin; envRay.direction = envDirection; if ( attenuateHit( state, envRay, INFINITY, tint ) ) return vec3( 0.0 );
  return tint * environmentIntensity * envColor * state.throughputColor * sampleColor * misHeuristic( envPdf, pdf ) / envPdf;
}`;

// The same formulas without going through angles. s: squared sine, c: squared cosine
const GGX = {
  'float ggxShadowMaskG1(': `float ggxLamdaZ( float z, float roughness ) { float c = max( z * z, 1e-12 ); return 0.5 * sqrt( 1.0 + roughness * roughness * max( 1.0 - c, 0.0 ) / c ) - 0.5; }
float ggxShadowMaskG1( float z, float roughness ) { return 1.0 / ( 1.0 + ggxLamdaZ( z, roughness ) ); }`,
  'float ggxShadowMaskG2(': 'float ggxShadowMaskG2( vec3 wi, vec3 wo, float roughness ) { return 1.0 / ( 1.0 + ggxLamdaZ( wi.z, roughness ) + ggxLamdaZ( wo.z, roughness ) ); }',
  'float ggxDistribution(': 'float ggxDistribution( vec3 h, float roughness ) { float a2 = max( EPSILON, roughness * roughness ), k = h.z * h.z * a2 + dot( h.xy, h.xy ); return h.z == 0.0 ? 0.0 : a2 / ( PI * k * k ); }',
  'float ggxPDF(': 'float ggxPDF( vec3 wi, vec3 h, float roughness ) { return ggxDistribution( h, roughness ) * ggxShadowMaskG1( wi.z, roughness ) * max( 0.0, dot( wi, h ) ) / wi.z; }',
};

/** Changes the shader text. Call once, before the first compile. */
export function tune(shader) {
  let s = shader.fragmentShader; const missing = () => { throw new Error('path tracer shader changed'); };
  const patch = (a, b) => { if (!s.includes(a)) missing(); s = s.replaceAll(a, () => b); };
  const swap = (head, code) => { const i = s.indexOf(head); if (i < 0) missing(); let j = s.indexOf('{', i), depth = 0; do { if (s[j] === '{') depth++; else if (s[j] === '}') depth--; j++; } while (depth); s = s.slice(0, i) + code + s.slice(j); };
  patch('precision highp sampler2DArray;', `precision highp sampler2DArray;${FETCH}`); swap('bool _bvhIntersectFirstHit(', FIRST); swap('Material readMaterialInfo(', MATERIAL);
  swap('vec4 rand4( int v )', RAND); patch('pixelSeed = texture( stratifiedOffsetTexture, uv );', 'pixelSeed = texture( stratifiedOffsetTexture, uv ); pixelKey = mixed( uint( screenCoord.x ) | uint( screenCoord.y ) << 16u );');
  for (const [head, code] of Object.entries(GGX)) swap(head, code); patch('float incidentTheta = acos( wo.z );', ''); patch('ggxShadowMaskG1( incidentTheta, roughness )', 'ggxShadowMaskG1( wo.z, roughness )');
  // thin films and sheen: not on a laptop
  patch('vec3 iridescenceF = evalIridescence( 1.0, surf.iridescenceIor, dot( wi, wh ), surf.iridescenceThickness, f0Color );', ''); patch('F = mix( F, iridescenceF,  surf.iridescence );', ''); patch('color *= mix( 1.0, sheenAlbedoScaling( wo, wi, surf ), surf.sheen );', ''); patch('color += sheenColor( wo, wi, halfVector, surf ) * surf.sheen;', '');
  // translucent plastic: tint only by thickness, and let the diffuse share scatter light like pigment does
  patch('color = surf.transmission * surf.color;', 'color = vec3(surf.transmission);'); patch('color *= 1.0 - surf.transmission;', '');
  // while moving, every pixel traces exactly through its centre, like the raster guide
  patch('vec2 jitteredUv = vUv + vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );', 'vec2 jitteredUv = vUv + ( 1.0 - paired ) * vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );');
  // the lens. x: radius of the opening in mm, y: distance in focus. The moving image stays sharp everywhere
  if (!/ray\.direction = normalize\( ray\.direction \);\s+return ray;/.test(s)) missing(); s = s.replace(/ray\.direction = normalize\( ray\.direction \);\s+return ray;/, () => `ray.direction = normalize( ray.direction );
  if ( paired < 0.5 && lens.x > 0.0 ) { vec2 q = rand2( 17 ); float a = 6.2831853 * q.x; vec3 eye = cameraWorldMatrix[ 3 ].xyz, spot = eye + ray.direction * lens.y / dot( ray.direction, - cameraWorldMatrix[ 2 ].xyz ); ray.origin = eye + lens.x * sqrt( q.y ) * ( cos( a ) * cameraWorldMatrix[ 0 ].xyz + sin( a ) * cameraWorldMatrix[ 1 ].xyz ); ray.direction = normalize( spot - ray.origin ); }
  return ray;`);
  s = s.replace(/#define SKIP_SURFACE 0\s+#define HIT_SURFACE 1/, ''); swap('int getSurfaceRecord(', ''); swap('bool attenuateHit(', SURFACE + SHADOW); swap('vec3 directLightContribution(', DIRECT);
  patch('uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;', 'uint materialIndex = surfaceHit.faceIndices.w;');
  swap('if ( ! state.firstRay && ! state.transmissiveRay ) {', ''); swap('vec3 sampleBackground(', 'vec3 sampleBackground( vec3 direction, vec2 uv ) { return backgroundIntensity * sampleEquirectColor( backgroundMap, normalize( mat3( backgroundRotation ) * direction ) ); }');
  patch('gl_FragColor.a *= opacity;', 'gl_FragColor.rgb=any(isnan(gl_FragColor.rgb))||any(isinf(gl_FragColor.rgb))?vec3(0.):min(gl_FragColor.rgb,vec3(9.));\ngl_FragColor.a *= opacity;');
  shader.fragmentShader = s; Object.assign(shader.defines, { FEATURE_FOG: 0, FEATURE_DOF: 0, FEATURE_BACKGROUND_MAP: 1 });
  const mats = new THREE.DataTexture(new Float32Array(4), 1, 1, THREE.RGBAFormat, THREE.FloatType); Object.assign(shader.uniforms, { paired: { value: 0 }, lens: { value: new THREE.Vector2() }, sobol: { value: null }, mats: { value: mats }, solid: { value: new THREE.Vector4() } });
}

/** Lays the scene data out for the shader above. Call after each build, before the first pass. */
export function pack(pt, shader) {
  const { index, position, bvhBounds: bounds, bvhContents } = shader.bvh, attr = shader.attributesArray, which = shader.materialIndexAttribute.image.data, C = bvhContents.image.data, nodes = pt._generator.bvh._roots[0].byteLength / 32;
  const wide = (tex, Type, layers = 1, from = 1) => { const { data, width, height } = tex.image, n = width * height, h = Math.ceil(n / W), out = new Type(W * h * 4 * layers); for (let l = 0; l < layers; l++) out.set(data.subarray(l * n * 4, (l + 1) * n * 4), l * W * h * 4); tex.dispose(); tex.image = from > 1 ? { data: out, width: W, height: h, depth: layers } : { data: out, width: W, height: h }; tex.needsUpdate = true; return out; };
  const B = wide(bounds, Float32Array); for (let i = 0; i < nodes; i++) { const a = C[i * 2]; B[i * 8 + 3] = a >>> 16 ? -(a & 0xffff) : 0; B[i * 8 + 7] = C[i * 2 + 1]; }
  const I = wide(index, Uint32Array); index.type = THREE.UnsignedIntType; index.internalFormat = 'RGBA32UI'; for (let i = 0; i < I.length; i += 4) I[i + 3] = which[I[i]];
  wide(position, Float32Array); wide(attr, Float32Array, 3, attr.image.depth); // normal, tangent, uv; the fourth layer would be vertex colors
  const level = new Uint8Array(nodes); let deep = 0; for (let i = 0; i < nodes; i++) { deep = Math.max(deep, level[i]); if (!(C[i * 2] >>> 16)) level[i + 1] = level[i + C[i * 2 + 1]] = level[i] + 1; } shader.setDefine('BVH_STACK_DEPTH', deep + 1);
  sync(pt, shader);
}
/** Copies the materials after a change. */
export function sync(pt, shader) {
  const list = pt._materials, src = shader.materials.image.data, stride = shader.defines.MATERIAL_PIXELS * 4, out = new Float32Array(KEEP.length * list.length * 4), bits = [0, 0, 0, 0];
  list.forEach((m, y) => { KEEP.forEach((k, x) => { for (let c = 0; c < 4; c++) out[(y * KEEP.length + x) * 4 + c] = src[y * stride + k * 4 + c]; }); if (y < 128 && !m.transmission && !m.transparent) bits[y >> 5] = (bits[y >> 5] | 1 << (y & 31)) >>> 0; });
  const t = shader.uniforms.mats.value; if (t.image.height !== list.length) t.dispose(); t.image = { data: out, width: KEEP.length, height: list.length }; t.needsUpdate = true; shader.uniforms.solid.value.set(...bits);
}
