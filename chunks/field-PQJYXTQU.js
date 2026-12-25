import{C as ri,D as ai,O as Pr,P as oi,V as Et,a as Ba,b as za,c as Ko,d as Rt,e as Ar,f as Qo,g as Mt,h as Fr,t as Zo,u as Jo,w as Cr,x as ei,y as kr,z as ti}from"./chunk-FZWP6MI6.js";import{a as ii,b as ni,c as si,d as li,e as ci,f as ui,g as Ut}from"./chunk-L6K6BHI4.js";import{$ as Ha,A as Fo,B as Co,C as br,D as wt,E as pe,F as Ae,G as me,H as Tt,I as ko,Ia as Mr,J as wr,Ja as Er,K as Tr,L as Sr,La as zo,Ma as ir,Na as Oo,Oa as Ir,Pa as No,Qa as Wo,R as Wt,S as _r,T as Rr,Ua as Ue,V as ce,Va as Go,W as Po,Wa as La,X as de,Y as Ce,_ as Do,a as as,aa as ft,ab as Uo,ba as je,bb as Vo,ca as Ho,cb as qo,da as Lo,e as _o,ea as ve,eb as Gt,f as Ro,g as Qe,ga as rr,h as Ge,ha as Pe,hb as jo,i as yr,ia as ar,j as Mo,k as Eo,ka as Bo,la as ye,ma as St,n as Nt,nb as $o,o as ke,oa as De,ob as Yo,p as ze,pb as Xo,q as Io,r as ge,rb as ht,tb as Fe,u as xe,ua as or,va as _t,x as Ao,y as bt,ya as Re,z as Da}from"./chunk-GE4NJZMQ.js";function os(a){switch(a){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function is(a){switch(a){case 1:return Tt;case 2:return wr;case 3:return me;case 4:return me}}function fi(a){switch(a){case 1:return ko;case 2:return Tr;case 3:return Sr;case 4:return Sr}}var Dr=class extends Re{constructor(){super(),this.minFilter=ge,this.magFilter=ge,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,r=e.itemSize,n=e.count;if(t!==null){if(r*n%t!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");e.itemSize=t,e.count=n*r/t}let o=e.itemSize,i=e.count,c=e.normalized,d=e.array.constructor,p=d.BYTES_PER_ELEMENT,u=this._forcedType,l=o;if(u===null)switch(d){case Float32Array:u=pe;break;case Uint8Array:case Uint16Array:case Uint32Array:u=wt;break;case Int8Array:case Int16Array:case Int32Array:u=br;break}let s,b,T,I,m=os(o);switch(u){case pe:T=1,b=is(o),c&&p===1?(I=d,m+="8",d===Uint8Array?s=bt:(s=Da,m+="_SNORM")):(I=Float32Array,m+="32F",s=pe);break;case br:m+=p*8+"I",T=c?Math.pow(2,d.BYTES_PER_ELEMENT*8-1):1,b=fi(o),p===1?(I=Int8Array,s=Da):p===2?(I=Int16Array,s=Fo):(I=Int32Array,s=br);break;case wt:m+=p*8+"UI",T=c?Math.pow(2,d.BYTES_PER_ELEMENT*8-1):1,b=fi(o),p===1?(I=Uint8Array,s=bt):p===2?(I=Uint16Array,s=Co):(I=Uint32Array,s=wt);break}l===3&&(b===me||b===Sr)&&(l=4);let _=Math.ceil(Math.sqrt(i))||1,P=l*_*_,N=new I(P),H=e.normalized;e.normalized=!1;for(let K=0;K<i;K++){let ae=l*K;N[ae]=e.getX(K)/T,o>=2&&(N[ae+1]=e.getY(K)/T),o>=3&&(N[ae+2]=e.getZ(K)/T,l===4&&(N[ae+3]=1)),o>=4&&(N[ae+3]=e.getW(K)/T)}e.normalized=H,this.internalFormat=m,this.format=b,this.type=s,this.image.width=_,this.image.height=_,this.image.data=N,this.needsUpdate=!0,this.dispose(),e.itemSize=r,e.count=n}},Vt=class extends Dr{constructor(){super(),this._forcedType=wt}};var qt=class extends Dr{constructor(){super(),this._forcedType=pe}};var Hr=class{constructor(){this.index=new Vt,this.position=new qt,this.bvhBounds=new Re,this.bvhContents=new Re,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if(ls(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let r=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==r.length)if(t.index)this._cachedIndexAttr=t.index.clone();else{let n=ui(ci(t));this._cachedIndexAttr=new ye(n,1,!1)}ss(t,r,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:r,bvhContents:n}=this;e&&e.dispose(),t&&t.dispose(),r&&r.dispose(),n&&n.dispose()}};function ss(a,e,t){let r=t.array,n=a.index?a.index.array:null;for(let o=0,i=e.length;o<i;o++){let c=3*o,d=3*e[o];for(let p=0;p<3;p++)r[c+p]=n?n[d+p]:d+p}}function ls(a,e,t){let r=a._roots;if(r.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let n=r[0],o=new Uint16Array(n),i=new Uint32Array(n),c=new Float32Array(n),d=n.byteLength/32,p=2*Math.ceil(Math.sqrt(d/2)),u=new Float32Array(4*p*p),l=Math.ceil(Math.sqrt(d)),s=new Uint32Array(2*l*l);for(let b=0;b<d;b++){let T=b*32/4,I=T*2,m=T;for(let _=0;_<3;_++)u[8*b+0+_]=c[m+0+_],u[8*b+4+_]=c[m+3+_];if(ii(I,o)){let _=si(I,o),P=ni(T,i),N=-65536|_;s[b*2+0]=N,s[b*2+1]=P}else{let _=i[T+6],P=li(T,i);s[b*2+0]=P,s[b*2+1]=_}}e.image.data=u,e.image.width=p,e.image.height=p,e.format=me,e.type=pe,e.internalFormat="RGBA32F",e.minFilter=ge,e.magFilter=ge,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose(),t.image.data=s,t.image.width=l,t.image.height=l,t.format=Tr,t.type=wt,t.internalFormat="RG32UI",t.minFilter=ge,t.magFilter=ge,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose()}var It={};as(It,{bvh_distance_functions:()=>hi,bvh_ray_functions:()=>Na,bvh_struct_definitions:()=>di,common_functions:()=>Oa});var Oa=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var hi=`

float dot2( vec3 v ) {

	return dot( v, v );

}

// implementation from https://www.shadertoy.com/view/ttfGWl, though method 2 has been removed
// and is now available at this fork: https://www.shadertoy.com/view/WlB3zW
vec3 closestPointToTriangle( vec3 p, vec3 v0, vec3 v1, vec3 v2, out vec3 barycoord ) {

    vec3 v10 = v1 - v0;
    vec3 v21 = v2 - v1;
    vec3 v02 = v0 - v2;

	vec3 p0 = p - v0;
	vec3 p1 = p - v1;
	vec3 p2 = p - v2;

    vec3 nor = cross( v10, v02 );

    // method 2, in barycentric space
    vec3  q = cross( nor, p0 );
    float d = 1.0 / dot2( nor );
    float u = d * dot( q, v02 );
    float v = d * dot( q, v10 );
    float w = 1.0 - u - v;

	if( u < 0.0 ) {

		w = clamp( dot( p2, v02 ) / dot2( v02 ), 0.0, 1.0 );
		u = 0.0;
		v = 1.0 - w;

	} else if( v < 0.0 ) {

		u = clamp( dot( p0, v10 ) / dot2( v10 ), 0.0, 1.0 );
		v = 0.0;
		w = 1.0 - u;

	} else if( w < 0.0 ) {

		v = clamp( dot( p1, v21 ) / dot2( v21 ), 0.0, 1.0 );
		w = 0.0;
		u = 1.0 - v;

	}

	// output the barycoord in v0, v1, v2 weight order
	barycoord = vec3( w, u, v );
    return u * v1 + v * v2 + w * v0;

}

float distanceToTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// point and cut off range
	vec3 point, float closestDistanceSquared,

	// outputs
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout vec3 outPoint
) {

	bool found = false;
	vec3 localBarycoord;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		// get the closest point and barycoord
		vec3 closestPoint = closestPointToTriangle( point, a, b, c, localBarycoord );
		vec3 delta = point - closestPoint;
		float sqDist = dot2( delta );
		if ( sqDist < closestDistanceSquared ) {

			// set the output results
			closestDistanceSquared = sqDist;
			faceIndices = uvec4( indices.xyz, i );
			faceNormal = normalize( cross( a - b, b - c ) );
			barycoord = localBarycoord;
			outPoint = closestPoint;
			side = sign( dot( faceNormal, delta ) );

		}

	}

	return closestDistanceSquared;

}

float distanceSqToBounds( vec3 point, vec3 boundsMin, vec3 boundsMax ) {

	vec3 clampedPoint = clamp( point, boundsMin, boundsMax );
	vec3 delta = point - clampedPoint;
	return dot( delta, delta );

}

float distanceSqToBVHNodeBoundsPoint( vec3 point, sampler2D bvhBounds, uint currNodeIndex ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return distanceSqToBounds( point, boundsMin, boundsMax );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhClosestPointToPoint(		bvh,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)	_bvhClosestPointToPoint(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)

float _bvhClosestPointToPoint(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// point to check
	vec3 point, float maxDistance,

	// output variables
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout vec3 outPoint
 ) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float closestDistanceSquared = maxDistance * maxDistance;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, currNodeIndex );
		if ( boundsHitDistance > closestDistanceSquared ) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );
		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;
			closestDistanceSquared = distanceToTriangles(
				bvh_position, bvh_index, offset, count, point, closestDistanceSquared,

				// outputs
				faceIndices, faceNormal, barycoord, side, outPoint
			);

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;
			bool leftToRight = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, leftIndex ) < distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, rightIndex );//rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;
			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return sqrt( closestDistanceSquared );

}
`;var Na=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;

			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return found;

}
`;var di=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var dl=`
	${Oa}
	${Na}
`;function Lr(a,e,t=0){if(a.isInterleavedBufferAttribute){let r=a.itemSize;for(let n=0,o=a.count;n<o;n++){let i=n+t;e.setX(i,a.getX(n)),r>=2&&e.setY(i,a.getY(n)),r>=3&&e.setZ(i,a.getZ(n)),r>=4&&e.setW(i,a.getW(n))}}else{let r=e.array,n=r.constructor,o=r.BYTES_PER_ELEMENT*a.itemSize*t;new n(r.buffer,o,a.array.length).set(a.array)}}function At(a,e=null){let t=a.array.constructor,r=a.normalized,n=a.itemSize,o=e===null?a.count:e;return new ye(new t(n*o),n,r)}function dt(a,e){if(!a&&!e)return!0;if(!!a!=!!e)return!1;let t=a.count===e.count,r=a.normalized===e.normalized,n=a.array.constructor===e.array.constructor,o=a.itemSize===e.itemSize;return!(!t||!r||!n||!o)}function cs(a){let e=a[0].index!==null,t=new Set(Object.keys(a[0].attributes));if(!a[0].getAttribute("position"))throw new Error("StaticGeometryGenerator: position attribute is required.");for(let r=0;r<a.length;++r){let n=a[r],o=0;if(e!==(n.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let i in n.attributes){if(!t.has(i))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+i+'" attribute exists among all geometries, or in none of them.');o++}if(o!==t.size)throw new Error("StaticGeometryGenerator: All geometries must have the same number of attributes.")}}function us(a){let e=0;for(let t=0,r=a.length;t<r;t++)e+=a[t].getIndex().count;return e}function fs(a){let e=0;for(let t=0,r=a.length;t<r;t++)e+=a[t].getAttribute("position").count;return e}function hs(a,e,t){a.index&&a.index.count!==e&&a.setIndex(null);let r=a.attributes;for(let n in r)r[n].count!==t&&a.deleteAttribute(n)}function mi(a,e={},t=new De){let{useGroups:r=!1,forceUpdate:n=!1,skipAssigningAttributes:o=[],overwriteIndex:i=!0}=e;cs(a);let c=a[0].index!==null,d=c?us(a):-1,p=fs(a);if(hs(t,d,p),r){let l=0;for(let s=0,b=a.length;s<b;s++){let T=a[s],I;c?I=T.getIndex().count:I=T.getAttribute("position").count,t.addGroup(l,I,s),l+=I}}if(c){let l=!1;if(t.index||(t.setIndex(new ye(new Uint32Array(d),1,!1)),l=!0),l||i){let s=0,b=0,T=t.getIndex();for(let I=0,m=a.length;I<m;I++){let _=a[I],P=_.getIndex();if(!(!n&&!l&&o[I]))for(let H=0;H<P.count;++H)T.setX(s+H,P.getX(H)+b);s+=P.count,b+=_.getAttribute("position").count}}}let u=Object.keys(a[0].attributes);for(let l=0,s=u.length;l<s;l++){let b=!1,T=u[l];if(!t.getAttribute(T)){let _=a[0].getAttribute(T);t.setAttribute(T,At(_,p)),b=!0}let I=0,m=t.getAttribute(T);for(let _=0,P=a.length;_<P;_++){let N=a[_],H=!n&&!b&&o[_],K=N.getAttribute(T);if(!H)if(T==="color"&&m.itemSize!==K.itemSize)for(let ae=I,ie=K.count;ae<ie;ae++)K.setXYZW(ae,m.getX(ae),m.getY(ae),m.getZ(ae),1);else Lr(K,m,I);I+=K.count}}}function pi(a,e,t){let r=a.index,o=a.attributes.position.count,i=r?r.count:o,c=a.groups;c.length===0&&(c=[{count:i,start:0,materialIndex:0}]);let d=a.getAttribute("materialIndex");if(!d||d.count!==o){let u;t.length<=255?u=new Uint8Array(o):u=new Uint16Array(o),d=new ye(u,1,!1),a.deleteAttribute("materialIndex"),a.setAttribute("materialIndex",d)}let p=d.array;for(let u=0;u<c.length;u++){let l=c[u],s=l.start,b=l.count,T=Math.min(b,i-s),I=Array.isArray(e)?e[l.materialIndex]:e,m=t.indexOf(I);for(let _=0;_<T;_++){let P=s+_;r&&(P=r.getX(P)),p[P]=m}}}function gi(a,e){if(!a.index){let t=a.attributes.position.count,r=new Array(t);for(let n=0;n<t;n++)r[n]=n;a.setIndex(r)}if(!a.attributes.normal&&e&&e.includes("normal")&&a.computeVertexNormals(),!a.attributes.uv&&e&&e.includes("uv")){let t=a.attributes.position.count;a.setAttribute("uv",new ye(new Float32Array(t*2),2,!1))}if(!a.attributes.uv2&&e&&e.includes("uv2")){let t=a.attributes.position.count;a.setAttribute("uv2",new ye(new Float32Array(t*2),2,!1))}if(!a.attributes.tangent&&e&&e.includes("tangent"))if(a.attributes.uv&&a.attributes.normal)a.computeTangents();else{let t=a.attributes.position.count;a.setAttribute("tangent",new ye(new Float32Array(t*4),4,!1))}if(!a.attributes.color&&e&&e.includes("color")){let t=a.attributes.position.count,r=new Float32Array(t*4);r.fill(1),a.setAttribute("color",new ye(r,4))}}function jt(a){let e=0;if(a.byteLength!==0){let t=new Uint8Array(a);for(let r=0;r<a.byteLength;r++){let n=t[r];e=(e<<5)-e+n,e|=0}}return e}function vi(a){let e=a.uuid,t=Object.values(a.attributes);a.index&&(t.push(a.index),e+=`index|${a.index.version}`);let r=Object.keys(t).sort();for(let n of r){let o=t[n];e+=`${n}_${o.version}|`}return e}function xi(a){let e=a.skeleton;return e?(e.boneTexture||e.computeBoneTexture(),`${jt(e.boneTexture.image.data.buffer)}_${e.boneTexture.uuid}`):null}var Br=class{constructor(e=null){this.matrixWorld=new ve,this.geometryHash=null,this.skeletonHash=null,this.primitiveCount=-1,e!==null&&this.updateFrom(e)}updateFrom(e){let t=e.geometry,r=(t.index?t.index.count:t.attributes.position.count)/3;this.matrixWorld.copy(e.matrixWorld),this.geometryHash=vi(t),this.primitiveCount=r,this.skeletonHash=xi(e)}didChange(e){let t=e.geometry,r=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===vi(t)&&this.skeletonHash===xi(e)&&this.primitiveCount===r)}};var Ft=new de,Ct=new de,kt=new de,yi=new ft,zr=new de,Wa=new de,bi=new ft,wi=new ft,Or=new ve,Ti=new ve;function Si(a,e,t){let r=a.skeleton,n=a.geometry,o=r.bones,i=r.boneInverses;bi.fromBufferAttribute(n.attributes.skinIndex,e),wi.fromBufferAttribute(n.attributes.skinWeight,e),Or.elements.fill(0);for(let c=0;c<4;c++){let d=wi.getComponent(c);if(d!==0){let p=bi.getComponent(c);Ti.multiplyMatrices(o[p].matrixWorld,i[p]),ds(Or,Ti,d)}}return Or.multiply(a.bindMatrix).premultiply(a.bindMatrixInverse),t.transformDirection(Or),t}function Ga(a,e,t,r,n){zr.set(0,0,0);for(let o=0,i=a.length;o<i;o++){let c=e[o],d=a[o];c!==0&&(Wa.fromBufferAttribute(d,r),t?zr.addScaledVector(Wa,c):zr.addScaledVector(Wa.sub(n),c))}n.add(zr)}function ds(a,e,t){let r=a.elements,n=e.elements;for(let o=0,i=n.length;o<i;o++)r[o]+=n[o]*t}function ms(a){let{index:e,attributes:t}=a;if(e)for(let r=0,n=e.count;r<n;r+=3){let o=e.getX(r),i=e.getX(r+2);e.setX(r,i),e.setX(r+2,o)}else for(let r in t){let n=t[r],o=n.itemSize;for(let i=0,c=n.count;i<c;i+=3)for(let d=0;d<o;d++){let p=n.getComponent(i,d),u=n.getComponent(i+2,d);n.setComponent(i,d,u),n.setComponent(i+2,d,p)}}return a}function _i(a,e={},t=new De){e={applyWorldTransforms:!0,attributes:[],...e};let r=a.geometry,n=e.applyWorldTransforms,o=e.attributes.includes("normal"),i=e.attributes.includes("tangent"),c=r.attributes,d=t.attributes;for(let P in t.attributes)(!e.attributes.includes(P)||!(P in r.attributes))&&t.deleteAttribute(P);!t.index&&r.index&&(t.index=r.index.clone()),d.position||t.setAttribute("position",At(c.position)),o&&!d.normal&&c.normal&&t.setAttribute("normal",At(c.normal)),i&&!d.tangent&&c.tangent&&t.setAttribute("tangent",At(c.tangent)),dt(r.index,t.index),dt(c.position,d.position),o&&dt(c.normal,d.normal),i&&dt(c.tangent,d.tangent);let p=c.position,u=o?c.normal:null,l=i?c.tangent:null,s=r.morphAttributes.position,b=r.morphAttributes.normal,T=r.morphAttributes.tangent,I=r.morphTargetsRelative,m=a.morphTargetInfluences,_=new Ce;_.getNormalMatrix(a.matrixWorld),r.index&&t.index.array.set(r.index.array);for(let P=0,N=c.position.count;P<N;P++)Ft.fromBufferAttribute(p,P),u&&Ct.fromBufferAttribute(u,P),l&&(yi.fromBufferAttribute(l,P),kt.fromBufferAttribute(l,P)),m&&(s&&Ga(s,m,I,P,Ft),b&&Ga(b,m,I,P,Ct),T&&Ga(T,m,I,P,kt)),a.isSkinnedMesh&&(a.applyBoneTransform(P,Ft),u&&Si(a,P,Ct),l&&Si(a,P,kt)),n&&Ft.applyMatrix4(a.matrixWorld),d.position.setXYZ(P,Ft.x,Ft.y,Ft.z),u&&(n&&Ct.applyNormalMatrix(_),d.normal.setXYZ(P,Ct.x,Ct.y,Ct.z)),l&&(n&&kt.transformDirection(a.matrixWorld),d.tangent.setXYZW(P,kt.x,kt.y,kt.z,yi.w));for(let P in e.attributes){let N=e.attributes[P];N==="position"||N==="tangent"||N==="normal"||!(N in c)||(d[N]||t.setAttribute(N,At(c[N])),dt(c[N],d[N]),Lr(c[N],d[N]))}return a.matrixWorld.determinant()<0&&ms(t),t}var Nr=class extends De{constructor(){super(),this.version=0,this.hash=null,this._diff=new Br}isCompatible(e,t){let r=e.geometry;for(let n=0;n<t.length;n++){let o=t[n],i=r.attributes[o],c=this.attributes[o];if(i&&!dt(i,c))return!1}return!0}updateFrom(e,t){let r=this._diff;return r.didChange(e)?(_i(e,t,this),r.updateFrom(e),this.version++,this.hash=`${this.uuid}_${this.version}`,!0):!1}};var Gr=0,Ua=1,Va=2;function ps(a,e){for(let t=0,r=a.length;t<r;t++)a[t].traverseVisible(o=>{o.isMesh&&e(o)})}function gs(a){let e=[];for(let t=0,r=a.length;t<r;t++){let n=a[t];Array.isArray(n.material)?e.push(...n.material):e.push(n.material)}return e}function vs(a,e,t){if(a.length===0){e.setIndex(null);let r=e.attributes;for(let n in r)e.deleteAttribute(n);for(let n in t.attributes)e.setAttribute(t.attributes[n],new ye(new Float32Array(0),4,!1))}else mi(a,t,e);for(let r in e.attributes)e.attributes[r].needsUpdate=!0}var Wr=class{constructor(e){this.objects=null,this.useGroups=!0,this.applyWorldTransforms=!0,this.generateMissingAttributes=!0,this.overwriteIndex=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Map,this._geometryMergeSets=new WeakMap,this._mergeOrder=[],this._dummyMesh=null,this.setObjects(e||[])}_getDummyMesh(){if(!this._dummyMesh){let e=new or,t=new De;t.setAttribute("position",new ye(new Float32Array(9),3)),this._dummyMesh=new _t(t,e)}return this._dummyMesh}_getMeshes(){let e=[];return ps(this.objects,t=>{e.push(t)}),e.sort((t,r)=>t.uuid>r.uuid?1:t.uuid<r.uuid?-1:0),e.length===0&&e.push(this._getDummyMesh()),e}_updateIntermediateGeometries(){let{_intermediateGeometry:e}=this,t=this._getMeshes(),r=new Set(e.keys()),n={attributes:this.attributes,applyWorldTransforms:this.applyWorldTransforms};for(let o=0,i=t.length;o<i;o++){let c=t[o],d=c.uuid;r.delete(d);let p=e.get(d);(!p||!p.isCompatible(c,this.attributes))&&(p&&p.dispose(),p=new Nr,e.set(d,p)),p.updateFrom(c,n)&&this.generateMissingAttributes&&gi(p,this.attributes)}r.forEach(o=>{e.delete(o)})}setObjects(e){Array.isArray(e)?this.objects=[...e]:this.objects=[e]}generate(e=new De){let{useGroups:t,overwriteIndex:r,_intermediateGeometry:n,_geometryMergeSets:o}=this,i=this._getMeshes(),c=[],d=[],p=o.get(e)||[];this._updateIntermediateGeometries();let u=!1;i.length!==p.length&&(u=!0);for(let s=0,b=i.length;s<b;s++){let T=i[s],I=n.get(T.uuid);d.push(I);let m=p[s];!m||m.uuid!==I.uuid?(c.push(!1),u=!0):m.version!==I.version?c.push(!1):c.push(!0)}vs(d,e,{useGroups:t,forceUpdate:u,skipAssigningAttributes:c,overwriteIndex:r}),u&&e.dispose(),o.set(e,d.map(s=>({version:s.version,uuid:s.uuid})));let l=Gr;return u?l=Va:c.includes(!1)&&(l=Ua),{changeType:l,materials:gs(i),geometry:e}}};function ys(a){let e=new Set;for(let t=0,r=a.length;t<r;t++){let n=a[t];for(let o in n){let i=n[o];i&&i.isTexture&&e.add(i)}}return Array.from(e)}function bs(a){let e=[],t=new Set;for(let n=0,o=a.length;n<o;n++)a[n].traverse(i=>{i.visible&&(i.isRectAreaLight||i.isSpotLight||i.isPointLight||i.isDirectionalLight)&&(e.push(i),i.iesMap&&t.add(i.iesMap))});let r=Array.from(t).sort((n,o)=>n.uuid<o.uuid?1:n.uuid>o.uuid?-1:0);return{lights:e,iesTextures:r}}var Ur=class{get initialized(){return!!this.bvh}constructor(e){this.bvhOptions={},this.attributes=["position","normal","tangent","color","uv","uv2"],this.generateBVH=!0,this.bvh=null,this.geometry=new De,this.staticGeometryGenerator=new Wr(e),this._bvhWorker=null,this._pendingGenerate=null,this._buildAsync=!1,this._materialUuids=null}setObjects(e){this.staticGeometryGenerator.setObjects(e)}setBVHWorker(e){this._bvhWorker=e}async generateAsync(e=null){if(!this._bvhWorker)throw new Error('PathTracingSceneGenerator: "setBVHWorker" must be called before "generateAsync" can be called.');if(this.bvh instanceof Promise)return this._pendingGenerate||(this._pendingGenerate=new Promise(async()=>(await this.bvh,this._pendingGenerate=null,this.generateAsync(e)))),this._pendingGenerate;{this._buildAsync=!0;let t=this.generate(e);return this._buildAsync=!1,t.bvh=this.bvh=await t.bvh,t}}generate(e=null){let{staticGeometryGenerator:t,geometry:r,attributes:n}=this,o=t.objects;t.attributes=n,o.forEach(s=>{s.traverse(b=>{b.isSkinnedMesh&&b.skeleton&&b.skeleton.update()})});let i=t.generate(r),c=i.materials,d=i.changeType!==Gr||this._materialUuids===null||this._materialUuids.length!==c.length;if(!d){for(let s=0,b=c.length;s<b;s++)if(c[s].uuid!==this._materialUuids[s]){d=!0;break}}let p=ys(c),{lights:u,iesTextures:l}=bs(o);if(d&&(pi(r,c,c),this._materialUuids=c.map(s=>s.uuid)),this.generateBVH){if(this.bvh instanceof Promise)throw new Error("PathTracingSceneGenerator: BVH is already building asynchronously.");if(i.changeType===Va){let s={strategy:2,maxLeafTris:1,indirect:!0,onProgress:e,...this.bvhOptions};this._buildAsync?this.bvh=this._bvhWorker.generate(r,s):this.bvh=new Ut(r,s)}else i.changeType===Ua&&this.bvh.refit()}return{bvhChanged:i.changeType!==Gr,bvh:this.bvh,needsMaterialIndexUpdate:d,lights:u,iesTextures:l,geometry:r,materials:c,textures:p,objects:o}}};var ws=new jo(-1,1,1,-1,0,1),qa=class extends De{constructor(){super(),this.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new St([0,2,0,0,2,0],2))}},Ts=new qa,Oe=class{constructor(e){this._mesh=new _t(Ts,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ws)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var mt=class extends Ue{set needsUpdate(e){super.needsUpdate=!0,this.dispatchEvent({type:"recompilation"})}constructor(e){super(e);for(let t in this.uniforms)Object.defineProperty(this,t,{get(){return this.uniforms[t].value},set(r){this.uniforms[t].value=r}})}setDefine(e,t=void 0){if(t==null){if(e in this.defines)return delete this.defines[e],this.needsUpdate=!0,!0}else if(this.defines[e]!==t)return this.defines[e]=t,this.needsUpdate=!0,!0;return!1}};var Vr=class extends mt{constructor(e){super({blending:Ge,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				uniform float opacity;

				uniform sampler2D target1;
				uniform sampler2D target2;

				varying vec2 vUv;

				void main() {

					vec4 color1 = texture2D( target1, vUv );
					vec4 color2 = texture2D( target2, vUv );

					float invOpacity = 1.0 - opacity;
					float totalAlpha = color1.a * invOpacity + color2.a * opacity;

					if ( color1.a != 0.0 || color2.a != 0.0 ) {

						gl_FragColor.rgb = color1.rgb * ( invOpacity * color1.a / totalAlpha ) + color2.rgb * ( opacity * color2.a / totalAlpha );
						gl_FragColor.a = totalAlpha;

					} else {

						gl_FragColor = vec4( 0.0 );

					}

				}`}),this.setValues(e)}};function qr(a=1){let e="uint";return a>1&&(e="uvec"+a),`
		${e} sobolReverseBits( ${e} x ) {

			x = ( ( ( x & 0xaaaaaaaau ) >> 1 ) | ( ( x & 0x55555555u ) << 1 ) );
			x = ( ( ( x & 0xccccccccu ) >> 2 ) | ( ( x & 0x33333333u ) << 2 ) );
			x = ( ( ( x & 0xf0f0f0f0u ) >> 4 ) | ( ( x & 0x0f0f0f0fu ) << 4 ) );
			x = ( ( ( x & 0xff00ff00u ) >> 8 ) | ( ( x & 0x00ff00ffu ) << 8 ) );
			return ( ( x >> 16 ) | ( x << 16 ) );

		}

		${e} sobolHashCombine( uint seed, ${e} v ) {

			return seed ^ ( v + ${e}( ( seed << 6 ) + ( seed >> 2 ) ) );

		}

		${e} sobolLaineKarrasPermutation( ${e} x, ${e} seed ) {

			x += seed;
			x ^= x * 0x6c50b47cu;
			x ^= x * 0xb82f1e52u;
			x ^= x * 0xc7afe638u;
			x ^= x * 0x8d22f6e6u;
			return x;

		}

		${e} nestedUniformScrambleBase2( ${e} x, ${e} seed ) {

			x = sobolLaineKarrasPermutation( x, seed );
			x = sobolReverseBits( x );
			return x;

		}
	`}function jr(a=1){let e="uint",t="float",r="",n=".r",o="1u";return a>1&&(e="uvec"+a,t="vec"+a,r=a+"",a===2?(n=".rg",o="uvec2( 1u, 2u )"):a===3?(n=".rgb",o="uvec3( 1u, 2u, 3u )"):(n="",o="uvec4( 1u, 2u, 3u, 4u )")),`

		${t} sobol${r}( int effect ) {

			uint seed = sobolGetSeed( sobolBounceIndex, uint( effect ) );
			uint index = sobolPathIndex;

			uint shuffle_seed = sobolHashCombine( seed, 0u );
			uint shuffled_index = nestedUniformScrambleBase2( sobolReverseBits( index ), shuffle_seed );
			${t} sobol_pt = sobolGetTexturePoint( shuffled_index )${n};
			${e} result = ${e}( sobol_pt * 16777216.0 );

			${e} seed2 = sobolHashCombine( seed, ${o} );
			result = nestedUniformScrambleBase2( result, seed2 );

			return SOBOL_FACTOR * ${t}( result >> 8 );

		}
	`}var $r=`

	// Utils
	const float SOBOL_FACTOR = 1.0 / 16777216.0;
	const uint SOBOL_MAX_POINTS = 256u * 256u;

	${qr(1)}
	${qr(2)}
	${qr(3)}
	${qr(4)}

	uint sobolHash( uint x ) {

		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}

`,Ri=`

	const uint SOBOL_DIRECTIONS_1[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0xa0000000u, 0xf0000000u,
		0x88000000u, 0xcc000000u, 0xaa000000u, 0xff000000u,
		0x80800000u, 0xc0c00000u, 0xa0a00000u, 0xf0f00000u,
		0x88880000u, 0xcccc0000u, 0xaaaa0000u, 0xffff0000u,
		0x80008000u, 0xc000c000u, 0xa000a000u, 0xf000f000u,
		0x88008800u, 0xcc00cc00u, 0xaa00aa00u, 0xff00ff00u,
		0x80808080u, 0xc0c0c0c0u, 0xa0a0a0a0u, 0xf0f0f0f0u,
		0x88888888u, 0xccccccccu, 0xaaaaaaaau, 0xffffffffu
	);

	const uint SOBOL_DIRECTIONS_2[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x60000000u, 0x90000000u,
		0xe8000000u, 0x5c000000u, 0x8e000000u, 0xc5000000u,
		0x68800000u, 0x9cc00000u, 0xee600000u, 0x55900000u,
		0x80680000u, 0xc09c0000u, 0x60ee0000u, 0x90550000u,
		0xe8808000u, 0x5cc0c000u, 0x8e606000u, 0xc5909000u,
		0x6868e800u, 0x9c9c5c00u, 0xeeee8e00u, 0x5555c500u,
		0x8000e880u, 0xc0005cc0u, 0x60008e60u, 0x9000c590u,
		0xe8006868u, 0x5c009c9cu, 0x8e00eeeeu, 0xc5005555u
	);

	const uint SOBOL_DIRECTIONS_3[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x20000000u, 0x50000000u,
		0xf8000000u, 0x74000000u, 0xa2000000u, 0x93000000u,
		0xd8800000u, 0x25400000u, 0x59e00000u, 0xe6d00000u,
		0x78080000u, 0xb40c0000u, 0x82020000u, 0xc3050000u,
		0x208f8000u, 0x51474000u, 0xfbea2000u, 0x75d93000u,
		0xa0858800u, 0x914e5400u, 0xdbe79e00u, 0x25db6d00u,
		0x58800080u, 0xe54000c0u, 0x79e00020u, 0xb6d00050u,
		0x800800f8u, 0xc00c0074u, 0x200200a2u, 0x50050093u
	);

	const uint SOBOL_DIRECTIONS_4[ 32 ] = uint[ 32 ](
		0x80000000u, 0x40000000u, 0x20000000u, 0xb0000000u,
		0xf8000000u, 0xdc000000u, 0x7a000000u, 0x9d000000u,
		0x5a800000u, 0x2fc00000u, 0xa1600000u, 0xf0b00000u,
		0xda880000u, 0x6fc40000u, 0x81620000u, 0x40bb0000u,
		0x22878000u, 0xb3c9c000u, 0xfb65a000u, 0xddb2d000u,
		0x78022800u, 0x9c0b3c00u, 0x5a0fb600u, 0x2d0ddb00u,
		0xa2878080u, 0xf3c9c040u, 0xdb65a020u, 0x6db2d0b0u,
		0x800228f8u, 0x400b3cdcu, 0x200fb67au, 0xb00ddb9du
	);

	uint getMaskedSobol( uint index, uint directions[ 32 ] ) {

		uint X = 0u;
		for ( int bit = 0; bit < 32; bit ++ ) {

			uint mask = ( index >> bit ) & 1u;
			X ^= mask * directions[ bit ];

		}
		return X;

	}

	vec4 generateSobolPoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			return vec4( 0.0 );

		}

		// NOTE: this sobol "direction" is also available but we can't write out 5 components
		// uint x = index & 0x00ffffffu;
		uint x = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_1 ) ) & 0x00ffffffu;
		uint y = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_2 ) ) & 0x00ffffffu;
		uint z = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_3 ) ) & 0x00ffffffu;
		uint w = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_4 ) ) & 0x00ffffffu;

		return vec4( x, y, z, w ) * SOBOL_FACTOR;

	}

`,Mi=`

	// Seeds
	uniform sampler2D sobolTexture;
	uint sobolPixelIndex = 0u;
	uint sobolPathIndex = 0u;
	uint sobolBounceIndex = 0u;

	uint sobolGetSeed( uint bounce, uint effect ) {

		return sobolHash(
			sobolHashCombine(
				sobolHashCombine(
					sobolHash( bounce ),
					sobolPixelIndex
				),
				effect
			)
		);

	}

	vec4 sobolGetTexturePoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			index = index % SOBOL_MAX_POINTS;

		}

		uvec2 dim = uvec2( textureSize( sobolTexture, 0 ).xy );
		uint y = index / dim.x;
		uint x = index - y * dim.x;
		vec2 uv = vec2( x, y ) / vec2( dim );
		return texture( sobolTexture, uv );

	}

	${jr(1)}
	${jr(2)}
	${jr(3)}
	${jr(4)}

`;var ja=class extends mt{constructor(){super({blending:Ge,uniforms:{resolution:{value:new ce}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${$r}
				${Ri}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}},Yr=class{generate(e,t=256){let r=new je(t,t,{type:pe,format:me,minFilter:ge,magFilter:ge,generateMipmaps:!1}),n=e.getRenderTarget();e.setRenderTarget(r);let o=new Oe(new ja);return o.material.resolution.set(t,t),o.render(e),e.setRenderTarget(n),o.dispose(),r}};var Xr=class extends Gt{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}};var Kr=class{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof Xr?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}};function Qr(a){let e=new Uint16Array(a.length);for(let t=0,r=a.length;t<r;++t)e[t]=Fe.toHalfFloat(a[t]);return e}function Ei(a,e,t=0,r=a.length){let n=t,o=t+r-1;for(;n<o;){let i=n+o>>1;a[i]<e?n=i+1:o=i}return n-t}function Ss(a,e,t){return .2126*a+.7152*e+.0722*t}function _s(a,e=Ae){let t=a.clone();t.source=new Do({...t.image});let{width:r,height:n,data:o}=t.image,i=o;if(t.type!==e){e===Ae?i=new Uint16Array(o.length):i=new Float32Array(o.length);let c;o instanceof Int8Array||o instanceof Int16Array||o instanceof Int32Array?c=2**(8*o.BYTES_PER_ELEMENT-1)-1:c=2**(8*o.BYTES_PER_ELEMENT)-1;for(let d=0,p=o.length;d<p;d++){let u=o[d];t.type===Ae&&(u=Fe.fromHalfFloat(o[d])),t.type!==pe&&t.type!==Ae&&(u/=c),e===Ae&&(i[d]=Fe.toHalfFloat(u))}t.image.data=i,t.type=e}if(t.flipY){let c=i;i=i.slice();for(let d=0;d<n;d++)for(let p=0;p<r;p++){let u=n-d-1,l=4*(d*r+p),s=4*(u*r+p);i[s+0]=c[l+0],i[s+1]=c[l+1],i[s+2]=c[l+2],i[s+3]=c[l+3]}t.flipY=!1,t.image.data=i}return t}var Zr=class{constructor(){let e=new Re(Qr(new Float32Array([0,0,0,0])),1,1);e.type=Ae,e.format=me,e.minFilter=xe,e.magFilter=xe,e.wrapS=ke,e.wrapT=ke,e.generateMipmaps=!1,e.needsUpdate=!0;let t=new Re(Qr(new Float32Array([0,1])),1,2);t.type=Ae,t.format=Tt,t.minFilter=xe,t.magFilter=xe,t.generateMipmaps=!1,t.needsUpdate=!0;let r=new Re(Qr(new Float32Array([0,0,1,1])),2,2);r.type=Ae,r.format=Tt,r.minFilter=xe,r.magFilter=xe,r.generateMipmaps=!1,r.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=r,this.totalSum=0}getPixelWeight(e,t,r){return Ss(e,t,r)}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){let t=_s(e);t.wrapS=ke,t.wrapT=ze;let{width:r,height:n,data:o}=t.image,i=new Float32Array(r*n),c=new Float32Array(r*n),d=new Float32Array(n),p=new Float32Array(n),u=0,l=0;for(let m=0;m<n;m++){let _=0;for(let P=0;P<r;P++){let N=m*r+P,H=Fe.fromHalfFloat(o[4*N+0]),K=Fe.fromHalfFloat(o[4*N+1]),ae=Fe.fromHalfFloat(o[4*N+2]),ie=this.getPixelWeight(H,K,ae,m,n);_+=ie,u+=ie,i[N]=ie,c[N]=_}if(_!==0)for(let P=m*r,N=m*r+r;P<N;P++)i[P]/=_,c[P]/=_;l+=_,d[m]=_,p[m]=l}if(l!==0)for(let m=0,_=d.length;m<_;m++)d[m]/=l,p[m]/=l;let s=new Uint16Array(n),b=new Uint16Array(r*n);for(let m=0;m<n;m++){let _=(m+1)/n,P=Ei(p,_);s[m]=Fe.toHalfFloat((P+.5)/n)}for(let m=0;m<n;m++)for(let _=0;_<r;_++){let P=m*r+_,N=(_+1)/r,H=Ei(c,N,m*r,r);b[P]=Fe.toHalfFloat((H+.5)/r)}this.dispose();let{marginalWeights:T,conditionalWeights:I}=this;T.image={width:n,height:1,data:s},T.needsUpdate=!0,I.image={width:r,height:n,data:b},I.needsUpdate=!0,this.totalSum=u,this.map=t,this.cdfMarginal=p,this.cdfConditional=c}};var $a=6,Rs=11,Ms=0,Es=1,Is=2,As=3,Fs=4,$e=new de,We=new de,Ii=new ve,$t=new Po,Ai=new de,Ze=new de,Cs=new de(0,1,0),Jr=class{constructor(){let e=new Re(new Float32Array(4),1,1);e.format=me,e.type=pe,e.wrapS=ze,e.wrapT=ze,e.generateMipmaps=!1,e.minFilter=ge,e.magFilter=ge,this.tex=e,this.count=0}updateFrom(e,t=[]){let r=this.tex,n=Math.max(e.length*$a,1),o=Math.ceil(Math.sqrt(n));r.image.width!==o&&(r.dispose(),r.image.data=new Float32Array(o*o*4),r.image.width=o,r.image.height=o);let i=r.image.data;for(let d=0,p=e.length;d<p;d++){let u=e[d],l=d*$a*4,s=0;for(let T=0;T<$a*4;T++)i[l+T]=0;u.getWorldPosition(We),i[l+s++]=We.x,i[l+s++]=We.y,i[l+s++]=We.z;let b=Ms;if(u.isRectAreaLight&&u.isCircular?b=Es:u.isSpotLight?b=Is:u.isDirectionalLight||u.isSunLight?b=As:u.isPointLight&&(b=Fs),i[l+s++]=b,i[l+s++]=u.color.r,i[l+s++]=u.color.g,i[l+s++]=u.color.b,i[l+s++]=u.intensity,u.getWorldQuaternion($t),u.isRectAreaLight)$e.set(u.width,0,0).applyQuaternion($t),i[l+s++]=$e.x,i[l+s++]=$e.y,i[l+s++]=$e.z,s++,We.set(0,u.height,0).applyQuaternion($t),i[l+s++]=We.x,i[l+s++]=We.y,i[l+s++]=We.z,i[l+s++]=$e.cross(We).length()*(u.isCircular?Math.PI/4:1);else if(u.isSpotLight){let T=u.radius||0;Ai.setFromMatrixPosition(u.matrixWorld),Ze.setFromMatrixPosition(u.target.matrixWorld),Ii.lookAt(Ai,Ze,Cs),$t.setFromRotationMatrix(Ii),$e.set(1,0,0).applyQuaternion($t),i[l+s++]=$e.x,i[l+s++]=$e.y,i[l+s++]=$e.z,s++,We.set(0,1,0).applyQuaternion($t),i[l+s++]=We.x,i[l+s++]=We.y,i[l+s++]=We.z,i[l+s++]=Math.PI*T*T,i[l+s++]=T,i[l+s++]=u.decay,i[l+s++]=u.distance,i[l+s++]=Math.cos(u.angle),i[l+s++]=Math.cos(u.angle*(1-u.penumbra)),i[l+s++]=u.iesMap?t.indexOf(u.iesMap):-1}else if(u.isPointLight){let T=$e.setFromMatrixPosition(u.matrixWorld);i[l+s++]=T.x,i[l+s++]=T.y,i[l+s++]=T.z,s++,s+=4,s+=1,i[l+s++]=u.decay,i[l+s++]=u.distance}else if(u.isDirectionalLight){let T=$e.setFromMatrixPosition(u.matrixWorld),I=We.setFromMatrixPosition(u.target.matrixWorld);Ze.subVectors(T,I).normalize(),i[l+s++]=Ze.x,i[l+s++]=Ze.y,i[l+s++]=Ze.z}else u.isSunLight&&(Ze.setFromMatrixPosition(u.matrixWorld).normalize(),i[l+s++]=Ze.x,i[l+s++]=Ze.y,i[l+s++]=Ze.z);i[l+Rs]=u.visibleToCameraRays?1:0}this.count=e.length;let c=jt(i.buffer);return this.hash!==c?(this.hash=c,r.needsUpdate=!0,!0):!1}};function Fi(a,e,t,r,n){if(e>r)throw new Error;let o=a.length/e,i=a.constructor.BYTES_PER_ELEMENT*8,c=1;switch(a.constructor){case Uint8Array:case Uint16Array:case Uint32Array:c=2**i-1;break;case Int8Array:case Int16Array:case Int32Array:c=2**(i-1)-1;break}for(let d=0;d<o;d++){let p=4*d,u=e*d;for(let l=0;l<r;l++)t[n+p+l]=e>=l+1?a[u+l]/c:0}}var ea=class extends Ho{constructor(){super(),this._textures=[],this.type=pe,this.format=me,this.internalFormat="RGBA32F"}updateAttribute(e,t){let r=this._textures[e];r.updateFrom(t);let n=r.image,o=this.image;if(n.width!==o.width||n.height!==o.height)throw new Error("FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.");let{width:i,height:c,data:d}=o,u=i*c*4*e,l=t.itemSize;l===3&&(l=4),Fi(r.image.data,l,d,4,u),this.dispose(),this.needsUpdate=!0}setAttributes(e){let t=e[0].count,r=e.length;for(let l=0,s=r;l<s;l++)if(e[l].count!==t)throw new Error("FloatAttributeTextureArray: All attributes must have the same item count.");let n=this._textures;for(;n.length<r;){let l=new qt;n.push(l)}for(;n.length>r;)n.pop();for(let l=0,s=r;l<s;l++)n[l].updateFrom(e[l]);let i=n[0].image,c=this.image;(i.width!==c.width||i.height!==c.height||i.depth!==r)&&(c.width=i.width,c.height=i.height,c.depth=r,c.data=new Float32Array(c.width*c.height*c.depth*4));let{data:d,width:p,height:u}=c;for(let l=0,s=r;l<s;l++){let b=n[l],I=p*u*4*l,m=e[l].itemSize;m===3&&(m=4),Fi(b.image.data,m,d,4,I)}this.dispose(),this.needsUpdate=!0}};var ta=class extends ea{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,r,n){this.setAttributes([e,t,r,n])}};function Ya(a,e){return a.uuid<e.uuid?1:a.uuid>e.uuid?-1:0}function ra(a){return`${a.source.uuid}:${a.colorSpace}`}function ks(a){let e=new Set,t=[];for(let r=0,n=a.length;r<n;r++){let o=a[r],i=ra(o);e.has(i)||(e.add(i),t.push(o))}return t}function Ci(a){let e=a.map(r=>r.iesMap||null).filter(r=>r),t=new Set(e);return Array.from(t).sort(Ya)}function ki(a){let e=new Set;for(let r=0,n=a.length;r<n;r++){let o=a[r];for(let i in o){let c=o[i];c&&c.isTexture&&e.add(c)}}let t=Array.from(e);return ks(t).sort(Ya)}function Pi(a){let e=[];return a.traverseVisible(t=>{(t.isRectAreaLight||t.isSpotLight||t.isPointLight||t.isDirectionalLight||t.isSunLight)&&e.push(t)}),e.sort(Ya)}var oa=47,Di=oa*4,Xa=class{constructor(){this._features={}}isUsed(e){return e in this._features}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}},aa=class extends Re{constructor(){super(new Float32Array(4),1,1),this.format=me,this.type=pe,this.wrapS=ze,this.wrapT=ze,this.minFilter=ge,this.magFilter=ge,this.generateMipmaps=!1,this.features=new Xa}updateFrom(e,t){function r(T,I,m=-1){if(I in T&&T[I]){let _=ra(T[I]);return l[_]}else return m}function n(T,I,m){return I in T?T[I]:m}function o(T,I,m,_){let P=T[I]&&T[I].isTexture?T[I]:null;if(P){P.matrixAutoUpdate&&P.updateMatrix();let N=P.matrix.elements,H=0;m[_+H++]=N[0],m[_+H++]=N[3],m[_+H++]=N[6],H++,m[_+H++]=N[1],m[_+H++]=N[4],m[_+H++]=N[7],H++}return 8}let i=0,c=e.length*oa,d=Math.ceil(Math.sqrt(c))||1,{image:p,features:u}=this,l={};for(let T=0,I=t.length;T<I;T++)l[ra(t[T])]=T;p.width!==d&&(this.dispose(),p.data=new Float32Array(d*d*4),p.width=d,p.height=d);let s=p.data;u.reset();for(let T=0,I=e.length;T<I;T++){let m=e[T];if(m.isFogVolumeMaterial){u.setUsed("FOG");for(let N=0;N<Di;N++)s[i+N]=0;s[i+0+0]=m.color.r,s[i+0+1]=m.color.g,s[i+0+2]=m.color.b,s[i+8+3]=n(m,"emissiveIntensity",0),s[i+12+0]=m.emissive.r,s[i+12+1]=m.emissive.g,s[i+12+2]=m.emissive.b,s[i+52+1]=m.density,s[i+52+3]=0,s[i+56+2]=4,i+=Di;continue}s[i++]=m.color.r,s[i++]=m.color.g,s[i++]=m.color.b,s[i++]=r(m,"map"),s[i++]=n(m,"metalness",0),s[i++]=r(m,"metalnessMap"),s[i++]=n(m,"roughness",0),s[i++]=r(m,"roughnessMap"),s[i++]=n(m,"ior",1.5),s[i++]=n(m,"transmission",0),s[i++]=r(m,"transmissionMap"),s[i++]=n(m,"emissiveIntensity",0),"emissive"in m?(s[i++]=m.emissive.r,s[i++]=m.emissive.g,s[i++]=m.emissive.b):(s[i++]=0,s[i++]=0,s[i++]=0),s[i++]=r(m,"emissiveMap"),s[i++]=r(m,"normalMap"),"normalScale"in m?(s[i++]=m.normalScale.x,s[i++]=m.normalScale.y):(s[i++]=1,s[i++]=1),s[i++]=n(m,"clearcoat",0),s[i++]=r(m,"clearcoatMap"),s[i++]=n(m,"clearcoatRoughness",0),s[i++]=r(m,"clearcoatRoughnessMap"),s[i++]=r(m,"clearcoatNormalMap"),"clearcoatNormalScale"in m?(s[i++]=m.clearcoatNormalScale.x,s[i++]=m.clearcoatNormalScale.y):(s[i++]=1,s[i++]=1),i++,s[i++]=n(m,"sheen",0),"sheenColor"in m?(s[i++]=m.sheenColor.r,s[i++]=m.sheenColor.g,s[i++]=m.sheenColor.b):(s[i++]=0,s[i++]=0,s[i++]=0),s[i++]=r(m,"sheenColorMap"),s[i++]=n(m,"sheenRoughness",0),s[i++]=r(m,"sheenRoughnessMap"),s[i++]=r(m,"iridescenceMap"),s[i++]=r(m,"iridescenceThicknessMap"),s[i++]=n(m,"iridescence",0),s[i++]=n(m,"iridescenceIOR",1.3);let _=n(m,"iridescenceThicknessRange",[100,400]);s[i++]=_[0],s[i++]=_[1],"specularColor"in m?(s[i++]=m.specularColor.r,s[i++]=m.specularColor.g,s[i++]=m.specularColor.b):(s[i++]=1,s[i++]=1,s[i++]=1),s[i++]=r(m,"specularColorMap"),s[i++]=n(m,"specularIntensity",1),s[i++]=r(m,"specularIntensityMap");let P=n(m,"thickness",0)===0&&n(m,"attenuationDistance",1/0)===1/0;if(s[i++]=Number(P),i++,"attenuationColor"in m?(s[i++]=m.attenuationColor.r,s[i++]=m.attenuationColor.g,s[i++]=m.attenuationColor.b):(s[i++]=1,s[i++]=1,s[i++]=1),s[i++]=n(m,"attenuationDistance",1/0),s[i++]=r(m,"alphaMap"),s[i++]=m.opacity,s[i++]=m.alphaTest,!P&&m.transmission>0)s[i++]=0;else switch(m.side){case _o:s[i++]=1;break;case Ro:s[i++]=-1;break;case Qe:s[i++]=0;break}s[i++]=Number(n(m,"matte",!1)),s[i++]=Number(n(m,"castShadow",!0)),s[i++]=Number(m.vertexColors)|Number(m.flatShading)<<1,s[i++]=Number(m.transparent),i+=o(m,"map",s,i),i+=o(m,"metalnessMap",s,i),i+=o(m,"roughnessMap",s,i),i+=o(m,"transmissionMap",s,i),i+=o(m,"emissiveMap",s,i),i+=o(m,"normalMap",s,i),i+=o(m,"clearcoatMap",s,i),i+=o(m,"clearcoatNormalMap",s,i),i+=o(m,"clearcoatRoughnessMap",s,i),i+=o(m,"sheenColorMap",s,i),i+=o(m,"sheenRoughnessMap",s,i),i+=o(m,"iridescenceMap",s,i),i+=o(m,"iridescenceThicknessMap",s,i),i+=o(m,"specularColorMap",s,i),i+=o(m,"specularIntensityMap",s,i),i+=o(m,"alphaMap",s,i)}let b=jt(s.buffer);return this.hash!==b?(this.hash=b,this.needsUpdate=!0,!0):!1}};var Hi=new Pe;function Ps(a){return a?`${a.uuid}:${a.version}`:null}function Ds(a,e){for(let t in e)t in a&&(a[t]=e[t])}var Pt=class extends Lo{constructor(e,t,r){let n={format:me,type:bt,minFilter:xe,magFilter:xe,wrapS:ke,wrapT:ke,generateMipmaps:!1,...r};super(e,t,1,n),Ds(this.texture,n),this.texture.setTextures=(...i)=>{this.setTextures(...i)},this.hashes=[null];let o=new Oe(new Ka);this.fsQuad=o}setTextures(e,t,r=this.width,n=this.height){let o=e.getRenderTarget(),i=e.toneMapping,c=e.getClearAlpha();e.getClearColor(Hi);let d=t.length||1;(r!==this.width||n!==this.height||this.depth!==d)&&(this.setSize(r,n,d),this.hashes=new Array(d).fill(null)),e.setClearColor(0,0),e.toneMapping=Eo;let p=this.fsQuad,u=this.hashes,l=!1;for(let s=0,b=d;s<b;s++){let T=t[s],I=Ps(T);T&&(u[s]!==I||T.isWebGLRenderTarget)&&(T.matrixAutoUpdate=!1,T.matrix.identity(),p.material.map=T,e.setRenderTarget(this,s),p.render(e),T.updateMatrix(),T.matrixAutoUpdate=!0,u[s]=I,l=!0)}return p.material.map=null,e.setClearColor(Hi,c),e.setRenderTarget(o),e.toneMapping=i,l}dispose(){super.dispose(),this.fsQuad.dispose()}},Ka=class extends Ue{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}constructor(){super({uniforms:{map:{value:null}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				varying vec2 vUv;
				void main() {

					gl_FragColor = texture2D( map, vUv );

				}
			`})}};function Hs(a,e=Math.random()){for(let t=a.length-1;t>0;t--){let r=Math.floor(e()*(t+1)),n=a[t];a[t]=a[r],a[r]=n}return a}var ia=class{constructor(e,t,r=Math.random){let n=e**t,o=new Uint16Array(n),i=n;for(let c=0;c<n;c++)o[c]=c;this.samples=new Float32Array(t),this.strataCount=e,this.reset=function(){for(let c=0;c<n;c++)o[c]=c;i=0},this.reshuffle=function(){i=0},this.next=function(){let{samples:c}=this;i>=o.length&&(Hs(o,r),this.reshuffle());let d=o[i++];for(let p=0;p<t;p++)c[p]=(d%e+r())/e,d=Math.floor(d/e);return c}}};var na=class{constructor(e,t,r=Math.random){let n=0;for(let d of t)n+=d;let o=new Float32Array(n),i=[],c=0;for(let d of t){let p=new ia(e,d,r);p.samples=new Float32Array(o.buffer,c,p.samples.length),c+=p.samples.length*4,i.push(p)}this.samples=o,this.strataCount=e,this.next=function(){for(let d of i)d.next();return o},this.reshuffle=function(){for(let d of i)d.reshuffle()},this.reset=function(){for(let d of i)d.reset()}}};var Qa=class{constructor(e=0){this.m=2147483648,this.a=1103515245,this.c=12345,this.seed=e}nextInt(){return this.seed=(this.a*this.seed+this.c)%this.m,this.seed}nextFloat(){return this.nextInt()/(this.m-1)}},sa=class extends Re{constructor(e=1,t=1,r=8){super(new Float32Array(1),1,1,me,pe),this.minFilter=ge,this.magFilter=ge,this.strata=r,this.sampler=null,this.generator=new Qa,this.stableNoise=!1,this.random=()=>this.stableNoise?this.generator.nextFloat():Math.random(),this.init(e,t,r)}init(e=this.image.height,t=this.image.width,r=this.strata){let{image:n}=this;if(n.width===t&&n.height===e&&this.sampler!==null)return;let o=new Array(e*t).fill(4),i=new na(r,o,this.random);n.width=t,n.height=e,n.data=i.samples,this.sampler=i,this.dispose(),this.next()}next(){this.sampler.next(),this.needsUpdate=!0}reset(){this.sampler.reset(),this.generator.seed=0}};function Li(a,e=Math.random){for(let t=a.length-1;t>0;t--){let r=~~((e()-1e-6)*t),n=a[t];a[t]=a[r],a[r]=n}}function Bi(a,e){a.fill(0);for(let t=0;t<e;t++)a[t]=1}var nr=class{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){let{score:e,binaryPattern:t}=this,r=1/0,n=-1;for(let o=0,i=t.length;o<i;o++){if(t[o]!==0)continue;let c=e[o];c<r&&(r=c,n=o)}return n}findCluster(){let{score:e,binaryPattern:t}=this,r=-1/0,n=-1;for(let o=0,i=t.length;o<i;o++){if(t[o]!==1)continue;let c=e[o];c>r&&(r=c,n=o)}return n}setSigma(e){if(e===this.sigma)return;let t=~~(Math.sqrt(20*e**2)+1),r=2*t+1,n=new Float32Array(r*r),o=e*e;for(let i=-t;i<=t;i++)for(let c=-t;c<=t;c++){let d=(t+c)*r+i+t,p=i*i+c*c;n[d]=Math.E**(-p/(2*o))}this.lookupTable=n,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){let{binaryPattern:e,score:t,size:r}=this;t.fill(0);for(let n=0,o=e.length;n<o;n++)if(e[n]===0){let i=~~(n/r),c=n-i*r;this.updateScore(c,i,1),e[n]=1}else e[n]=0}updateScore(e,t,r){let{size:n,score:o,lookupTable:i}=this,c=this.radius,d=2*c+1;for(let p=-c;p<=c;p++)for(let u=-c;u<=c;u++){let l=(c+u)*d+p+c,s=i[l],b=e+p;b=b<0?n+b:b%n;let T=t+u;T=T<0?n+T:T%n;let I=T*n+b;o[I]+=r*s}}addPointIndex(e){this.binaryPattern[e]=1;let t=this.size,r=~~(e/t),n=e-r*t;this.updateScore(n,r,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;let t=this.size,r=~~(e/t),n=e-r*t;this.updateScore(n,r,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}};var la=class{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new nr(1),this.savedSamples=new nr(1)}generate(){let{samples:e,savedSamples:t,sigma:r,majorityPointsRatio:n,size:o}=this;e.resize(o),e.setSigma(r);let i=Math.floor(o*o*n),c=e.binaryPattern;Bi(c,i),Li(c,this.random);for(let l=0,s=c.length;l<s;l++)c[l]===1&&e.addPointIndex(l);for(;;){let l=e.findCluster();e.removePointIndex(l);let s=e.findVoid();if(l===s){e.addPointIndex(l);break}e.addPointIndex(s)}let d=new Uint32Array(o*o);t.copy(e);let p;for(p=e.count-1;p>=0;){let l=e.findCluster();e.removePointIndex(l),d[l]=p,p--}let u=o*o;for(p=t.count;p<u/2;){let l=t.findVoid();t.addPointIndex(l),d[l]=p,p++}for(t.invert();p<u;){let l=t.findCluster();t.removePointIndex(l),d[l]=p,p++}return{data:d,maxValue:u}}};function Ls(a){return a>=3?4:a}function Bs(a){switch(a){case 1:return Tt;case 2:return wr;default:return me}}var ca=class extends Re{constructor(e=64,t=1){super(new Float32Array(4),1,1,me,pe),this.minFilter=ge,this.magFilter=ge,this.size=e,this.channels=t,this.update()}update(){let e=this.channels,t=this.size,r=new la;r.channels=e,r.size=t;let n=Ls(e),o=Bs(n);(this.image.width!==t||o!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*n),this.format=o,this.dispose());let i=this.image.data;for(let c=0,d=e;c<d;c++){let p=r.generate(),u=p.data,l=p.maxValue;for(let s=0,b=u.length;s<b;s++){let T=u[s]/l;i[s*n+c]=T}}this.needsUpdate=!0}};var zi=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

`;var Oi=`

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSum;

	};

`;var Ni=`

	#define RECT_AREA_LIGHT_TYPE 0
	#define CIRC_AREA_LIGHT_TYPE 1
	#define SPOT_LIGHT_TYPE 2
	#define DIR_LIGHT_TYPE 3
	#define POINT_LIGHT_TYPE 4

	struct LightsInfo {

		sampler2D tex;
		uint count;

	};

	struct Light {

		vec3 position;
		int type;

		vec3 color;
		float intensity;

		vec3 u;
		vec3 v;
		float area;

		// spot light fields
		float radius;
		float near;
		float decay;
		float distance;
		float coneCos;
		float penumbraCos;
		int iesProfile;

	};

	Light readLightInfo( sampler2D tex, uint index ) {

		uint i = index * 6u;

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );

		Light l;
		l.position = s0.rgb;
		l.type = int( round( s0.a ) );

		l.color = s1.rgb;
		l.intensity = s1.a;

		l.u = s2.rgb;
		l.v = s3.rgb;
		l.area = s3.a;

		if ( l.type == SPOT_LIGHT_TYPE || l.type == POINT_LIGHT_TYPE ) {

			vec4 s4 = texelFetch1D( tex, i + 4u );
			vec4 s5 = texelFetch1D( tex, i + 5u );
			l.radius = s4.r;
			l.decay = s4.g;
			l.distance = s4.b;
			l.coneCos = s4.a;

			l.penumbraCos = s5.r;
			l.iesProfile = int( round( s5.g ) );

		} else {

			l.radius = 0.0;
			l.decay = 0.0;
			l.distance = 0.0;

			l.coneCos = 0.0;
			l.penumbraCos = 0.0;
			l.iesProfile = - 1;

		}

		return l;

	}

`;var Wi=`

	struct Material {

		vec3 color;
		int map;

		float metalness;
		int metalnessMap;

		float roughness;
		int roughnessMap;

		float ior;
		float transmission;
		int transmissionMap;

		float emissiveIntensity;
		vec3 emissive;
		int emissiveMap;

		int normalMap;
		vec2 normalScale;

		float clearcoat;
		int clearcoatMap;
		int clearcoatNormalMap;
		vec2 clearcoatNormalScale;
		float clearcoatRoughness;
		int clearcoatRoughnessMap;

		int iridescenceMap;
		int iridescenceThicknessMap;
		float iridescence;
		float iridescenceIor;
		float iridescenceThicknessMinimum;
		float iridescenceThicknessMaximum;

		vec3 specularColor;
		int specularColorMap;

		float specularIntensity;
		int specularIntensityMap;
		bool thinFilm;

		vec3 attenuationColor;
		float attenuationDistance;

		int alphaMap;

		bool castShadow;
		float opacity;
		float alphaTest;

		float side;
		bool matte;

		float sheen;
		vec3 sheenColor;
		int sheenColorMap;
		float sheenRoughness;
		int sheenRoughnessMap;

		bool vertexColors;
		bool flatShading;
		bool transparent;
		bool fogVolume;

		mat3 mapTransform;
		mat3 metalnessMapTransform;
		mat3 roughnessMapTransform;
		mat3 transmissionMapTransform;
		mat3 emissiveMapTransform;
		mat3 normalMapTransform;
		mat3 clearcoatMapTransform;
		mat3 clearcoatNormalMapTransform;
		mat3 clearcoatRoughnessMapTransform;
		mat3 sheenColorMapTransform;
		mat3 sheenRoughnessMapTransform;
		mat3 iridescenceMapTransform;
		mat3 iridescenceThicknessMapTransform;
		mat3 specularColorMapTransform;
		mat3 specularIntensityMapTransform;
		mat3 alphaMapTransform;

	};

	mat3 readTextureTransform( sampler2D tex, uint index ) {

		mat3 textureTransform;

		vec4 row1 = texelFetch1D( tex, index );
		vec4 row2 = texelFetch1D( tex, index + 1u );

		textureTransform[0] = vec3(row1.r, row2.r, 0.0);
		textureTransform[1] = vec3(row1.g, row2.g, 0.0);
		textureTransform[2] = vec3(row1.b, row2.b, 1.0);

		return textureTransform;

	}

	Material readMaterialInfo( sampler2D tex, uint index ) {

		uint i = index * uint( MATERIAL_PIXELS );

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );
		vec4 s4 = texelFetch1D( tex, i + 4u );
		vec4 s5 = texelFetch1D( tex, i + 5u );
		vec4 s6 = texelFetch1D( tex, i + 6u );
		vec4 s7 = texelFetch1D( tex, i + 7u );
		vec4 s8 = texelFetch1D( tex, i + 8u );
		vec4 s9 = texelFetch1D( tex, i + 9u );
		vec4 s10 = texelFetch1D( tex, i + 10u );
		vec4 s11 = texelFetch1D( tex, i + 11u );
		vec4 s12 = texelFetch1D( tex, i + 12u );
		vec4 s13 = texelFetch1D( tex, i + 13u );
		vec4 s14 = texelFetch1D( tex, i + 14u );

		Material m;
		m.color = s0.rgb;
		m.map = int( round( s0.a ) );

		m.metalness = s1.r;
		m.metalnessMap = int( round( s1.g ) );
		m.roughness = s1.b;
		m.roughnessMap = int( round( s1.a ) );

		m.ior = s2.r;
		m.transmission = s2.g;
		m.transmissionMap = int( round( s2.b ) );
		m.emissiveIntensity = s2.a;

		m.emissive = s3.rgb;
		m.emissiveMap = int( round( s3.a ) );

		m.normalMap = int( round( s4.r ) );
		m.normalScale = s4.gb;

		m.clearcoat = s4.a;
		m.clearcoatMap = int( round( s5.r ) );
		m.clearcoatRoughness = s5.g;
		m.clearcoatRoughnessMap = int( round( s5.b ) );
		m.clearcoatNormalMap = int( round( s5.a ) );
		m.clearcoatNormalScale = s6.rg;

		m.sheen = s6.a;
		m.sheenColor = s7.rgb;
		m.sheenColorMap = int( round( s7.a ) );
		m.sheenRoughness = s8.r;
		m.sheenRoughnessMap = int( round( s8.g ) );

		m.iridescenceMap = int( round( s8.b ) );
		m.iridescenceThicknessMap = int( round( s8.a ) );
		m.iridescence = s9.r;
		m.iridescenceIor = s9.g;
		m.iridescenceThicknessMinimum = s9.b;
		m.iridescenceThicknessMaximum = s9.a;

		m.specularColor = s10.rgb;
		m.specularColorMap = int( round( s10.a ) );

		m.specularIntensity = s11.r;
		m.specularIntensityMap = int( round( s11.g ) );
		m.thinFilm = bool( s11.b );

		m.attenuationColor = s12.rgb;
		m.attenuationDistance = s12.a;

		m.alphaMap = int( round( s13.r ) );

		m.opacity = s13.g;
		m.alphaTest = s13.b;
		m.side = s13.a;

		m.matte = bool( s14.r );
		m.castShadow = bool( s14.g );
		m.vertexColors = bool( int( s14.b ) & 1 );
		m.flatShading = bool( int( s14.b ) & 2 );
		m.fogVolume = bool( int( s14.b ) & 4 );
		m.transparent = bool( s14.a );

		uint firstTextureTransformIdx = i + 15u;

		// mat3( 1.0 ) is an identity matrix
		m.mapTransform = m.map == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx );
		m.metalnessMapTransform = m.metalnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 2u );
		m.roughnessMapTransform = m.roughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 4u );
		m.transmissionMapTransform = m.transmissionMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 6u );
		m.emissiveMapTransform = m.emissiveMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 8u );
		m.normalMapTransform = m.normalMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 10u );
		m.clearcoatMapTransform = m.clearcoatMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 12u );
		m.clearcoatNormalMapTransform = m.clearcoatNormalMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 14u );
		m.clearcoatRoughnessMapTransform = m.clearcoatRoughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 16u );
		m.sheenColorMapTransform = m.sheenColorMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 18u );
		m.sheenRoughnessMapTransform = m.sheenRoughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 20u );
		m.iridescenceMapTransform = m.iridescenceMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 22u );
		m.iridescenceThicknessMapTransform = m.iridescenceThicknessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 24u );
		m.specularColorMapTransform = m.specularColorMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 26u );
		m.specularIntensityMapTransform = m.specularIntensityMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 28u );
		m.alphaMapTransform = m.alphaMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 30u );

		return m;

	}

`;var Gi=`

	struct SurfaceRecord {

		// surface type
		bool volumeParticle;

		// geometry
		vec3 faceNormal;
		bool frontFace;
		vec3 normal;
		mat3 normalBasis;
		mat3 normalInvBasis;

		// cached properties
		float eta;
		float f0;

		// material
		float roughness;
		float filteredRoughness;
		float metalness;
		vec3 color;
		vec3 emission;

		// transmission
		float ior;
		float transmission;
		bool thinFilm;
		vec3 attenuationColor;
		float attenuationDistance;

		// clearcoat
		vec3 clearcoatNormal;
		mat3 clearcoatBasis;
		mat3 clearcoatInvBasis;
		float clearcoat;
		float clearcoatRoughness;
		float filteredClearcoatRoughness;

		// sheen
		float sheen;
		vec3 sheenColor;
		float sheenRoughness;

		// iridescence
		float iridescence;
		float iridescenceIor;
		float iridescenceThickness;

		// specular
		vec3 specularColor;
		float specularIntensity;
	};

	struct ScatterRecord {
		float specularPdf;
		float pdf;
		vec3 direction;
		vec3 color;
	};

`;var Ui=`

	// samples the the given environment map in the given direction
	vec3 sampleEquirectColor( sampler2D envMap, vec3 direction ) {

		return texture2D( envMap, equirectDirectionToUv( direction ) ).rgb;

	}

	// gets the pdf of the given direction to sample
	float equirectDirectionPdf( vec3 direction ) {

		vec2 uv = equirectDirectionToUv( direction );
		float theta = uv.y * PI;
		float sinTheta = sin( theta );
		if ( sinTheta == 0.0 ) {

			return 0.0;

		}

		return 1.0 / ( 2.0 * PI * PI * sinTheta );

	}

	// samples the color given env map with CDF and returns the pdf of the direction
	float sampleEquirect( vec3 direction, inout vec3 color ) {

		float totalSum = envMapInfo.totalSum;
		if ( totalSum == 0.0 ) {

			color = vec3( 0.0 );
			return 1.0;

		}

		vec2 uv = equirectDirectionToUv( direction );
		color = texture2D( envMapInfo.map, uv ).rgb;

		float lum = luminance( color );
		ivec2 resolution = textureSize( envMapInfo.map, 0 );
		float pdf = lum / totalSum;

		return float( resolution.x * resolution.y ) * pdf * equirectDirectionPdf( direction );

	}

	// samples a direction of the envmap with color and retrieves pdf
	float sampleEquirectProbability( vec2 r, inout vec3 color, inout vec3 direction ) {

		// sample env map cdf
		float v = texture2D( envMapInfo.marginalWeights, vec2( r.x, 0.0 ) ).x;
		float u = texture2D( envMapInfo.conditionalWeights, vec2( r.y, v ) ).x;
		vec2 uv = vec2( u, v );

		vec3 derivedDirection = equirectUvToDirection( uv );
		direction = derivedDirection;
		color = texture2D( envMapInfo.map, uv ).rgb;

		float totalSum = envMapInfo.totalSum;
		float lum = luminance( color );
		ivec2 resolution = textureSize( envMapInfo.map, 0 );
		float pdf = lum / totalSum;

		return float( resolution.x * resolution.y ) * pdf * equirectDirectionPdf( direction );

	}
`;var Vi=`

	float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

		return smoothstep( coneCosine, penumbraCosine, angleCosine );

	}

	float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

		// based upon Frostbite 3 Moving to Physically-based Rendering
		// page 32, equation 26: E[window1]
		// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), EPSILON );

		if ( cutoffDistance > 0.0 ) {

			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

		}

		return distanceFalloff;

	}

	float getPhotometricAttenuation( sampler2DArray iesProfiles, int iesProfile, vec3 posToLight, vec3 lightDir, vec3 u, vec3 v ) {

		float cosTheta = dot( posToLight, lightDir );
		float angle = acos( cosTheta ) / PI;

		return texture2D( iesProfiles, vec3( angle, 0.0, iesProfile ) ).r;

	}

	struct LightRecord {

		float dist;
		vec3 direction;
		float pdf;
		vec3 emission;
		int type;

	};

	bool intersectLightAtIndex( sampler2D lights, vec3 rayOrigin, vec3 rayDirection, uint l, inout LightRecord lightRec ) {

		bool didHit = false;
		Light light = readLightInfo( lights, l );

		vec3 u = light.u;
		vec3 v = light.v;

		// check for backface
		vec3 normal = normalize( cross( u, v ) );
		if ( dot( normal, rayDirection ) > 0.0 ) {

			u *= 1.0 / dot( u, u );
			v *= 1.0 / dot( v, v );

			float dist;

			// MIS / light intersection is not supported for punctual lights.
			if(
				( light.type == RECT_AREA_LIGHT_TYPE && intersectsRectangle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) ) ||
				( light.type == CIRC_AREA_LIGHT_TYPE && intersectsCircle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) )
			) {

				float cosTheta = dot( rayDirection, normal );
				didHit = true;
				lightRec.dist = dist;
				lightRec.pdf = ( dist * dist ) / ( light.area * cosTheta );
				lightRec.emission = light.color * light.intensity;
				lightRec.direction = rayDirection;
				lightRec.type = light.type;

			}

		}

		return didHit;

	}

	LightRecord randomAreaLightSample( Light light, vec3 rayOrigin, vec2 ruv ) {

		vec3 randomPos;
		if( light.type == RECT_AREA_LIGHT_TYPE ) {

			// rectangular area light
			randomPos = light.position + light.u * ( ruv.x - 0.5 ) + light.v * ( ruv.y - 0.5 );

		} else if( light.type == CIRC_AREA_LIGHT_TYPE ) {

			// circular area light
			float r = 0.5 * sqrt( ruv.x );
			float theta = ruv.y * 2.0 * PI;
			float x = r * cos( theta );
			float y = r * sin( theta );

			randomPos = light.position + light.u * x + light.v * y;

		}

		vec3 toLight = randomPos - rayOrigin;
		float lightDistSq = dot( toLight, toLight );
		float dist = sqrt( lightDistSq );
		vec3 direction = toLight / dist;
		vec3 lightNormal = normalize( cross( light.u, light.v ) );

		LightRecord lightRec;
		lightRec.type = light.type;
		lightRec.emission = light.color * light.intensity;
		lightRec.dist = dist;
		lightRec.direction = direction;

		// TODO: the denominator is potentially zero
		lightRec.pdf = lightDistSq / ( light.area * dot( direction, lightNormal ) );

		return lightRec;

	}

	LightRecord randomSpotLightSample( Light light, sampler2DArray iesProfiles, vec3 rayOrigin, vec2 ruv ) {

		float radius = light.radius * sqrt( ruv.x );
		float theta = ruv.y * 2.0 * PI;
		float x = radius * cos( theta );
		float y = radius * sin( theta );

		vec3 u = light.u;
		vec3 v = light.v;
		vec3 normal = normalize( cross( u, v ) );

		float angle = acos( light.coneCos );
		float angleTan = tan( angle );
		float startDistance = light.radius / max( angleTan, EPSILON );

		vec3 randomPos = light.position - normal * startDistance + u * x + v * y;
		vec3 toLight = randomPos - rayOrigin;
		float lightDistSq = dot( toLight, toLight );
		float dist = sqrt( lightDistSq );

		vec3 direction = toLight / max( dist, EPSILON );
		float cosTheta = dot( direction, normal );

		float spotAttenuation = light.iesProfile != - 1 ?
			getPhotometricAttenuation( iesProfiles, light.iesProfile, direction, normal, u, v ) :
			getSpotAttenuation( light.coneCos, light.penumbraCos, cosTheta );

		float distanceAttenuation = getDistanceAttenuation( dist, light.distance, light.decay );
		LightRecord lightRec;
		lightRec.type = light.type;
		lightRec.dist = dist;
		lightRec.direction = direction;
		lightRec.emission = light.color * light.intensity * distanceAttenuation * spotAttenuation;
		lightRec.pdf = 1.0;

		return lightRec;

	}

	LightRecord randomLightSample( sampler2D lights, sampler2DArray iesProfiles, uint lightCount, vec3 rayOrigin, vec3 ruv ) {

		LightRecord result;

		// pick a random light
		uint l = uint( ruv.x * float( lightCount ) );
		Light light = readLightInfo( lights, l );

		if ( light.type == SPOT_LIGHT_TYPE ) {

			result = randomSpotLightSample( light, iesProfiles, rayOrigin, ruv.yz );

		} else if ( light.type == POINT_LIGHT_TYPE ) {

			vec3 lightRay = light.u - rayOrigin;
			float lightDist = length( lightRay );
			float cutoffDistance = light.distance;
			float distanceFalloff = 1.0 / max( pow( lightDist, light.decay ), 0.01 );
			if ( cutoffDistance > 0.0 ) {

				distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDist / cutoffDistance ) ) );

			}

			LightRecord rec;
			rec.direction = normalize( lightRay );
			rec.dist = length( lightRay );
			rec.pdf = 1.0;
			rec.emission = light.color * light.intensity * distanceFalloff;
			rec.type = light.type;
			result = rec;

		} else if ( light.type == DIR_LIGHT_TYPE ) {

			LightRecord rec;
			rec.dist = 1e10;
			rec.direction = light.u;
			rec.pdf = 1.0;
			rec.emission = light.color * light.intensity;
			rec.type = light.type;

			result = rec;

		} else {

			// sample the light
			result = randomAreaLightSample( light, rayOrigin, ruv.yz );

		}

		return result;

	}

`;var qi=`

	vec3 sampleHemisphere( vec3 n, vec2 uv ) {

		// https://www.rorydriscoll.com/2009/01/07/better-sampling/
		// https://graphics.pixar.com/library/OrthonormalB/paper.pdf
		float sign = n.z == 0.0 ? 1.0 : sign( n.z );
		float a = - 1.0 / ( sign + n.z );
		float b = n.x * n.y * a;
		vec3 b1 = vec3( 1.0 + sign * n.x * n.x * a, sign * b, - sign * n.x );
		vec3 b2 = vec3( b, sign + n.y * n.y * a, - n.y );

		float r = sqrt( uv.x );
		float theta = 2.0 * PI * uv.y;
		float x = r * cos( theta );
		float y = r * sin( theta );
		return x * b1 + y * b2 + sqrt( 1.0 - uv.x ) * n;

	}

	vec2 sampleTriangle( vec2 a, vec2 b, vec2 c, vec2 r ) {

		// get the edges of the triangle and the diagonal across the
		// center of the parallelogram
		vec2 e1 = a - b;
		vec2 e2 = c - b;
		vec2 diag = normalize( e1 + e2 );

		// pick the point in the parallelogram
		if ( r.x + r.y > 1.0 ) {

			r = vec2( 1.0 ) - r;

		}

		return e1 * r.x + e2 * r.y;

	}

	vec2 sampleCircle( vec2 uv ) {

		float angle = 2.0 * PI * uv.x;
		float radius = sqrt( uv.y );
		return vec2( cos( angle ), sin( angle ) ) * radius;

	}

	vec3 sampleSphere( vec2 uv ) {

		float u = ( uv.x - 0.5 ) * 2.0;
		float t = uv.y * PI * 2.0;
		float f = sqrt( 1.0 - u * u );

		return vec3( f * cos( t ), f * sin( t ), u );

	}

	vec2 sampleRegularPolygon( int sides, vec3 uvw ) {

		sides = max( sides, 3 );

		vec3 r = uvw;
		float anglePerSegment = 2.0 * PI / float( sides );
		float segment = floor( float( sides ) * r.x );

		float angle1 = anglePerSegment * segment;
		float angle2 = angle1 + anglePerSegment;
		vec2 a = vec2( sin( angle1 ), cos( angle1 ) );
		vec2 b = vec2( 0.0, 0.0 );
		vec2 c = vec2( sin( angle2 ), cos( angle2 ) );

		return sampleTriangle( a, b, c, r.yz );

	}

	// samples an aperture shape with the given number of sides. 0 means circle
	vec2 sampleAperture( int blades, vec3 uvw ) {

		return blades == 0 ?
			sampleCircle( uvw.xy ) :
			sampleRegularPolygon( blades, uvw );

	}


`;var ji=`

	bool totalInternalReflection( float cosTheta, float eta ) {

		float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		return eta * sinTheta > 1.0;

	}

	// https://google.github.io/filament/Filament.md.html#materialsystem/diffusebrdf
	float schlickFresnel( float cosine, float f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0, vec3 f90 ) {

		return f0 + ( f90 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	float dielectricFresnel( float cosThetaI, float eta ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float ni = eta;
		float nt = 1.0;

		// Check for total internal reflection
		float sinThetaISq = 1.0f - cosThetaI * cosThetaI;
		float sinThetaTSq = eta * eta * sinThetaISq;
		if( sinThetaTSq >= 1.0 ) {

			return 1.0;

		}

		float sinThetaT = sqrt( sinThetaTSq );

		float cosThetaT = sqrt( max( 0.0, 1.0f - sinThetaT * sinThetaT ) );
		float rParallel = ( ( nt * cosThetaI ) - ( ni * cosThetaT ) ) / ( ( nt * cosThetaI ) + ( ni * cosThetaT ) );
		float rPerpendicular = ( ( ni * cosThetaI ) - ( nt * cosThetaT ) ) / ( ( ni * cosThetaI ) + ( nt * cosThetaT ) );
		return ( rParallel * rParallel + rPerpendicular * rPerpendicular ) / 2.0;

	}

	// https://raytracing.github.io/books/RayTracingInOneWeekend.html#dielectrics/schlickapproximation
	float iorRatioToF0( float eta ) {

		return pow( ( 1.0 - eta ) / ( 1.0 + eta ), 2.0 );

	}

	vec3 evaluateFresnel( float cosTheta, float eta, vec3 f0, vec3 f90 ) {

		if ( totalInternalReflection( cosTheta, eta ) ) {

			return f90;

		}

		return schlickFresnel( cosTheta, f0, f90 );

	}

	// TODO: disney fresnel was removed and replaced with this fresnel function to better align with
	// the glTF but is causing blown out pixels. Should be revisited
	// float evaluateFresnelWeight( float cosTheta, float eta, float f0 ) {

	// 	if ( totalInternalReflection( cosTheta, eta ) ) {

	// 		return 1.0;

	// 	}

	// 	return schlickFresnel( cosTheta, f0 );

	// }

	// https://schuttejoe.github.io/post/disneybsdf/
	float disneyFresnel( vec3 wo, vec3 wi, vec3 wh, float f0, float eta, float metalness ) {

		float dotHV = dot( wo, wh );
		if ( totalInternalReflection( dotHV, eta ) ) {

			return 1.0;

		}

		float dotHL = dot( wi, wh );
		float dielectricFresnel = dielectricFresnel( abs( dotHV ), eta );
		float metallicFresnel = schlickFresnel( dotHL, f0 );

		return mix( dielectricFresnel, metallicFresnel, metalness );

	}

`;var $i=`

	// Fast arccos approximation used to remove banding artifacts caused by numerical errors in acos.
	// This is a cubic Lagrange interpolating polynomial for x = [-1, -1/2, 0, 1/2, 1].
	// For more information see: https://github.com/gkjohnson/three-gpu-pathtracer/pull/171#issuecomment-1152275248
	float acosApprox( float x ) {

		x = clamp( x, -1.0, 1.0 );
		return ( - 0.69813170079773212 * x * x - 0.87266462599716477 ) * x + 1.5707963267948966;

	}

	// An acos with input values bound to the range [-1, 1].
	float acosSafe( float x ) {

		return acos( clamp( x, -1.0, 1.0 ) );

	}

	float saturateCos( float val ) {

		return clamp( val, 0.001, 1.0 );

	}

	float square( float t ) {

		return t * t;

	}

	vec2 square( vec2 t ) {

		return t * t;

	}

	vec3 square( vec3 t ) {

		return t * t;

	}

	vec4 square( vec4 t ) {

		return t * t;

	}

	vec2 rotateVector( vec2 v, float t ) {

		float ac = cos( t );
		float as = sin( t );
		return vec2(
			v.x * ac - v.y * as,
			v.x * as + v.y * ac
		);

	}

	// forms a basis with the normal vector as Z
	mat3 getBasisFromNormal( vec3 normal ) {

		vec3 other;
		if ( abs( normal.x ) > 0.5 ) {

			other = vec3( 0.0, 1.0, 0.0 );

		} else {

			other = vec3( 1.0, 0.0, 0.0 );

		}

		vec3 ortho = normalize( cross( normal, other ) );
		vec3 ortho2 = normalize( cross( normal, ortho ) );
		return mat3( ortho2, ortho, normal );

	}

`;var Yi=`

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the rectangle on that same plane.
	// Plane intersection: https://lousodrome.net/blog/light/2020/07/03/intersection-of-a-ray-and-a-plane/
	bool intersectsRectangle( vec3 center, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, inout float dist ) {

		float t = dot( center - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 p = rayOrigin + rayDirection * t;
			vec3 vi = p - center;

			// check if p falls inside the rectangle
			float a1 = dot( u, vi );
			if ( abs( a1 ) <= 0.5 ) {

				float a2 = dot( v, vi );
				if ( abs( a2 ) <= 0.5 ) {

					dist = t;
					return true;

				}

			}

		}

		return false;

	}

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the circle on that same plane. See above URL for a description of the plane intersection algorithm.
	bool intersectsCircle( vec3 position, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, inout float dist ) {

		float t = dot( position - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 hit = rayOrigin + rayDirection * t;
			vec3 vi = hit - position;

			float a1 = dot( u, vi );
			float a2 = dot( v, vi );

			if( length( vec2( a1, a2 ) ) <= 0.5 ) {

				dist = t;
				return true;

			}

		}

		return false;

	}

`;var Xi=`

	// add texel fetch functions for texture arrays
	vec4 texelFetch1D( sampler2DArray tex, int layer, uint index ) {

		uint width = uint( textureSize( tex, 0 ).x );
		uvec2 uv;
		uv.x = index % width;
		uv.y = index / width;

		return texelFetch( tex, ivec3( uv, layer ), 0 );

	}

	vec4 textureSampleBarycoord( sampler2DArray tex, int layer, vec3 barycoord, uvec3 faceIndices ) {

		return
			barycoord.x * texelFetch1D( tex, layer, faceIndices.x ) +
			barycoord.y * texelFetch1D( tex, layer, faceIndices.y ) +
			barycoord.z * texelFetch1D( tex, layer, faceIndices.z );

	}

`;var ua=`

	// TODO: possibly this should be renamed something related to material or path tracing logic

	#ifndef RAY_OFFSET
	#define RAY_OFFSET 1e-4
	#endif

	// adjust the hit point by the surface normal by a factor of some offset and the
	// maximum component-wise value of the current point to accommodate floating point
	// error as values increase.
	vec3 stepRayOrigin( vec3 rayOrigin, vec3 rayDirection, vec3 offset, float dist ) {

		vec3 point = rayOrigin + rayDirection * dist;
		vec3 absPoint = abs( point );
		float maxPoint = max( absPoint.x, max( absPoint.y, absPoint.z ) );
		return point + offset * ( maxPoint + 1.0 ) * RAY_OFFSET;

	}

	// https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_volume/README.md#attenuation
	vec3 transmissionAttenuation( float dist, vec3 attColor, float attDist ) {

		vec3 ot = - log( attColor ) / attDist;
		return exp( - ot * dist );

	}

	vec3 getHalfVector( vec3 wi, vec3 wo, float eta ) {

		// get the half vector - assuming if the light incident vector is on the other side
		// of the that it's transmissive.
		vec3 h;
		if ( wi.z > 0.0 ) {

			h = normalize( wi + wo );

		} else {

			// Scale by the ior ratio to retrieve the appropriate half vector
			// From Section 2.2 on computing the transmission half vector:
			// https://blog.selfshadow.com/publications/s2015-shading-course/burley/s2015_pbs_disney_bsdf_notes.pdf
			h = normalize( wi + wo * eta );

		}

		h *= sign( h.z );
		return h;

	}

	vec3 getHalfVector( vec3 a, vec3 b ) {

		return normalize( a + b );

	}

	// The discrepancy between interpolated surface normal and geometry normal can cause issues when a ray
	// is cast that is on the top side of the geometry normal plane but below the surface normal plane. If
	// we find a ray like that we ignore it to avoid artifacts.
	// This function returns if the direction is on the same side of both planes.
	bool isDirectionValid( vec3 direction, vec3 surfaceNormal, vec3 geometryNormal ) {

		bool aboveSurfaceNormal = dot( direction, surfaceNormal ) > 0.0;
		bool aboveGeometryNormal = dot( direction, geometryNormal ) > 0.0;
		return aboveSurfaceNormal == aboveGeometryNormal;

	}

	// ray sampling x and z are swapped to align with expected background view
	vec2 equirectDirectionToUv( vec3 direction ) {

		// from Spherical.setFromCartesianCoords
		vec2 uv = vec2( atan( direction.z, direction.x ), acos( direction.y ) );
		uv /= vec2( 2.0 * PI, PI );

		// apply adjustments to get values in range [0, 1] and y right side up
		uv.x += 0.5;
		uv.y = 1.0 - uv.y;
		return uv;

	}

	vec3 equirectUvToDirection( vec2 uv ) {

		// undo above adjustments
		uv.x -= 0.5;
		uv.y = 1.0 - uv.y;

		// from Vector3.setFromSphericalCoords
		float theta = uv.x * 2.0 * PI;
		float phi = uv.y * PI;

		float sinPhi = sin( phi );

		return vec3( sinPhi * cos( theta ), cos( phi ), sinPhi * sin( theta ) );

	}

	// power heuristic for multiple importance sampling
	float misHeuristic( float a, float b ) {

		float aa = a * a;
		float bb = b * b;
		return aa / ( aa + bb );

	}

	// tentFilter from Peter Shirley's 'Realistic Ray Tracing (2nd Edition)' book, pg. 60
	// erichlof/THREE.js-PathTracing-Renderer/
	float tentFilter( float x ) {

		return x < 0.5 ? sqrt( 2.0 * x ) - 1.0 : 1.0 - sqrt( 2.0 - ( 2.0 * x ) );

	}
`;var Za=`

	// https://www.shadertoy.com/view/wltcRS
	uvec4 WHITE_NOISE_SEED;

	void rng_initialize( vec2 p, int frame ) {

		// white noise seed
		WHITE_NOISE_SEED = uvec4( p, uint( frame ), uint( p.x ) + uint( p.y ) );

	}

	// https://www.pcg-random.org/
	void pcg4d( inout uvec4 v ) {

		v = v * 1664525u + 1013904223u;
		v.x += v.y * v.w;
		v.y += v.z * v.x;
		v.z += v.x * v.y;
		v.w += v.y * v.z;
		v = v ^ ( v >> 16u );
		v.x += v.y*v.w;
		v.y += v.z*v.x;
		v.z += v.x*v.y;
		v.w += v.y*v.z;

	}

	// returns [ 0, 1 ]
	float pcgRand() {

		pcg4d( WHITE_NOISE_SEED );
		return float( WHITE_NOISE_SEED.x ) / float( 0xffffffffu );

	}

	vec2 pcgRand2() {

		pcg4d( WHITE_NOISE_SEED );
		return vec2( WHITE_NOISE_SEED.xy ) / float(0xffffffffu);

	}

	vec3 pcgRand3() {

		pcg4d( WHITE_NOISE_SEED );
		return vec3( WHITE_NOISE_SEED.xyz ) / float( 0xffffffffu );

	}

	vec4 pcgRand4() {

		pcg4d( WHITE_NOISE_SEED );
		return vec4( WHITE_NOISE_SEED ) / float( 0xffffffffu );

	}
`;var Ki=`

	uniform sampler2D stratifiedTexture;
	uniform sampler2D stratifiedOffsetTexture;

	uint sobolPixelIndex = 0u;
	uint sobolPathIndex = 0u;
	uint sobolBounceIndex = 0u;
	vec4 pixelSeed = vec4( 0 );

	vec4 rand4( int v ) {

		ivec2 uv = ivec2( v, sobolBounceIndex );
		vec4 stratifiedSample = texelFetch( stratifiedTexture, uv, 0 );
		return fract( stratifiedSample + pixelSeed.r ); // blue noise + stratified samples

	}

	vec3 rand3( int v ) {

		return rand4( v ).xyz;

	}

	vec2 rand2( int v ) {

		return rand4( v ).xy;

	}

	float rand( int v ) {

		return rand4( v ).x;

	}

	void rng_initialize( vec2 screenCoord, int frame ) {

		// tile the small noise texture across the entire screen
		ivec2 noiseSize = ivec2( textureSize( stratifiedOffsetTexture, 0 ) );
		ivec2 pixel = ivec2( screenCoord.xy ) % noiseSize;
		vec2 pixelWidth = 1.0 / vec2( noiseSize );
		vec2 uv = vec2( pixel ) * pixelWidth + pixelWidth * 0.5;

		// note that using "texelFetch" here seems to break Android for some reason
		pixelSeed = texture( stratifiedOffsetTexture, uv );

	}

`;var Qi=`

	// diffuse
	float diffuseEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float fl = schlickFresnel( wi.z, 0.0 );
		float fv = schlickFresnel( wo.z, 0.0 );

		float metalFactor = ( 1.0 - surf.metalness );
		float transFactor = ( 1.0 - surf.transmission );
		float rr = 0.5 + 2.0 * surf.roughness * fl * fl;
		float retro = rr * ( fl + fv + fl * fv * ( rr - 1.0f ) );
		float lambert = ( 1.0f - 0.5f * fl ) * ( 1.0f - 0.5f * fv );

		// TODO: subsurface approx?

		// float F = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		float F = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		color = ( 1.0 - F ) * transFactor * metalFactor * wi.z * surf.color * ( retro + lambert ) / PI;

		return wi.z / PI;

	}

	vec3 diffuseDirection( vec3 wo, SurfaceRecord surf ) {

		vec3 lightDirection = sampleSphere( rand2( 11 ) );
		lightDirection.z += 1.0;
		lightDirection = normalize( lightDirection );

		return lightDirection;

	}

	// specular
	float specularEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// if roughness is set to 0 then D === NaN which results in black pixels
		float metalness = surf.metalness;
		float roughness = surf.filteredRoughness;

		float eta = surf.eta;
		float f0 = surf.f0;

		vec3 f0Color = mix( f0 * surf.specularColor * surf.specularIntensity, surf.color, surf.metalness );
		vec3 f90Color = vec3( mix( surf.specularIntensity, 1.0, surf.metalness ) );
		vec3 F = evaluateFresnel( dot( wo, wh ), eta, f0Color, f90Color );

		vec3 iridescenceF = evalIridescence( 1.0, surf.iridescenceIor, dot( wi, wh ), surf.iridescenceThickness, f0Color );
		F = mix( F, iridescenceF,  surf.iridescence );

		// PDF
		// See 14.1.1 Microfacet BxDFs in https://www.pbr-book.org/
		float incidentTheta = acos( wo.z );
		float G = ggxShadowMaskG2( wi, wo, roughness );
		float D = ggxDistribution( wh, roughness );
		float G1 = ggxShadowMaskG1( incidentTheta, roughness );
		float ggxPdf = D * G1 * max( 0.0, abs( dot( wo, wh ) ) ) / abs ( wo.z );

		color = wi.z * F * G * D / ( 4.0 * abs( wi.z * wo.z ) );
		return ggxPdf / ( 4.0 * dot( wo, wh ) );

	}

	vec3 specularDirection( vec3 wo, SurfaceRecord surf ) {

		// sample ggx vndf distribution which gives a new normal
		float roughness = surf.filteredRoughness;
		vec3 halfVector = ggxDirection(
			wo,
			vec2( roughness ),
			rand2( 12 )
		);

		// apply to new ray by reflecting off the new normal
		return - reflect( wo, halfVector );

	}


	// transmission
	/*
	float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// See section 4.2 in https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf

		float filteredRoughness = surf.filteredRoughness;
		float eta = surf.eta;
		bool frontFace = surf.frontFace;
		bool thinFilm = surf.thinFilm;

		color = surf.transmission * surf.color;

		float denom = pow( eta * dot( wi, wh ) + dot( wo, wh ), 2.0 );
		return ggxPDF( wo, wh, filteredRoughness ) / denom;

	}

	vec3 transmissionDirection( vec3 wo, SurfaceRecord surf ) {

		float filteredRoughness = surf.filteredRoughness;
		float eta = surf.eta;
		bool frontFace = surf.frontFace;

		// sample ggx vndf distribution which gives a new normal
		vec3 halfVector = ggxDirection(
			wo,
			vec2( filteredRoughness ),
			rand2( 13 )
		);

		vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );
		if ( surf.thinFilm ) {

			lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

		}

		return normalize( lightDirection );

	}
	*/

	// TODO: This is just using a basic cosine-weighted specular distribution with an
	// incorrect PDF value at the moment. Update it to correctly use a GGX distribution
	float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		color = surf.transmission * surf.color;

		// PDF
		// float F = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		// float F = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		// if ( F >= 1.0 ) {

		// 	return 0.0;

		// }

		// return 1.0 / ( 1.0 - F );

		// reverted to previous to transmission. The above was causing black pixels
		float eta = surf.eta;
		float f0 = surf.f0;
		float cosTheta = min( wo.z, 1.0 );
		float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		float reflectance = schlickFresnel( cosTheta, f0 );
		bool cannotRefract = eta * sinTheta > 1.0;
		if ( cannotRefract ) {

			return 0.0;

		}

		return 1.0 / ( 1.0 - reflectance );

	}

	vec3 transmissionDirection( vec3 wo, SurfaceRecord surf ) {

		float roughness = surf.filteredRoughness;
		float eta = surf.eta;
		vec3 halfVector = normalize( vec3( 0.0, 0.0, 1.0 ) + sampleSphere( rand2( 13 ) ) * roughness );
		vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );

		if ( surf.thinFilm ) {

			lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

		}
		return normalize( lightDirection );

	}

	// clearcoat
	float clearcoatEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		float ior = 1.5;
		float f0 = iorRatioToF0( ior );
		bool frontFace = surf.frontFace;
		float roughness = surf.filteredClearcoatRoughness;

		float eta = frontFace ? 1.0 / ior : ior;
		float G = ggxShadowMaskG2( wi, wo, roughness );
		float D = ggxDistribution( wh, roughness );
		float F = schlickFresnel( dot( wi, wh ), f0 );

		float fClearcoat = F * D * G / ( 4.0 * abs( wi.z * wo.z ) );
		color = color * ( 1.0 - surf.clearcoat * F ) + fClearcoat * surf.clearcoat * wi.z;

		// PDF
		// See equation (27) in http://jcgt.org/published/0003/02/03/
		return ggxPDF( wo, wh, roughness ) / ( 4.0 * dot( wi, wh ) );

	}

	vec3 clearcoatDirection( vec3 wo, SurfaceRecord surf ) {

		// sample ggx vndf distribution which gives a new normal
		float roughness = surf.filteredClearcoatRoughness;
		vec3 halfVector = ggxDirection(
			wo,
			vec2( roughness ),
			rand2( 14 )
		);

		// apply to new ray by reflecting off the new normal
		return - reflect( wo, halfVector );

	}

	// sheen
	vec3 sheenColor( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf ) {

		float cosThetaO = saturateCos( wo.z );
		float cosThetaI = saturateCos( wi.z );
		float cosThetaH = wh.z;

		float D = velvetD( cosThetaH, surf.sheenRoughness );
		float G = velvetG( cosThetaO, cosThetaI, surf.sheenRoughness );

		// See equation (1) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
		vec3 color = surf.sheenColor;
		color *= D * G / ( 4.0 * abs( cosThetaO * cosThetaI ) );

		return color;

	}

	// bsdf
	void getLobeWeights(
		vec3 wo, vec3 wi, vec3 wh, vec3 clearcoatWo, SurfaceRecord surf,
		inout float diffuseWeight, inout float specularWeight, inout float transmissionWeight, inout float clearcoatWeight
	) {

		float metalness = surf.metalness;
		float transmission = surf.transmission;
		// float fEstimate = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		float fEstimate = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );

		float transSpecularProb = mix( max( 0.25, fEstimate ), 1.0, metalness );
		float diffSpecularProb = 0.5 + 0.5 * metalness;

		diffuseWeight = ( 1.0 - transmission ) * ( 1.0 - diffSpecularProb );
		specularWeight = transmission * transSpecularProb + ( 1.0 - transmission ) * diffSpecularProb;
		transmissionWeight = transmission * ( 1.0 - transSpecularProb );
		clearcoatWeight = surf.clearcoat * schlickFresnel( clearcoatWo.z, 0.04 );

		float totalWeight = diffuseWeight + specularWeight + transmissionWeight + clearcoatWeight;
		diffuseWeight /= totalWeight;
		specularWeight /= totalWeight;
		transmissionWeight /= totalWeight;
		clearcoatWeight /= totalWeight;
	}

	float bsdfEval(
		vec3 wo, vec3 clearcoatWo, vec3 wi, vec3 clearcoatWi, SurfaceRecord surf,
		float diffuseWeight, float specularWeight, float transmissionWeight, float clearcoatWeight, inout float specularPdf, inout vec3 color
	) {

		float metalness = surf.metalness;
		float transmission = surf.transmission;

		float spdf = 0.0;
		float dpdf = 0.0;
		float tpdf = 0.0;
		float cpdf = 0.0;
		color = vec3( 0.0 );

		vec3 halfVector = getHalfVector( wi, wo, surf.eta );

		// diffuse
		if ( diffuseWeight > 0.0 && wi.z > 0.0 ) {

			dpdf = diffuseEval( wo, wi, halfVector, surf, color );
			color *= 1.0 - surf.transmission;

		}

		// ggx specular
		if ( specularWeight > 0.0 && wi.z > 0.0 ) {

			vec3 outColor;
			spdf = specularEval( wo, wi, getHalfVector( wi, wo ), surf, outColor );
			color += outColor;

		}

		// transmission
		if ( transmissionWeight > 0.0 && wi.z < 0.0 ) {

			tpdf = transmissionEval( wo, wi, halfVector, surf, color );

		}

		// sheen
		color *= mix( 1.0, sheenAlbedoScaling( wo, wi, surf ), surf.sheen );
		color += sheenColor( wo, wi, halfVector, surf ) * surf.sheen;

		// clearcoat
		if ( clearcoatWi.z >= 0.0 && clearcoatWeight > 0.0 ) {

			vec3 clearcoatHalfVector = getHalfVector( clearcoatWo, clearcoatWi );
			cpdf = clearcoatEval( clearcoatWo, clearcoatWi, clearcoatHalfVector, surf, color );

		}

		float pdf =
			dpdf * diffuseWeight
			+ spdf * specularWeight
			+ tpdf * transmissionWeight
			+ cpdf * clearcoatWeight;

		// retrieve specular rays for the shadows flag
		specularPdf = spdf * specularWeight + cpdf * clearcoatWeight;

		return pdf;

	}

	float bsdfResult( vec3 worldWo, vec3 worldWi, SurfaceRecord surf, inout vec3 color ) {

		if ( surf.volumeParticle ) {

			color = surf.color / ( 4.0 * PI );
			return 1.0 / ( 4.0 * PI );

		}

		vec3 wo = normalize( surf.normalInvBasis * worldWo );
		vec3 wi = normalize( surf.normalInvBasis * worldWi );

		vec3 clearcoatWo = normalize( surf.clearcoatInvBasis * worldWo );
		vec3 clearcoatWi = normalize( surf.clearcoatInvBasis * worldWi );

		vec3 wh = getHalfVector( wo, wi, surf.eta );
		float diffuseWeight;
		float specularWeight;
		float transmissionWeight;
		float clearcoatWeight;
		getLobeWeights( wo, wi, wh, clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

		float specularPdf;
		return bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, specularPdf, color );

	}

	ScatterRecord bsdfSample( vec3 worldWo, SurfaceRecord surf ) {

		if ( surf.volumeParticle ) {

			ScatterRecord sampleRec;
			sampleRec.specularPdf = 0.0;
			sampleRec.pdf = 1.0 / ( 4.0 * PI );
			sampleRec.direction = sampleSphere( rand2( 16 ) );
			sampleRec.color = surf.color / ( 4.0 * PI );
			return sampleRec;

		}

		vec3 wo = normalize( surf.normalInvBasis * worldWo );
		vec3 clearcoatWo = normalize( surf.clearcoatInvBasis * worldWo );
		mat3 normalBasis = surf.normalBasis;
		mat3 invBasis = surf.normalInvBasis;
		mat3 clearcoatNormalBasis = surf.clearcoatBasis;
		mat3 clearcoatInvBasis = surf.clearcoatInvBasis;

		float diffuseWeight;
		float specularWeight;
		float transmissionWeight;
		float clearcoatWeight;
		// using normal and basically-reflected ray since we don't have proper half vector here
		getLobeWeights( wo, wo, vec3( 0, 0, 1 ), clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

		float pdf[4];
		pdf[0] = diffuseWeight;
		pdf[1] = specularWeight;
		pdf[2] = transmissionWeight;
		pdf[3] = clearcoatWeight;

		float cdf[4];
		cdf[0] = pdf[0];
		cdf[1] = pdf[1] + cdf[0];
		cdf[2] = pdf[2] + cdf[1];
		cdf[3] = pdf[3] + cdf[2];

		if( cdf[3] != 0.0 ) {

			float invMaxCdf = 1.0 / cdf[3];
			cdf[0] *= invMaxCdf;
			cdf[1] *= invMaxCdf;
			cdf[2] *= invMaxCdf;
			cdf[3] *= invMaxCdf;

		} else {

			cdf[0] = 1.0;
			cdf[1] = 0.0;
			cdf[2] = 0.0;
			cdf[3] = 0.0;

		}

		vec3 wi;
		vec3 clearcoatWi;

		float r = rand( 15 );
		if ( r <= cdf[0] ) { // diffuse

			wi = diffuseDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[1] ) { // specular

			wi = specularDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[2] ) { // transmission / refraction

			wi = transmissionDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[3] ) { // clearcoat

			clearcoatWi = clearcoatDirection( clearcoatWo, surf );
			wi = normalize( invBasis * normalize( clearcoatNormalBasis * clearcoatWi ) );

		}

		ScatterRecord result;
		result.pdf = bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, result.specularPdf, result.color );
		result.direction = normalize( surf.normalBasis * wi );

		return result;

	}

`;var Zi=`

	// returns the hit distance given the material density
	float intersectFogVolume( Material material, float u ) {

		// https://raytracing.github.io/books/RayTracingTheNextWeek.html#volumes/constantdensitymediums
		return material.opacity == 0.0 ? INFINITY : ( - 1.0 / material.opacity ) * log( u );

	}

	ScatterRecord sampleFogVolume( SurfaceRecord surf, vec2 uv ) {

		ScatterRecord sampleRec;
		sampleRec.specularPdf = 0.0;
		sampleRec.pdf = 1.0 / ( 2.0 * PI );
		sampleRec.direction = sampleSphere( uv );
		sampleRec.color = surf.color;
		return sampleRec;

	}

`;var Ji=`

	// The GGX functions provide sampling and distribution information for normals as output so
	// in order to get probability of scatter direction the half vector must be computed and provided.
	// [0] https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf
	// [1] https://hal.archives-ouvertes.fr/hal-01509746/document
	// [2] http://jcgt.org/published/0007/04/01/
	// [4] http://jcgt.org/published/0003/02/03/

	// trowbridge-reitz === GGX === GTR

	vec3 ggxDirection( vec3 incidentDir, vec2 roughness, vec2 uv ) {

		// TODO: try GGXVNDF implementation from reference [2], here. Needs to update ggxDistribution
		// function below, as well

		// Implementation from reference [1]
		// stretch view
		vec3 V = normalize( vec3( roughness * incidentDir.xy, incidentDir.z ) );

		// orthonormal basis
		vec3 T1 = ( V.z < 0.9999 ) ? normalize( cross( V, vec3( 0.0, 0.0, 1.0 ) ) ) : vec3( 1.0, 0.0, 0.0 );
		vec3 T2 = cross( T1, V );

		// sample point with polar coordinates (r, phi)
		float a = 1.0 / ( 1.0 + V.z );
		float r = sqrt( uv.x );
		float phi = ( uv.y < a ) ? uv.y / a * PI : PI + ( uv.y - a ) / ( 1.0 - a ) * PI;
		float P1 = r * cos( phi );
		float P2 = r * sin( phi ) * ( ( uv.y < a ) ? 1.0 : V.z );

		// compute normal
		vec3 N = P1 * T1 + P2 * T2 + V * sqrt( max( 0.0, 1.0 - P1 * P1 - P2 * P2 ) );

		// unstretch
		N = normalize( vec3( roughness * N.xy, max( 0.0, N.z ) ) );

		return N;

	}

	// Below are PDF and related functions for use in a Monte Carlo path tracer
	// as specified in Appendix B of the following paper
	// See equation (34) from reference [0]
	float ggxLamda( float theta, float roughness ) {

		float tanTheta = tan( theta );
		float tanTheta2 = tanTheta * tanTheta;
		float alpha2 = roughness * roughness;

		float numerator = - 1.0 + sqrt( 1.0 + alpha2 * tanTheta2 );
		return numerator / 2.0;

	}

	// See equation (34) from reference [0]
	float ggxShadowMaskG1( float theta, float roughness ) {

		return 1.0 / ( 1.0 + ggxLamda( theta, roughness ) );

	}

	// See equation (125) from reference [4]
	float ggxShadowMaskG2( vec3 wi, vec3 wo, float roughness ) {

		float incidentTheta = acos( wi.z );
		float scatterTheta = acos( wo.z );
		return 1.0 / ( 1.0 + ggxLamda( incidentTheta, roughness ) + ggxLamda( scatterTheta, roughness ) );

	}

	// See equation (33) from reference [0]
	float ggxDistribution( vec3 halfVector, float roughness ) {

		float a2 = roughness * roughness;
		a2 = max( EPSILON, a2 );
		float cosTheta = halfVector.z;
		float cosTheta4 = pow( cosTheta, 4.0 );

		if ( cosTheta == 0.0 ) return 0.0;

		float theta = acosSafe( halfVector.z );
		float tanTheta = tan( theta );
		float tanTheta2 = pow( tanTheta, 2.0 );

		float denom = PI * cosTheta4 * pow( a2 + tanTheta2, 2.0 );
		return ( a2 / denom );

	}

	// See equation (3) from reference [2]
	float ggxPDF( vec3 wi, vec3 halfVector, float roughness ) {

		float incidentTheta = acos( wi.z );
		float D = ggxDistribution( halfVector, roughness );
		float G1 = ggxShadowMaskG1( incidentTheta, roughness );

		return D * G1 * max( 0.0, dot( wi, halfVector ) ) / wi.z;

	}

`;var en=`

	// XYZ to sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	vec3 fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 iorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return square( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float iorToFresnel0( float transmittedIor, float incidentIor ) {

		return square( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ) );

	}

	// Fresnel equations for dielectric/dielectric interfaces. See https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	vec3 evalSensitivity( float OPD, vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;

		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - square( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * square( phase ) );
		xyz /= 1.0685e-7;

		vec3 srgb = XYZ_TO_REC709 * xyz;
		return srgb;

	}

	// See Section 4. Analytic Spectral Integration, A Practical Extension to Microfacet Theory for the Modeling of Varying Iridescence, https://hal.archives-ouvertes.fr/hal-01518344/document
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

		vec3 I;

		// Force iridescenceIor -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIor = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );

		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = square( outsideIOR / iridescenceIor ) * ( 1.0 - square( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = iorToFresnel0( iridescenceIor, outsideIOR );
		float R12 = schlickFresnel( cosTheta1, R0 );
		float R21 = R12;
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIor < outsideIOR ) {

			phi12 = PI;

		}

		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = iorToFresnel0( baseIOR, iridescenceIor );
		vec3 R23 = schlickFresnel( cosTheta2, R1 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[0] < iridescenceIor ) {

			phi23[ 0 ] = PI;

		}

		if ( baseIOR[1] < iridescenceIor ) {

			phi23[ 1 ] = PI;

		}

		if ( baseIOR[2] < iridescenceIor ) {

			phi23[ 2 ] = PI;

		}

		// Phase shift
		float OPD = 2.0 * iridescenceIor * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = square( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

`;var tn=`

	// See equation (2) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetD( float cosThetaH, float roughness ) {

		float alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		float invAlpha = 1.0 / alpha;

		float sqrCosThetaH = cosThetaH * cosThetaH;
		float sinThetaH = max( 1.0 - sqrCosThetaH, 0.001 );

		return ( 2.0 + invAlpha ) * pow( sinThetaH, 0.5 * invAlpha ) / ( 2.0 * PI );

	}

	float velvetParamsInterpolate( int i, float oneMinusAlphaSquared ) {

		const float p0[5] = float[5]( 25.3245, 3.32435, 0.16801, -1.27393, -4.85967 );
		const float p1[5] = float[5]( 21.5473, 3.82987, 0.19823, -1.97760, -4.32054 );

		return mix( p1[i], p0[i], oneMinusAlphaSquared );

	}

	float velvetL( float x, float alpha ) {

		float oneMinusAlpha = 1.0 - alpha;
		float oneMinusAlphaSquared = oneMinusAlpha * oneMinusAlpha;

		float a = velvetParamsInterpolate( 0, oneMinusAlphaSquared );
		float b = velvetParamsInterpolate( 1, oneMinusAlphaSquared );
		float c = velvetParamsInterpolate( 2, oneMinusAlphaSquared );
		float d = velvetParamsInterpolate( 3, oneMinusAlphaSquared );
		float e = velvetParamsInterpolate( 4, oneMinusAlphaSquared );

		return a / ( 1.0 + b * pow( abs( x ), c ) ) + d * x + e;

	}

	// See equation (3) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetLambda( float cosTheta, float alpha ) {

		return abs( cosTheta ) < 0.5 ? exp( velvetL( cosTheta, alpha ) ) : exp( 2.0 * velvetL( 0.5, alpha ) - velvetL( 1.0 - cosTheta, alpha ) );

	}

	// See Section 3, Shadowing Term, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetG( float cosThetaO, float cosThetaI, float roughness ) {

		float alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		return 1.0 / ( 1.0 + velvetLambda( cosThetaO, alpha ) + velvetLambda( cosThetaI, alpha ) );

	}

	float directionalAlbedoSheen( float cosTheta, float alpha ) {

		cosTheta = saturate( cosTheta );

		float c = 1.0 - cosTheta;
		float c3 = c * c * c;

		return 0.65584461 * c3 + 1.0 / ( 4.16526551 + exp( -7.97291361 * sqrt( alpha ) + 6.33516894 ) );

	}

	float sheenAlbedoScaling( vec3 wo, vec3 wi, SurfaceRecord surf ) {

		float alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );
		float eWi = directionalAlbedoSheen( saturateCos( wi.z ), alpha );

		return min( 1.0 - maxSheenColor * eWo, 1.0 - maxSheenColor * eWi );

	}

	// See Section 5, Layering, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float sheenAlbedoScaling( vec3 wo, SurfaceRecord surf ) {

		float alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );

		return 1.0 - maxSheenColor * eWo;

	}

`;var rn=`

#ifndef FOG_CHECK_ITERATIONS
#define FOG_CHECK_ITERATIONS 30
#endif

// returns whether the given material is a fog material or not
bool isMaterialFogVolume( sampler2D materials, uint materialIndex ) {

	uint i = materialIndex * uint( MATERIAL_PIXELS );
	vec4 s14 = texelFetch1D( materials, i + 14u );
	return bool( int( s14.b ) & 4 );

}

// returns true if we're within the first fog volume we hit
bool bvhIntersectFogVolumeHit(
	vec3 rayOrigin, vec3 rayDirection,
	usampler2D materialIndexAttribute, sampler2D materials,
	inout Material material
) {

	material.fogVolume = false;

	for ( int i = 0; i < FOG_CHECK_ITERATIONS; i ++ ) {

		// find nearest hit
		uvec4 faceIndices = uvec4( 0u );
		vec3 faceNormal = vec3( 0.0, 0.0, 1.0 );
		vec3 barycoord = vec3( 0.0 );
		float side = 1.0;
		float dist = 0.0;
		bool hit = bvhIntersectFirstHit( bvh, rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist );
		if ( hit ) {

			// if it's a fog volume return whether we hit the front or back face
			uint materialIndex = uTexelFetch1D( materialIndexAttribute, faceIndices.x ).r;
			if ( isMaterialFogVolume( materials, materialIndex ) ) {

				material = readMaterialInfo( materials, materialIndex );
				return side == - 1.0;

			} else {

				// move the ray forward
				rayOrigin = stepRayOrigin( rayOrigin, rayDirection, - faceNormal, dist );

			}

		} else {

			return false;

		}

	}

	return false;

}

`;var an=`

	// step through multiple surface hits and accumulate color attenuation based on transmissive surfaces
	// returns true if a solid surface was hit
	bool attenuateHit(
		RenderState state,
		Ray ray, float rayDist,
		out vec3 color
	) {

		// store the original bounce index so we can reset it after
		uint originalBounceIndex = sobolBounceIndex;

		int traversals = state.traversals;
		int transmissiveTraversals = state.transmissiveTraversals;
		bool isShadowRay = state.isShadowRay;
		Material fogMaterial = state.fogMaterial;

		vec3 startPoint = ray.origin;

		// hit results
		SurfaceHit surfaceHit;

		color = vec3( 1.0 );

		bool result = true;
		for ( int i = 0; i < traversals; i ++ ) {

			sobolBounceIndex ++;

			int hitType = traceScene( ray, fogMaterial, surfaceHit );

			if ( hitType == FOG_HIT ) {

				result = true;
				break;

			} else if ( hitType == SURFACE_HIT ) {

				float totalDist = distance( startPoint, ray.origin + ray.direction * surfaceHit.dist );
				if ( totalDist > rayDist ) {

					result = false;
					break;

				}

				// TODO: attenuate the contribution based on the PDF of the resulting ray including refraction values
				// Should be able to work using the material BSDF functions which will take into account specularity, etc.
				// TODO: should we account for emissive surfaces here?

				uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;
				Material material = readMaterialInfo( materials, materialIndex );

				// adjust the ray to the new surface
				bool isEntering = surfaceHit.side == 1.0;
				ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );

				#if FEATURE_FOG

				if ( material.fogVolume ) {

					fogMaterial = material;
					fogMaterial.fogVolume = surfaceHit.side == 1.0;
					i -= sign( transmissiveTraversals );
					transmissiveTraversals --;
					continue;

				}

				#endif

				if ( ! material.castShadow && isShadowRay ) {

					continue;

				}

				vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, surfaceHit.barycoord, surfaceHit.faceIndices.xyz ).xy;
				vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, surfaceHit.barycoord, surfaceHit.faceIndices.xyz );

				// albedo
				vec4 albedo = vec4( material.color, material.opacity );
				if ( material.map != - 1 ) {

					vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
					albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

				}

				if ( material.vertexColors ) {

					albedo *= vertexColor;

				}

				// alphaMap
				if ( material.alphaMap != - 1 ) {

					vec3 uvPrime = material.alphaMapTransform * vec3( uv, 1 );
					albedo.a *= texture2D( textures, vec3( uvPrime.xy, material.alphaMap ) ).x;

				}

				// transmission
				float transmission = material.transmission;
				if ( material.transmissionMap != - 1 ) {

					vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
					transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

				}

				// metalness
				float metalness = material.metalness;
				if ( material.metalnessMap != - 1 ) {

					vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
					metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

				}

				float alphaTest = material.alphaTest;
				bool useAlphaTest = alphaTest != 0.0;
				float transmissionFactor = ( 1.0 - metalness ) * transmission;
				if (
					transmissionFactor < rand( 9 ) && ! (
						// material sidedness
						material.side != 0.0 && surfaceHit.side == material.side

						// alpha test
						|| useAlphaTest && albedo.a < alphaTest

						// opacity
						|| material.transparent && ! useAlphaTest && albedo.a < rand( 10 )
					)
				) {

					result = true;
					break;

				}

				if ( surfaceHit.side == 1.0 && isEntering ) {

					// only attenuate by surface color on the way in
					color *= mix( vec3( 1.0 ), albedo.rgb, transmissionFactor );

				} else if ( surfaceHit.side == - 1.0 ) {

					// attenuate by medium once we hit the opposite side of the model
					color *= transmissionAttenuation( surfaceHit.dist, material.attenuationColor, material.attenuationDistance );

				}

				bool isTransmissiveRay = dot( ray.direction, surfaceHit.faceNormal * surfaceHit.side ) < 0.0;
				if ( ( isTransmissiveRay || isEntering ) && transmissiveTraversals > 0 ) {

					i -= sign( transmissiveTraversals );
					transmissiveTraversals --;

				}

			} else {

				result = false;
				break;

			}

		}

		// reset the bounce index
		sobolBounceIndex = originalBounceIndex;
		return result;

	}

`;var on=`

	vec3 ndcToRayOrigin( vec2 coord ) {

		vec4 rayOrigin4 = cameraWorldMatrix * invProjectionMatrix * vec4( coord, - 1.0, 1.0 );
		return rayOrigin4.xyz / rayOrigin4.w;
	}

	Ray getCameraRay() {

		vec2 ssd = vec2( 1.0 ) / resolution;

		// Jitter the camera ray by finding a uv coordinate at a random sample
		// around this pixel's UV coordinate for AA
		vec2 ruv = rand2( 0 );
		vec2 jitteredUv = vUv + vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );
		Ray ray;

		#if CAMERA_TYPE == 2

			// Equirectangular projection
			vec4 rayDirection4 = vec4( equirectUvToDirection( jitteredUv ), 0.0 );
			vec4 rayOrigin4 = vec4( 0.0, 0.0, 0.0, 1.0 );

			rayDirection4 = cameraWorldMatrix * rayDirection4;
			rayOrigin4 = cameraWorldMatrix * rayOrigin4;

			ray.direction = normalize( rayDirection4.xyz );
			ray.origin = rayOrigin4.xyz / rayOrigin4.w;

		#else

			// get [- 1, 1] normalized device coordinates
			vec2 ndc = 2.0 * jitteredUv - vec2( 1.0 );
			ray.origin = ndcToRayOrigin( ndc );

			#if CAMERA_TYPE == 1

				// Orthographic projection
				ray.direction = ( cameraWorldMatrix * vec4( 0.0, 0.0, - 1.0, 0.0 ) ).xyz;
				ray.direction = normalize( ray.direction );

			#else

				// Perspective projection
				ray.direction = normalize( mat3( cameraWorldMatrix ) * ( invProjectionMatrix * vec4( ndc, 0.0, 1.0 ) ).xyz );

			#endif

		#endif

		#if FEATURE_DOF
		{

			// depth of field
			vec3 focalPoint = ray.origin + normalize( ray.direction ) * physicalCamera.focusDistance;

			// get the aperture sample
			// if blades === 0 then we assume a circle
			vec3 shapeUVW= rand3( 1 );
			int blades = physicalCamera.apertureBlades;
			float anamorphicRatio = physicalCamera.anamorphicRatio;
			vec2 apertureSample = sampleAperture( blades, shapeUVW );
			apertureSample *= physicalCamera.bokehSize * 0.5 * 1e-3;

			// rotate the aperture shape
			apertureSample =
				rotateVector( apertureSample, physicalCamera.apertureRotation ) *
				saturate( vec2( anamorphicRatio, 1.0 / anamorphicRatio ) );

			// create the new ray
			ray.origin += ( cameraWorldMatrix * vec4( apertureSample, 0.0, 0.0 ) ).xyz;
			ray.direction = focalPoint - ray.origin;

		}
		#endif

		ray.direction = normalize( ray.direction );

		return ray;

	}

`;var nn=`

	vec3 directLightContribution( vec3 worldWo, SurfaceRecord surf, RenderState state, vec3 rayOrigin ) {

		vec3 result = vec3( 0.0 );

		// uniformly pick a light or environment map
		if( lightsDenom != 0.0 && rand( 5 ) < float( lights.count ) / lightsDenom ) {

			// sample a light or environment
			LightRecord lightRec = randomLightSample( lights.tex, iesProfiles, lights.count, rayOrigin, rand3( 6 ) );

			bool isSampleBelowSurface = ! surf.volumeParticle && dot( surf.faceNormal, lightRec.direction ) < 0.0;
			if ( isSampleBelowSurface ) {

				lightRec.pdf = 0.0;

			}

			// check if a ray could even reach the light area
			Ray lightRay;
			lightRay.origin = rayOrigin;
			lightRay.direction = lightRec.direction;
			vec3 attenuatedColor;
			if (
				lightRec.pdf > 0.0 &&
				isDirectionValid( lightRec.direction, surf.normal, surf.faceNormal ) &&
				! attenuateHit( state, lightRay, lightRec.dist, attenuatedColor )
			) {

				// get the material pdf
				vec3 sampleColor;
				float lightMaterialPdf = bsdfResult( worldWo, lightRec.direction, surf, sampleColor );
				bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
				if ( lightMaterialPdf > 0.0 && isValidSampleColor ) {

					// weight the direct light contribution
					float lightPdf = lightRec.pdf / lightsDenom;
					float misWeight = lightRec.type == SPOT_LIGHT_TYPE || lightRec.type == DIR_LIGHT_TYPE || lightRec.type == POINT_LIGHT_TYPE ? 1.0 : misHeuristic( lightPdf, lightMaterialPdf );
					result = attenuatedColor * lightRec.emission * state.throughputColor * sampleColor * misWeight / lightPdf;

				}

			}

		} else if ( envMapInfo.totalSum != 0.0 && environmentIntensity != 0.0 ) {

			// find a sample in the environment map to include in the contribution
			vec3 envColor, envDirection;
			float envPdf = sampleEquirectProbability( rand2( 7 ), envColor, envDirection );
			envDirection = invEnvRotation3x3 * envDirection;

			// this env sampling is not set up for transmissive sampling and yields overly bright
			// results so we ignore the sample in this case.
			// TODO: this should be improved but how? The env samples could traverse a few layers?
			bool isSampleBelowSurface = ! surf.volumeParticle && dot( surf.faceNormal, envDirection ) < 0.0;
			if ( isSampleBelowSurface ) {

				envPdf = 0.0;

			}

			// check if a ray could even reach the surface
			Ray envRay;
			envRay.origin = rayOrigin;
			envRay.direction = envDirection;
			vec3 attenuatedColor;
			if (
				envPdf > 0.0 &&
				isDirectionValid( envDirection, surf.normal, surf.faceNormal ) &&
				! attenuateHit( state, envRay, INFINITY, attenuatedColor )
			) {

				// get the material pdf
				vec3 sampleColor;
				float envMaterialPdf = bsdfResult( worldWo, envDirection, surf, sampleColor );
				bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
				if ( envMaterialPdf > 0.0 && isValidSampleColor ) {

					// weight the direct light contribution
					envPdf /= lightsDenom;
					float misWeight = misHeuristic( envPdf, envMaterialPdf );
					result = attenuatedColor * environmentIntensity * envColor * state.throughputColor * sampleColor * misWeight / envPdf;

				}

			}

		}

		// Function changed to have a single return statement to potentially help with crashes on Mac OS.
		// See issue #470
		return result;

	}

`;var sn=`

	#define SKIP_SURFACE 0
	#define HIT_SURFACE 1
	int getSurfaceRecord(
		Material material, SurfaceHit surfaceHit, sampler2DArray attributesArray,
		float accumulatedRoughness,
		inout SurfaceRecord surf
	) {

		if ( material.fogVolume ) {

			vec3 normal = vec3( 0, 0, 1 );

			SurfaceRecord fogSurface;
			fogSurface.volumeParticle = true;
			fogSurface.color = material.color;
			fogSurface.emission = material.emissiveIntensity * material.emissive;
			fogSurface.normal = normal;
			fogSurface.faceNormal = normal;
			fogSurface.clearcoatNormal = normal;

			surf = fogSurface;
			return HIT_SURFACE;

		}

		// uv coord for textures
		vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, surfaceHit.barycoord, surfaceHit.faceIndices.xyz ).xy;
		vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, surfaceHit.barycoord, surfaceHit.faceIndices.xyz );

		// albedo
		vec4 albedo = vec4( material.color, material.opacity );
		if ( material.map != - 1 ) {

			vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
			albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

		}

		if ( material.vertexColors ) {

			albedo *= vertexColor;

		}

		// alphaMap
		if ( material.alphaMap != - 1 ) {

			vec3 uvPrime = material.alphaMapTransform * vec3( uv, 1 );
			albedo.a *= texture2D( textures, vec3( uvPrime.xy, material.alphaMap ) ).x;

		}

		// possibly skip this sample if it's transparent, alpha test is enabled, or we hit the wrong material side
		// and it's single sided.
		// - alpha test is disabled when it === 0
		// - the material sidedness test is complicated because we want light to pass through the back side but still
		// be able to see the front side. This boolean checks if the side we hit is the front side on the first ray
		// and we're rendering the other then we skip it. Do the opposite on subsequent bounces to get incoming light.
		float alphaTest = material.alphaTest;
		bool useAlphaTest = alphaTest != 0.0;
		if (
			// material sidedness
			material.side != 0.0 && surfaceHit.side != material.side

			// alpha test
			|| useAlphaTest && albedo.a < alphaTest

			// opacity
			|| material.transparent && ! useAlphaTest && albedo.a < rand( 3 )
		) {

			return SKIP_SURFACE;

		}

		// fetch the interpolated smooth normal
		vec3 normal = normalize( textureSampleBarycoord(
			attributesArray,
			ATTR_NORMAL,
			surfaceHit.barycoord,
			surfaceHit.faceIndices.xyz
		).xyz );

		// roughness
		float roughness = material.roughness;
		if ( material.roughnessMap != - 1 ) {

			vec3 uvPrime = material.roughnessMapTransform * vec3( uv, 1 );
			roughness *= texture2D( textures, vec3( uvPrime.xy, material.roughnessMap ) ).g;

		}

		// metalness
		float metalness = material.metalness;
		if ( material.metalnessMap != - 1 ) {

			vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
			metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

		}

		// emission
		vec3 emission = material.emissiveIntensity * material.emissive;
		if ( material.emissiveMap != - 1 ) {

			vec3 uvPrime = material.emissiveMapTransform * vec3( uv, 1 );
			emission *= texture2D( textures, vec3( uvPrime.xy, material.emissiveMap ) ).xyz;

		}

		// transmission
		float transmission = material.transmission;
		if ( material.transmissionMap != - 1 ) {

			vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
			transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

		}

		// normal
		if ( material.flatShading ) {

			// if we're rendering a flat shaded object then use the face normals - the face normal
			// is provided based on the side the ray hits the mesh so flip it to align with the
			// interpolated vertex normals.
			normal = surfaceHit.faceNormal * surfaceHit.side;

		}

		vec3 baseNormal = normal;
		if ( material.normalMap != - 1 ) {

			vec4 tangentSample = textureSampleBarycoord(
				attributesArray,
				ATTR_TANGENT,
				surfaceHit.barycoord,
				surfaceHit.faceIndices.xyz
			);

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( tangentSample.xyz ) > 0.0 ) {

				vec3 tangent = normalize( tangentSample.xyz );
				vec3 bitangent = normalize( cross( normal, tangent ) * tangentSample.w );
				mat3 vTBN = mat3( tangent, bitangent, normal );

				vec3 uvPrime = material.normalMapTransform * vec3( uv, 1 );
				vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.normalMap ) ).xyz * 2.0 - 1.0;
				texNormal.xy *= material.normalScale;
				normal = vTBN * texNormal;

			}

		}

		normal *= surfaceHit.side;

		// clearcoat
		float clearcoat = material.clearcoat;
		if ( material.clearcoatMap != - 1 ) {

			vec3 uvPrime = material.clearcoatMapTransform * vec3( uv, 1 );
			clearcoat *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatMap ) ).r;

		}

		// clearcoatRoughness
		float clearcoatRoughness = material.clearcoatRoughness;
		if ( material.clearcoatRoughnessMap != - 1 ) {

			vec3 uvPrime = material.clearcoatRoughnessMapTransform * vec3( uv, 1 );
			clearcoatRoughness *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatRoughnessMap ) ).g;

		}

		// clearcoatNormal
		vec3 clearcoatNormal = baseNormal;
		if ( material.clearcoatNormalMap != - 1 ) {

			vec4 tangentSample = textureSampleBarycoord(
				attributesArray,
				ATTR_TANGENT,
				surfaceHit.barycoord,
				surfaceHit.faceIndices.xyz
			);

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( tangentSample.xyz ) > 0.0 ) {

				vec3 tangent = normalize( tangentSample.xyz );
				vec3 bitangent = normalize( cross( clearcoatNormal, tangent ) * tangentSample.w );
				mat3 vTBN = mat3( tangent, bitangent, clearcoatNormal );

				vec3 uvPrime = material.clearcoatNormalMapTransform * vec3( uv, 1 );
				vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.clearcoatNormalMap ) ).xyz * 2.0 - 1.0;
				texNormal.xy *= material.clearcoatNormalScale;
				clearcoatNormal = vTBN * texNormal;

			}

		}

		clearcoatNormal *= surfaceHit.side;

		// sheenColor
		vec3 sheenColor = material.sheenColor;
		if ( material.sheenColorMap != - 1 ) {

			vec3 uvPrime = material.sheenColorMapTransform * vec3( uv, 1 );
			sheenColor *= texture2D( textures, vec3( uvPrime.xy, material.sheenColorMap ) ).rgb;

		}

		// sheenRoughness
		float sheenRoughness = material.sheenRoughness;
		if ( material.sheenRoughnessMap != - 1 ) {

			vec3 uvPrime = material.sheenRoughnessMapTransform * vec3( uv, 1 );
			sheenRoughness *= texture2D( textures, vec3( uvPrime.xy, material.sheenRoughnessMap ) ).a;

		}

		// iridescence
		float iridescence = material.iridescence;
		if ( material.iridescenceMap != - 1 ) {

			vec3 uvPrime = material.iridescenceMapTransform * vec3( uv, 1 );
			iridescence *= texture2D( textures, vec3( uvPrime.xy, material.iridescenceMap ) ).r;

		}

		// iridescence thickness
		float iridescenceThickness = material.iridescenceThicknessMaximum;
		if ( material.iridescenceThicknessMap != - 1 ) {

			vec3 uvPrime = material.iridescenceThicknessMapTransform * vec3( uv, 1 );
			float iridescenceThicknessSampled = texture2D( textures, vec3( uvPrime.xy, material.iridescenceThicknessMap ) ).g;
			iridescenceThickness = mix( material.iridescenceThicknessMinimum, material.iridescenceThicknessMaximum, iridescenceThicknessSampled );

		}

		iridescence = iridescenceThickness == 0.0 ? 0.0 : iridescence;

		// specular color
		vec3 specularColor = material.specularColor;
		if ( material.specularColorMap != - 1 ) {

			vec3 uvPrime = material.specularColorMapTransform * vec3( uv, 1 );
			specularColor *= texture2D( textures, vec3( uvPrime.xy, material.specularColorMap ) ).rgb;

		}

		// specular intensity
		float specularIntensity = material.specularIntensity;
		if ( material.specularIntensityMap != - 1 ) {

			vec3 uvPrime = material.specularIntensityMapTransform * vec3( uv, 1 );
			specularIntensity *= texture2D( textures, vec3( uvPrime.xy, material.specularIntensityMap ) ).a;

		}

		surf.volumeParticle = false;

		surf.faceNormal = surfaceHit.faceNormal;
		surf.normal = normal;

		surf.metalness = metalness;
		surf.color = albedo.rgb;
		surf.emission = emission;

		surf.ior = material.ior;
		surf.transmission = transmission;
		surf.thinFilm = material.thinFilm;
		surf.attenuationColor = material.attenuationColor;
		surf.attenuationDistance = material.attenuationDistance;

		surf.clearcoatNormal = clearcoatNormal;
		surf.clearcoat = clearcoat;

		surf.sheen = material.sheen;
		surf.sheenColor = sheenColor;

		surf.iridescence = iridescence;
		surf.iridescenceIor = material.iridescenceIor;
		surf.iridescenceThickness = iridescenceThickness;

		surf.specularColor = specularColor;
		surf.specularIntensity = specularIntensity;

		// apply perceptual roughness factor from gltf. sheen perceptual roughness is
		// applied by its brdf function
		// https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#microfacet-surfaces
		surf.roughness = roughness * roughness;
		surf.clearcoatRoughness = clearcoatRoughness * clearcoatRoughness;
		surf.sheenRoughness = sheenRoughness;

		// frontFace is used to determine transmissive properties and PDF. If no transmission is used
		// then we can just always assume this is a front face.
		surf.frontFace = surfaceHit.side == 1.0 || transmission == 0.0;
		surf.eta = material.thinFilm || surf.frontFace ? 1.0 / material.ior : material.ior;
		surf.f0 = iorRatioToF0( surf.eta );

		// Compute the filtered roughness value to use during specular reflection computations.
		// The accumulated roughness value is scaled by a user setting and a "magic value" of 5.0.
		// If we're exiting something transmissive then scale the factor down significantly so we can retain
		// sharp internal reflections
		surf.filteredRoughness = applyFilteredGlossy( surf.roughness, accumulatedRoughness );
		surf.filteredClearcoatRoughness = applyFilteredGlossy( surf.clearcoatRoughness, accumulatedRoughness );

		// get the normal frames
		surf.normalBasis = getBasisFromNormal( surf.normal );
		surf.normalInvBasis = inverse( surf.normalBasis );

		surf.clearcoatBasis = getBasisFromNormal( surf.clearcoatNormal );
		surf.clearcoatInvBasis = inverse( surf.clearcoatBasis );

		return HIT_SURFACE;

	}
`;var ln=`

	struct Ray {

		vec3 origin;
		vec3 direction;

	};

	struct SurfaceHit {

		uvec4 faceIndices;
		vec3 barycoord;
		vec3 faceNormal;
		float side;
		float dist;

	};

	struct RenderState {

		bool firstRay;
		bool transmissiveRay;
		bool isShadowRay;
		float accumulatedRoughness;
		int transmissiveTraversals;
		int traversals;
		uint depth;
		vec3 throughputColor;
		Material fogMaterial;

	};

	RenderState initRenderState() {

		RenderState result;
		result.firstRay = true;
		result.transmissiveRay = true;
		result.isShadowRay = false;
		result.accumulatedRoughness = 0.0;
		result.transmissiveTraversals = 0;
		result.traversals = 0;
		result.throughputColor = vec3( 1.0 );
		result.depth = 0u;
		result.fogMaterial.fogVolume = false;
		return result;

	}

`;var cn=`

	#define NO_HIT 0
	#define SURFACE_HIT 1
	#define LIGHT_HIT 2
	#define FOG_HIT 3

	// Passing the global variable 'lights' into this function caused shader program errors.
	// So global variables like 'lights' and 'bvh' were moved out of the function parameters.
	// For more information, refer to: https://github.com/gkjohnson/three-gpu-pathtracer/pull/457
	int traceScene(
		Ray ray, Material fogMaterial, inout SurfaceHit surfaceHit
	) {

		int result = NO_HIT;
		bool hit = bvhIntersectFirstHit( bvh, ray.origin, ray.direction, surfaceHit.faceIndices, surfaceHit.faceNormal, surfaceHit.barycoord, surfaceHit.side, surfaceHit.dist );

		#if FEATURE_FOG

		if ( fogMaterial.fogVolume ) {

			// offset the distance so we don't run into issues with particles on the same surface
			// as other objects
			float particleDist = intersectFogVolume( fogMaterial, rand( 1 ) );
			if ( particleDist + RAY_OFFSET < surfaceHit.dist ) {

				surfaceHit.side = 1.0;
				surfaceHit.faceNormal = normalize( - ray.direction );
				surfaceHit.dist = particleDist;
				return FOG_HIT;

			}

		}

		#endif

		if ( hit ) {

			result = SURFACE_HIT;

		}

		return result;

	}

`;var fa=class extends mt{onBeforeRender(){this.setDefine("FEATURE_DOF",this.physicalCamera.bokehSize===0?0:1),this.setDefine("FEATURE_BACKGROUND_MAP",this.backgroundMap?1:0),this.setDefine("FEATURE_FOG",this.materials.features.isUsed("FOG")?1:0)}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,FEATURE_FOG:1,RANDOM_TYPE:2,CAMERA_TYPE:0,DEBUG_MODE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3,MATERIAL_PIXELS:oa},uniforms:{resolution:{value:new ce},opacity:{value:1},bounces:{value:10},transmissiveBounces:{value:10},filterGlossyFactor:{value:0},physicalCamera:{value:new Kr},cameraWorldMatrix:{value:new ve},invProjectionMatrix:{value:new ve},bvh:{value:new Hr},attributesArray:{value:new ta},materialIndexAttribute:{value:new Vt},materials:{value:new aa},textures:{value:new Pt().texture},lights:{value:new Jr},iesProfiles:{value:new Pt(360,180,{type:Ae,wrapS:ze,wrapT:ze}).texture},environmentIntensity:{value:1},environmentRotation:{value:new ve},envMapInfo:{value:new Zr},backgroundBlur:{value:0},backgroundMap:{value:null},backgroundAlpha:{value:1},backgroundIntensity:{value:1},backgroundRotation:{value:new ve},seed:{value:0},sobolTexture:{value:null},stratifiedTexture:{value:new sa},stratifiedOffsetTexture:{value:new ca(64,1)}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vec4 mvPosition = vec4( position, 1.0 );
					mvPosition = modelViewMatrix * mvPosition;
					gl_Position = projectionMatrix * mvPosition;

					vUv = uv;

				}

			`,fragmentShader:`
				#define RAY_OFFSET 1e-4
				#define INFINITY 1e20

				precision highp isampler2D;
				precision highp usampler2D;
				precision highp sampler2DArray;
				vec4 envMapTexelToLinear( vec4 a ) { return a; }
				#include <common>

				// bvh intersection
				${It.common_functions}
				${It.bvh_struct_definitions}
				${It.bvh_ray_functions}

				// uniform structs
				${zi}
				${Ni}
				${Oi}
				${Wi}
				${Gi}

				// random
				#if RANDOM_TYPE == 2 	// Stratified List

					${Ki}

				#elif RANDOM_TYPE == 1 	// Sobol

					${Za}
					${$r}
					${Mi}

					#define rand(v) sobol(v)
					#define rand2(v) sobol2(v)
					#define rand3(v) sobol3(v)
					#define rand4(v) sobol4(v)

				#else 					// PCG

				${Za}

					// Using the sobol functions seems to break the the compiler on MacOS
					// - specifically the "sobolReverseBits" function.
					uint sobolPixelIndex = 0u;
					uint sobolPathIndex = 0u;
					uint sobolBounceIndex = 0u;

					#define rand(v) pcgRand()
					#define rand2(v) pcgRand2()
					#define rand3(v) pcgRand3()
					#define rand4(v) pcgRand4()

				#endif

				// common
				${Xi}
				${ji}
				${ua}
				${$i}
				${Yi}

				// environment
				uniform EquirectHdrInfo envMapInfo;
				uniform mat4 environmentRotation;
				uniform float environmentIntensity;

				// lighting
				uniform sampler2DArray iesProfiles;
				uniform LightsInfo lights;

				// background
				uniform float backgroundBlur;
				uniform float backgroundAlpha;
				#if FEATURE_BACKGROUND_MAP

				uniform sampler2D backgroundMap;
				uniform mat4 backgroundRotation;
				uniform float backgroundIntensity;

				#endif

				// camera
				uniform mat4 cameraWorldMatrix;
				uniform mat4 invProjectionMatrix;
				#if FEATURE_DOF

				uniform PhysicalCamera physicalCamera;

				#endif

				// geometry
				uniform sampler2DArray attributesArray;
				uniform usampler2D materialIndexAttribute;
				uniform sampler2D materials;
				uniform sampler2DArray textures;
				uniform BVH bvh;

				// path tracer
				uniform int bounces;
				uniform int transmissiveBounces;
				uniform float filterGlossyFactor;
				uniform int seed;

				// image
				uniform vec2 resolution;
				uniform float opacity;

				varying vec2 vUv;

				// globals
				mat3 envRotation3x3;
				mat3 invEnvRotation3x3;
				float lightsDenom;

				// sampling
				${qi}
				${Ui}
				${Vi}

				${rn}
				${Ji}
				${tn}
				${en}
				${Zi}
				${Qi}

				float applyFilteredGlossy( float roughness, float accumulatedRoughness ) {

					return clamp(
						max(
							roughness,
							accumulatedRoughness * filterGlossyFactor * 5.0 ),
						0.0,
						1.0
					);

				}

				vec3 sampleBackground( vec3 direction, vec2 uv ) {

					vec3 sampleDir = sampleHemisphere( direction, uv ) * 0.5 * backgroundBlur;

					#if FEATURE_BACKGROUND_MAP

					sampleDir = normalize( mat3( backgroundRotation ) * direction + sampleDir );
					return backgroundIntensity * sampleEquirectColor( backgroundMap, sampleDir );

					#else

					sampleDir = normalize( envRotation3x3 * direction + sampleDir );
					return environmentIntensity * sampleEquirectColor( envMapInfo.map, sampleDir );

					#endif

				}

				${ln}
				${on}
				${cn}
				${an}
				${nn}
				${sn}

				void main() {

					// init
					rng_initialize( gl_FragCoord.xy, seed );
					sobolPixelIndex = ( uint( gl_FragCoord.x ) << 16 ) | uint( gl_FragCoord.y );
					sobolPathIndex = uint( seed );

					// get camera ray
					Ray ray = getCameraRay();

					// inverse environment rotation
					envRotation3x3 = mat3( environmentRotation );
					invEnvRotation3x3 = inverse( envRotation3x3 );
					lightsDenom =
						( environmentIntensity == 0.0 || envMapInfo.totalSum == 0.0 ) && lights.count != 0u ?
							float( lights.count ) :
							float( lights.count + 1u );

					// final color
					gl_FragColor = vec4( 0, 0, 0, 1 );

					// surface results
					SurfaceHit surfaceHit;
					ScatterRecord scatterRec;

					// path tracing state
					RenderState state = initRenderState();
					state.transmissiveTraversals = transmissiveBounces;
					#if FEATURE_FOG

					state.fogMaterial.fogVolume = bvhIntersectFogVolumeHit(
						ray.origin, - ray.direction,
						materialIndexAttribute, materials,
						state.fogMaterial
					);

					#endif

					for ( int i = 0; i < bounces; i ++ ) {

						sobolBounceIndex ++;

						state.depth ++;
						state.traversals = bounces - i;
						state.firstRay = i == 0 && state.transmissiveTraversals == transmissiveBounces;

						int hitType = traceScene( ray, state.fogMaterial, surfaceHit );

						// check if we intersect any lights and accumulate the light contribution
						// TODO: we can add support for light surface rendering in the else condition if we
						// add the ability to toggle visibility of the the light
						if ( ! state.firstRay && ! state.transmissiveRay ) {

							LightRecord lightRec;
							float lightDist = hitType == NO_HIT ? INFINITY : surfaceHit.dist;
							for ( uint i = 0u; i < lights.count; i ++ ) {

								if (
									intersectLightAtIndex( lights.tex, ray.origin, ray.direction, i, lightRec ) &&
									lightRec.dist < lightDist
								) {

									#if FEATURE_MIS

									// weight the contribution
									// NOTE: Only area lights are supported for forward sampling and can be hit
									float misWeight = misHeuristic( scatterRec.pdf, lightRec.pdf / lightsDenom );
									gl_FragColor.rgb += lightRec.emission * state.throughputColor * misWeight;

									#else

									gl_FragColor.rgb += lightRec.emission * state.throughputColor;

									#endif

								}

							}

						}

						if ( hitType == NO_HIT ) {

							if ( state.firstRay || state.transmissiveRay ) {

								gl_FragColor.rgb += sampleBackground( ray.direction, rand2( 2 ) ) * state.throughputColor;
								gl_FragColor.a = backgroundAlpha;

							} else {

								#if FEATURE_MIS

								// get the PDF of the hit envmap point
								vec3 envColor;
								float envPdf = sampleEquirect( envRotation3x3 * ray.direction, envColor );
								envPdf /= lightsDenom;

								// and weight the contribution
								float misWeight = misHeuristic( scatterRec.pdf, envPdf );
								gl_FragColor.rgb += environmentIntensity * envColor * state.throughputColor * misWeight;

								#else

								gl_FragColor.rgb +=
									environmentIntensity *
									sampleEquirectColor( envMapInfo.map, envRotation3x3 * ray.direction ) *
									state.throughputColor;

								#endif

							}
							break;

						}

						uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;
						Material material = readMaterialInfo( materials, materialIndex );

						#if FEATURE_FOG

						if ( hitType == FOG_HIT ) {

							material = state.fogMaterial;
							state.accumulatedRoughness += 0.2;

						} else if ( material.fogVolume ) {

							state.fogMaterial = material;
							state.fogMaterial.fogVolume = surfaceHit.side == 1.0;

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );

							i -= sign( state.transmissiveTraversals );
							state.transmissiveTraversals -= sign( state.transmissiveTraversals );
							continue;

						}

						#endif

						// early out if this is a matte material
						if ( material.matte && state.firstRay ) {

							gl_FragColor = vec4( 0.0 );
							break;

						}

						// if we've determined that this is a shadow ray and we've hit an item with no shadow casting
						// then skip it
						if ( ! material.castShadow && state.isShadowRay ) {

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
							continue;

						}

						SurfaceRecord surf;
						if (
							getSurfaceRecord(
								material, surfaceHit, attributesArray, state.accumulatedRoughness,
								surf
							) == SKIP_SURFACE
						) {

							// only allow a limited number of transparency discards otherwise we could
							// crash the context with too long a loop.
							i -= sign( state.transmissiveTraversals );
							state.transmissiveTraversals -= sign( state.transmissiveTraversals );

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
							continue;

						}

						scatterRec = bsdfSample( - ray.direction, surf );
						state.isShadowRay = scatterRec.specularPdf < rand( 4 );

						bool isBelowSurface = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal ) < 0.0;
						vec3 hitPoint = stepRayOrigin( ray.origin, ray.direction, isBelowSurface ? - surf.faceNormal : surf.faceNormal, surfaceHit.dist );

						// next event estimation
						#if FEATURE_MIS

						gl_FragColor.rgb += directLightContribution( - ray.direction, surf, state, hitPoint );

						#endif

						// accumulate a roughness value to offset diffuse, specular, diffuse rays that have high contribution
						// to a single pixel resulting in fireflies
						// TODO: handle transmissive surfaces
						if ( ! surf.volumeParticle && ! isBelowSurface ) {

							// determine if this is a rough normal or not by checking how far off straight up it is
							vec3 halfVector = normalize( - ray.direction + scatterRec.direction );
							state.accumulatedRoughness += max(
								sin( acosApprox( dot( halfVector, surf.normal ) ) ),
								sin( acosApprox( dot( halfVector, surf.clearcoatNormal ) ) )
							);

							state.transmissiveRay = false;

						}

						// accumulate emissive color
						gl_FragColor.rgb += ( surf.emission * state.throughputColor );

						// skip the sample if our PDF or ray is impossible
						if ( scatterRec.pdf <= 0.0 || ! isDirectionValid( scatterRec.direction, surf.normal, surf.faceNormal ) ) {

							break;

						}

						// if we're bouncing around the inside a transmissive material then decrement
						// perform this separate from a bounce
						bool isTransmissiveRay = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal * surfaceHit.side ) < 0.0;
						if ( ( isTransmissiveRay || isBelowSurface ) && state.transmissiveTraversals > 0 ) {

							state.transmissiveTraversals --;
							i --;

						}

						//

						// handle throughput color transformation
						// attenuate the throughput color by the medium color
						if ( ! surf.frontFace ) {

							state.throughputColor *= transmissionAttenuation( surfaceHit.dist, surf.attenuationColor, surf.attenuationDistance );

						}

						#if FEATURE_RUSSIAN_ROULETTE

						// russian roulette path termination
						// https://www.arnoldrenderer.com/research/physically_based_shader_design_in_arnold.pdf
						uint minBounces = 3u;
						float depthProb = float( state.depth < minBounces );

						float rrProb = luminance( state.throughputColor * scatterRec.color / scatterRec.pdf );
						rrProb /= luminance( state.throughputColor );
						rrProb = sqrt( rrProb );
						rrProb = max( rrProb, depthProb );
						rrProb = min( rrProb, 1.0 );
						if ( rand( 8 ) > rrProb ) {

							break;

						}

						// perform sample clamping here to avoid bright pixels
						state.throughputColor *= min( 1.0 / rrProb, 20.0 );

						#endif

						// adjust the throughput and discard and exit if we find discard the sample if there are any NaNs
						state.throughputColor *= scatterRec.color / scatterRec.pdf;
						if ( any( isnan( state.throughputColor ) ) || any( isinf( state.throughputColor ) ) ) {

							break;

						}

						//

						// prepare for next ray
						ray.direction = scatterRec.direction;
						ray.origin = hitPoint;

					}

					gl_FragColor.a *= opacity;

					#if DEBUG_MODE == 1

					// output the number of rays checked in the path and number of
					// transmissive rays encountered.
					gl_FragColor.rgb = vec3(
						float( state.depth ),
						transmissiveBounces - state.transmissiveTraversals,
						0.0
					);
					gl_FragColor.a = 1.0;

					#endif

				}

			`}),this.setValues(e)}};function*Os(){let{_renderer:a,_fsQuad:e,_blendQuad:t,_primaryTarget:r,_blendTargets:n,_sobolTarget:o,_subframe:i,alpha:c,material:d}=this,p=new ft,u=new ft,l=t.material,[s,b]=n;for(;;){c?(l.opacity=this._opacityFactor/(this.samples+1),d.blending=Ge,d.opacity=1):(d.opacity=this._opacityFactor/(this.samples+1),d.blending=yr);let[T,I,m,_]=i,P=r.width,N=r.height;d.resolution.set(P*m,N*_),d.sobolTexture=o.texture,d.stratifiedTexture.init(20,d.bounces+d.transmissiveBounces+5),d.stratifiedTexture.next(),d.seed++;let H=this.tiles.x||1,K=this.tiles.y||1,ae=H*K,ie=Math.ceil(P*m),V=Math.ceil(N*_),oe=Math.floor(T*P),se=Math.floor(I*N),A=Math.ceil(ie/H),ee=Math.ceil(V/K);for(let z=0;z<K;z++)for(let q=0;q<H;q++){let re=a.getRenderTarget(),C=a.autoClear,D=a.getScissorTest();a.getScissor(p),a.getViewport(u);let L=q,k=z;if(!this.stableTiles){let Z=this._currentTile%(H*K);L=Z%H,k=~~(Z/H),this._currentTile=Z+1}let j=K-k-1;r.scissor.set(oe+L*A,se+j*ee,Math.min(A,ie-L*A),Math.min(ee,V-j*ee)),r.viewport.set(oe,se,ie,V),a.setRenderTarget(r),a.setScissorTest(!0),a.autoClear=!1,e.render(a),a.setViewport(u),a.setScissor(p),a.setScissorTest(D),a.setRenderTarget(re),a.autoClear=C,c&&(l.target1=s.texture,l.target2=r.texture,a.setRenderTarget(b),t.render(a),a.setRenderTarget(re)),this.samples+=1/ae,q===H-1&&z===K-1&&(this.samples=Math.round(this.samples)),yield}[s,b]=[b,s]}}var un=new Pe,sr=class{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material.removeEventListener("recompilation",this._compileFunction),e.addEventListener("recompilation",this._compileFunction),this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get isCompiling(){return!!this._compilePromise}constructor(e){this.camera=null,this.tiles=new ce(3,3),this.stableNoise=!1,this.stableTiles=!0,this.samples=0,this._subframe=new ft(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new Oe(new fa),this._blendQuad=new Oe(new Vr),this._task=null,this._currentTile=0,this._compilePromise=null,this._sobolTarget=new Yr().generate(e),this._primaryTarget=new je(1,1,{format:me,type:pe,magFilter:ge,minFilter:ge}),this._blendTargets=[new je(1,1,{format:me,type:pe,magFilter:ge,minFilter:ge}),new je(1,1,{format:me,type:pe,magFilter:ge,minFilter:ge})],this._compileFunction=()=>{let t=this.compileMaterial(this._fsQuad._mesh);t.then(()=>{this._compilePromise===t&&(this._compilePromise=null)}),this._compilePromise=t},this.material.addEventListener("recompilation",this._compileFunction)}compileMaterial(){return this._renderer.compileAsync(this._fsQuad._mesh)}setCamera(e){let{material:t}=this;t.cameraWorldMatrix.copy(e.matrixWorld),t.invProjectionMatrix.copy(e.projectionMatrixInverse),t.physicalCamera.updateFrom(e);let r=0;e.projectionMatrix.elements[15]>0&&(r=1),e.isEquirectCamera&&(r=2),t.setDefine("CAMERA_TYPE",r),this.camera=e}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),!(this._primaryTarget.width===e&&this._primaryTarget.height===t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}getSize(e){e.x=this._primaryTarget.width,e.y=this._primaryTarget.height}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){let{_renderer:e,_primaryTarget:t,_blendTargets:r}=this,n=e.getRenderTarget(),o=e.getClearAlpha();e.getClearColor(un),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(r[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(r[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(un,o),e.setRenderTarget(n),this.samples=0,this._task=null,this.material.stratifiedTexture.stableNoise=this.stableNoise,this.stableNoise&&(this.material.seed=0,this.material.stratifiedTexture.reset())}update(){this.material.onBeforeRender(),!this.isCompiling&&(this._task||(this._task=Os.call(this)),this._task.next())}};var Dt=new ce,fn=new ce,ha=new Yo,da=new Pe,ma=class extends Re{constructor(e=512,t=512){super(new Uint16Array(e*t*4),e,t,me,Ae,Nt,ke,ze,xe,xe),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;let{data:e,width:t,height:r}=this.image;for(let n=0;n<t;n++)for(let o=0;o<r;o++){fn.set(t,r),Dt.set(n/t,o/r),Dt.x-=.5,Dt.y=1-Dt.y,ha.theta=Dt.x*2*Math.PI,ha.phi=Dt.y*Math.PI,ha.radius=1,this.generationCallback(ha,Dt,fn,da);let c=4*(o*t+n);e[c+0]=Fe.toHalfFloat(da.r),e[c+1]=Fe.toHalfFloat(da.g),e[c+2]=Fe.toHalfFloat(da.b),e[c+3]=Fe.toHalfFloat(1)}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}};var hn=new de,pa=class extends ma{constructor(e=512){super(e,e),this.topColor=new Pe().set(16777215),this.bottomColor=new Pe().set(0),this.exponent=2,this.generationCallback=(t,r,n,o)=>{hn.setFromSpherical(t);let i=hn.y*.5+.5;o.lerpColors(this.bottomColor,this.topColor,i**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}};var ga=class extends Ue{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}constructor(e){super({uniforms:{map:{value:null},opacity:{value:1}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				uniform float opacity;
				varying vec2 vUv;

				vec4 clampedTexelFatch( sampler2D map, ivec2 px, int lod ) {

					vec4 res = texelFetch( map, ivec2( px.x, px.y ), 0 );

					#if defined( TONE_MAPPING )

					res.xyz = toneMapping( res.xyz );

					#endif

			  		return linearToOutputTexel( res );

				}

				void main() {

					vec2 size = vec2( textureSize( map, 0 ) );
					vec2 pxUv = vUv * size;
					vec2 pxCurr = floor( pxUv );
					vec2 pxFrac = fract( pxUv ) - 0.5;
					vec2 pxOffset;
					pxOffset.x = pxFrac.x > 0.0 ? 1.0 : - 1.0;
					pxOffset.y = pxFrac.y > 0.0 ? 1.0 : - 1.0;

					vec2 pxNext = clamp( pxOffset + pxCurr, vec2( 0.0 ), size - 1.0 );
					vec2 alpha = abs( pxFrac );

					vec4 p1 = mix(
						clampedTexelFatch( map, ivec2( pxCurr.x, pxCurr.y ), 0 ),
						clampedTexelFatch( map, ivec2( pxNext.x, pxCurr.y ), 0 ),
						alpha.x
					);

					vec4 p2 = mix(
						clampedTexelFatch( map, ivec2( pxCurr.x, pxNext.y ), 0 ),
						clampedTexelFatch( map, ivec2( pxNext.x, pxNext.y ), 0 ),
						alpha.x
					);

					gl_FragColor = mix( p1, p2, alpha.y );
					gl_FragColor.a *= opacity;
					#include <premultiplied_alpha_fragment>

				}
			`}),this.setValues(e)}};var Ja=class extends Ue{constructor(){super({uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`
				#define ENVMAP_TYPE_CUBE_UV

				uniform samplerCube envMap;
				uniform float flipEnvMap;
				varying vec2 vUv;

				#include <common>
				#include <cube_uv_reflection_fragment>

				${ua}

				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					rayDirection.x *= flipEnvMap;
					gl_FragColor = textureCube( envMap, rayDirection );

				}`}),this.depthWrite=!1,this.depthTest=!1}},lr=class{constructor(e){this._renderer=e,this._quad=new Oe(new Ja)}generate(e,t=null,r=null){if(!e.isCubeTexture)throw new Error("CubeToEquirectMaterial: Source can only be cube textures.");let n=e.images[0],o=this._renderer,i=this._quad;t===null&&(t=4*n.height),r===null&&(r=2*n.height);let c=new je(t,r,{type:pe,colorSpace:n.colorSpace}),d=n.height,p=Math.log2(d)-2,u=1/d,l=1/(3*Math.max(Math.pow(2,p),112));i.material.defines.CUBEUV_MAX_MIP=`${p}.0`,i.material.defines.CUBEUV_TEXEL_WIDTH=l,i.material.defines.CUBEUV_TEXEL_HEIGHT=u,i.material.uniforms.envMap.value=e,i.material.uniforms.flipEnvMap.value=e.isRenderTargetTexture?1:-1,i.material.needsUpdate=!0;let s=o.getRenderTarget(),b=o.autoClear;o.autoClear=!0,o.setRenderTarget(c),i.render(o),o.setRenderTarget(s),o.autoClear=b;let T=new Uint16Array(t*r*4),I=new Float32Array(t*r*4);o.readRenderTargetPixels(c,0,0,t,r,I),c.dispose();for(let _=0,P=I.length;_<P;_++)T[_]=Fe.toHalfFloat(I[_]);let m=new Re(T,t,r,me,Ae);return m.minFilter=Ao,m.magFilter=xe,m.wrapS=ke,m.wrapT=ke,m.mapping=Nt,m.needsUpdate=!0,m}dispose(){this._quad.dispose()}};function Ns(a){return a.extensions.get("EXT_float_blend")}var Yt=new ce,va=class{get multipleImportanceSampling(){return!!this._pathTracer.material.defines.FEATURE_MIS}set multipleImportanceSampling(e){this._pathTracer.material.setDefine("FEATURE_MIS",e?1:0)}get transmissiveBounces(){return this._pathTracer.material.transmissiveBounces}set transmissiveBounces(e){this._pathTracer.material.transmissiveBounces=e}get bounces(){return this._pathTracer.material.bounces}set bounces(e){this._pathTracer.material.bounces=e}get filterGlossyFactor(){return this._pathTracer.material.filterGlossyFactor}set filterGlossyFactor(e){this._pathTracer.material.filterGlossyFactor=e}get samples(){return this._pathTracer.samples}get target(){return this._pathTracer.target}get tiles(){return this._pathTracer.tiles}get stableNoise(){return this._pathTracer.stableNoise}set stableNoise(e){this._pathTracer.stableNoise=e}get isCompiling(){return!!this._pathTracer.isCompiling}constructor(e){console.warn('WebGLPathTracer: This class has been deprecated and will be removed in a future release. Use "WebGPUPathTracer" instead.'),this._renderer=e,this._generator=new Ur,this._pathTracer=new sr(e),this._queueReset=!1,this._clock=new $o,this._compilePromise=null,this._lowResPathTracer=new sr(e),this._lowResPathTracer.tiles.set(1,1),this._quad=new Oe(new ga({map:null,transparent:!0,blending:Ge,premultipliedAlpha:e.getContextAttributes().premultipliedAlpha})),this._materials=null,this._previousEnvironment=null,this._previousBackground=null,this._internalBackground=null,this.renderDelay=100,this.minSamples=5,this.fadeDuration=500,this.enablePathTracing=!0,this.pausePathTracing=!1,this.dynamicLowRes=!1,this.lowResScale=.25,this.renderScale=1,this.synchronizeRenderSize=!0,this.rasterizeScene=!0,this.renderToCanvas=!0,this.textureSize=new ce(1024,1024),this.rasterizeSceneCallback=(t,r)=>{this._renderer.render(t,r)},this.renderToCanvasCallback=(t,r,n)=>{let o=r.autoClear;r.autoClear=!1,n.render(r),r.autoClear=o},this.setScene(new ar,new Gt)}setBVHWorker(e){this._generator.setBVHWorker(e)}setScene(e,t,r={}){e.updateMatrixWorld(!0),t.updateMatrixWorld();let n=this._generator;if(n.setObjects(e),this._buildAsync)return n.generateAsync(r.onProgress).then(o=>this._updateFromResults(e,t,o));{let o=n.generate();return this._updateFromResults(e,t,o)}}setSceneAsync(...e){this._buildAsync=!0;let t=this.setScene(...e);return this._buildAsync=!1,t}setCamera(e){this.camera=e,this.updateCamera()}updateCamera(){let e=this.camera;e.updateMatrixWorld(),this._pathTracer.setCamera(e),this._lowResPathTracer.setCamera(e),this.reset()}updateMaterials(){let e=this._pathTracer.material,t=this._renderer,r=this._materials,n=this.textureSize,o=ki(r);e.textures.setTextures(t,o,n.x,n.y),e.materials.updateFrom(r,o),this.reset()}updateLights(){let e=this.scene,t=this._renderer,r=this._pathTracer.material,n=Pi(e),o=Ci(n);r.lights.updateFrom(n,o),r.iesProfiles.setTextures(t,o),this.reset()}updateEnvironment(){let e=this.scene,t=this._pathTracer.material;if(this._internalBackground&&(this._internalBackground.dispose(),this._internalBackground=null),t.backgroundBlur=e.backgroundBlurriness,t.backgroundIntensity=e.backgroundIntensity??1,t.backgroundRotation.makeRotationFromEuler(e.backgroundRotation).invert(),e.background===null)t.backgroundMap=null,t.backgroundAlpha=0;else if(e.background.isColor){this._colorBackground=this._colorBackground||new pa(16);let r=this._colorBackground;r.topColor.equals(e.background)||(r.topColor.set(e.background),r.bottomColor.set(e.background),r.update()),t.backgroundMap=r,t.backgroundAlpha=1}else if(e.background.isCubeTexture){if(e.background!==this._previousBackground){let r=new lr(this._renderer).generate(e.background);this._internalBackground=r,t.backgroundMap=r,t.backgroundAlpha=1}}else t.backgroundMap=e.background,t.backgroundAlpha=1;if(t.environmentIntensity=e.environment!==null?e.environmentIntensity??1:0,t.environmentRotation.makeRotationFromEuler(e.environmentRotation).invert(),this._previousEnvironment!==e.environment&&e.environment!==null)if(e.environment.isCubeTexture){let r=new lr(this._renderer).generate(e.environment);t.envMapInfo.updateFrom(r)}else t.envMapInfo.updateFrom(e.environment);this._previousEnvironment=e.environment,this._previousBackground=e.background,this.reset()}_updateFromResults(e,t,r){let{materials:n,geometry:o,bvh:i,bvhChanged:c,needsMaterialIndexUpdate:d}=r;this._materials=n;let u=this._pathTracer.material;return c&&(u.bvh.updateFrom(i),u.attributesArray.updateFrom(o.attributes.normal,o.attributes.tangent,o.attributes.uv,o.attributes.color)),d&&u.materialIndexAttribute.updateFrom(o.attributes.materialIndex),this._previousScene=e,this.scene=e,this.camera=t,this.updateCamera(),this.updateMaterials(),this.updateEnvironment(),this.updateLights(),r}renderSample(){let e=this._lowResPathTracer,t=this._pathTracer,r=this._renderer,n=this._clock,o=this._quad;this._updateScale(),this._queueReset&&(t.reset(),e.reset(),this._queueReset=!1,o.material.opacity=0,n.start());let i=n.getDelta()*1e3,c=n.getElapsedTime()*1e3;if(!this.pausePathTracing&&this.enablePathTracing&&this.renderDelay<=c&&!this.isCompiling&&t.update(),t.alpha=t.material.backgroundAlpha!==1||!Ns(r),e.alpha=t.alpha,this.renderToCanvas){let d=this._renderer,p=this.minSamples;if(c>=this.renderDelay&&this.samples>=this.minSamples&&(this.fadeDuration!==0?o.material.opacity=Math.min(o.material.opacity+i/this.fadeDuration,1):o.material.opacity=1),!this.enablePathTracing||this.samples<p||o.material.opacity<1){if(this.dynamicLowRes&&!this.isCompiling){e.samples<1&&(e.material=t.material,e.update());let u=o.material.opacity;o.material.opacity=1-o.material.opacity,o.material.map=e.target.texture,o.render(d),o.material.opacity=u}(!this.dynamicLowRes&&this.rasterizeScene||this.dynamicLowRes&&this.isCompiling)&&this.rasterizeSceneCallback(this.scene,this.camera)}this.enablePathTracing&&o.material.opacity>0&&(o.material.opacity<1&&(o.material.blending=this.dynamicLowRes?Mo:yr),o.material.map=t.target.texture,this.renderToCanvasCallback(t.target,d,o),o.material.blending=Ge)}}reset(){this._queueReset=!0,this._pathTracer.samples=0}dispose(){this._quad.dispose(),this._quad.material.dispose(),this._pathTracer.dispose()}_updateScale(){if(this.synchronizeRenderSize){this._renderer.getDrawingBufferSize(Yt);let e=Math.floor(this.renderScale*Yt.x),t=Math.floor(this.renderScale*Yt.y);if(this._pathTracer.getSize(Yt),Yt.x!==e||Yt.y!==t){let r=this.lowResScale;this._pathTracer.setSize(e,t),this._lowResPathTracer.setSize(Math.floor(e*r),Math.floor(t*r))}}}getRenderTime(){return this._clock.getElapsedTime()*1e3}};var xa=class{constructor(e){this.name="WorkerBase",this.running=!1,this.worker=e,this.worker.onerror=t=>{throw t.message?new Error(`${this.name}: Could not create Web Worker with error "${t.message}"`):new Error(`${this.name}: Could not create Web Worker.`)}}runTask(){}generate(...e){if(this.running)throw new Error("GenerateMeshBVHWorker: Already running job.");if(this.worker===null)throw new Error("GenerateMeshBVHWorker: Worker has been disposed.");this.running=!0;let t=this.runTask(this.worker,...e);return t.finally(()=>{this.running=!1}),t}dispose(){this.worker.terminate(),this.worker=null}};var cr=class extends xa{constructor(){let e=new Worker(new URL("./generateMeshBVH.worker.js",import.meta.url),{type:"module"});super(e),this.name="GenerateMeshBVHWorker"}runTask(e,t,r={}){return new Promise((n,o)=>{if(t.getAttribute("position").isInterleavedBufferAttribute||t.index&&t.index.isInterleavedBufferAttribute)throw new Error("GenerateMeshBVHWorker: InterleavedBufferAttribute are not supported for the geometry attributes.");e.onerror=p=>{o(new Error(`GenerateMeshBVHWorker: ${p.message}`))},e.onmessage=p=>{let{data:u}=p;if(u.error)o(new Error(u.error)),e.onmessage=null;else if(u.serialized){let{serialized:l,position:s}=u,b=Ut.deserialize(l,t,{setIndex:!1}),T=Object.assign({setBoundingBox:!0},r);if(t.attributes.position.array=s,l.index)if(t.index)t.index.array=l.index;else{let I=new ye(l.index,1,!1);t.setIndex(I)}T.setBoundingBox&&(t.boundingBox=b.getBoundingBox(new Bo)),r.onProgress&&r.onProgress(u.progress),n(b),e.onmessage=null}else r.onProgress&&r.onProgress(u.progress)};let i=t.index?t.index.array:null,c=t.attributes.position.array,d=[c];i&&d.push(i),e.postMessage({index:i,position:c,options:{...r,onProgress:null,includedProgressCallback:!!r.onProgress,groups:[...t.groups]}},d.map(p=>p.buffer).filter(p=>typeof SharedArrayBuffer>"u"||!(p instanceof SharedArrayBuffer)))})}};async function dn(){let a=null;try{let e=await oi();if(e){let t=URL.createObjectURL(e),r=new Worker(t);a=Object.assign(Object.create(cr.prototype),{name:"BVH",running:!1,worker:r}),setTimeout(()=>URL.revokeObjectURL(t),3e4)}else a=new cr}catch{a=null}return{async generate(e,t){let r=e.attributes.position,n=e.index;if(a){let o=r.array.slice(),i=n.array.slice(),c;try{let d=a.runTask(a.worker,e,t),p=new Promise((u,l)=>{c=setTimeout(()=>l(new Error("worker timeout")),2e4)});return await Promise.race([d,p])}catch{a.worker.onmessage=null,r.array=o,n.array=i}finally{clearTimeout(c)}}return new Ut(e,t)},dispose(){a?.worker?.terminate()}}}var ya=class extends qo{constructor(e){super(e),this.type=Ae}parse(e){let i=function(V,oe){switch(V){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(oe||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(oe||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(oe||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(oe||""))}},l=function(V,oe,se){oe=oe||1024;let ee=V.pos,z=-1,q=0,re="",C=String.fromCharCode.apply(null,new Uint16Array(V.subarray(ee,ee+128)));for(;0>(z=C.indexOf(`
`))&&q<oe&&ee<V.byteLength;)re+=C,q+=C.length,ee+=128,C=String.fromCharCode.apply(null,new Uint16Array(V.subarray(ee,ee+128)));return-1<z?(se!==!1&&(V.pos+=q+z+1),re+C.slice(0,z)):!1},s=function(V){let oe=/^#\?(\S+)/,se=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,A=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,ee=/^\s*FORMAT=(\S+)\s*$/,z=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,q={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},re,C;for((V.pos>=V.byteLength||!(re=l(V)))&&i(1,"no header found"),(C=re.match(oe))||i(3,"bad initial token"),q.valid|=1,q.programtype=C[1],q.string+=re+`
`;re=l(V),re!==!1;){if(q.string+=re+`
`,re.charAt(0)==="#"){q.comments+=re+`
`;continue}if((C=re.match(se))&&(q.gamma=parseFloat(C[1])),(C=re.match(A))&&(q.exposure=parseFloat(C[1])),(C=re.match(ee))&&(q.valid|=2,q.format=C[1]),(C=re.match(z))&&(q.valid|=4,q.height=parseInt(C[1],10),q.width=parseInt(C[2],10)),q.valid&2&&q.valid&4)break}return q.valid&2||i(3,"missing format specifier"),q.valid&4||i(3,"missing image size specifier"),q},b=function(V,oe,se){let A=oe;if(A<8||A>32767||V[0]!==2||V[1]!==2||V[2]&128)return new Uint8Array(V);A!==(V[2]<<8|V[3])&&i(3,"wrong scanline width");let ee=new Uint8Array(4*oe*se);ee.length||i(4,"unable to allocate buffer space");let z=0,q=0,re=4*A,C=new Uint8Array(4),D=new Uint8Array(re),L=se;for(;L>0&&q<V.byteLength;){q+4>V.byteLength&&i(1),C[0]=V[q++],C[1]=V[q++],C[2]=V[q++],C[3]=V[q++],(C[0]!=2||C[1]!=2||(C[2]<<8|C[3])!=A)&&i(3,"bad rgbe scanline format");let k=0,j;for(;k<re&&q<V.byteLength;){j=V[q++];let ne=j>128;if(ne&&(j-=128),(j===0||k+j>re)&&i(3,"bad scanline data"),ne){let Y=V[q++];for(let he=0;he<j;he++)D[k++]=Y}else D.set(V.subarray(q,q+j),k),k+=j,q+=j}let Z=A;for(let ne=0;ne<Z;ne++){let Y=0;ee[z]=D[ne+Y],Y+=A,ee[z+1]=D[ne+Y],Y+=A,ee[z+2]=D[ne+Y],Y+=A,ee[z+3]=D[ne+Y],z+=4}L--}return ee},T=function(V,oe,se,A){let ee=V[oe+3],z=Math.pow(2,ee-128)/255;se[A+0]=V[oe+0]*z,se[A+1]=V[oe+1]*z,se[A+2]=V[oe+2]*z,se[A+3]=1},I=function(V,oe,se,A){let ee=V[oe+3],z=Math.pow(2,ee-128)/255;se[A+0]=Fe.toHalfFloat(Math.min(V[oe+0]*z,65504)),se[A+1]=Fe.toHalfFloat(Math.min(V[oe+1]*z,65504)),se[A+2]=Fe.toHalfFloat(Math.min(V[oe+2]*z,65504)),se[A+3]=Fe.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let _=s(m),P=_.width,N=_.height,H=b(m.subarray(m.pos),P,N),K,ae,ie;switch(this.type){case pe:ie=H.length/4;let V=new Float32Array(ie*4);for(let se=0;se<ie;se++)T(H,se*4,V,se*4);K=V,ae=pe;break;case Ae:ie=H.length/4;let oe=new Uint16Array(ie*4);for(let se=0;se<ie;se++)I(H,se*4,oe,se*4);K=oe,ae=Ae;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:P,height:N,data:K,header:_.string,gamma:_.gamma,exposure:_.exposure,type:ae,colorSpace:_r,minFilter:xe,magFilter:xe,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var ur=Wt,ba=class a extends Uo{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,r,n){let o=this,i=new Vo(o.manager);i.setPriority(o.priority),i.setCache(o.cache),i.setPath(o.path),i.setRequestHeader(o.requestHeader),i.setWithCredentials(o.withCredentials),i.load(e,function(c){try{t(o.parse(c))}catch(d){n?n(d):console.error(d),o.manager.itemError(e)}},r,n)}parse(e){let t=this;function r(f,v){if(f.nodeType!==1||(v=I(f,v),v.display==="none"))return;f.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let h=K(f),y=!1,B=null;switch(f.nodeName){case"path":f.hasAttribute("d")&&(B=n(f));break;case"rect":B=d(f);break;case"polygon":B=p(f);break;case"polyline":B=u(f);break;case"circle":B=l(f);break;case"ellipse":B=s(f);break;case"line":B=b(f);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":y=!0;break;case"use":let M=(f.getAttributeNS("http://www.w3.org/1999/xlink","href")||f.getAttribute("href")||"").substring(1),S=f.viewportElement.getElementById(M);S?r(S,v):console.warn("SVGLoader: 'use node' references non-existent node id: "+M);break;default:}if(B){mn.test(v.fill)&&(v.fill=v.color),mn.test(v.stroke)&&(v.stroke=v.color),v.fill!==void 0&&v.fill!=="none"&&!v.fill.startsWith("url")&&B.color.setStyle(v.fill,ur),V(B,J),re.push(B);let R=Object.assign({},v);R.strokeWidth=v.strokeWidth*z(J),B.userData={node:f,style:R,transform:J.clone(),gradients:D}}let U=f.childNodes;for(let R=0;R<U.length;R++){let M=U[R];y||M.nodeName!=="symbol"&&r(M,v)}h&&(L.pop(),L.length>0?J.copy(L[L.length-1]):J.identity())}function n(f){let v=new ht,h=new ce,y=new ce,B=new ce,U=!1,R=f.getAttribute("d");if(R===""||R==="none")return null;let M=R.match(/[a-df-z][^a-df-z]*/ig);for(let S=0,E=M.length;S<E;S++){let W=M[S],F=W.charAt(0),Q=W.slice(1).trim();U===!0&&(F!=="M"&&F!=="m"&&F!=="Z"&&F!=="z"&&v.moveTo(B.x,B.y),U=!1);let w;switch(F){case"M":w=_(Q);for(let x=0,X=w.length;x<X;x+=2)h.x=w[x+0],h.y=w[x+1],y.x=h.x,y.y=h.y,x===0?v.moveTo(h.x,h.y):v.lineTo(h.x,h.y),x===0&&B.copy(h);break;case"H":w=_(Q);for(let x=0,X=w.length;x<X;x++)h.x=w[x],y.x=h.x,y.y=h.y,v.lineTo(h.x,h.y);break;case"V":w=_(Q);for(let x=0,X=w.length;x<X;x++)h.y=w[x],y.x=h.x,y.y=h.y,v.lineTo(h.x,h.y);break;case"L":w=_(Q);for(let x=0,X=w.length;x<X;x+=2)h.x=w[x+0],h.y=w[x+1],y.x=h.x,y.y=h.y,v.lineTo(h.x,h.y);break;case"C":w=_(Q);for(let x=0,X=w.length;x<X;x+=6)v.bezierCurveTo(w[x+0],w[x+1],w[x+2],w[x+3],w[x+4],w[x+5]),y.x=w[x+2],y.y=w[x+3],h.x=w[x+4],h.y=w[x+5];break;case"S":w=_(Q);for(let x=0,X=w.length;x<X;x+=4)v.bezierCurveTo(m(h.x,y.x),m(h.y,y.y),w[x+0],w[x+1],w[x+2],w[x+3]),y.x=w[x+0],y.y=w[x+1],h.x=w[x+2],h.y=w[x+3];break;case"Q":w=_(Q);for(let x=0,X=w.length;x<X;x+=4)v.quadraticCurveTo(w[x+0],w[x+1],w[x+2],w[x+3]),y.x=w[x+0],y.y=w[x+1],h.x=w[x+2],h.y=w[x+3];break;case"T":w=_(Q);for(let x=0,X=w.length;x<X;x+=2){let we=m(h.x,y.x),Ie=m(h.y,y.y);v.quadraticCurveTo(we,Ie,w[x+0],w[x+1]),y.x=we,y.y=Ie,h.x=w[x+0],h.y=w[x+1]}break;case"A":w=_(Q,[3,4],7);for(let x=0,X=w.length;x<X;x+=7){if(w[x+5]==h.x&&w[x+6]==h.y)continue;let we=h.clone();h.x=w[x+5],h.y=w[x+6],y.x=h.x,y.y=h.y,i(v,w[x],w[x+1],w[x+2],w[x+3],w[x+4],we,h)}break;case"m":w=_(Q);for(let x=0,X=w.length;x<X;x+=2)h.x+=w[x+0],h.y+=w[x+1],y.x=h.x,y.y=h.y,x===0?v.moveTo(h.x,h.y):v.lineTo(h.x,h.y),x===0&&B.copy(h);break;case"h":w=_(Q);for(let x=0,X=w.length;x<X;x++)h.x+=w[x],y.x=h.x,y.y=h.y,v.lineTo(h.x,h.y);break;case"v":w=_(Q);for(let x=0,X=w.length;x<X;x++)h.y+=w[x],y.x=h.x,y.y=h.y,v.lineTo(h.x,h.y);break;case"l":w=_(Q);for(let x=0,X=w.length;x<X;x+=2)h.x+=w[x+0],h.y+=w[x+1],y.x=h.x,y.y=h.y,v.lineTo(h.x,h.y);break;case"c":w=_(Q);for(let x=0,X=w.length;x<X;x+=6)v.bezierCurveTo(h.x+w[x+0],h.y+w[x+1],h.x+w[x+2],h.y+w[x+3],h.x+w[x+4],h.y+w[x+5]),y.x=h.x+w[x+2],y.y=h.y+w[x+3],h.x+=w[x+4],h.y+=w[x+5];break;case"s":w=_(Q);for(let x=0,X=w.length;x<X;x+=4)v.bezierCurveTo(m(h.x,y.x),m(h.y,y.y),h.x+w[x+0],h.y+w[x+1],h.x+w[x+2],h.y+w[x+3]),y.x=h.x+w[x+0],y.y=h.y+w[x+1],h.x+=w[x+2],h.y+=w[x+3];break;case"q":w=_(Q);for(let x=0,X=w.length;x<X;x+=4)v.quadraticCurveTo(h.x+w[x+0],h.y+w[x+1],h.x+w[x+2],h.y+w[x+3]),y.x=h.x+w[x+0],y.y=h.y+w[x+1],h.x+=w[x+2],h.y+=w[x+3];break;case"t":w=_(Q);for(let x=0,X=w.length;x<X;x+=2){let we=m(h.x,y.x),Ie=m(h.y,y.y);v.quadraticCurveTo(we,Ie,h.x+w[x+0],h.y+w[x+1]),y.x=we,y.y=Ie,h.x=h.x+w[x+0],h.y=h.y+w[x+1]}break;case"a":w=_(Q,[3,4],7);for(let x=0,X=w.length;x<X;x+=7){if(w[x+5]==0&&w[x+6]==0)continue;let we=h.clone();h.x+=w[x+5],h.y+=w[x+6],y.x=h.x,y.y=h.y,i(v,w[x],w[x+1],w[x+2],w[x+3],w[x+4],we,h)}break;case"Z":case"z":v.currentPath.autoClose=!0,v.currentPath.curves.length>0&&(h.copy(B),v.currentPath.currentPoint.copy(h),U=!0);break;default:console.warn(W)}}return v}function o(f){if(!(!f.sheet||!f.sheet.cssRules||!f.sheet.cssRules.length))for(let v=0;v<f.sheet.cssRules.length;v++){let h=f.sheet.cssRules[v];if(h.type!==1)continue;let y=h.selectorText.split(/,/gm).filter(Boolean).map(U=>U.trim()),B={};for(let U=0;U<h.style.length;U++){let R=h.style[U];B[R]=h.style.getPropertyValue(R)}for(let U=0;U<y.length;U++)C.set(y[U],Object.assign(C.get(y[U])||{},B))}}function i(f,v,h,y,B,U,R,M){if(v==0||h==0){f.lineTo(M.x,M.y);return}y=y*Math.PI/180,v=Math.abs(v),h=Math.abs(h);let S=(R.x-M.x)/2,E=(R.y-M.y)/2,W=Math.cos(y)*S+Math.sin(y)*E,F=-Math.sin(y)*S+Math.cos(y)*E,Q=v*v,w=h*h,x=W*W,X=F*F,we=x/Q+X/w;if(we>1){let et=Math.sqrt(we);v=et*v,h=et*h,Q=v*v,w=h*h}let Ie=Q*X+w*x,Je=(Q*w-Ie)/Ie,Me=Math.sqrt(Math.max(0,Je));B===U&&(Me=-Me);let Te=Me*v*F/h,Be=-Me*h*W/v,Ve=Math.cos(y)*Te-Math.sin(y)*Be+(R.x+M.x)/2,vt=Math.sin(y)*Te+Math.cos(y)*Be+(R.y+M.y)/2,it=c(1,0,(W-Te)/v,(F-Be)/h),nt=c((W-Te)/v,(F-Be)/h,(-W-Te)/v,(-F-Be)/h)%(Math.PI*2);f.currentPath.absellipse(Ve,vt,v,h,it,it+nt,U===0,y)}function c(f,v,h,y){let B=f*h+v*y,U=Math.sqrt(f*f+v*v)*Math.sqrt(h*h+y*y),R=Math.acos(Math.max(-1,Math.min(1,B/U)));return f*y-v*h<0&&(R=-R),R}function d(f){let v=H(f.getAttribute("x")||0),h=H(f.getAttribute("y")||0),y=H(f.getAttribute("width")),B=H(f.getAttribute("height")),U=Math.min(H(f.getAttribute("rx")||f.getAttribute("ry")||0),y/2),R=Math.min(H(f.getAttribute("ry")||f.getAttribute("rx")||0),B/2);if(y<=0||B<=0)return null;let M=1-.551915024494,S=new ht;return S.moveTo(v+U,h),S.lineTo(v+y-U,h),(U!==0||R!==0)&&S.bezierCurveTo(v+y-U*M,h,v+y,h+R*M,v+y,h+R),S.lineTo(v+y,h+B-R),(U!==0||R!==0)&&S.bezierCurveTo(v+y,h+B-R*M,v+y-U*M,h+B,v+y-U,h+B),S.lineTo(v+U,h+B),(U!==0||R!==0)&&S.bezierCurveTo(v+U*M,h+B,v,h+B-R*M,v,h+B-R),S.lineTo(v,h+R),(U!==0||R!==0)&&S.bezierCurveTo(v,h+R*M,v+U*M,h,v+U,h),S}function p(f){function v(U,R,M){let S=H(R),E=H(M);B===0?y.moveTo(S,E):y.lineTo(S,E),B++}let h=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,y=new ht,B=0;return f.getAttribute("points").replace(h,v),y.currentPath.autoClose=!0,y}function u(f){function v(U,R,M){let S=H(R),E=H(M);B===0?y.moveTo(S,E):y.lineTo(S,E),B++}let h=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,y=new ht,B=0;return f.getAttribute("points").replace(h,v),y.currentPath.autoClose=!1,y}function l(f){let v=H(f.getAttribute("cx")||0),h=H(f.getAttribute("cy")||0),y=H(f.getAttribute("r")||0);if(y===0)return null;let B=new ir;B.absarc(v,h,y,0,Math.PI*2);let U=new ht;return U.subPaths.push(B),U}function s(f){let v=H(f.getAttribute("cx")||0),h=H(f.getAttribute("cy")||0),y=H(f.getAttribute("rx")||0),B=H(f.getAttribute("ry")||0);if(y===0||B===0)return null;let U=new ir;U.absellipse(v,h,y,B,0,Math.PI*2);let R=new ht;return R.subPaths.push(U),R}function b(f){let v=H(f.getAttribute("x1")||0),h=H(f.getAttribute("y1")||0),y=H(f.getAttribute("x2")||0),B=H(f.getAttribute("y2")||0),U=new ht;return U.moveTo(v,h),U.lineTo(y,B),U.currentPath.autoClose=!1,U}function T(f){let v="http://www.w3.org/1999/xlink",h=f.querySelectorAll("linearGradient, radialGradient"),y=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],B=new Map;for(let R of h){let M=R.getAttribute("id");if(!M)continue;let S={type:R.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},E=R.getAttributeNS(v,"href")||R.getAttribute("href")||"";E.startsWith("#")&&(S.href=E.substring(1));for(let F of y)R.hasAttribute(F)&&(S.attrs[F]=R.getAttribute(F));let W=R.querySelectorAll("stop");if(W.length>0){S.stops=[];for(let F of W){let Q=F.getAttribute("stop-color");!Q&&F.style&&(Q=F.style["stop-color"]),Q||(Q="#000");let w=F.getAttribute("stop-opacity");(w===null||w==="")&&F.style&&(w=F.style["stop-opacity"]),w=w===null||w===""||w===void 0?1:Math.max(0,Math.min(1,parseFloat(w)));let x=F.getAttribute("offset")||"0",X=Math.max(0,Math.min(1,parseFloat(x)/(x.trim().endsWith("%")?100:1)));S.stops.push({offset:X,color:Q,opacity:w})}}B.set(M,S)}function U(R,M){let S=B.get(R);if(!S||M.has(R))return S;if(M.add(R),S.href&&B.has(S.href)){let E=U(S.href,M);if(E){S.stops||(S.stops=E.stops);for(let W in E.attrs)W in S.attrs||(S.attrs[W]=E.attrs[W])}}return S}for(let R of B.keys())U(R,new Set);for(let[R,M]of B){let F=function(Q){return typeof Q!="string"?0:Q.endsWith("%")?parseFloat(Q)/100:H(Q)},S=M.attrs,E=S.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",W={type:M.type,gradientUnits:E,spreadMethod:S.spreadMethod==="reflect"||S.spreadMethod==="repeat"?S.spreadMethod:"pad",gradientTransform:null,stops:(M.stops||[]).slice().sort((Q,w)=>Q.offset-w.offset)};if(S.gradientTransform&&(W.gradientTransform=new Ce,ie(S.gradientTransform,W.gradientTransform)),M.type==="linearGradient")W.x1=S.x1!==void 0?F(S.x1):0,W.y1=S.y1!==void 0?F(S.y1):0,W.x2=S.x2!==void 0?F(S.x2):E==="objectBoundingBox"?1:0,W.y2=S.y2!==void 0?F(S.y2):0;else{let Q=E==="objectBoundingBox"?.5:0,w=E==="objectBoundingBox"?.5:0;W.cx=S.cx!==void 0?F(S.cx):Q,W.cy=S.cy!==void 0?F(S.cy):Q,W.r=S.r!==void 0?F(S.r):w,W.fx=S.fx!==void 0?F(S.fx):W.cx,W.fy=S.fy!==void 0?F(S.fy):W.cy}D[R]=W}}function I(f,v){v=Object.assign({},v);let h={};if(f.hasAttribute("class")){let R=f.getAttribute("class").split(/\s/).filter(Boolean).map(M=>M.trim());for(let M=0;M<R.length;M++)h=Object.assign(h,C.get("."+R[M]))}f.hasAttribute("id")&&(h=Object.assign(h,C.get("#"+f.getAttribute("id"))));function y(R,M,S){S===void 0&&(S=function(W){return W}),f.hasAttribute(R)&&(v[M]=S(f.getAttribute(R))),h[R]&&(v[M]=S(h[R])),f.style&&f.style[R]!==""&&(v[M]=S(f.style[R]))}function B(R){return Math.max(0,Math.min(1,H(R)))}function U(R){return Math.max(0,H(R))}return y("color","color"),y("fill","fill"),y("fill-opacity","fillOpacity",B),y("fill-rule","fillRule"),y("opacity","opacity",B),y("stroke","stroke"),y("stroke-opacity","strokeOpacity",B),y("stroke-width","strokeWidth",U),y("stroke-linejoin","strokeLineJoin"),y("stroke-linecap","strokeLineCap"),y("stroke-miterlimit","strokeMiterLimit",U),y("visibility","visibility"),y("display","display"),v}function m(f,v){return f-(v-f)}function _(f,v,h){if(typeof f!="string")throw new TypeError("Invalid input: "+typeof f);let y={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},B=0,U=1,R=2,M=3,S=B,E=!0,W="",F="",Q=[];function w(Ie,Je,Me){let Te=new SyntaxError('Unexpected character "'+Ie+'" at index '+Je+".");throw Te.partial=Me,Te}function x(){W!==""&&(F===""?Q.push(Number(W)):Q.push(Number(W)*Math.pow(10,Number(F)))),W="",F=""}let X,we=f.length;for(let Ie=0;Ie<we;Ie++){if(X=f[Ie],Array.isArray(v)&&v.includes(Q.length%h)&&y.FLAGS.test(X)){S=U,W=X,x();continue}if(S===B){if(y.WHITESPACE.test(X))continue;if(y.DIGIT.test(X)||y.SIGN.test(X)){S=U,W=X;continue}if(y.POINT.test(X)){S=R,W=X;continue}y.COMMA.test(X)&&(E&&w(X,Ie,Q),E=!0)}if(S===U){if(y.DIGIT.test(X)){W+=X;continue}if(y.POINT.test(X)){W+=X,S=R;continue}if(y.EXP.test(X)){S=M;continue}y.SIGN.test(X)&&W.length===1&&y.SIGN.test(W[0])&&w(X,Ie,Q)}if(S===R){if(y.DIGIT.test(X)){W+=X;continue}if(y.EXP.test(X)){S=M;continue}y.POINT.test(X)&&W[W.length-1]==="."&&w(X,Ie,Q)}if(S===M){if(y.DIGIT.test(X)){F+=X;continue}if(y.SIGN.test(X)){if(F===""){F+=X;continue}F.length===1&&y.SIGN.test(F)&&w(X,Ie,Q)}}y.WHITESPACE.test(X)?(x(),S=B,E=!1):y.COMMA.test(X)?(x(),S=B,E=!0):y.SIGN.test(X)?(x(),S=U,W=X):y.POINT.test(X)?(x(),S=R,W=X):w(X,Ie,Q)}return x(),Q}let P=["mm","cm","in","pt","pc","px"],N={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function H(f){let v="px";if(typeof f=="string"||f instanceof String)for(let y=0,B=P.length;y<B;y++){let U=P[y];if(f.endsWith(U)){v=U,f=f.substring(0,f.length-U.length);break}}let h;return v==="px"&&t.defaultUnit!=="px"?h=N.in[t.defaultUnit]/t.defaultDPI:(h=N[v][t.defaultUnit],h<0&&(h=N[v].in*t.defaultDPI)),h*parseFloat(f)}function K(f){if(!(f.hasAttribute("transform")||f.nodeName==="use"&&(f.hasAttribute("x")||f.hasAttribute("y"))))return null;let v=ae(f);return L.length>0&&v.premultiply(L[L.length-1]),J.copy(v),L.push(v),v}function ae(f){let v=new Ce;if(f.nodeName==="use"&&(f.hasAttribute("x")||f.hasAttribute("y"))){let h=H(f.getAttribute("x")||0),y=H(f.getAttribute("y")||0);v.makeTranslation(h,y)}return f.hasAttribute("transform")&&ie(f.getAttribute("transform"),v),v}function ie(f,v){let h=k,y=f.split(")");for(let B=y.length-1;B>=0;B--){let U=y[B].trim();if(U==="")continue;let R=U.indexOf("("),M=U.length;if(R>0&&R<M){let S=U.slice(B>0&&U[0]===","?1:0,R).trim(),E=_(U.slice(R+1));switch(h.identity(),S){case"translate":if(E.length>=1){let W=E[0],F=0;E.length>=2&&(F=E[1]),h.makeTranslation(W,F)}break;case"rotate":if(E.length>=1){let W=0,F=0,Q=0;W=E[0]*Math.PI/180,E.length>=3&&(F=E[1],Q=E[2]),j.makeTranslation(-F,-Q),Z.makeRotation(W),ne.multiplyMatrices(Z,j),j.makeTranslation(F,Q),h.multiplyMatrices(j,ne)}break;case"scale":if(E.length>=1){let W=E[0],F=W;E.length>=2&&(F=E[1]),h.makeScale(W,F)}break;case"skewX":E.length===1&&h.set(1,Math.tan(E[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":E.length===1&&h.set(1,0,0,Math.tan(E[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":E.length===6&&h.set(E[0],E[2],E[4],E[1],E[3],E[5],0,0,1);break}v.premultiply(h)}}return v}function V(f,v){function h(R){he.set(R.x,R.y,1).applyMatrix3(v),R.set(he.x,he.y)}function y(R){let M=R.xRadius,S=R.yRadius,E=Math.cos(R.aRotation),W=Math.sin(R.aRotation),F=new de(M*E,M*W,0),Q=new de(-S*W,S*E,0),w=F.applyMatrix3(v),x=Q.applyMatrix3(v),X=k.set(w.x,x.x,0,w.y,x.y,0,0,0,1),we=j.copy(X).invert(),Me=Z.copy(we).transpose().multiply(we).elements,Te=q(Me[0],Me[1],Me[4]),Be=Math.sqrt(Te.rt1),Ve=Math.sqrt(Te.rt2);if(R.xRadius=1/Be,R.yRadius=1/Ve,R.aRotation=Math.atan2(Te.sn,Te.cs),!((R.aEndAngle-R.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let it=j.set(Be,0,0,0,Ve,0,0,0,1),nt=Z.set(Te.cs,Te.sn,0,-Te.sn,Te.cs,0,0,0,1),et=it.multiply(nt).multiply(X),xt=tt=>{let{x:Kt,y:pr}=new de(Math.cos(tt),Math.sin(tt),0).applyMatrix3(et);return Math.atan2(pr,Kt)};R.aStartAngle=xt(R.aStartAngle),R.aEndAngle=xt(R.aEndAngle),oe(v)&&(R.aClockwise=!R.aClockwise)}}function B(R){let M=A(v),S=ee(v);R.xRadius*=M,R.yRadius*=S;let E=M>Number.EPSILON?Math.atan2(v.elements[1],v.elements[0]):Math.atan2(-v.elements[3],v.elements[4]);R.aRotation+=E,oe(v)&&(R.aStartAngle*=-1,R.aEndAngle*=-1,R.aClockwise=!R.aClockwise)}let U=f.subPaths;for(let R=0,M=U.length;R<M;R++){let E=U[R].curves;for(let W=0;W<E.length;W++){let F=E[W];F.isLineCurve?(h(F.v1),h(F.v2)):F.isCubicBezierCurve?(h(F.v0),h(F.v1),h(F.v2),h(F.v3)):F.isQuadraticBezierCurve?(h(F.v0),h(F.v1),h(F.v2)):F.isEllipseCurve&&(Y.set(F.aX,F.aY),h(Y),F.aX=Y.x,F.aY=Y.y,se(v)?y(F):B(F))}}}function oe(f){let v=f.elements;return v[0]*v[4]-v[1]*v[3]<0}function se(f){let v=f.elements,h=v[0]*v[3]+v[1]*v[4];if(h===0)return!1;let y=A(f),B=ee(f);return Math.abs(h/(y*B))>Number.EPSILON}function A(f){let v=f.elements;return Math.sqrt(v[0]*v[0]+v[1]*v[1])}function ee(f){let v=f.elements;return Math.sqrt(v[3]*v[3]+v[4]*v[4])}function z(f){let v=f.elements,h=v[0]*v[4]-v[1]*v[3];return Math.sqrt(Math.abs(h))}function q(f,v,h){let y,B,U,R,M,S=f+h,E=f-h,W=Math.sqrt(E*E+4*v*v);return S>0?(y=.5*(S+W),M=1/y,B=f*M*h-v*M*v):S<0?B=.5*(S-W):(y=.5*W,B=-.5*W),E>0?U=E+W:U=E-W,Math.abs(U)>2*Math.abs(v)?(M=-2*v/U,R=1/Math.sqrt(1+M*M),U=M*R):Math.abs(v)===0?(U=1,R=0):(M=-.5*U/v,U=1/Math.sqrt(1+M*M),R=M*U),E>0&&(M=U,U=-R,R=M),{rt1:y,rt2:B,cs:U,sn:R}}let re=[],C=new Map,D=Object.create(null),L=[],k=new Ce,j=new Ce,Z=new Ce,ne=new Ce,Y=new ce,he=new de,J=new Ce,le=new DOMParser().parseFromString(e,"image/svg+xml");return T(le),le.querySelectorAll("style").forEach(o),r(le.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:re,gradients:D,xml:le.documentElement}}static createFillMaterial(e){let t=e.userData.style;if(t.fill===void 0||t.fill==="none")return null;let r=e.color,n=null,o=pn.exec(t.fill);if(o){let c=e.userData.gradients&&e.userData.gradients[o[1]];n=Ws(c,e)}let i=new or({opacity:t.fillOpacity*(t.opacity||1),transparent:!0,side:Qe,depthWrite:!1});return n!==null?i.map=n:i.color=r,i}static createStrokeMaterial(e){let t=e.userData.style;return t.stroke===void 0||t.stroke==="none"?null:(pn.test(t.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new or({color:new Pe().setStyle(t.stroke,ur),opacity:t.strokeOpacity*(t.opacity||1),transparent:!0,side:Qe,depthWrite:!1}))}static createShapes(e){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),e.toShapes()}static getStrokeStyle(e,t,r,n,o){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",r=r!==void 0?r:"miter",n=n!==void 0?n:"butt",o=o!==void 0?o:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:r,strokeLineCap:n,strokeMiterLimit:o}}static pointsToStroke(e,t,r,n){let o=[],i=[],c=[];if(a.pointsToStrokeWithBuffers(e,t,r,n,o,i,c)===0)return null;let d=new De;return d.setAttribute("position",new St(o,3)),d.setAttribute("normal",new St(i,3)),d.setAttribute("uv",new St(c,2)),d}static pointsToStrokeWithBuffers(e,t,r,n,o,i,c,d){let p=new ce,u=new ce,l=new ce,s=new ce,b=new ce,T=new ce,I=new ce,m=new ce,_=new ce,P=new ce,N=new ce,H=new ce,K=new ce,ae=new ce,ie=new ce,V=new ce,oe=new ce;r=r!==void 0?r:12,n=n!==void 0?n:.001,d=d!==void 0?d:0,e=R(e),(e.length===1||e.length===2&&e[0].distanceTo(e[1])<n)&&(t.strokeLineCap==="round"||t.strokeLineCap==="square")&&(e=[e[0],new ce(e[0].x+n,e[0].y)]);let A=e.length;if(A<2)return 0;let ee=e[0].equals(e[A-1]),z,q=e[0],re,C=t.strokeWidth/2,D=1/(A-1),L=0,k,j,Z,ne,Y=!1,he=0,J=d*3,le=d*2;fe(e[0],e[1],p).multiplyScalar(C),m.copy(e[0]).sub(p),_.copy(e[0]).add(p),P.copy(m),N.copy(_);for(let M=1;M<A;M++){z=e[M],M===A-1?ee?re=e[1]:re=void 0:re=e[M+1];let S=p;if(fe(q,z,S),l.copy(S).multiplyScalar(C),H.copy(z).sub(l),K.copy(z).add(l),k=L+D,j=!1,re!==void 0){fe(z,re,u),l.copy(u).multiplyScalar(C),ae.copy(z).sub(l),ie.copy(z).add(l),Z=!0,l.subVectors(re,q),S.dot(l)<0&&(Z=!1),M===1&&(Y=Z),l.subVectors(re,z),l.normalize();let E=Math.abs(S.dot(l));if(E>Number.EPSILON){let W=C/E;l.multiplyScalar(-W),s.subVectors(z,q),b.copy(s).setLength(W).add(l),V.copy(b).negate();let F=b.length(),Q=s.length();s.divideScalar(Q),T.subVectors(re,z);let w=T.length();if(T.divideScalar(w),-s.dot(V)<Q&&T.dot(V)<w&&(j=!0),oe.copy(b).add(z),V.add(z),j){let x=Z?_:m,X=(oe.x-x.x)*(V.y-x.y)-(oe.y-x.y)*(V.x-x.x);(Z&&X<0||!Z&&X>0)&&V.copy(x)}switch(ne=!1,j?Z?(ie.copy(V),K.copy(V)):(ae.copy(V),H.copy(V)):h(),t.strokeLineJoin){case"bevel":y(Z,j,k);break;case"round":B(Z,j),Z?v(z,H,ae,k,0):v(z,ie,K,k,1);break;default:let x=C*t.strokeMiterLimit/F;if(x<1)if(t.strokeLineJoin!=="miter-clip"){y(Z,j,k);break}else B(Z,j),Z?(T.subVectors(oe,H).multiplyScalar(x).add(H),I.subVectors(oe,ae).multiplyScalar(x).add(ae),f(H,k,0),f(T,k,0),f(z,k,.5),f(z,k,.5),f(T,k,0),f(I,k,0),f(z,k,.5),f(I,k,0),f(ae,k,0)):(T.subVectors(oe,K).multiplyScalar(x).add(K),I.subVectors(oe,ie).multiplyScalar(x).add(ie),f(K,k,1),f(z,k,.5),f(T,k,1),f(z,k,.5),f(I,k,1),f(T,k,1),f(z,k,.5),f(ie,k,1),f(I,k,1));else j?(Z?(f(_,L,1),f(m,L,0),f(oe,k,0),f(_,L,1),f(oe,k,0),f(V,k,1)):(f(_,L,1),f(m,L,0),f(oe,k,1),f(m,L,0),f(V,k,0),f(oe,k,1)),Z?ae.copy(oe):ie.copy(oe)):Z?(f(H,k,0),f(oe,k,0),f(z,k,.5),f(z,k,.5),f(oe,k,0),f(ae,k,0)):(f(K,k,1),f(z,k,.5),f(oe,k,1),f(z,k,.5),f(ie,k,1),f(oe,k,1)),ne=!0;break}}else h()}else h();!ee&&M===A-1&&U(e[0],P,N,Z,!0,L),L=k,q=z,m.copy(ae),_.copy(ie)}if(!ee)U(z,H,K,Z,!1,k);else if(j&&o){let M=oe,S=V;Y!==Z&&(M=V,S=oe),Z?(ne||Y)&&(S.toArray(o,0),S.toArray(o,9),ne&&M.toArray(o,3)):(ne||!Y)&&(S.toArray(o,3),S.toArray(o,9),ne&&M.toArray(o,0))}if(o){let M=[new ce,new ce,new ce],S=d*3;for(let E=S;E<J;E+=9)M[0].set(o[E],o[E+1]),M[1].set(o[E+3],o[E+4]),M[2].set(o[E+6],o[E+7]),Ir.area(M)<0&&(o[E+3]=M[0].x,o[E+4]=M[0].y)}return he;function fe(M,S,E){return E.subVectors(S,M),E.set(-E.y,E.x).normalize()}function f(M,S,E){o&&(o[J]=M.x,o[J+1]=M.y,o[J+2]=0,i&&(i[J]=0,i[J+1]=0,i[J+2]=1),J+=3,c&&(c[le]=S,c[le+1]=E,le+=2)),he+=3}function v(M,S,E,W,F){p.copy(S).sub(M).normalize(),u.copy(E).sub(M).normalize();let Q=Math.PI,w=p.dot(u);Math.abs(w)<1&&(Q=Math.abs(Math.acos(w))),Q/=r,l.copy(S);for(let x=0,X=r-1;x<X;x++)s.copy(l).rotateAround(M,Q),f(l,W,F),f(s,W,F),f(M,W,.5),l.copy(s);f(l,W,F),f(E,W,F),f(M,W,.5)}function h(){f(_,L,1),f(m,L,0),f(H,k,0),f(_,L,1),f(H,k,0),f(K,k,1)}function y(M,S,E){S?M?(f(_,L,1),f(m,L,0),f(H,k,0),f(_,L,1),f(H,k,0),f(V,k,1),f(H,E,0),f(ae,E,0),f(V,E,.5)):(f(_,L,1),f(m,L,0),f(K,k,1),f(m,L,0),f(V,k,0),f(K,k,1),f(K,E,1),f(V,E,0),f(ie,E,1)):M?(f(H,E,0),f(ae,E,0),f(z,E,.5)):(f(K,E,1),f(z,E,.5),f(ie,E,1))}function B(M,S){S&&(M?(f(_,L,1),f(m,L,0),f(H,k,0),f(_,L,1),f(H,k,0),f(V,k,1),f(H,L,0),f(z,k,.5),f(V,k,1),f(z,k,.5),f(ae,L,0),f(V,k,1)):(f(_,L,1),f(m,L,0),f(K,k,1),f(m,L,0),f(V,k,0),f(K,k,1),f(K,L,1),f(V,k,0),f(z,k,.5),f(z,k,.5),f(V,k,0),f(ie,L,1)))}function U(M,S,E,W,F,Q){switch(t.strokeLineCap){case"round":F?v(M,E,S,Q,.5):v(M,S,E,Q,.5);break;case"square":if(F)p.subVectors(S,M),u.set(p.y,-p.x),l.addVectors(p,u).add(M),s.subVectors(u,p).add(M),W?(l.toArray(o,3),s.toArray(o,0),s.toArray(o,9)):(l.toArray(o,3),c[7]===1?s.toArray(o,9):l.toArray(o,9),s.toArray(o,0));else{p.subVectors(E,M),u.set(p.y,-p.x),l.addVectors(p,u).add(M),s.subVectors(u,p).add(M);let w=o.length;W?(l.toArray(o,w-3),s.toArray(o,w-6),s.toArray(o,w-12)):(s.toArray(o,w-6),l.toArray(o,w-3),s.toArray(o,w-12))}break;default:break}}function R(M){let S=!1;for(let W=1,F=M.length-1;W<F;W++)if(M[W].distanceTo(M[W+1])<n){S=!0;break}if(!S)return M;let E=[];E.push(M[0]);for(let W=1,F=M.length-1;W<F;W++)M[W].distanceTo(M[W+1])>=n&&E.push(M[W]);return E.push(M[M.length-1]),E}}},mn=/^\s*currentcolor\s*$/i,pn=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function Ws(a,e,t=256){if(!a||!Array.isArray(a.stops)||a.stops.length===0)return null;let r=e.userData.transform,n=a.gradientUnits==="objectBoundingBox",o=null;if(n&&(o=Gs(e,r),o===null))return null;function i(l,s,b){b.set(l,s,1),a.gradientTransform&&b.applyMatrix3(a.gradientTransform),n&&b.set(o.minX+b.x*o.width,o.minY+b.y*o.height,1),r&&b.applyMatrix3(r)}let c=document.createElement("canvas"),d;if(a.type==="linearGradient"){c.width=t,c.height=1;let l=c.getContext("2d"),s=l.createLinearGradient(0,0,t,0);gn(s,a.stops),l.fillStyle=s,l.fillRect(0,0,t,1);let b=new de,T=new de;i(a.x1,a.y1,b),i(a.x2,a.y2,T);let I=T.x-b.x,m=T.y-b.y,_=I*I+m*m||1e-20,P=I/_,N=m/_,H=-(P*b.x+N*b.y);d=new Ce().set(P,N,H,0,0,.5,0,0,1)}else{let{cx:l,cy:s,fx:b,fy:T,r:I}=a;if(I<=0)return null;c.width=t,c.height=t;let m=c.getContext("2d"),_=l-I,P=s-I,N=2*I,H=t/N;m.setTransform(H,0,0,H,-_*H,-P*H);let K=m.createRadialGradient(b,T,0,l,s,I);gn(K,a.stops),m.fillStyle=K,m.fillRect(_,P,N,N);let ae=r?r.clone():new Ce;if(n&&ae.multiply(new Ce().set(o.width,0,o.minX,0,o.height,o.minY,0,0,1)),a.gradientTransform&&ae.multiply(a.gradientTransform),ae.determinant()===0)return null;d=new Ce().set(1/N,0,-_/N,0,1/N,-P/N,0,0,1).multiply(ae.invert())}let p=new Mr(c);p.colorSpace=ur,p.flipY=!1,p.matrixAutoUpdate=!1,p.matrix=d;let u=a.spreadMethod==="reflect"?Io:a.spreadMethod==="repeat"?ke:ze;return p.wrapS=u,p.wrapT=u,a.type!=="linearGradient"&&(p.generateMipmaps=!1,p.minFilter=xe),p}function Gs(a,e){let t=e?e.clone().invert():null,r=new ce,n=new Xo;for(let o of a.subPaths)for(let i of o.getPoints())r.copy(i),t&&r.applyMatrix3(t),n.expandByPoint(r);return n.isEmpty()?null:{minX:n.min.x,minY:n.min.y,width:n.max.x-n.min.x,height:n.max.y-n.min.y}}function gn(a,e){let t=new Pe;for(let r of e){let n=r.color;if(r.opacity<1){t.setStyle(r.color,ur);let o=/rgb\(([^)]+)\)/.exec(t.getStyle(ur));o&&(n=`rgba(${o[1]},${r.opacity})`)}a.addColorStop(Math.max(0,Math.min(1,r.offset)),n)}}var Ta=16,Us=[[2,1],[0,2],[0,1]];function pt(a,e){let t=a.attributes.position,r=a.attributes.normal,n=a.index,o=n?n.count:t.count,i=new Map,c=[],d=[],p=[],u=[],l=[],s=new de,b=new de,T=new de,I=new Ce().getNormalMatrix(e),m=e.determinant()<0,_=[0,0,0],P=[0,0,0],N=new Float32Array(t.count*3),H=new Float32Array(t.count*3);for(let K=0;K<t.count;K++)s.fromBufferAttribute(t,K).applyMatrix4(e).toArray(N,K*3),b.fromBufferAttribute(r,K).applyMatrix3(I).normalize().toArray(H,K*3);for(let K=0;K<o;K+=3){for(let se=0;se<3;se++)_[se]=n?n.getX(K+se):K+se;if(s.fromArray(N,_[0]*3),b.fromArray(N,_[1]*3).sub(s),T.fromArray(N,_[2]*3).sub(s),b.cross(T),b.lengthSq()<1e-14)continue;let ae=[Math.abs(b.x),Math.abs(b.y),Math.abs(b.z)],ie=ae[1]>=ae[0]&&ae[1]>=ae[2]?1:ae[0]>=ae[2]?0:2,[V,oe]=Us[ie];for(let se=0;se<3;se++){let A=_[se]*3+ie,ee=i.get(A);if(ee===void 0){ee=c.length/3,i.set(A,ee);let z=_[se]*3,q=H[z],re=H[z+1],C=H[z+2];c.push(N[z],N[z+1],N[z+2]),d.push(q,re,C),p.push(N[z+V]/Ta,N[z+oe]/Ta);let D=[0,0,0];D[V]=1;let L=D[0]*q+D[1]*re+D[2]*C;D[0]-=L*q,D[1]-=L*re,D[2]-=L*C;let k=Math.hypot(...D);k>1e-4&&(D[0]/=k,D[1]/=k,D[2]/=k);let j=[re*D[2]-C*D[1],C*D[0]-q*D[2],q*D[1]-re*D[0]];u.push(k>1e-4?D[0]:0,k>1e-4?D[1]:0,k>1e-4?D[2]:0,j[oe]<0?-1:1)}P[se]=ee}m?l.push(P[0],P[2],P[1]):l.push(P[0],P[1],P[2])}return hr(c,d,p,u,l)}function hr(a,e,t,r,n){let o=new De;return o.setAttribute("position",new ye(new Float32Array(a),3)),o.setAttribute("normal",new ye(new Float32Array(e),3)),o.setAttribute("uv",new ye(new Float32Array(t),2)),o.setAttribute("tangent",new ye(new Float32Array(r),4)),o.setIndex(new ye(new Uint32Array(n),1)),o}function yn(a){if(a.length===1)return a[0];let e={position:3,normal:3,uv:2,tangent:4},t=a.reduce((d,p)=>d+p.attributes.position.count,0),r=a.reduce((d,p)=>d+p.index.count,0),n={},o=new Uint32Array(r),i=0,c=0;for(let d in e)n[d]=new Float32Array(t*e[d]);for(let d of a){for(let u in e)n[u].set(d.attributes[u].array,i*e[u]);let p=d.index.array;for(let u=0;u<p.length;u++)o[c+u]=p[u]+i;i+=d.attributes.position.count,c+=p.length}return hr(n.position,n.normal,n.uv,n.tangent,o)}var bn=a=>new de(1,0,0).cross(a);function wn(a,{lo:e,up:t,only:r=()=>!0}){let n=a.attributes.position,o=a.attributes.normal,i=a.index,c=new de,d=bn(t),p=[];for(let u=0;u<i.count;u+=3){let l=!0;for(let s=0;s<3&&l;s++){let b=i.getX(u+s);c.fromBufferAttribute(n,b).sub(e),l=Math.abs(c.dot(d))<.02&&o.getX(b)*d.x+o.getY(b)*d.y+o.getZ(b)*d.z>.99&&r(n.getX(b))}l&&p.push(u)}return p}function Tn(a,e){let t=a.attributes.position,r=new de,n=new Map,o=new Map,i=u=>{r.fromBufferAttribute(t,u);let l=r.x,s=r.sub(e.lo).dot(e.up),b=`${l.toFixed(3)},${s.toFixed(3)}`;return n.set(b,[l,s]),b};for(let u of wn(a,e)){let l=[0,1,2].map(s=>i(a.index.getX(u+s)));for(let s=0;s<3;s++){let b=[l[s],l[(s+1)%3]],T=`${b[1]}|${b[0]}`;o.has(T)?o.delete(T):o.set(b.join("|"),b)}}let c=new Map([...o.values()]),d=c.keys().next().value,p=[];for(let u=d;p.length<=c.size&&(p.push(n.get(u)),u=c.get(u),!(u===d||!u)););if(p.length!==c.size)throw new Error("outline of the marked face is not one loop");return to(p.map(([u,l])=>({x:u,y:l})))<0?p.reverse():p}var eo=new de(0,-7.86,6.46),Sn=new de(0,.37,12.34),vn=Sn.distanceTo(eo),_n=a=>ro(a,{lo:eo,up:Sn.clone().sub(eo).normalize(),left:-126.4,width:33.8,mid:ai.mid,contour:[[-129,0],[129,0],[129,vn],[-129,vn]]}),to=a=>a.reduce((e,t,r)=>{let n=a[(r+1)%a.length];return e+t.x*n.y-n.x*t.y},0)/2;function wa(a,e){let t=a.length;return a.map((r,n)=>{let o=a[(n+t-1)%t],i=a[(n+1)%t],c=new ce(r.x-o.x,r.y-o.y).normalize(),d=new ce(i.x-r.x,i.y-r.y).normalize(),p=new ce(-c.y-d.y,c.x+d.x),u=p.length();if(u<1e-6)return r.clone();p.divideScalar(u);let l=Math.min(2.5,1/Math.max(.3,p.x*-c.y+p.y*c.x));return new ce(r.x+p.x*e*l,r.y+p.y*e*l)})}var xn=a=>{let e=[];for(let t of a)(!e.length||e[e.length-1].distanceTo(t)>.004)&&e.push(t);for(;e.length>3&&e[0].distanceTo(e[e.length-1])<=.004;)e.pop();return e};function ro(a,e,t=.1,r=.04){let{lo:n,up:o,left:i,width:c,mid:d,contour:p}=e,u=a.index,l=o,s=bn(o),b=new Set(wn(a,e)),T=[];for(let A=0;A<u.count;A+=3)b.has(A)||T.push(u.getX(A),u.getX(A+1),u.getX(A+2));let I=a.clone();I.setIndex(T);let m=c/227,_=A=>new ce(i+A.x*m,d+(15-A.y)*m),P=new ba().parse(ri).paths.flatMap(A=>A.toShapes()),N={P:[],N:[],U:[],T:[],I:[]},H={P:[],N:[],U:[],T:[],I:[]},K=(A,ee,z,q)=>{let re=new de(ee.x,0,0).add(n).addScaledVector(l,ee.y).addScaledVector(s,z);return A.P.push(re.x,re.y,re.z),A.N.push(q.x,q.y,q.z),A.U.push(ee.x/12,ee.y/12),A.T.push(1,0,0,1),A.P.length/3-1},ae=(A,ee,z,q)=>{let re=[ee,...z].flat(),C=Ir.triangulateShape(ee,z),D=re.map(L=>K(A,L,q,s));for(let[L,k,j]of C){let Z=re[L],ne=re[k],Y=re[j];(ne.x-Z.x)*(Y.y-Z.y)-(ne.y-Z.y)*(Y.x-Z.x)>0?A.I.push(D[L],D[k],D[j]):A.I.push(D[L],D[j],D[k])}},ie=(A,ee)=>{let z=A.length;for(let q=0;q<z;q++){let re=(q+1)%z,C=new ce(A[re].x-A[q].x,A[re].y-A[q].y).normalize(),D=t,L=2*r,k=Math.hypot(D,L),j=-C.y*D/k,Z=C.x*D/k,ne=new de(j,0,0).addScaledVector(l,Z).addScaledVector(s,L/k),Y=[K(H,A[q],0,ne),K(H,A[re],0,ne),K(H,ee[re],-t,ne),K(H,ee[q],-t,ne)];H.I.push(Y[0],Y[1],Y[2],Y[0],Y[2],Y[3])}},V=[];for(let A of P){let{shape:ee,holes:z}=A.extractPoints(24),q=xn(ee.map(_));to(q)<0&&q.reverse();let re=z.map(k=>{let j=xn(k.map(_));return to(j)>0&&j.reverse(),j}),C=wa(q,-r),D=wa(q,r);V.push(C),ie(C,D);let L=[];for(let k of re){let j=wa(k,-r),Z=wa(k,r);ie(j,Z),L.push(Z),ae(N,[...j].reverse(),[],0)}ae(H,D,L,-t)}let oe=p.map(A=>new ce(...A));ae(N,oe,V.map(A=>[...A].reverse()),0);let se=A=>hr(A.P,A.N,A.U,A.T,A.I);return{rest:I,face:se(N),floor:se(H)}}var Vs=[[.008,.128],[.144,.243],[.259,.363],[.38,.464],[.482,.566],[.584,.688],[.706,.79],[.807,.892],[.911,.99]];function Rn(a){let e=[],o=[2,6,3,8,5,0],i=-392;for(let c=0;c<6;c++){let d=new Ba(1500,30,160,3,2.2),p=d.attributes.position,u=d.attributes.normal,[l,s]=Vs[o[c]],b=c%2?-1:1,T=(a()-.5)*14,I=-(c%3)*.35-a()*.3,m=[],_=[],P=c>=1&&c<=4?0:I;for(let N=0;N<p.count;N++){let H=p.getX(N),K=p.getY(N),ae=p.getZ(N),ie=Math.abs(u.getY(N))<.5,V=.5+b*H/1500*.985,oe=ae/160+.5;ie&&Math.abs(u.getX(N))>.7?V=V+b*K/1500:ie&&(oe=ae>0?1-(30/2-K)/160*.9:(30/2-K)/160*.9),m.push(V,1-(l+(s-l)*Math.min(1,Math.max(0,oe)))),_.push(b,0,0,-b*(u.getY(N)<0?-1:1)*-1)}d.setAttribute("uv",new ye(new Float32Array(m),2)),d.setAttribute("tangent",new ye(new Float32Array(_),4)),d.index||d.setIndex([...Array(p.count).keys()]),d.translate(T,-30/2+P,i+160/2),i+=163+a()*2,e.push(d)}return e}function Mn(a,e){let t=new Map,r=new ve,n=(u,l,s,b,T)=>{l.translate(s,b,T);let I=pt(l,r);t.has(u)?t.get(u).push(I):t.set(u,[I])},o=(u,l,s,b,T,I,m,_=.12)=>n(u,_?new Ba(T,I,m,1,Math.min(_,I*.45)):new Er(T,I,m),l,s+I/2,b),i=(u,l,s,b,T,I,m=28)=>n(u,new zo(T,T,I,m),l,s+I/2,b),c=(u,l,s,b,T,I,m)=>{let _=new Oo;_.absarc(0,0,T,0,7);let P=new ir;P.absarc(0,0,I,0,7),_.holes.push(P),n(u,new No(_,{depth:m,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1,curveSegments:20}).rotateX(Math.PI/2),l,s+m,b)},d=(u,l,s,b=1.5)=>{c(e.steel,u,l,s,b,b*.42,.3),i(e.foam,u,l+.22,s,b*.5,.1)},p=(u,l,s,b,T)=>{let I=s/b;o(e.foam,u,2.05,l,T?2.9:s+1.6,.9,T?s+1.6:3.8,.1);for(let m=0;m<b;m++){let _=(m+.5)*I-s/2;o(m%3===1?e.dull:e.magnet,T?u:u+_,1.85,T?l+_:l,T?1.9:I-.35,.6,T?I-.35:2.8,.14)}};o(e.tray,0,2.7,223.4,284,.5,9.6,0);for(let u of[-1,1])o(e.tray,u*145.2,2.7,122,4.8,.5,196,0);for(let u of[-1,1])o(e.tray,0,2.1,223.4+u*4.5,278,.6,.5,.1),o(e.tray,u*147,2.1,122,.5,.6,190,.1);o(e.tape,0,2.5,19.6,292,.4,13.6,.1),o(e.tape2,-6,2.42,22.9,224,.1,5.2,0),o(e.tape2,31,2.38,16.6,150,.1,4.4,0);for(let u of[-1,1]){o(e.steel,u*127,1.95,223.6,20,.4,5.8,.16),o(e.steel,u*118.6,2.2,223.6,4,.4,3.4,.1),d(u*130.5,1.72,223.6,1.6),c(e.dull,u*123,1.85,223.6,1.25,.7,.2),o(e.dull,u*140.6,2,223.4,5.4,.5,5.2,.15),d(u*140.6,1.8,223.4,1.1),p(u*78,223.4,38,5),p(u*106,223.6,7,1),o(e.foam,u*99,2.1,223.4,3.4,.5,6.6,.1),o(e.dull,u*54.6,2.1,221.7,4.2,.5,2.4,.1),i(e.dull,u*47,2,223.4,3.2,.6),c(e.magnet,u*47,1.85,223.4,3.1,1.9,.25),i(e.foam,u*47,1.95,223.4,1.1,.1);for(let[l,s,b]of[[205,11,2],[174,15,3],[141,10,2],[103,15,3],[70,10,2],[38,9,2]])p(u*145.4,l,s,b,!0);for(let l of[190,157,122,86,54])o(e.foam,u*145.4,2.05,l,3,.6,13+a()*5,.1),o(e.dull,u*145.5,1.95,l+9.6,2.6,.4,2,.1);o(e.steel,u*131,1.95,19.4,24,.45,7.4,.18),o(e.steel,u*120.5,2.15,22,9,.4,3,.12),d(u*134,1.7,19.4,1.9),c(e.dull,u*126,1.85,18.6,1.3,.7,.2),o(e.dull,u*143,2,19.4,4.6,.5,6,.15),o(e.pcb,u*108,2.1,19.6,9,.4,8.6,.08);for(let l=0;l<9;l++)o([e.chip,e.gold,e.steel][a()*3|0],u*108+(a()-.5)*7,1.9,19.6+(a()-.5)*6.6,.6+a()*1.6,.25,.5+a()*1.1,.05)}o(e.pcb,0,2.15,223.2,84,.35,7,.08),o(e.steel,30.5,1.8,223.3,9,.4,5,.16),o(e.chip,-31.5,1.85,223.4,4.6,.35,4.2,.08),o(e.chip,20,1.9,224.4,2.6,.3,2.6,.08),o(e.magnet,-12,1.95,226.3,14,.25,.7,.05),o(e.ribbon,48,2.3,221,22,.12,2.2,0),o(e.ribbon,58,2.35,219.4,2.6,.12,4,0);for(let u of[-1,1])d(u*40,1.85,221.2,.9),c(e.gold,u*37.7,1.95,223.28,1.3,.75,.15);for(let u=0;u<110;u++){let l=(a()-.5)*80,s=220.4+a()*5.6;if(Math.abs(l)<4.6||Math.abs(l-30.5)<5.2||Math.abs(l+31.5)<3||Math.abs(l)>5&&Math.abs(l)<17.4&&s>220.6)continue;let b=a()<.16,T=b?1.4+a()*1.6:.35+a()*.5;o([e.chip,e.tan,e.tan,e.steel,e.chip,e.gold][a()*6|0],l,b?1.8:1.98,s,T,b?.4:.22,b?1.1+a():T*(a()<.5?.55:1.7),.04)}for(let u=0;u<4;u++)for(let l=0;l<84;l++)l%21>1&&o(e.pad,(l-41.5)*2.35,2.33,16.4+u*1.95,.8,.06,.5,0);return o(e.back,0,3.4,118,293,.6,206,0),o(e.back,0,3.45,122,281,.5,212,0),t}function gt(a){let e=a>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function In(a,e,t){let r=new Float32Array(e*e),n=2*t+1;for(let c=0;c<3;c++)for(let[d,p]of[[1,e],[e,1]]){for(let u=0;u<e;u++){let l=0;for(let s=-t;s<=t;s++)l+=a[u*p+(s+e)%e*d];for(let s=0;s<e;s++)r[u*p+s*d]=l/n,l+=a[u*p+(s+t+1)%e*d]-a[u*p+(s-t+e)%e*d]}a.set(r)}let o=0,i=0;for(let c of a)o+=c;o/=a.length;for(let c of a)i+=(c-o)**2;i=Math.sqrt(i/a.length)||1;for(let c=0;c<a.length;c++)a[c]=(a[c]-o)/i;return a}var Sa=(a,e,t)=>{let r=new Float32Array(a*a);for(let n=0;n<r.length;n++)r[n]=t()-.5;return In(r,a,e)};function An(a,e){let t=new Re(a,e,e,me,bt);return t.wrapS=t.wrapT=ke,t.magFilter=t.minFilter=xe,t.needsUpdate=!0,t}function Fn(a,e,t){let r=new Uint8Array(e*e*4),n=e/t/2;for(let o=0;o<e;o++)for(let i=0;i<e;i++){let c=(a[o*e+(i+1)%e]-a[o*e+(i+e-1)%e])*n,d=(a[(o+1)%e*e+i]-a[(o+e-1)%e*e+i])*n,p=1/Math.hypot(c,d,1),u=(o*e+i)*4;r[u]=(-c*p*.5+.5)*255,r[u+1]=(-d*p*.5+.5)*255,r[u+2]=(p*.5+.5)*255,r[u+3]=255}return An(r,e)}function Cn(a,e){let t=Sa(a,1,gt(3)),r=Sa(a,2,gt(5)),n=Sa(a,24,gt(9)),o=new Float32Array(a*a),i=new Uint8Array(a*a*4);for(let c=0;c<o.length;c++){o[c]=(t[c]*.7+r[c]*.9)*45e-5;let d=Math.max(0,Math.min(255,205+t[c]*12+r[c]*10+n[c]*1.5));i[c*4]=i[c*4+1]=i[c*4+2]=d,i[c*4+3]=255}return{normal:Fn(o,a,e),rough:An(i,a)}}function kn(a,e){let t=gt(11),r=62,n=a/r,o=[],i=[],c=[],d=new Float32Array(a*a);for(let l=0;l<r*r;l++)o.push(t()),i.push(t()),c.push(.35+t()*.65);for(let l=0;l<a;l++)for(let s=0;s<a;s++){let b=s/n,T=l/n,I=b|0,m=T|0,_=0;for(let P=-1;P<2;P++)for(let N=-1;N<2;N++){let H=(m+P+r)%r*r+(I+N+r)%r,K=Math.hypot(I+N+o[H]-b,m+P+i[H]-T);_=Math.max(_,c[H]*Math.max(0,1-K*K/1.1))}d[l*a+s]=_}let p=Sa(a,3,gt(17)),u=In(d.slice(),a,1);for(let l=0;l<d.length;l++)d[l]=u[l]*.0085+p[l]*.0022;return Fn(d,a,e)}var En=null,qs=()=>En??(En=(async()=>{try{let a=document.createElement("canvas");a.width=1,a.height=2;let e=a.getContext("2d",{willReadFrequently:!0});e.fillStyle="#f00",e.fillRect(0,0,1,1);let t=await createImageBitmap(await new Promise(r=>a.toBlob(r)),{imageOrientation:"flipY",colorSpaceConversion:"none"});return e.clearRect(0,0,1,2),e.drawImage(t,0,0),e.getImageData(0,1,1,1).data[0]>200}catch{return!1}})());async function dr(a,e){let t=new Blob([await Pr(a)],{type:"image/jpeg"}),r;if(await qs())r=new Ha(await createImageBitmap(t,{imageOrientation:"flipY",colorSpaceConversion:"none"})),r.flipY=!1;else{let n=new Image,o=URL.createObjectURL(t);n.src=o,await n.decode(),URL.revokeObjectURL(o),r=new Ha(n),r.flipY=!0}return e&&(r.colorSpace=Wt),r.wrapS=r.wrapT=ke,r.generateMipmaps=!1,r.minFilter=xe,r.needsUpdate=!0,r}function Pn(a,{slot:e,mat:t,grain:r,canvasTex:n,put:o,rect:i,size:c,peb:d,solid:p,convert:u,paint:l}){let{P:s,sheets:b,groups:T}=a,I=new ve,m=Rt.graphite.color,_=A=>A.group.visible,[P,N,H]=b;for(let A of["cover","deck","bottom"])t(A,{metalness:1,...r(1)});t("pad",{metalness:1,...r(.5)});for(let A of["bezel","relief","key","numkey","macrokey","modA","modB","cap"])t(A,r(.35,!1));for(let A=1;A<7;A++)t(`card${A}`,r(.4,!1));t("capFace",{normalMap:d}),t("capFloor"),t("logo",{roughness:.1}),t("brk",{roughness:.8}),t("ring",{color:"#c4c6c8",roughness:.4}),t("screen",{color:"#1e1f20",roughness:.3,specularIntensity:.8}),t("lit",{color:"#f4e7c0",roughness:.4}),t("glass",{color:"#ffffff",roughness:.04,transmission:1,ior:1.45,thickness:.3});for(let A of["under","underN","underM"])t(A,{roughness:.6});let K={lid_cover:"cover",lid_logo:"logo",lid_bezel:"bezel",lid_switch_mic:"bezel",lid_switch_cam:"bezel",lid_switch_mic_mark:"relief",lid_switch_cam_mark:"relief",lid_brk_mic:"brk",lid_brk_cam:"brk",tp_plate:"deck",tp_space_a:"deck",tp_space_b:"deck",one_plate:"deck",tp_pad:"pad",one_pad:"pad",base_power_rim:"ring",mod_a:"modA",mod_b:"modB",shell_cap:"cap",gpu_top:"cap"};for(let A of["base_bottom","base_release_l","base_release_r","base_latch_l","base_latch_r","shell_grille","gpu_grille"])K[A]="bottom";let ae={key:"key",num:"numkey",macro:"macrokey"},ie=A=>{let[ee,z,q]=A.name.split("_");return K[A.name]||q!==void 0&&z!=="frame"&&ae[ee]||(ee==="card"?`card${z}`:A.name==="led_cover"?"glass":A.material===a.litM?"lit":null)};{let A=(T.shell.visible?s.shell_cap:s.gpu_top).geometry,ee={lo:new de(0,Et.y,Et.z),up:new de(0,...Et.up),left:Et.left,width:Et.width,mid:Et.mid,only:q=>q<-141},z=ro(A,{...ee,contour:Tn(A,ee)});o("base",e.cap,pt(z.rest,I)),o("base",e.capFace,z.face),o("base",e.capFloor,z.floor)}{let A=new ve,ee=.9;a.inner.updateMatrixWorld(!0);let z=a.lidIn.matrixWorld.clone().invert();a.inner.traverse(q=>{q.isMesh&&(A.multiplyMatrices(z,q.matrixWorld).premultiply(I.clone().makeTranslation(0,ee,0)),o("lid",u(q.material),pt(q.geometry,A)))}),o("lid",u(p),pt(new Er(345,.8,248),new ve().makeTranslation(0,3.4,143)))}let V=[];function oe(A,ee){let z=A.draw.legends,{f:q}=A,re=q.x1-q.x0,C=A.legends.geometry,D=A.group.position.x,L=C.attributes.uv,k=C.attributes.position,j=C.attributes.normal,Z=ee===1?1:.56;for(let ne=0;ne<ee;ne++){let Y=ne*(1-Z),he=S=>{let E=document.createElement("canvas");return E.width=Math.round(z.width*Z),E.height=z.height,E.getContext("2d").drawImage(S,-Y*z.width,0),n(E)},J=`legend${V.length}`;t(J,{map:he(z),transparent:!0,roughness:.6});let le=e[J].map;V.push({m:e[J],b:A,white:le,get color(){return this.c??(this.c=he(Cr(z)))}});let fe=[],f=[],v=[],h=[],y=[],B=new Map,U=Y+Z;for(let S of A.keys)S.half=ee===1||(S.x0+S.x1)/2<(q.x0+q.x1)/2?0:1;let R=A.keys.find(S=>S.x1-S.x0>60),M=S=>A.keys.find(E=>E.x0-.01<=k.getX(S)&&E.x1+.01>=k.getX(S)&&E.z0-.01<=k.getZ(S)&&E.z1+.01>=k.getZ(S));for(let S=0;S<C.index.count;S+=3){let E=[0,1,2].map(F=>C.index.getX(S+F)),W=M(E[0]);if(!(!W||W===R||W.half!==ne))for(let F of E)B.has(F)||(B.set(F,B.size),fe.push(k.getX(F)+D,k.getY(F)+.012,k.getZ(F)),f.push(j.getX(F),j.getY(F),j.getZ(F)),v.push((L.getX(F)-Y)/Z,L.getY(F)),h.push(1,0,0,1)),y.push(B.get(F))}if(o("base",e[J],js(fe,f,v,h,y)),R&&R.half===ne){let S=R.x0+2,E=R.x0+16,W=R.z0+1.5,F=R.z1-1.5,Q=X=>((X-q.x0)/re-Y)/Z,w=X=>1-(X-q.z0)/(q.z1-q.z0),x=R.mesh.geometry.boundingBox.max.y;Q(E)<U&&o("base",e[J],i(S+D,E+D,W,F,x+.02,[[Q(S),w(W)],[Q(E),w(W)],[Q(E),w(F)],[Q(S),w(F)]],1))}}}P.legends&&oe(P,2),_(N)&&oe(N,1);let se=[];for(let[A,ee]of[[P,"under"],[N,"underN"],[H,"underM"]])if(_(A)){let{f:z}=A,q=A.group.position.x,re={},C=(D,L)=>re[D]??(re[D]=n(L()));o("base",e[ee],i(z.x0+q+4,z.x1+q-4,z.z0+4,z.z1-4,-1.25,[[4,4],[-4,4],[-4,-4],[4,-4]].map(([D,L])=>[(D<0?1:0)+D/(z.x1-z.x0),(L<0?0:1)-L/(z.z1-z.z0)]),1)),se.push({o:e[ee],b:A,switches:()=>C("s",A.draw.switches),glow:D=>C(D?"gr":"g",()=>{let L=kr(A.keys,Math.min(c,2048),!0);return D?Cr(L):L}),gaps:D=>C(D?"pr":"p",()=>{let L=ti(A.keys,1024);return D?Cr(L):L})})}return{slotOf:ie,paint(A){let ee=Qo[A.bezel],z=Mt[A.keyboard],q=Rt.silver,re=A.backlight;l(e.bezel,ee,{}),l(e.relief,ee,{}),ee.clear||e.relief.color.multiplyScalar(A.bezel==="black"?1.5:.85),e.brk.color.set(ee.clear?"#2a2c2e":"#121314"),l(e.cover,q,{}),l(e.deck,q,{}),l(e.pad,q,{}),e.pad.roughness=.37,e.pad.color.multiplyScalar(.93),l(e.bottom,q,{}),e.bottom.roughness=.48,e.bottom.color.multiplyScalar(.96);for(let C of["cap","capFace","capFloor"])l(e[C],{color:"#242527"},{solid:C==="capFloor"?.34:.54});e.capFace.normalScale.setScalar(.8),e.logo.color.set("#08090a"),e.logo.specularIntensity=.6,A.cards.forEach((C,D)=>l(e[`card${D+1}`],Ar[C],{trans:.88,dist:2.8})),A.modules.forEach((C,D)=>l(e[D?"modB":"modA"],Fr[C].led?Fr.black:Fr[C],{}));for(let[C,D]of[["key",z],["numkey",Mt.black],["macrokey",Mt.clear]])l(e[C],D,{solid:.48,glass:!0,dist:14,rough:.16,trans:.97}),D.clear||e[C].color.set("#141516");for(let C of V){let D=C.b===P?z:Mt.black,L=!!D.rgb;C.m.opacity=D.legends?1:0,C.m.color.set("#eceded"),C.m.emissive.set(L?"#ffffff":"#e4ecff"),C.m.emissiveMap=L&&re?C.color:null,C.m.emissiveIntensity=re?L?.5:.12:0}for(let C of se){let D=C.b===P?z:C.b===N?Mt.black:Mt.clear,L=!!D.rgb;C.o.map=D.clear?C.switches():null,C.o.color.set(D.clear?"#d8d8d6":"#0a0a0b"),C.o.emissive.set(L?"#ffffff":"#dfe8ff"),C.o.emissiveMap=re?D.clear?C.glow(L):C.gaps(L):null,C.o.emissiveIntensity=re?D.clear?.5:.16:0}e.lit.emissive.set("#f3f5ff"),e.lit.emissiveIntensity=re?1.6:0}}}var js=(a,e,t,r,n)=>{let o=new De;for(let[i,c,d]of[["position",a,3],["normal",e,3],["uv",t,2],["tangent",r,4]])o.setAttribute(i,new ye(new Float32Array(c),d));return o.setIndex(new ye(new Uint32Array(n),1)),o};var _a=8;function Dn(a,e,t,r){let n=a.getContext(),o=e._generator.geometry,i=e._generator.bvh,{position:c,normal:d,tangent:p}=o.attributes,u=o.index.array,l=i._indirectBuffer,s=i._roots[0],b=new Float32Array(s),T=new Uint32Array(s),I=new Uint16Array(s),m=s.byteLength/32,_=[...e._generator.staticGeometryGenerator._getMeshes()],P=new Map,N=0;for(let D of _)P.set(D,N),N+=D.geometry.attributes.position.count;let H=r.map(D=>{let L=D.map(Y=>({m:Y,o:P.get(Y),n:Y.geometry.attributes.position.count})),k=Math.min(...L.map(Y=>Y.o)),j=Math.max(...L.map(Y=>Y.o+Y.n));if(j-k!==L.reduce((Y,he)=>Y+he.n,0))throw new Error("mesh ranges are not contiguous");let Z=new Uint8Array(m),ne=[];for(let Y=m-1;Y>=0;Y--){let he=Y*_a;if(I[he*2+15]===65535)for(let J=T[he+6],le=J+I[he*2+14];J<le;J++){let fe=u[l[J]*3];fe>=k&&fe<j&&(Z[Y]=1)}else(Z[Y+1]||Z[Y+T[he+6]])&&(Z[Y]=1);Z[Y]&&ne.push(Y)}return{parts:L,lo:k,hi:j,list:Uint32Array.from(ne)}}),K=new Ce,ae=c.array,ie=d.array,V=p.array;function oe({parts:D}){for(let{m:L,o:k,n:j}of D){let Z=L.geometry.attributes,ne=Z.position.array,Y=Z.normal.array,he=Z.tangent.array,J=L.matrixWorld.elements,le=K.getNormalMatrix(L.matrixWorld).elements;for(let fe=0;fe<j;fe++){let f=fe*3,v=(k+fe)*3,h=ne[f],y=ne[f+1],B=ne[f+2],U=1/(J[3]*h+J[7]*y+J[11]*B+J[15]);ae[v]=(J[0]*h+J[4]*y+J[8]*B+J[12])*U,ae[v+1]=(J[1]*h+J[5]*y+J[9]*B+J[13])*U,ae[v+2]=(J[2]*h+J[6]*y+J[10]*B+J[14])*U,h=Y[f],y=Y[f+1],B=Y[f+2];let R=le[0]*h+le[3]*y+le[6]*B,M=le[1]*h+le[4]*y+le[7]*B,S=le[2]*h+le[5]*y+le[8]*B,E=1/(Math.sqrt(R*R+M*M+S*S)||1);ie[v]=R*E,ie[v+1]=M*E,ie[v+2]=S*E;let W=fe*4,F=(k+fe)*4;h=he[W],y=he[W+1],B=he[W+2],R=J[0]*h+J[4]*y+J[8]*B,M=J[1]*h+J[5]*y+J[9]*B,S=J[2]*h+J[6]*y+J[10]*B,E=1/(Math.sqrt(R*R+M*M+S*S)||1),V[F]=R*E,V[F+1]=M*E,V[F+2]=S*E}}}let se=t.bvh.bvhBounds.image,A=t.bvh.position.image,ee=t.attributesArray.image;function z(D,L){let k=se.data,j=se.width;for(let Z=0;Z<D.length;Z++){let ne=D[Z],Y=ne*_a,he=1/0,J=1/0,le=1/0,fe=-1/0,f=-1/0,v=-1/0;if(I[Y*2+15]===65535)for(let y=T[Y+6],B=y+I[Y*2+14];y<B;y++)for(let U=0;U<3;U++){let R=u[l[y]*3+U]*3,M=ae[R],S=ae[R+1],E=ae[R+2];M<he&&(he=M),M>fe&&(fe=M),S<J&&(J=S),S>f&&(f=S),E<le&&(le=E),E>v&&(v=E)}else{let y=Y+_a,B=Y+T[Y+6]*_a;he=Math.min(b[y],b[B]),J=Math.min(b[y+1],b[B+1]),le=Math.min(b[y+2],b[B+2]),fe=Math.max(b[y+3],b[B+3]),f=Math.max(b[y+4],b[B+4]),v=Math.max(b[y+5],b[B+5])}b[Y]=he,b[Y+1]=J,b[Y+2]=le,b[Y+3]=fe,b[Y+4]=f,b[Y+5]=v;let h=ne*8;k[h]=he,k[h+1]=J,k[h+2]=le,k[h+4]=fe,k[h+5]=f,k[h+6]=v,L[ne*2/j|0]=1}}function q(D,L,k,j=-1){let Z=a.properties.get(D).__webglTexture,{width:ne,height:Y,data:he}=D.image,J=j<0?n.TEXTURE_2D:n.TEXTURE_2D_ARRAY;if(!Z){D.needsUpdate=!0;return}a.state.bindTexture(J,Z,n.TEXTURE0);let le=((j<0?0:j*Y)+L)*ne*4;j<0?n.texSubImage2D(J,0,0,L,ne,k-L,n.RGBA,n.FLOAT,he,le):n.texSubImage3D(J,0,0,L,j,ne,k-L,1,n.RGBA,n.FLOAT,he,le)}function re(D){let L=new Uint8Array(se.height),k=a.state.pixelStorei?a.state:n;for(let[j,Z]of[[n.UNPACK_FLIP_Y_WEBGL,!1],[n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1],[n.UNPACK_ALIGNMENT,4],[n.UNPACK_ROW_LENGTH,0],[n.UNPACK_SKIP_ROWS,0],[n.UNPACK_SKIP_PIXELS,0]])k.pixelStorei(j,Z);for(let j of D.map(Z=>H[Z])){oe(j);let{lo:Z,hi:ne}=j,Y=ee.data,he=ee.width*ee.height*4,J=A.data;for(let le=Z;le<ne;le++){let fe=le*3,f=le*4;J[f]=ae[fe],J[f+1]=ae[fe+1],J[f+2]=ae[fe+2],Y[f]=ie[fe],Y[f+1]=ie[fe+1],Y[f+2]=ie[fe+2],Y[he+f]=V[f],Y[he+f+1]=V[f+1],Y[he+f+2]=V[f+2]}q(t.bvh.position,Math.floor(Z/A.width),Math.ceil(ne/A.width));for(let le of[0,1])q(t.attributesArray,Math.floor(Z/ee.width),Math.ceil(ne/ee.width),le)}for(let j of D)z(H[j].list,L);if(D.length>1)for(let j of D)z(H[j].list,L);for(let j=0;j<L.length;j++)if(L[j]){let Z=j+1;for(;Z<L.length&&(L[Z]||L[Z+1]||L[Z+2]);)Z++;q(t.bvh.bvhBounds,j,Math.min(Z,L.length)),j=Z}}function C(){let D=new de,L=new Ce,k=0,j=(J,le,fe)=>{k=Math.max(k,Math.abs(J[le]-Math.fround(fe.x)),Math.abs(J[le+1]-Math.fround(fe.y)),Math.abs(J[le+2]-Math.fround(fe.z)))};for(let J of _){let le=P.get(J),fe=J.geometry.attributes;L.getNormalMatrix(J.matrixWorld);for(let f=0;f<fe.position.count;f++)j(ae,(le+f)*3,D.fromBufferAttribute(fe.position,f).applyMatrix4(J.matrixWorld)),j(ie,(le+f)*3,D.fromBufferAttribute(fe.normal,f).applyNormalMatrix(L)),j(V,(le+f)*4,D.fromBufferAttribute(fe.tangent,f).transformDirection(J.matrixWorld))}let Z=b.slice();i.refit();let ne=0,Y=0,he=0;for(let J=0;J<m;J++)for(let le=0;le<6;le++){let fe=Z[J*8+le],f=b[J*8+le];ne=Math.max(ne,Math.abs(fe-f)),(le<3?fe>f:fe<f)&&Y++,se.data[J*8+le+(le>2?1:0)]!==fe&&he++}return b.set(Z),{worst:k,slack:ne,outside:Y,tex:he}}return{apply:re,check:C}}var Hn="out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Xt=(a,e,t={})=>new Ue({glslVersion:Rr,uniforms:a,vertexShader:Hn,fragmentShader:e,depthTest:!1,depthWrite:!1,blending:Ge,toneMapped:!1,...t}),ue=a=>({value:a}),Ln=.9,Bn=()=>Xt({map:ue(null),exposure:ue(Ln)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D map;uniform float exposure;
void main(){vec3 c=texture(map,vUv).rgb;c=mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));
float p=max(c.r,max(c.g,c.b));if(p>.76){float n=min(p,.94),k=.0576/(1.-n)-.24+.76;c*=k/max(p,1e-4);}
float x=min(c.r,min(c.g,c.b)),off=x>=.04?.04:sqrt(max(x,0.)/6.25)-x;o=vec4((c+off)/exposure,1.);}`),zn=()=>Xt({map:ue(null),dir:ue(new ce)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D map;uniform vec2 dir;
void main(){vec3 s=vec3(0.);float w=0.;for(int i=-9;i<=9;i++){float k=exp(-float(i*i)/12.);s+=texture(map,vUv+dir*float(i)).rgb*k;w+=k;}o=vec4(s/w,1.);}`),On=()=>new Ue({glslVersion:Rr,side:Qe,toneMapped:!1,blending:Ge,uniforms:{color:ue(new Pe),emissive:ue(new Pe),map:ue(null),emissiveMap:ue(null),flags:ue(new de),cap:ue(32),id:ue(1)},vertexShader:"out vec2 vU;out vec3 vN;out float vD;void main(){vU=uv;vN=mat3(modelMatrix)*normal;vec4 p=modelViewMatrix*vec4(position,1.);vD=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:`precision highp float;layout(location=0) out vec4 a;layout(location=1) out vec4 b;layout(location=2) out vec4 c_;in vec2 vU;in vec3 vN;in float vD;uniform vec3 color,emissive,flags;uniform float cap,id;uniform sampler2D map,emissiveMap;
void main(){vec4 c=vec4(color,1.);if(flags.x>.5)c*=texture(map,vU);if(flags.z<.999&&c.a*flags.z<.5)discard;vec3 e=emissive;if(flags.y>.5)e*=texture(emissiveMap,vU).rgb;a=vec4(c.rgb+.05,cap);b=vec4(normalize(vN)*(gl_FrontFacing?1.:-1.),vD);c_=vec4(e,id);}`}),Nn=()=>new Ue({glslVersion:Rr,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Ge,uniforms:{map:ue(null),inv:ue(new ve),cam:ue(new ve),rot:ue(new Ce)},vertexShader:Hn,fragmentShader:`precision highp float;layout(location=0) out vec4 a;layout(location=1) out vec4 b;layout(location=2) out vec4 c;in vec2 vUv;uniform sampler2D map;uniform mat4 inv,cam;uniform mat3 rot;
void main(){vec4 p=inv*vec4(vUv*2.-1.,1.,1.);vec3 d=normalize(rot*mat3(cam)*(p.xyz/p.w));vec2 q=vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);a=vec4(0.);b=vec4(0.,0.,0.,1e5);c=vec4(textureLod(map,q,0.).rgb,0.);}`}),Wn=`vec3 sharp(sampler2D t,vec2 uv,vec2 sz){vec2 p=uv*sz,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,o=w2/w12;vec2 a=(c-1.)/sz,b=(c+o)/sz,d=(c+2.)/sz;
vec3 s=textureLod(t,vec2(b.x,a.y),0.).rgb*w12.x*w0.y+textureLod(t,vec2(a.x,b.y),0.).rgb*w0.x*w12.y+textureLod(t,b,0.).rgb*w12.x*w12.y+textureLod(t,vec2(d.x,b.y),0.).rgb*w3.x*w12.y+textureLod(t,vec2(b.x,d.y),0.).rgb*w12.x*w3.y;return s/(w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y);}`,ot=()=>ue(new ve),Gn=()=>Xt({low:ue(null),la:ue(null),lb:ue(null),lc:ue(null),ga:ue(null),gb:ue(null),gc:ue(null),pb:ue(null),pc:ue(null),hl:ue(null),invP:ot(),cam:ot(),vp:ot(),pvp:ot(),lvp:ot(),motion:ue([0,1,2].map(()=>new ve)),rest:ue(0),fresh:ue(1),gloss:ue(99)},`precision highp float;out vec4 oL;in vec2 vUv;
uniform sampler2D low,la,lb,lc,ga,gb,gc,pb,pc,hl;uniform mat4 invP,cam,vp,pvp,lvp,motion[3];uniform float rest,fresh,gloss;
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec2 uvOf(vec4 p){return p.xy/p.w*.5+.5;}
${Wn}
/* Share of an old pixel that one new pixel covers on this surface: 1 when still or shrinking, near 0 when a sliver is being stretched. */
float cover(vec3 p,vec3 n,mat4 mo,vec2 sz){vec3 nv=n*mat3(cam);float d0=dot(p,nv);vec2 J[2];vec4 c=pvp*(mo*(cam*vec4(p,1.)));for(int k=0;k<2;k++){vec4 e=vp*(cam*vec4(p,1.));vec2 at=uvOf(e)+(k==0?vec2(1./sz.x,0.):vec2(0.,1./sz.y));vec4 a=invP*vec4(at*2.-1.,0.,1.);vec3 dr=a.xyz/a.w;float dn=dot(dr,nv);if(abs(dn)<1e-5)return 0.;J[k]=(uvOf(pvp*(mo*(cam*vec4(dr*(d0/dn),1.))))-uvOf(c))*sz;}float x=abs(J[0].x*J[1].y-J[0].y*J[1].x);return x>=0.?min(x,1.):0.;}
void main(){ivec2 px=ivec2(gl_FragCoord.xy),S=textureSize(ga,0);vec2 sz=vec2(S);vec4 A=texelFetch(ga,px,0),B=texelFetch(gb,px,0),C=texelFetch(gc,px,0);
vec4 v=invP*vec4(vUv*2.-1.,0.,1.);v.xyz*=-B.w/v.z;vec4 W=cam*vec4(v.xyz,1.);bool sky=C.a<.5;int g=int(C.a+.5)/128;vec4 Wp=sky?W:motion[g]*W;vec3 Np=sky?B.xyz:mat3(motion[g])*B.xyz;
vec4 q=pvp*Wp;vec2 huv=vUv+uvOf(q)-uvOf(vp*W);bool inside=fresh<.5&&q.w>0.&&all(greaterThan(huv,vec2(0.)))&&all(lessThan(huv,vec2(1.)));
if(sky){oL=vec4(0.);return;}
float cap=abs(A.a),tol;{vec3 r=normalize(v.xyz);float c=abs(dot(mat3(cam)*r,B.xyz));tol=.25+B.w*.003/max(c,.06);}
// new light: 2 x 2 traced pixels, only those that hit the same surface
vec3 s=vec3(0.),even=vec3(0.);float w=0.,ew=0.;vec3 any_=vec3(0.);float aw=0.;{ivec2 LS=textureSize(low,0);vec2 p=uvOf(lvp*W)*vec2(LS)-.5;ivec2 b=ivec2(floor(p));for(int y=0;y<2;y++)for(int x=0;x<2;x++){ivec2 t=b+ivec2(x,y);if(t.x<0||t.y<0||t.x>=LS.x||t.y>=LS.y)continue;vec4 n=texelFetch(lb,t,0),i=texelFetch(lc,t,0);if(i.a<.5)continue;vec2 d=vec2(t)-p;float k=exp(-2.4*dot(d,d));vec3 c=max(texelFetch(low,t,0).rgb-i.rgb,0.)/texelFetch(la,t,0).rgb;any_+=c*k;aw+=k;
if(abs(i.a-C.a)>.5||abs(n.w-B.w)>tol*2.5||dot(n.xyz,B.xyz)<.8)continue;s+=c*k;w+=k;float j=exp(-.5*dot(d,d));even+=c*j;ew+=j;}}
// old light at the reprojected point
vec3 h=vec3(0.);float n=0.;if(inside&&A.a>0.){vec2 p=huv*sz-.5;ivec2 b=ivec2(floor(p));vec2 f=p-vec2(b);float hw=0.,all_=0.;vec3 lo=vec3(1e9),hi=vec3(-1e9);
for(int y=0;y<2;y++)for(int x=0;x<2;x++){ivec2 t=b+ivec2(x,y);if(t.x<0||t.y<0||t.x>=S.x||t.y>=S.y)continue;vec4 o=texelFetch(pb,t,0),c=texelFetch(hl,t,0);if(c.a<=0.||abs(texelFetch(pc,t,0).a-C.a)>.5||abs(o.w-q.w)>tol||dot(o.xyz,Np)<.8)continue;float k=(x==0?1.-f.x:f.x)*(y==0?1.-f.y:f.y);h+=c.rgb*k;n+=c.a*k;hw+=k;all_+=1.;lo=min(lo,c.rgb);hi=max(hi,c.rgb);}
if(hw>.02){h/=hw;n/=hw;if(all_>3.5&&rest<.5)h=clamp(sharp(hl,huv,sz),lo,hi);else if(rest>.5&&abs(texelFetch(pc,px,0).a-C.a)<.5&&texelFetch(hl,px,0).a>0.){vec4 c=texelFetch(hl,px,0);h=c.rgb;n=c.a;}}
else{h=vec3(0.);n=0.;hw=0.;ivec2 m=ivec2(floor(huv*sz));for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ivec2 t=m+ivec2(x,y);if(t.x<0||t.y<0||t.x>=S.x||t.y>=S.y)continue;vec4 o=texelFetch(pb,t,0),c=texelFetch(hl,t,0);if(c.a<=0.||abs(texelFetch(pc,t,0).a-C.a)>.5||abs(o.w-q.w)>tol*2.||dot(o.xyz,Np)<.8)continue;h+=c.rgb;n+=c.a;hw+=1.;}if(hw>0.){h/=hw;n=min(n/hw,cap)*.7;}}
n=min(n,cap<15.?min(cap,gloss):cap);if(rest<.5)n*=cover(v.xyz,B.xyz,motion[g],sz);}
if(w>1e-3){s=mix(even/ew,s/w,smoothstep(1.,5.,n)); /* newly visible points use the four traced pixels more evenly */float l=lum(s),m=n>2.?3.*lum(h)+1.5:6.;if(l>m)s*=m/l;w=min(1.,w*1.25);oL=vec4((h*n+s*w)/(n+w),n+w);}
else if(n>0.)oL=vec4(h,n);else if(aw>0.)oL=vec4(min(any_/aw,vec3(4.)),.03);else oL=vec4(vec3(.5),.01);}`),Un=`float share(float still,float hist){if(still<.5)return 0.;float k=2.2*hist*(1.-smoothstep(30.,80.,still));return still/(still+k);}
float held(sampler2D t,ivec2 p){float m=0.;ivec2 S=textureSize(t,0)-1;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)m=max(m,texelFetch(t,clamp(p+ivec2(x,y),ivec2(0),S),0).a);return m;}`,Vn=()=>Xt({hl:ue(null),ga:ue(null),gb:ue(null),gc:ue(null),hc:ue(null),invP:ot(),cam:ot(),vp:ot(),pvp:ot(),motion:ue(null),rest:ue(0),fresh:ue(1),keep:ue(.12)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D hl,ga,gb,gc,hc;uniform mat4 invP,cam,vp,pvp,motion[3];uniform float rest,fresh,keep;
vec2 uvOf(vec4 p){return p.xy/p.w*.5+.5;}
vec3 soft(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));}vec3 hard(vec3 c){return c/max(1.-max(c.r,max(c.g,c.b)),.02);}
${Wn}
void main(){ivec2 px=ivec2(gl_FragCoord.xy),S=textureSize(ga,0);vec3 now=vec3(0.),lo=vec3(9.),hi=vec3(-9.);float sure=0.,best=1e9;ivec2 near=px;
for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ivec2 t=clamp(px+ivec2(x,y),ivec2(0),S-1);vec4 l=texelFetch(hl,t,0),e=texelFetch(gc,t,0);float d=texelFetch(gb,t,0).w;if(d<best){best=d;near=t;}bool ok=e.a<.5||l.a>.02;vec3 c=soft(l.rgb*texelFetch(ga,t,0).rgb+e.rgb);if(x==0&&y==0){now=c;sure=e.a<.5?1.:clamp(l.a,.02,1.);}if(ok){lo=min(lo,c);hi=max(hi,c);}}
if(hi.r<lo.r){lo=hi=now;}
vec2 at=(vec2(near)+.5)/vec2(S);vec4 v=invP*vec4(at*2.-1.,0.,1.);v.xyz*=-best/v.z;vec4 W=cam*vec4(v.xyz,1.);int g=int(texelFetch(gc,near,0).a+.5)/128;vec4 q=pvp*(best>9e4?W:motion[g]*W);vec2 huv=vUv+uvOf(q)-uvOf(vp*W);
if(fresh>.5||q.w<=0.||any(lessThan(huv,vec2(0.)))||any(greaterThan(huv,vec2(1.)))){o=vec4(hard(now),1.);return;}
vec3 h=rest>.5?soft(texelFetch(hc,px,0).rgb):clamp(soft(max(sharp(hc,huv,vec2(S)),0.)),lo,hi);float speed=length((huv-vUv)*vec2(S));o=vec4(hard(mix(h,now,max(keep,.24*smoothstep(6.,40.,speed))*sure)),1.); /* fast movement: rely on the light history, or grain is drawn out into streaks */}`),qn=()=>Xt({still:ue(null),hl:ue(null),hc:ue(null),ga:ue(null),gc:ue(null),count:ue(0)},`precision highp float;in vec2 vUv;layout(location=0) out vec4 o;layout(location=1) out vec4 oc;uniform sampler2D still,hl,hc,ga,gc;uniform float count;${Un}
void main(){ivec2 p=ivec2(gl_FragCoord.xy),S=textureSize(hl,0)-1;vec4 h=texelFetch(hl,p,0),e=texelFetch(gc,p,0);vec3 s=textureLod(still,vUv,0.).rgb;oc=vec4(mix(texelFetch(hc,p,0).rgb,s,share(count,held(hl,p))),1.);o=h;if(h.a<=0.)return;
for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)if(abs(texelFetch(gc,clamp(p+ivec2(x,y),ivec2(0),S),0).a-e.a)>.5)return;
o=vec4(mix(h.rgb,min(max(s-e.rgb,0.)/texelFetch(ga,p,0).rgb,vec3(40.)),share(count,h.a)),min(32.,h.a+count));}`),jn=()=>Xt({hl:ue(null),hc:ue(null),still:ue(null),count:ue(0),exposure:ue(Ln)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D hl,hc,still;uniform float count,exposure;${Un}
vec3 neutral(vec3 c){float x=min(c.r,min(c.g,c.b)),off=x<.08?x-6.25*x*x:.04;c-=off;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float n=1.-.0576/(p+.24-.76);c*=n/p;return mix(vec3(n),c,1./(.15*(p-n)+1.));}
void main(){ivec2 S=textureSize(hc,0),p=clamp(ivec2(vUv*vec2(S)),ivec2(0),S-1);vec3 c=texelFetch(hc,p,0).rgb;if(count>.5)c=mix(c,textureLod(still,vUv,0.).rgb,share(count,held(hl,p)));c=max(neutral(c*exposure),0.);o=vec4(mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)),1.);}`);var $n=24.8*Math.PI/180,mr=a=>new Promise(e=>setTimeout(e,a));async function ah(a,e){let{renderer:t,camera:r,base:n,lidIn:o,P:i,keys:c,f:d}=a,p=a.id==="16",u=t.getContext();if(!t.capabilities.isWebGL2||!u.getExtension("EXT_color_buffer_float")||!u.getExtension("OES_texture_float_linear"))throw new Error("float targets missing");let l=Math.min(innerWidth,innerHeight)<600,s=l?1024:2048,b=new Oe(null),T=(g,O)=>{let G=t.getRenderTarget(),$=t.autoClear;t.autoClear=!1,t.setRenderTarget(O),b.material=g,b.render(t),t.setRenderTarget(G),t.autoClear=$},I=(g,O,G={})=>new je(g,O,{type:Ae,minFilter:xe,magFilter:xe,depthBuffer:!1,...G}),m=!1;t.debug.onShaderError=(g,O,G,$)=>{m=!0,console.warn("Field shader:",(g.getProgramInfoLog(O)||g.getShaderInfoLog($)||g.getShaderInfoLog(G)||"").slice(0,400))};let[_,P,N,H,K]=await Promise.all([Pr("field/field_1k.hdr").then(Ys),dr("field/field_bg.jpg"),dr("field/wood_planks_diffuse.jpg",!0),dr("field/wood_planks_nor_gl.jpg"),dr("field/wood_planks_rough.jpg")]),ae=Xs(_);await mr(0);let ie=Math.min(l?2048:3072,t.capabilities.maxTextureSize),V=I(ie,ie/2,{wrapS:ke}),oe=I(ie,ie/2,{wrapS:ke});{let g=Bn(),O=zn();g.uniforms.map.value=P,T(g,V);for(let[G,$,te,Ee]of[[1/ie,0,V,oe],[0,2/ie,oe,V]])O.uniforms.map.value=te.texture,O.uniforms.dir.value.set(G,$),T(O,Ee);oe.dispose(),P.image.close?.(),P.dispose(),g.dispose(),O.dispose()}V.texture.mapping=ae.mapping=Nt,await mr(0);let se=l?512:1024,A=Cn(se,Ta);await mr(0);let ee=kn(se,12);await mr(0);let z=g=>{let O=new Mr(g);return O.colorSpace=Wt,O.generateMipmaps=!1,O.minFilter=xe,O},q,re;if(!p){let g=ei(c,s*2),O=G=>{let $=document.createElement("canvas");return $.width=g.width/2,$.height=g.height,$.getContext("2d").drawImage(g,-G*g.width/2,0),z($)};q=[O(0),O(1)],re=z(kr(c,s))}let C={},D=(g,O={})=>C[g]=Object.assign(new La({side:Qe,...O}),{name:g}),L=(g,O=!0)=>({normalMap:A.normal,normalScale:new ce(g,g),...O?{roughnessMap:A.rough}:{}});if(!p){for(let g of["cover","deck","pad","power","bottom"])D(g,{metalness:1,...L(g==="pad"||g==="power"?.5:1)});for(let g of["bezel","relief","strip","key","key1","key2"])D(g,L(.35,!1));D("stripFace",{normalMap:ee}),D("stripFloor");for(let g=1;g<5;g++)D(`card${g}`,L(.4,!1));for(let g of[0,1])D(`legend${g}`,{map:q[g],transparent:!0,roughness:.6});D("logo",{roughness:.1}),D("brk",{roughness:.8}),D("under",{roughness:.6}),D("ring",{color:"#c4c6c8",roughness:.4}),D("screw",{metalness:1,roughness:.32}),D("screen",{color:"#1e1f20",roughness:.3,specularIntensity:.8})}let k=g=>D(`wood${g.i}`,{color:g.c,map:N,normalMap:H,normalScale:new ce(1.1,1.1),roughnessMap:K,roughness:1}),j=(g,O,G=0)=>new La({color:g,roughness:O,metalness:G,side:Qe}),Z={steel:j("#eeece7",.3,1),dull:j("#8b8c8c",.42,1),magnet:j("#f4f3f0",.2,1),tray:j("#8b8d8f",.6),tape:j("#4b4d50",.42),tape2:j("#606368",.3),foam:j("#0c0d0e",.95),pcb:j("#16241c",.45),chip:j("#101112",.4),gold:j("#d0a050",.28,1),tan:j("#a08a6c",.5),ribbon:j("#a8692c",.35),pad:j("#8f8878",.35,.8),back:j("#141516",.7)},ne={base:new Map,lid:new Map},Y=(g,O,G)=>{let $=ne[g];$.has(O)?$.get(O).push(G):$.set(O,[G])},he=new Map,J={lid_cover:"cover",lid_logo:"logo",lid_bezel:"bezel",lid_switch_mic:"bezel",lid_switch_cam:"bezel",lid_switch_mic_mark:"relief",lid_switch_cam_mark:"relief",lid_brk_mic:"brk",lid_brk_cam:"brk",base_deck:"deck",base_touchpad:"pad",base_power:"power",base_bottom:"bottom",base_release_l:"bottom",base_release_r:"bottom",base_power_ring:"ring",card_1:"card1",card_2:"card2",card_3:"card3",card_4:"card4"},le=g=>(he.has(g)||he.set(g,Object.assign(j("#fff",.5),{color:g.color.clone().multiplyScalar(g===a.rubber?.45:1),roughness:Math.max(.12,g.roughness),metalness:g.metalness,clearcoat:g.clearcoat||0})),he.get(g)),fe=(g,O,G,$,te,Ee,be)=>{let Ne=be;return hr([g,te,G,O,te,G,O,te,$,g,te,$],Array(4).fill([0,Ne,0]).flat(),Ee.flat(),Array(4).fill([1,0,0,1]).flat(),Ne>0?[0,2,1,0,3,2]:[0,1,2,0,2,3])};n.parent.updateMatrixWorld(!0);let f=p&&Pn(a,{slot:C,mat:D,grain:L,canvasTex:z,put:Y,rect:fe,size:s,peb:ee,convert:le,paint:ct,solid:new Go({color:"#0c0d0e",roughness:.8})}),v=new ve;for(let[g,O]of[["base",n],["lid",o]]){let G=O.matrixWorld.clone().invert(),$=te=>a.skip.has(te)||p&&Object.values(a.groups).includes(te)&&!te.visible;O.traverse(te=>{if(!te.isMesh||te.name==="lid_panel"||te.name==="lid_hinge_cap"||te.name==="shell_cap"||te.name==="gpu_top")return;for(let be=te;be;be=be.parent)if($(be))return;v.multiplyMatrices(G,te.matrixWorld),a.cardIn.some(be=>be===te.parent)&&v.premultiply(new ve().makeTranslation(0,1.05,0));let Ee=p?f.slotOf(te):te.name.startsWith("key_")?(()=>{let be=te.name.slice(4);return Jo.has(be)?"key2":Zo.has(be)?"key1":"key"})():J[te.name]||(te.material===a.screwM?"screw":null);Y(g,Ee?C[Ee]:le(te.material),pt(te.geometry,v))})}if(await mr(0),!p){let g=new ve,O=_n(i.lid_hinge_cap.geometry);Y("lid",C.strip,pt(O.rest,g)),Y("lid",C.stripFace,O.face),Y("lid",C.stripFloor,O.floor);for(let[G,$]of Mn(gt(21),Z))for(let te of $)Y("lid",G,te)}if(!p){let g=(d.x0+d.x1)/2,O=(d.x1-d.x0)/2,G=d.z1-d.z0;for(let $ of c)for(let te of[0,1]){let Ee=Math.max($.x0+.5,te?g:-1e9),be=Math.min($.x1-.5,te?1e9:g);if(be-Ee<.2)continue;let Ne=d.x0+te*O,qe=yt=>(yt-Ne)/O,Ke=yt=>1-(yt-d.z0)/G,Ot=$.z0+.4,Se=$.z1-.4;Y("base",C[`legend${te}`],fe(Ee,be,Ot,Se,.055,[[qe(Ee),Ke(Ot)],[qe(be),Ke(Ot)],[qe(be),Ke(Se)],[qe(Ee),Ke(Se)]],1))}Y("base",C.under,fe(d.x0,d.x1,d.z0,d.z1,-1.74,[[0,1],[1,1],[1,0],[0,0]],1))}{let g=i.lid_display.geometry.boundingBox,O=p?0:.8;Y("lid",C.screen,fe(g.min.x+O,g.max.x-O,g.min.z+O,g.max.z-O,g.min.y-.05,[[0,0],[1,0],[1,1],[0,1]],-1))}let h=new ar,y=new rr,B=new rr,U=new rr,R=new rr;B.add(R),y.add(U,B),h.add(y),B.position.copy(a.lid.position),R.position.copy(o.position);let M=[],S=(g,O,G)=>{let $=new _t(O,G);g.add($),M.push($),$.uuid=(g===R?"2":g===U?"1":"0")+$.uuid};for(let[g,O]of[["base",U],["lid",R]])for(let[G,$]of ne[g])S(O,yn($),G);let E=[1,.93,1.05,.9,1.02,.96].map(g=>new Pe().setRGB(1.12*g,1.38*g,2*g));Rn(gt(5)).forEach((g,O)=>S(h,g,k({i:O,c:E[O]}))),h.environment=ae,h.background=V.texture,h.environmentRotation.y=h.backgroundRotation.y=$n;let W=console.warn;console.warn=(...g)=>/WebGLPathTracer/.test(g[0])||W(...g);let F=new va(t);console.warn=W,F.textureSize.set(s,s),F.synchronizeRenderSize=!1,F.renderToCanvas=!1,F.filterGlossyFactor=.6;let Q=F._pathTracer,w=F._lowResPathTracer,x=Q.material,X=new Pt;w.material=x,x.textures=X.texture;let we=(g,O)=>{if(!x.fragmentShader.includes(g))throw new Error("path tracer shader changed");x.fragmentShader=x.fragmentShader.replaceAll(g,O)};we("color = surf.transmission * surf.color;","color = vec3(surf.transmission);"),we("color *= mix( vec3( 1.0 ), albedo.rgb, transmissionFactor );",""),we("color *= 1.0 - surf.transmission;",""),x.uniforms.paired={value:0},we("uniform float filterGlossyFactor;","uniform float filterGlossyFactor; uniform float paired;"),we("vec2 jitteredUv = vUv + vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );","vec2 jitteredUv = vUv + ( 1.0 - paired ) * vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );"),we("albedo.a < rand( 3 )","albedo.a < ( paired > 0.5 ? 0.5 : rand( 3 ) )"),we("albedo.a < rand( 10 )","albedo.a < ( paired > 0.5 ? 0.5 : rand( 10 ) )"),x.fragmentShader=x.fragmentShader.replace("gl_FragColor.a *= opacity;",`gl_FragColor.rgb=any(isnan(gl_FragColor.rgb))||any(isinf(gl_FragColor.rgb))?vec3(0.):min(gl_FragColor.rgb,vec3(9.));
gl_FragColor.a *= opacity;`);let Ie=!!u.getExtension("EXT_float_blend");Q.alpha=w.alpha=!Ie;let Je=g=>{let O=new je(4,4,{count:g?3:2,type:Ae,minFilter:ge,magFilter:ge,depthBuffer:g});if(g)O.textures[1].type=pe;else for(let G of O.textures)G.minFilter=G.magFilter=xe;return O},Me=[Je(!0),Je(!0)],Te=[I(4,4),I(4,4)],Be=[I(4,4),I(4,4)],Ve=Je(!0),vt=Je(!1),it=Vn(),nt=Gn(),et=jn(),xt=qn(),tt=Nn(),Kt=new _t(new Wo(2,2),tt);Kt.frustumCulled=!1;let pr=new ar;pr.add(Kt),tt.uniforms.map.value=V.texture;for(let g of[nt,et,xt])g.uniforms.still&&(g.uniforms.still.value=Q.target.texture);let Yn=new Pe("#fff"),Qt=M.map((g,O)=>{let G=On(),$=g.material;return G.uniforms.id.value=(g.parent===R?2:g.parent===U?1:0)*128+O%127+1,{q:g,o:$,g:G,key:null,changed:!1}}),Xn=g=>g.transmission>.5?14.5:g.metalness>.5?14:g.roughness<.3?9:32;function Kn(){let g=!1;for(let O of Qt){let{o:G,g:$}=O,te=$.uniforms;G.transmission>.5?te.color.value.copy(G.attenuationColor).lerp(Yn,.25):te.color.value.copy(G.color),te.emissive.value.copy(G.emissive).multiplyScalar(G.emissiveIntensity),te.map.value=G.map,te.emissiveMap.value=G.emissiveMap,te.flags.value.set(G.map?1:0,G.emissiveMap?1:0,G.transparent?G.opacity:1);let Ee=[G.color.getHex(),G.transmission,G.attenuationColor.getHex(),G.roughness,G.metalness,G.opacity,!!G.map].join();O.key!==null&&O.key!==Ee&&(O.changed=g=!0),O.key=Ee}return g}let Ht=l?200:320,rt=null,Lt=!1,Bt="move",Zt=!0,ao=0,at=l?.3:.45,Ye=null,oo=0,Ra=null,io=0,no=[1],st=0,Ma=null,Ea=null,Jt=!1,He={refit:0,builds:0,moves:[],passMs:0,compile:0},gr=0,zt=!1,so=null,lo=!1,vr=g=>{g!==so&&(so=g,e(g))};function Ia(){let g=rt.view==="underside",O=g?0:a.lidDeg();if(O===Ma&&g===Ea)return!1;no=g!==Ea?[0,1]:[1],Ma=O,Ea=g,B.rotation.x=-O*Math.PI/180;let G=a.rest(rt);return y.rotation.set(g?0:G.tilt,0,g?Math.PI:0),y.position.set(0,g?G.flipped:G.y,0),h.updateMatrixWorld(!0),!0}let Aa=new ce;function co(){let g=t.domElement,O=g.clientWidth||1,G=g.clientHeight||1,$=l?5e5:17e5,te=Math.min(devicePixelRatio||1,1.5),Ee=Math.min(te,Math.sqrt($/(O*G)));return{w:O,h:G,k:Ee}}let Le=new Gt,Xe={vp:new ve,m:[0,1,2].map(()=>new ve),valid:!1},lt={vp:new ve,m:[0,1,2].map(()=>new ve)};Le.matrixAutoUpdate=Le.matrixWorldAutoUpdate=!1;let xr=0,Fa=0,er=0,uo=(g,O)=>{let G=1,$=0;for(;g>0;)G/=O,$+=G*(g%O),g=Math.floor(g/O);return $};function fo(g,O,G){return Le.matrixWorld.copy(r.matrixWorld),Le.matrixWorldInverse.copy(r.matrixWorldInverse),Le.projectionMatrix.copy(r.projectionMatrix),Le.projectionMatrix.elements[8]+=(uo(G,2)-.5)*2/g,Le.projectionMatrix.elements[9]+=(uo(G,3)-.5)*2/O,Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le}function ho(g){let O=t.getRenderTarget(),G=t.autoClear;tt.uniforms.inv.value.copy(Le.projectionMatrixInverse),tt.uniforms.cam.value.copy(Le.matrixWorld),tt.uniforms.rot.value.setFromMatrix4(new ve().makeRotationY($n).invert());let $=h.background,te=h.environment,Ee=t.shadowMap.enabled;h.background=h.environment=null;for(let{q:be,o:Ne,g:qe,changed:Ke}of Qt)be.material=qe,be.visible=!(Ne.transparent&&!Ne.opacity),qe.uniforms.cap.value=Xn(Ne)*(Ke?-1:1);t.setRenderTarget(g),t.autoClear=!1,t.clear(),t.render(pr,Le),t.render(h,Le),t.shadowMap.enabled=Ee;for(let{q:be,o:Ne}of Qt)be.material=Ne,be.visible=!0;h.background=$,h.environment=te,t.setRenderTarget(O),t.autoClear=G}let mo=()=>Bt==="still"?Math.floor(Q.samples+.001):0;function Ca(){let g=et.uniforms;g.hl.value=Te[0].texture,g.hc.value=Be[0].texture,g.still.value=Q.target.texture,g.count.value=mo(),T(et,null),io=performance.now()}let po=g=>{Ye=u.fenceSync(u.SYNC_GPU_COMMANDS_COMPLETE,0),u.flush(),oo=performance.now(),Ra=g},Qn=()=>{if(!Ye)return!0;if(u.getSyncParameter(Ye,u.SYNC_STATUS)!==u.SIGNALED)return!1;u.deleteSync(Ye),Ye=null;let g=Ra;return Ra=null,g?.(performance.now()-oo),!0},ka=null,go=()=>{let g=performance.now();ka.apply(no),He.refit=performance.now()-g};function vo(){let g=Ia();g&&(go(),at=Math.min(at,.38));let{w:O,h:G,k:$}=co(),te=Math.round(Math.max(64,O*$*at)),Ee=Math.round(Math.max(48,G*$*at));if(r.updateMatrixWorld(),xr=xr%4096+1,F.bounces=4,F.transmissiveBounces=7,x.uniforms.paired.value=1,w.setSize(te,Ee),w.setCamera(fo(te,Ee,xr)),w.reset(),w.update(),w.samples<1)return;t.getDrawingBufferSize(Aa);let be=Aa.x,Ne=Aa.y;if(Me[0].width!==be||Me[0].height!==Ne){for(let _e of[...Me,...Te,...Be,vt])_e.setSize(be,Ne);Xe.valid=!1}let qe=Te[0].texture,Ke=Be[0].texture,Ot=mo();if(Ot&&Xe.valid){let _e=xt.uniforms;_e.still.value=Q.target.texture,_e.hl.value=qe,_e.hc.value=Ke,_e.ga.value=Me[0].textures[0],_e.gc.value=Me[0].textures[2],_e.count.value=Ot,T(xt,vt),[qe,Ke]=vt.textures}Kn()&&(er=3),(Ve.width!==te||Ve.height!==Ee)&&Ve.setSize(te,Ee),ho(Ve);let Se=nt.uniforms;Se.lvp.value.multiplyMatrices(Le.projectionMatrix,Le.matrixWorldInverse),Me.reverse(),fo(be,Ne,xr),ho(Me[0]);for(let _e of Qt)_e.changed=!1;lt.vp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),lt.m[1].copy(U.matrixWorld),lt.m[2].copy(R.matrixWorld);for(let _e of[1,2])Se.motion.value[_e].copy(lt.m[_e]).invert().premultiply(Xe.m[_e]);let yt=Xe.valid&&!er&&lt.vp.elements.every((_e,Pa)=>Math.abs(_e-Xe.vp.elements[Pa])<1e-9)&&!g;Fa=yt?Fa+1:0,Se.low.value=w.target.texture,[Se.la.value,Se.lb.value,Se.lc.value]=Ve.textures,[Se.ga.value,Se.gb.value,Se.gc.value]=Me[0].textures,Se.pb.value=Me[1].textures[1],Se.pc.value=Me[1].textures[2],Se.hl.value=qe,Se.invP.value.copy(Le.projectionMatrixInverse),Se.cam.value.copy(r.matrixWorld),Se.vp.value.copy(lt.vp),Se.pvp.value.copy(Xe.vp),Se.rest.value=yt?1:0,Se.fresh.value=Xe.valid?0:1,Se.gloss.value=er?1.5:99,er&&er--,Te.reverse(),T(nt,Te[0]);let ut=it.uniforms;ut.hl.value=Te[0].texture,[ut.ga.value,ut.gb.value,ut.gc.value]=Me[0].textures,ut.hc.value=Ke,ut.motion.value=Se.motion.value;for(let _e of["invP","cam","vp","pvp","rest","fresh"])ut[_e].value=Se[_e].value;ut.keep.value=yt?1/Math.min(24,8+Fa):.14,Be.reverse(),T(it,Be[0]),Xe.vp.copy(lt.vp);for(let _e of[1,2])Xe.m[_e].copy(lt.m[_e]);Xe.valid=!0,Zt=!1,Bt="move",Ca(),Jt||(Jt=!0,He.compile=performance.now()-He.t0,vr("Rendering 0 %")),po(_e=>{He.moves.push([performance.now(),_e]),He.moves.length>400&&He.moves.shift();let Pa=Math.sqrt((g?80:95)/Math.max(_e,8));at=Math.min(l?.5:.75,Math.max(l?.22:.28,at*Math.min(1.25,Math.max(.6,Pa))))})}function Zn(){let{w:g,h:O,k:G}=co();Bt="still",F.bounces=4,F.transmissiveBounces=7,x.uniforms.paired.value=0,Q.setSize(g*G,O*G),r.updateMatrixWorld(),Q.setCamera(r),Q.reset(),zt=!1,gr=performance.now();let $=He.moves.at(-1)?.[1]||200,te=$/(at*at)*1.4;xo(te)}function xo(g){let O=Math.min(64,Math.max(1,Math.ceil(g/70))),G=Math.ceil(Math.sqrt(O)),$=Math.ceil(O/G);Q.tiles.set(G,$)}function Jn(){if(!Lt||document.hidden||!Qn())return;let g=performance.now();if(m)throw new Error("shader not supported");if(Zt)return vo();if(Bt==="move"){if(g-ao<260)return vo();Zn()}if(zt)return;let O=Math.floor(Q.samples+.001);Q.update();let G=Math.floor(Q.samples+.001);G>O&&((G<12||performance.now()-io>160||G>=Ht)&&Ca(),vr(G>=Ht?"":lo&&G<3?"Field is slow on this device.":`Rendering ${Math.round(G/Ht*100)} %`),G>=Ht&&(zt=!0,He.doneAt=performance.now())),po(()=>{G>O&&(He.passMs=performance.now()-gr,gr=performance.now(),lo=He.passMs>4e3,xo(He.passMs))})}function yo(){if(clearTimeout(st),!(!Lt||document.hidden)){try{Jn()}catch(g){Lt=!1,a.fail(g);return}!zt||Zt||Ye?st=setTimeout(yo,Ye?3:0):st=0}}let bo=()=>{Lt&&!st&&(st=setTimeout(yo,0))},wo=()=>{st=0,gr=performance.now(),bo()};document.addEventListener("visibilitychange",wo);let tr=(g=0)=>{Zt=!0,zt=!1,ao=performance.now()-g,Jt&&vr("Rendering 0 %"),bo()};function ct(g,O,G){g.metalness=0,g.transmission=0,g.ior=1.5,g.thickness=0,g.attenuationDistance=1/0,g.clearcoat=0,g.specularIntensity=1;let $=O.color===Rt.graphite.color;if(g.color.set(O.color),O.metal)g.metalness=1,g.color.set($?"#2f3032":"#eae9e6"),g.roughness=$?.5:.42;else if(O.clear){let te=new Pe(O.color);g.color.copy(te),G.glass&&g.color.set("#fff"),g.transmission=G.trans??.83,g.ior=1.54,g.thickness=1,g.roughness=G.rough??.3,g.attenuationColor.copy(te),g.attenuationDistance=G.dist??4}else g.roughness=G.solid??.5}function To(g){let O=rt;rt=g;let G=a.lidDeg()>2;if(p?f.paint(g):es(g),C.ring.emissive.set("#f6f8ff"),C.ring.emissiveIntensity=g.power&&G?.75:0,C.screen.emissive.set("#fff"),C.screen.emissiveMap=a.wall,C.screen.emissiveIntensity=g.screen&&G?1.05:0,O){let $=performance.now();F.updateMaterials(),He.materials=performance.now()-$,tr(120)}}function es(g){let O=za[g.bezel],G=Ko[g.keyboard];ct(C.bezel,O,{}),ct(C.relief,O,{}),O.clear||C.relief.color.multiplyScalar(O.color===za.black.color?1.5:.85);for(let $ of["strip","stripFace","stripFloor"])ct(C[$],O,{solid:$==="stripFloor"?.38:.46,rough:$==="stripFloor"?.24:.32});C.stripFace.normalScale.setScalar(O.clear?.8:1),C.brk.color.set(O.clear?"#66696b":"#121314");for(let[$,te]of[["cover","top"],["deck","deck"],["bottom","bottom"]])ct(C[$],Rt[g[te]],{});for(let $ of["pad","power"])ct(C[$],Rt[g.deck],{}),C[$].roughness=g.deck==="silver"?.37:.4,C[$].color.multiplyScalar(.93);C.logo.color.set(g.top==="silver"?"#08090a":"#0a0b0c"),C.logo.specularIntensity=.6,C.screw.color.set(g.bottom==="silver"?"#b9b8b5":"#4c4d50"),g.cards.forEach(($,te)=>ct(C[`card${te+1}`],Ar[$],{trans:.88,dist:2.8}));for(let[$,te]of[["key",null],["key1",G.accent],["key2",G.accent2]])ct(C[$],te?{color:te}:G,{solid:.48,glass:!0,dist:14,rough:.16,trans:.97}),!G.clear&&!te&&C[$].color.set("#141516");for(let $ of[0,1]){let te=C[`legend${$}`];te.opacity=G.legends?1:0,te.color.set("#eceded"),te.emissive.set("#e4ecff"),te.emissiveIntensity=g.backlight?.12:0}C.under.map=G.clear?re:null,C.under.color.set(G.clear?"#d8d8d6":"#0a0a0b"),C.under.emissive.set("#dfe8ff"),C.under.emissiveIntensity=g.backlight?G.clear?.28:.1:0}To(a.state()),Ma=null;let ts=rt.view;rt={...rt,view:"front"},Ia(),rt={...rt,view:ts};let So=await dn();F.setBVHWorker(So),He.t0=performance.now(),await F.setSceneAsync(h,r),So.dispose(),He.builds=1,He.bvh=performance.now()-He.t0;let rs=F._generator.generate.bind(F._generator);return F._generator.generate=(...g)=>{let O=F._generator.bvh,G=rs(...g);return G.bvh!==O&&He.builds++,G},ka=Dn(t,F,x,[U,R].map(g=>M.filter(O=>O.parent===g))),Q.update(),Q.reset(),Ia()&&go(),{check:()=>ka.check(),dispose(){document.removeEventListener("visibilitychange",wo),Ye&&(u.deleteSync(Ye),Ye=null),F.dispose(),w.dispose(),b.dispose(),X.dispose();for(let $ of[V,...Me,...Te,...Be,Ve,vt])$.dispose();for(let $ of[nt,it,et,xt,tt,...Qt.map(te=>te.g)])$.dispose();Kt.geometry.dispose();let g=$=>{($?.isTexture||$?.isWebGLRenderTarget)&&$.dispose()},O=x.uniforms;for(let{value:$}of Object.values(O))if($!==a.wall&&(g($),$&&!$.isTexture&&typeof $=="object"))for(let te of Object.values($))g(te);for(let $ of Object.values(F))g($);let G=new Set([ae,N,H,K,A.normal,A.rough,ee]);for(let $ of M){$.geometry.dispose();for(let te of["map","emissiveMap","normalMap","roughnessMap"])$.material[te]&&$.material[te]!==a.wall&&G.add($.material[te]);$.material.dispose()}for(let $ of G)$.dispose();t.debug.onShaderError=null},apply:To,touch:tr,stats:He,slot:C,scene:h,pt:F,get samples(){return Zt||Bt==="move"?0:Math.floor(Q.samples+.001)},get ready(){return Jt},get done(){return zt},get mode(){return Bt},get scale(){return at},get max(){return Ht},set max(g){Ht=g},start(){Lt=!0,tr()},stop(){Lt=!1,clearTimeout(st),st=0,vr("")},present(){Jt&&Ca()},moved(){tr()},resize(){tr()}}}function Ys(a){let e=new ya().setDataType(pe).parse(a),t=new Re(e.data,e.width,e.height,me,pe);return t.colorSpace=_r,t.minFilter=t.magFilter=xe,t.flipY=!0,t.needsUpdate=!0,t}function Xs(a){let{width:e,height:t,data:r}=a.image,n=0,o=0,i=0,c=s=>.2126*r[s]+.7152*r[s+1]+.0722*r[s+2];for(let s=0;s<t;s++){let b=Math.sin((s+.5)/t*Math.PI);for(let T=0;T<e;T++){let I=(s*e+T)*4,m=c(I);if(m>25){let _=(m-3)*b;n+=_,o+=T*_,i+=s*_;let P=3/m;r[I]*=P,r[I+1]*=P,r[I+2]*=P}}}o/=n,i/=n;let d=2/360*e,p=[],u=0;for(let s=0;s<t;s++){let b=Math.sin((s+.5)/t*Math.PI);for(let T=0;T<e;T++){let I=(s*e+T)*4,m=c(I),_=s<t*.52,P=_?.85:.5,N=_?2.1:1.5;for(let K=0;K<3;K++)r[I+K]=(r[I+K]*(1-P)+m*P)*N;let H=Math.hypot((T-o)*b,s-i);if(H<d){let K=Math.min(1,(d-H)/1.5);p.push([I,K]),u+=K*b}}}let l=n/u*.8;for(let[s,b]of p)r[s]+=l*b*1.03,r[s+1]+=l*b,r[s+2]+=l*b*.93;return a.needsUpdate=!0,a}export{ah as createField};
