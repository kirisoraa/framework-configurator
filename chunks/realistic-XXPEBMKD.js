import{$ as Ja,A as Or,B as Mi,C as Nr,D as Ei,G as Ii,H as Ai,S as Za,T as Wr,U as Fi,a as Ka,b as yi,ba as Ft,c as It,d as Jt,e as Qa,f as bi,g as wi,h as Ti,j as Si,k as At,l as Lr,x as _i,y as Ri}from"./chunk-VK5353HU.js";import{a as Ci,b as ki,c as Di,d as Pi,e as Hi,f as Bi,g as er}from"./chunk-E7BXBEH7.js";import{$ as Ya,A as Jo,B as ei,C as Fr,D as Ze,E as ge,F as Ae,G as pe,H as _t,I as ti,Ia as Hr,J as Cr,Ja as Br,K as kr,L as Kt,La as si,Ma as pr,Na as li,Oa as zr,Pa as ci,Qa as ui,R as Qt,S as Dr,T as Pr,Ua as Ke,V as ue,Va as fi,W as ri,Wa as Xa,X as de,Y as Ce,_ as ai,a as Ls,aa as nt,ba as Je,bb as hi,ca as oi,cb as mi,da as ii,db as di,e as $o,ea as ye,f as Yo,fb as Zt,g as it,ga as Rt,h as $e,ha as ze,i as Ar,ia as mr,ib as pi,j as Xo,k as Ko,ka as ni,la as Re,ma as Mt,n as Xt,o as Pe,oa as He,ob as gi,p as Ue,pb as vi,q as Qo,qb as xi,r as ve,sb as gt,u as Se,ua as dr,ub as Me,va as Et,x as Zo,y as St,ya as _e,z as $a}from"./chunk-CHPXX5C3.js";function Os(r){switch(r){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function Ns(r){switch(r){case 1:return _t;case 2:return Cr;case 3:return pe;case 4:return pe}}function zi(r){switch(r){case 1:return ti;case 2:return kr;case 3:return Kt;case 4:return Kt}}var Ur=class extends _e{constructor(){super(),this.minFilter=ve,this.magFilter=ve,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,a=e.itemSize,n=e.count;if(t!==null){if(a*n%t!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");e.itemSize=t,e.count=n*a/t}let o=e.itemSize,i=e.count,c=e.normalized,h=e.array.constructor,d=h.BYTES_PER_ELEMENT,u=this._forcedType,l=o;if(u===null)switch(h){case Float32Array:u=ge;break;case Uint8Array:case Uint16Array:case Uint32Array:u=Ze;break;case Int8Array:case Int16Array:case Int32Array:u=Fr;break}let s,w,T,_,p=Os(o);switch(u){case ge:T=1,w=Ns(o),c&&d===1?(_=h,p+="8",h===Uint8Array?s=St:(s=$a,p+="_SNORM")):(_=Float32Array,p+="32F",s=ge);break;case Fr:p+=d*8+"I",T=c?Math.pow(2,h.BYTES_PER_ELEMENT*8-1):1,w=zi(o),d===1?(_=Int8Array,s=$a):d===2?(_=Int16Array,s=Jo):(_=Int32Array,s=Fr);break;case Ze:p+=d*8+"UI",T=c?Math.pow(2,h.BYTES_PER_ELEMENT*8-1):1,w=zi(o),d===1?(_=Uint8Array,s=St):d===2?(_=Uint16Array,s=ei):(_=Uint32Array,s=Ze);break}l===3&&(w===pe||w===Kt)&&(l=4);let R=Math.ceil(Math.sqrt(i))||1,M=l*R*R,z=new _(M),D=e.normalized;e.normalized=!1;for(let Y=0;Y<i;Y++){let K=l*Y;z[K]=e.getX(Y)/T,o>=2&&(z[K+1]=e.getY(Y)/T),o>=3&&(z[K+2]=e.getZ(Y)/T,l===4&&(z[K+3]=1)),o>=4&&(z[K+3]=e.getW(Y)/T)}e.normalized=D,this.internalFormat=p,this.format=w,this.type=s,this.image.width=R,this.image.height=R,this.image.data=z,this.needsUpdate=!0,this.dispose(),e.itemSize=a,e.count=n}},tr=class extends Ur{constructor(){super(),this._forcedType=Ze}};var rr=class extends Ur{constructor(){super(),this._forcedType=ge}};var Gr=class{constructor(){this.index=new tr,this.position=new rr,this.bvhBounds=new _e,this.bvhContents=new _e,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if(Gs(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let a=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==a.length)if(t.index)this._cachedIndexAttr=t.index.clone();else{let n=Bi(Hi(t));this._cachedIndexAttr=new Re(n,1,!1)}Us(t,a,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:a,bvhContents:n}=this;e&&e.dispose(),t&&t.dispose(),a&&a.dispose(),n&&n.dispose()}};function Us(r,e,t){let a=t.array,n=r.index?r.index.array:null;for(let o=0,i=e.length;o<i;o++){let c=3*o,h=3*e[o];for(let d=0;d<3;d++)a[c+d]=n?n[h+d]:h+d}}function Gs(r,e,t){let a=r._roots;if(a.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let n=a[0],o=new Uint16Array(n),i=new Uint32Array(n),c=new Float32Array(n),h=n.byteLength/32,d=2*Math.ceil(Math.sqrt(h/2)),u=new Float32Array(4*d*d),l=Math.ceil(Math.sqrt(h)),s=new Uint32Array(2*l*l);for(let w=0;w<h;w++){let T=w*32/4,_=T*2,p=T;for(let R=0;R<3;R++)u[8*w+0+R]=c[p+0+R],u[8*w+4+R]=c[p+3+R];if(Ci(_,o)){let R=Di(_,o),M=ki(T,i),z=-65536|R;s[w*2+0]=z,s[w*2+1]=M}else{let R=i[T+6],M=Pi(T,i);s[w*2+0]=M,s[w*2+1]=R}}e.image.data=u,e.image.width=d,e.image.height=d,e.format=pe,e.type=ge,e.internalFormat="RGBA32F",e.minFilter=ve,e.magFilter=ve,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose(),t.image.data=s,t.image.width=l,t.image.height=l,t.format=kr,t.type=Ze,t.internalFormat="RG32UI",t.minFilter=ve,t.magFilter=ve,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose()}var Ct={};Ls(Ct,{bvh_distance_functions:()=>Li,bvh_ray_functions:()=>to,bvh_struct_definitions:()=>Oi,common_functions:()=>eo});var eo=`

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
`;var Li=`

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
`;var to=`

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
`;var Oi=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var sc=`
	${eo}
	${to}
`;function Vr(r,e,t=0){if(r.isInterleavedBufferAttribute){let a=r.itemSize;for(let n=0,o=r.count;n<o;n++){let i=n+t;e.setX(i,r.getX(n)),a>=2&&e.setY(i,r.getY(n)),a>=3&&e.setZ(i,r.getZ(n)),a>=4&&e.setW(i,r.getW(n))}}else{let a=e.array,n=a.constructor,o=a.BYTES_PER_ELEMENT*r.itemSize*t;new n(a.buffer,o,r.array.length).set(r.array)}}function kt(r,e=null){let t=r.array.constructor,a=r.normalized,n=r.itemSize,o=e===null?r.count:e;return new Re(new t(n*o),n,a)}function vt(r,e){if(!r&&!e)return!0;if(!!r!=!!e)return!1;let t=r.count===e.count,a=r.normalized===e.normalized,n=r.array.constructor===e.array.constructor,o=r.itemSize===e.itemSize;return!(!t||!a||!n||!o)}function Vs(r){let e=r[0].index!==null,t=new Set(Object.keys(r[0].attributes));if(!r[0].getAttribute("position"))throw new Error("StaticGeometryGenerator: position attribute is required.");for(let a=0;a<r.length;++a){let n=r[a],o=0;if(e!==(n.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let i in n.attributes){if(!t.has(i))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+i+'" attribute exists among all geometries, or in none of them.');o++}if(o!==t.size)throw new Error("StaticGeometryGenerator: All geometries must have the same number of attributes.")}}function qs(r){let e=0;for(let t=0,a=r.length;t<a;t++)e+=r[t].getIndex().count;return e}function js(r){let e=0;for(let t=0,a=r.length;t<a;t++)e+=r[t].getAttribute("position").count;return e}function $s(r,e,t){r.index&&r.index.count!==e&&r.setIndex(null);let a=r.attributes;for(let n in a)a[n].count!==t&&r.deleteAttribute(n)}function Ni(r,e={},t=new He){let{useGroups:a=!1,forceUpdate:n=!1,skipAssigningAttributes:o=[],overwriteIndex:i=!0}=e;Vs(r);let c=r[0].index!==null,h=c?qs(r):-1,d=js(r);if($s(t,h,d),a){let l=0;for(let s=0,w=r.length;s<w;s++){let T=r[s],_;c?_=T.getIndex().count:_=T.getAttribute("position").count,t.addGroup(l,_,s),l+=_}}if(c){let l=!1;if(t.index||(t.setIndex(new Re(new Uint32Array(h),1,!1)),l=!0),l||i){let s=0,w=0,T=t.getIndex();for(let _=0,p=r.length;_<p;_++){let R=r[_],M=R.getIndex();if(!(!n&&!l&&o[_]))for(let D=0;D<M.count;++D)T.setX(s+D,M.getX(D)+w);s+=M.count,w+=R.getAttribute("position").count}}}let u=Object.keys(r[0].attributes);for(let l=0,s=u.length;l<s;l++){let w=!1,T=u[l];if(!t.getAttribute(T)){let R=r[0].getAttribute(T);t.setAttribute(T,kt(R,d)),w=!0}let _=0,p=t.getAttribute(T);for(let R=0,M=r.length;R<M;R++){let z=r[R],D=!n&&!w&&o[R],Y=z.getAttribute(T);if(!D)if(T==="color"&&p.itemSize!==Y.itemSize)for(let K=_,ie=Y.count;K<ie;K++)Y.setXYZW(K,p.getX(K),p.getY(K),p.getZ(K),1);else Vr(Y,p,_);_+=Y.count}}}function Wi(r,e,t){let a=r.index,o=r.attributes.position.count,i=a?a.count:o,c=r.groups;c.length===0&&(c=[{count:i,start:0,materialIndex:0}]);let h=r.getAttribute("materialIndex");if(!h||h.count!==o){let u;t.length<=255?u=new Uint8Array(o):u=new Uint16Array(o),h=new Re(u,1,!1),r.deleteAttribute("materialIndex"),r.setAttribute("materialIndex",h)}let d=h.array;for(let u=0;u<c.length;u++){let l=c[u],s=l.start,w=l.count,T=Math.min(w,i-s),_=Array.isArray(e)?e[l.materialIndex]:e,p=t.indexOf(_);for(let R=0;R<T;R++){let M=s+R;a&&(M=a.getX(M)),d[M]=p}}}function Ui(r,e){if(!r.index){let t=r.attributes.position.count,a=new Array(t);for(let n=0;n<t;n++)a[n]=n;r.setIndex(a)}if(!r.attributes.normal&&e&&e.includes("normal")&&r.computeVertexNormals(),!r.attributes.uv&&e&&e.includes("uv")){let t=r.attributes.position.count;r.setAttribute("uv",new Re(new Float32Array(t*2),2,!1))}if(!r.attributes.uv2&&e&&e.includes("uv2")){let t=r.attributes.position.count;r.setAttribute("uv2",new Re(new Float32Array(t*2),2,!1))}if(!r.attributes.tangent&&e&&e.includes("tangent"))if(r.attributes.uv&&r.attributes.normal)r.computeTangents();else{let t=r.attributes.position.count;r.setAttribute("tangent",new Re(new Float32Array(t*4),4,!1))}if(!r.attributes.color&&e&&e.includes("color")){let t=r.attributes.position.count,a=new Float32Array(t*4);a.fill(1),r.setAttribute("color",new Re(a,4))}}function ar(r){let e=0;if(r.byteLength!==0){let t=new Uint8Array(r);for(let a=0;a<r.byteLength;a++){let n=t[a];e=(e<<5)-e+n,e|=0}}return e}function Gi(r){let e=r.uuid,t=Object.values(r.attributes);r.index&&(t.push(r.index),e+=`index|${r.index.version}`);let a=Object.keys(t).sort();for(let n of a){let o=t[n];e+=`${n}_${o.version}|`}return e}function Vi(r){let e=r.skeleton;return e?(e.boneTexture||e.computeBoneTexture(),`${ar(e.boneTexture.image.data.buffer)}_${e.boneTexture.uuid}`):null}var qr=class{constructor(e=null){this.matrixWorld=new ye,this.geometryHash=null,this.skeletonHash=null,this.primitiveCount=-1,e!==null&&this.updateFrom(e)}updateFrom(e){let t=e.geometry,a=(t.index?t.index.count:t.attributes.position.count)/3;this.matrixWorld.copy(e.matrixWorld),this.geometryHash=Gi(t),this.primitiveCount=a,this.skeletonHash=Vi(e)}didChange(e){let t=e.geometry,a=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===Gi(t)&&this.skeletonHash===Vi(e)&&this.primitiveCount===a)}};var Dt=new de,Pt=new de,Ht=new de,qi=new nt,jr=new de,ro=new de,ji=new nt,$i=new nt,$r=new ye,Yi=new ye;function Xi(r,e,t){let a=r.skeleton,n=r.geometry,o=a.bones,i=a.boneInverses;ji.fromBufferAttribute(n.attributes.skinIndex,e),$i.fromBufferAttribute(n.attributes.skinWeight,e),$r.elements.fill(0);for(let c=0;c<4;c++){let h=$i.getComponent(c);if(h!==0){let d=ji.getComponent(c);Yi.multiplyMatrices(o[d].matrixWorld,i[d]),Ys($r,Yi,h)}}return $r.multiply(r.bindMatrix).premultiply(r.bindMatrixInverse),t.transformDirection($r),t}function ao(r,e,t,a,n){jr.set(0,0,0);for(let o=0,i=r.length;o<i;o++){let c=e[o],h=r[o];c!==0&&(ro.fromBufferAttribute(h,a),t?jr.addScaledVector(ro,c):jr.addScaledVector(ro.sub(n),c))}n.add(jr)}function Ys(r,e,t){let a=r.elements,n=e.elements;for(let o=0,i=n.length;o<i;o++)a[o]+=n[o]*t}function Xs(r){let{index:e,attributes:t}=r;if(e)for(let a=0,n=e.count;a<n;a+=3){let o=e.getX(a),i=e.getX(a+2);e.setX(a,i),e.setX(a+2,o)}else for(let a in t){let n=t[a],o=n.itemSize;for(let i=0,c=n.count;i<c;i+=3)for(let h=0;h<o;h++){let d=n.getComponent(i,h),u=n.getComponent(i+2,h);n.setComponent(i,h,u),n.setComponent(i+2,h,d)}}return r}function Ki(r,e={},t=new He){e={applyWorldTransforms:!0,attributes:[],...e};let a=r.geometry,n=e.applyWorldTransforms,o=e.attributes.includes("normal"),i=e.attributes.includes("tangent"),c=a.attributes,h=t.attributes;for(let M in t.attributes)(!e.attributes.includes(M)||!(M in a.attributes))&&t.deleteAttribute(M);!t.index&&a.index&&(t.index=a.index.clone()),h.position||t.setAttribute("position",kt(c.position)),o&&!h.normal&&c.normal&&t.setAttribute("normal",kt(c.normal)),i&&!h.tangent&&c.tangent&&t.setAttribute("tangent",kt(c.tangent)),vt(a.index,t.index),vt(c.position,h.position),o&&vt(c.normal,h.normal),i&&vt(c.tangent,h.tangent);let d=c.position,u=o?c.normal:null,l=i?c.tangent:null,s=a.morphAttributes.position,w=a.morphAttributes.normal,T=a.morphAttributes.tangent,_=a.morphTargetsRelative,p=r.morphTargetInfluences,R=new Ce;R.getNormalMatrix(r.matrixWorld),a.index&&t.index.array.set(a.index.array);for(let M=0,z=c.position.count;M<z;M++)Dt.fromBufferAttribute(d,M),u&&Pt.fromBufferAttribute(u,M),l&&(qi.fromBufferAttribute(l,M),Ht.fromBufferAttribute(l,M)),p&&(s&&ao(s,p,_,M,Dt),w&&ao(w,p,_,M,Pt),T&&ao(T,p,_,M,Ht)),r.isSkinnedMesh&&(r.applyBoneTransform(M,Dt),u&&Xi(r,M,Pt),l&&Xi(r,M,Ht)),n&&Dt.applyMatrix4(r.matrixWorld),h.position.setXYZ(M,Dt.x,Dt.y,Dt.z),u&&(n&&Pt.applyNormalMatrix(R),h.normal.setXYZ(M,Pt.x,Pt.y,Pt.z)),l&&(n&&Ht.transformDirection(r.matrixWorld),h.tangent.setXYZW(M,Ht.x,Ht.y,Ht.z,qi.w));for(let M in e.attributes){let z=e.attributes[M];z==="position"||z==="tangent"||z==="normal"||!(z in c)||(h[z]||t.setAttribute(z,kt(c[z])),vt(c[z],h[z]),Vr(c[z],h[z]))}return r.matrixWorld.determinant()<0&&Xs(t),t}var Yr=class extends He{constructor(){super(),this.version=0,this.hash=null,this._diff=new qr}isCompatible(e,t){let a=e.geometry;for(let n=0;n<t.length;n++){let o=t[n],i=a.attributes[o],c=this.attributes[o];if(i&&!vt(i,c))return!1}return!0}updateFrom(e,t){let a=this._diff;return a.didChange(e)?(Ki(e,t,this),a.updateFrom(e),this.version++,this.hash=`${this.uuid}_${this.version}`,!0):!1}};var Kr=0,oo=1,io=2;function Ks(r,e){for(let t=0,a=r.length;t<a;t++)r[t].traverseVisible(o=>{o.isMesh&&e(o)})}function Qs(r){let e=[];for(let t=0,a=r.length;t<a;t++){let n=r[t];Array.isArray(n.material)?e.push(...n.material):e.push(n.material)}return e}function Zs(r,e,t){if(r.length===0){e.setIndex(null);let a=e.attributes;for(let n in a)e.deleteAttribute(n);for(let n in t.attributes)e.setAttribute(t.attributes[n],new Re(new Float32Array(0),4,!1))}else Ni(r,t,e);for(let a in e.attributes)e.attributes[a].needsUpdate=!0}var Xr=class{constructor(e){this.objects=null,this.useGroups=!0,this.applyWorldTransforms=!0,this.generateMissingAttributes=!0,this.overwriteIndex=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Map,this._geometryMergeSets=new WeakMap,this._mergeOrder=[],this._dummyMesh=null,this.setObjects(e||[])}_getDummyMesh(){if(!this._dummyMesh){let e=new dr,t=new He;t.setAttribute("position",new Re(new Float32Array(9),3)),this._dummyMesh=new Et(t,e)}return this._dummyMesh}_getMeshes(){let e=[];return Ks(this.objects,t=>{e.push(t)}),e.sort((t,a)=>t.uuid>a.uuid?1:t.uuid<a.uuid?-1:0),e.length===0&&e.push(this._getDummyMesh()),e}_updateIntermediateGeometries(){let{_intermediateGeometry:e}=this,t=this._getMeshes(),a=new Set(e.keys()),n={attributes:this.attributes,applyWorldTransforms:this.applyWorldTransforms};for(let o=0,i=t.length;o<i;o++){let c=t[o],h=c.uuid;a.delete(h);let d=e.get(h);(!d||!d.isCompatible(c,this.attributes))&&(d&&d.dispose(),d=new Yr,e.set(h,d)),d.updateFrom(c,n)&&this.generateMissingAttributes&&Ui(d,this.attributes)}a.forEach(o=>{e.delete(o)})}setObjects(e){Array.isArray(e)?this.objects=[...e]:this.objects=[e]}generate(e=new He){let{useGroups:t,overwriteIndex:a,_intermediateGeometry:n,_geometryMergeSets:o}=this,i=this._getMeshes(),c=[],h=[],d=o.get(e)||[];this._updateIntermediateGeometries();let u=!1;i.length!==d.length&&(u=!0);for(let s=0,w=i.length;s<w;s++){let T=i[s],_=n.get(T.uuid);h.push(_);let p=d[s];!p||p.uuid!==_.uuid?(c.push(!1),u=!0):p.version!==_.version?c.push(!1):c.push(!0)}Zs(h,e,{useGroups:t,forceUpdate:u,skipAssigningAttributes:c,overwriteIndex:a}),u&&e.dispose(),o.set(e,h.map(s=>({version:s.version,uuid:s.uuid})));let l=Kr;return u?l=io:c.includes(!1)&&(l=oo),{changeType:l,materials:Qs(i),geometry:e}}};function el(r){let e=new Set;for(let t=0,a=r.length;t<a;t++){let n=r[t];for(let o in n){let i=n[o];i&&i.isTexture&&e.add(i)}}return Array.from(e)}function tl(r){let e=[],t=new Set;for(let n=0,o=r.length;n<o;n++)r[n].traverse(i=>{i.visible&&(i.isRectAreaLight||i.isSpotLight||i.isPointLight||i.isDirectionalLight)&&(e.push(i),i.iesMap&&t.add(i.iesMap))});let a=Array.from(t).sort((n,o)=>n.uuid<o.uuid?1:n.uuid>o.uuid?-1:0);return{lights:e,iesTextures:a}}var Qr=class{get initialized(){return!!this.bvh}constructor(e){this.bvhOptions={},this.attributes=["position","normal","tangent","color","uv","uv2"],this.generateBVH=!0,this.bvh=null,this.geometry=new He,this.staticGeometryGenerator=new Xr(e),this._bvhWorker=null,this._pendingGenerate=null,this._buildAsync=!1,this._materialUuids=null}setObjects(e){this.staticGeometryGenerator.setObjects(e)}setBVHWorker(e){this._bvhWorker=e}async generateAsync(e=null){if(!this._bvhWorker)throw new Error('PathTracingSceneGenerator: "setBVHWorker" must be called before "generateAsync" can be called.');if(this.bvh instanceof Promise)return this._pendingGenerate||(this._pendingGenerate=new Promise(async()=>(await this.bvh,this._pendingGenerate=null,this.generateAsync(e)))),this._pendingGenerate;{this._buildAsync=!0;let t=this.generate(e);return this._buildAsync=!1,t.bvh=this.bvh=await t.bvh,t}}generate(e=null){let{staticGeometryGenerator:t,geometry:a,attributes:n}=this,o=t.objects;t.attributes=n,o.forEach(s=>{s.traverse(w=>{w.isSkinnedMesh&&w.skeleton&&w.skeleton.update()})});let i=t.generate(a),c=i.materials,h=i.changeType!==Kr||this._materialUuids===null||this._materialUuids.length!==c.length;if(!h){for(let s=0,w=c.length;s<w;s++)if(c[s].uuid!==this._materialUuids[s]){h=!0;break}}let d=el(c),{lights:u,iesTextures:l}=tl(o);if(h&&(Wi(a,c,c),this._materialUuids=c.map(s=>s.uuid)),this.generateBVH){if(this.bvh instanceof Promise)throw new Error("PathTracingSceneGenerator: BVH is already building asynchronously.");if(i.changeType===io){let s={strategy:2,maxLeafTris:1,indirect:!0,onProgress:e,...this.bvhOptions};this._buildAsync?this.bvh=this._bvhWorker.generate(a,s):this.bvh=new er(a,s)}else i.changeType===oo&&this.bvh.refit()}return{bvhChanged:i.changeType!==Kr,bvh:this.bvh,needsMaterialIndexUpdate:h,lights:u,iesTextures:l,geometry:a,materials:c,textures:d,objects:o}}};var rl=new pi(-1,1,1,-1,0,1),no=class extends He{constructor(){super(),this.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Mt([0,2,0,0,2,0],2))}},al=new no,Ge=class{constructor(e){this._mesh=new Et(al,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,rl)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var xt=class extends Ke{set needsUpdate(e){super.needsUpdate=!0,this.dispatchEvent({type:"recompilation"})}constructor(e){super(e);for(let t in this.uniforms)Object.defineProperty(this,t,{get(){return this.uniforms[t].value},set(a){this.uniforms[t].value=a}})}setDefine(e,t=void 0){if(t==null){if(e in this.defines)return delete this.defines[e],this.needsUpdate=!0,!0}else if(this.defines[e]!==t)return this.defines[e]=t,this.needsUpdate=!0,!0;return!1}};var Zr=class extends xt{constructor(e){super({blending:$e,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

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

				}`}),this.setValues(e)}};function Jr(r=1){let e="uint";return r>1&&(e="uvec"+r),`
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
	`}function ea(r=1){let e="uint",t="float",a="",n=".r",o="1u";return r>1&&(e="uvec"+r,t="vec"+r,a=r+"",r===2?(n=".rg",o="uvec2( 1u, 2u )"):r===3?(n=".rgb",o="uvec3( 1u, 2u, 3u )"):(n="",o="uvec4( 1u, 2u, 3u, 4u )")),`

		${t} sobol${a}( int effect ) {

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
	`}var ta=`

	// Utils
	const float SOBOL_FACTOR = 1.0 / 16777216.0;
	const uint SOBOL_MAX_POINTS = 256u * 256u;

	${Jr(1)}
	${Jr(2)}
	${Jr(3)}
	${Jr(4)}

	uint sobolHash( uint x ) {

		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}

`,Qi=`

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

`,Zi=`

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

	${ea(1)}
	${ea(2)}
	${ea(3)}
	${ea(4)}

`;var so=class extends xt{constructor(){super({blending:$e,uniforms:{resolution:{value:new ue}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${ta}
				${Qi}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}},ra=class{generate(e,t=256){let a=new Je(t,t,{type:ge,format:pe,minFilter:ve,magFilter:ve,generateMipmaps:!1}),n=e.getRenderTarget();e.setRenderTarget(a);let o=new Ge(new so);return o.material.resolution.set(t,t),o.render(e),e.setRenderTarget(n),o.dispose(),a}};var aa=class extends Zt{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}};var oa=class{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof aa?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}};function ia(r){let e=new Uint16Array(r.length);for(let t=0,a=r.length;t<a;++t)e[t]=Me.toHalfFloat(r[t]);return e}function Ji(r,e,t=0,a=r.length){let n=t,o=t+a-1;for(;n<o;){let i=n+o>>1;r[i]<e?n=i+1:o=i}return n-t}function ol(r,e,t){return .2126*r+.7152*e+.0722*t}function il(r,e=Ae){let t=r.clone();t.source=new ai({...t.image});let{width:a,height:n,data:o}=t.image,i=o;if(t.type!==e){e===Ae?i=new Uint16Array(o.length):i=new Float32Array(o.length);let c;o instanceof Int8Array||o instanceof Int16Array||o instanceof Int32Array?c=2**(8*o.BYTES_PER_ELEMENT-1)-1:c=2**(8*o.BYTES_PER_ELEMENT)-1;for(let h=0,d=o.length;h<d;h++){let u=o[h];t.type===Ae&&(u=Me.fromHalfFloat(o[h])),t.type!==ge&&t.type!==Ae&&(u/=c),e===Ae&&(i[h]=Me.toHalfFloat(u))}t.image.data=i,t.type=e}if(t.flipY){let c=i;i=i.slice();for(let h=0;h<n;h++)for(let d=0;d<a;d++){let u=n-h-1,l=4*(h*a+d),s=4*(u*a+d);i[s+0]=c[l+0],i[s+1]=c[l+1],i[s+2]=c[l+2],i[s+3]=c[l+3]}t.flipY=!1,t.image.data=i}return t}var na=class{constructor(){let e=new _e(ia(new Float32Array([0,0,0,0])),1,1);e.type=Ae,e.format=pe,e.minFilter=Se,e.magFilter=Se,e.wrapS=Pe,e.wrapT=Pe,e.generateMipmaps=!1,e.needsUpdate=!0;let t=new _e(ia(new Float32Array([0,1])),1,2);t.type=Ae,t.format=_t,t.minFilter=Se,t.magFilter=Se,t.generateMipmaps=!1,t.needsUpdate=!0;let a=new _e(ia(new Float32Array([0,0,1,1])),2,2);a.type=Ae,a.format=_t,a.minFilter=Se,a.magFilter=Se,a.generateMipmaps=!1,a.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=a,this.totalSum=0}getPixelWeight(e,t,a){return ol(e,t,a)}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){let t=il(e);t.wrapS=Pe,t.wrapT=Ue;let{width:a,height:n,data:o}=t.image,i=new Float32Array(a*n),c=new Float32Array(a*n),h=new Float32Array(n),d=new Float32Array(n),u=0,l=0;for(let p=0;p<n;p++){let R=0;for(let M=0;M<a;M++){let z=p*a+M,D=Me.fromHalfFloat(o[4*z+0]),Y=Me.fromHalfFloat(o[4*z+1]),K=Me.fromHalfFloat(o[4*z+2]),ie=this.getPixelWeight(D,Y,K,p,n);R+=ie,u+=ie,i[z]=ie,c[z]=R}if(R!==0)for(let M=p*a,z=p*a+a;M<z;M++)i[M]/=R,c[M]/=R;l+=R,h[p]=R,d[p]=l}if(l!==0)for(let p=0,R=h.length;p<R;p++)h[p]/=l,d[p]/=l;let s=new Uint16Array(n),w=new Uint16Array(a*n);for(let p=0;p<n;p++){let R=(p+1)/n,M=Ji(d,R);s[p]=Me.toHalfFloat((M+.5)/n)}for(let p=0;p<n;p++)for(let R=0;R<a;R++){let M=p*a+R,z=(R+1)/a,D=Ji(c,z,p*a,a);w[M]=Me.toHalfFloat((D+.5)/a)}this.dispose();let{marginalWeights:T,conditionalWeights:_}=this;T.image={width:n,height:1,data:s},T.needsUpdate=!0,_.image={width:a,height:n,data:w},_.needsUpdate=!0,this.totalSum=u,this.map=t,this.cdfMarginal=d,this.cdfConditional=c}};var lo=6,nl=11,sl=0,ll=1,cl=2,ul=3,fl=4,et=new de,je=new de,en=new ye,or=new ri,tn=new de,st=new de,hl=new de(0,1,0),sa=class{constructor(){let e=new _e(new Float32Array(4),1,1);e.format=pe,e.type=ge,e.wrapS=Ue,e.wrapT=Ue,e.generateMipmaps=!1,e.minFilter=ve,e.magFilter=ve,this.tex=e,this.count=0}updateFrom(e,t=[]){let a=this.tex,n=Math.max(e.length*lo,1),o=Math.ceil(Math.sqrt(n));a.image.width!==o&&(a.dispose(),a.image.data=new Float32Array(o*o*4),a.image.width=o,a.image.height=o);let i=a.image.data;for(let h=0,d=e.length;h<d;h++){let u=e[h],l=h*lo*4,s=0;for(let T=0;T<lo*4;T++)i[l+T]=0;u.getWorldPosition(je),i[l+s++]=je.x,i[l+s++]=je.y,i[l+s++]=je.z;let w=sl;if(u.isRectAreaLight&&u.isCircular?w=ll:u.isSpotLight?w=cl:u.isDirectionalLight||u.isSunLight?w=ul:u.isPointLight&&(w=fl),i[l+s++]=w,i[l+s++]=u.color.r,i[l+s++]=u.color.g,i[l+s++]=u.color.b,i[l+s++]=u.intensity,u.getWorldQuaternion(or),u.isRectAreaLight)et.set(u.width,0,0).applyQuaternion(or),i[l+s++]=et.x,i[l+s++]=et.y,i[l+s++]=et.z,s++,je.set(0,u.height,0).applyQuaternion(or),i[l+s++]=je.x,i[l+s++]=je.y,i[l+s++]=je.z,i[l+s++]=et.cross(je).length()*(u.isCircular?Math.PI/4:1);else if(u.isSpotLight){let T=u.radius||0;tn.setFromMatrixPosition(u.matrixWorld),st.setFromMatrixPosition(u.target.matrixWorld),en.lookAt(tn,st,hl),or.setFromRotationMatrix(en),et.set(1,0,0).applyQuaternion(or),i[l+s++]=et.x,i[l+s++]=et.y,i[l+s++]=et.z,s++,je.set(0,1,0).applyQuaternion(or),i[l+s++]=je.x,i[l+s++]=je.y,i[l+s++]=je.z,i[l+s++]=Math.PI*T*T,i[l+s++]=T,i[l+s++]=u.decay,i[l+s++]=u.distance,i[l+s++]=Math.cos(u.angle),i[l+s++]=Math.cos(u.angle*(1-u.penumbra)),i[l+s++]=u.iesMap?t.indexOf(u.iesMap):-1}else if(u.isPointLight){let T=et.setFromMatrixPosition(u.matrixWorld);i[l+s++]=T.x,i[l+s++]=T.y,i[l+s++]=T.z,s++,s+=4,s+=1,i[l+s++]=u.decay,i[l+s++]=u.distance}else if(u.isDirectionalLight){let T=et.setFromMatrixPosition(u.matrixWorld),_=je.setFromMatrixPosition(u.target.matrixWorld);st.subVectors(T,_).normalize(),i[l+s++]=st.x,i[l+s++]=st.y,i[l+s++]=st.z}else u.isSunLight&&(st.setFromMatrixPosition(u.matrixWorld).normalize(),i[l+s++]=st.x,i[l+s++]=st.y,i[l+s++]=st.z);i[l+nl]=u.visibleToCameraRays?1:0}this.count=e.length;let c=ar(i.buffer);return this.hash!==c?(this.hash=c,a.needsUpdate=!0,!0):!1}};function rn(r,e,t,a,n){if(e>a)throw new Error;let o=r.length/e,i=r.constructor.BYTES_PER_ELEMENT*8,c=1;switch(r.constructor){case Uint8Array:case Uint16Array:case Uint32Array:c=2**i-1;break;case Int8Array:case Int16Array:case Int32Array:c=2**(i-1)-1;break}for(let h=0;h<o;h++){let d=4*h,u=e*h;for(let l=0;l<a;l++)t[n+d+l]=e>=l+1?r[u+l]/c:0}}var la=class extends oi{constructor(){super(),this._textures=[],this.type=ge,this.format=pe,this.internalFormat="RGBA32F"}updateAttribute(e,t){let a=this._textures[e];a.updateFrom(t);let n=a.image,o=this.image;if(n.width!==o.width||n.height!==o.height)throw new Error("FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.");let{width:i,height:c,data:h}=o,u=i*c*4*e,l=t.itemSize;l===3&&(l=4),rn(a.image.data,l,h,4,u),this.dispose(),this.needsUpdate=!0}setAttributes(e){let t=e[0].count,a=e.length;for(let l=0,s=a;l<s;l++)if(e[l].count!==t)throw new Error("FloatAttributeTextureArray: All attributes must have the same item count.");let n=this._textures;for(;n.length<a;){let l=new rr;n.push(l)}for(;n.length>a;)n.pop();for(let l=0,s=a;l<s;l++)n[l].updateFrom(e[l]);let i=n[0].image,c=this.image;(i.width!==c.width||i.height!==c.height||i.depth!==a)&&(c.width=i.width,c.height=i.height,c.depth=a,c.data=new Float32Array(c.width*c.height*c.depth*4));let{data:h,width:d,height:u}=c;for(let l=0,s=a;l<s;l++){let w=n[l],_=d*u*4*l,p=e[l].itemSize;p===3&&(p=4),rn(w.image.data,p,h,4,_)}this.dispose(),this.needsUpdate=!0}};var ca=class extends la{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,a,n){this.setAttributes([e,t,a,n])}};function co(r,e){return r.uuid<e.uuid?1:r.uuid>e.uuid?-1:0}function ua(r){return`${r.source.uuid}:${r.colorSpace}`}function ml(r){let e=new Set,t=[];for(let a=0,n=r.length;a<n;a++){let o=r[a],i=ua(o);e.has(i)||(e.add(i),t.push(o))}return t}function an(r){let e=r.map(a=>a.iesMap||null).filter(a=>a),t=new Set(e);return Array.from(t).sort(co)}function on(r){let e=new Set;for(let a=0,n=r.length;a<n;a++){let o=r[a];for(let i in o){let c=o[i];c&&c.isTexture&&e.add(c)}}let t=Array.from(e);return ml(t).sort(co)}function nn(r){let e=[];return r.traverseVisible(t=>{(t.isRectAreaLight||t.isSpotLight||t.isPointLight||t.isDirectionalLight||t.isSunLight)&&e.push(t)}),e.sort(co)}var ha=47,sn=ha*4,uo=class{constructor(){this._features={}}isUsed(e){return e in this._features}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}},fa=class extends _e{constructor(){super(new Float32Array(4),1,1),this.format=pe,this.type=ge,this.wrapS=Ue,this.wrapT=Ue,this.minFilter=ve,this.magFilter=ve,this.generateMipmaps=!1,this.features=new uo}updateFrom(e,t){function a(T,_,p=-1){if(_ in T&&T[_]){let R=ua(T[_]);return l[R]}else return p}function n(T,_,p){return _ in T?T[_]:p}function o(T,_,p,R){let M=T[_]&&T[_].isTexture?T[_]:null;if(M){M.matrixAutoUpdate&&M.updateMatrix();let z=M.matrix.elements,D=0;p[R+D++]=z[0],p[R+D++]=z[3],p[R+D++]=z[6],D++,p[R+D++]=z[1],p[R+D++]=z[4],p[R+D++]=z[7],D++}return 8}let i=0,c=e.length*ha,h=Math.ceil(Math.sqrt(c))||1,{image:d,features:u}=this,l={};for(let T=0,_=t.length;T<_;T++)l[ua(t[T])]=T;d.width!==h&&(this.dispose(),d.data=new Float32Array(h*h*4),d.width=h,d.height=h);let s=d.data;u.reset();for(let T=0,_=e.length;T<_;T++){let p=e[T];if(p.isFogVolumeMaterial){u.setUsed("FOG");for(let z=0;z<sn;z++)s[i+z]=0;s[i+0+0]=p.color.r,s[i+0+1]=p.color.g,s[i+0+2]=p.color.b,s[i+8+3]=n(p,"emissiveIntensity",0),s[i+12+0]=p.emissive.r,s[i+12+1]=p.emissive.g,s[i+12+2]=p.emissive.b,s[i+52+1]=p.density,s[i+52+3]=0,s[i+56+2]=4,i+=sn;continue}s[i++]=p.color.r,s[i++]=p.color.g,s[i++]=p.color.b,s[i++]=a(p,"map"),s[i++]=n(p,"metalness",0),s[i++]=a(p,"metalnessMap"),s[i++]=n(p,"roughness",0),s[i++]=a(p,"roughnessMap"),s[i++]=n(p,"ior",1.5),s[i++]=n(p,"transmission",0),s[i++]=a(p,"transmissionMap"),s[i++]=n(p,"emissiveIntensity",0),"emissive"in p?(s[i++]=p.emissive.r,s[i++]=p.emissive.g,s[i++]=p.emissive.b):(s[i++]=0,s[i++]=0,s[i++]=0),s[i++]=a(p,"emissiveMap"),s[i++]=a(p,"normalMap"),"normalScale"in p?(s[i++]=p.normalScale.x,s[i++]=p.normalScale.y):(s[i++]=1,s[i++]=1),s[i++]=n(p,"clearcoat",0),s[i++]=a(p,"clearcoatMap"),s[i++]=n(p,"clearcoatRoughness",0),s[i++]=a(p,"clearcoatRoughnessMap"),s[i++]=a(p,"clearcoatNormalMap"),"clearcoatNormalScale"in p?(s[i++]=p.clearcoatNormalScale.x,s[i++]=p.clearcoatNormalScale.y):(s[i++]=1,s[i++]=1),i++,s[i++]=n(p,"sheen",0),"sheenColor"in p?(s[i++]=p.sheenColor.r,s[i++]=p.sheenColor.g,s[i++]=p.sheenColor.b):(s[i++]=0,s[i++]=0,s[i++]=0),s[i++]=a(p,"sheenColorMap"),s[i++]=n(p,"sheenRoughness",0),s[i++]=a(p,"sheenRoughnessMap"),s[i++]=a(p,"iridescenceMap"),s[i++]=a(p,"iridescenceThicknessMap"),s[i++]=n(p,"iridescence",0),s[i++]=n(p,"iridescenceIOR",1.3);let R=n(p,"iridescenceThicknessRange",[100,400]);s[i++]=R[0],s[i++]=R[1],"specularColor"in p?(s[i++]=p.specularColor.r,s[i++]=p.specularColor.g,s[i++]=p.specularColor.b):(s[i++]=1,s[i++]=1,s[i++]=1),s[i++]=a(p,"specularColorMap"),s[i++]=n(p,"specularIntensity",1),s[i++]=a(p,"specularIntensityMap");let M=n(p,"thickness",0)===0&&n(p,"attenuationDistance",1/0)===1/0;if(s[i++]=Number(M),i++,"attenuationColor"in p?(s[i++]=p.attenuationColor.r,s[i++]=p.attenuationColor.g,s[i++]=p.attenuationColor.b):(s[i++]=1,s[i++]=1,s[i++]=1),s[i++]=n(p,"attenuationDistance",1/0),s[i++]=a(p,"alphaMap"),s[i++]=p.opacity,s[i++]=p.alphaTest,!M&&p.transmission>0)s[i++]=0;else switch(p.side){case $o:s[i++]=1;break;case Yo:s[i++]=-1;break;case it:s[i++]=0;break}s[i++]=Number(n(p,"matte",!1)),s[i++]=Number(n(p,"castShadow",!0)),s[i++]=Number(p.vertexColors)|Number(p.flatShading)<<1,s[i++]=Number(p.transparent),i+=o(p,"map",s,i),i+=o(p,"metalnessMap",s,i),i+=o(p,"roughnessMap",s,i),i+=o(p,"transmissionMap",s,i),i+=o(p,"emissiveMap",s,i),i+=o(p,"normalMap",s,i),i+=o(p,"clearcoatMap",s,i),i+=o(p,"clearcoatNormalMap",s,i),i+=o(p,"clearcoatRoughnessMap",s,i),i+=o(p,"sheenColorMap",s,i),i+=o(p,"sheenRoughnessMap",s,i),i+=o(p,"iridescenceMap",s,i),i+=o(p,"iridescenceThicknessMap",s,i),i+=o(p,"specularColorMap",s,i),i+=o(p,"specularIntensityMap",s,i),i+=o(p,"alphaMap",s,i)}let w=ar(s.buffer);return this.hash!==w?(this.hash=w,this.needsUpdate=!0,!0):!1}};var ln=new ze;function dl(r){return r?`${r.uuid}:${r.version}`:null}function pl(r,e){for(let t in e)t in r&&(r[t]=e[t])}var Bt=class extends ii{constructor(e,t,a){let n={format:pe,type:St,minFilter:Se,magFilter:Se,wrapS:Pe,wrapT:Pe,generateMipmaps:!1,...a};super(e,t,1,n),pl(this.texture,n),this.texture.setTextures=(...i)=>{this.setTextures(...i)},this.hashes=[null];let o=new Ge(new fo);this.fsQuad=o}setTextures(e,t,a=this.width,n=this.height){let o=e.getRenderTarget(),i=e.toneMapping,c=e.getClearAlpha();e.getClearColor(ln);let h=t.length||1;(a!==this.width||n!==this.height||this.depth!==h)&&(this.setSize(a,n,h),this.hashes=new Array(h).fill(null)),e.setClearColor(0,0),e.toneMapping=Ko;let d=this.fsQuad,u=this.hashes,l=!1;for(let s=0,w=h;s<w;s++){let T=t[s],_=dl(T);T&&(u[s]!==_||T.isWebGLRenderTarget)&&(T.matrixAutoUpdate=!1,T.matrix.identity(),d.material.map=T,e.setRenderTarget(this,s),d.render(e),T.updateMatrix(),T.matrixAutoUpdate=!0,u[s]=_,l=!0)}return d.material.map=null,e.setClearColor(ln,c),e.setRenderTarget(o),e.toneMapping=i,l}dispose(){super.dispose(),this.fsQuad.dispose()}},fo=class extends Ke{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}constructor(){super({uniforms:{map:{value:null}},vertexShader:`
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
			`})}};function gl(r,e=Math.random()){for(let t=r.length-1;t>0;t--){let a=Math.floor(e()*(t+1)),n=r[t];r[t]=r[a],r[a]=n}return r}var ma=class{constructor(e,t,a=Math.random){let n=e**t,o=new Uint16Array(n),i=n;for(let c=0;c<n;c++)o[c]=c;this.samples=new Float32Array(t),this.strataCount=e,this.reset=function(){for(let c=0;c<n;c++)o[c]=c;i=0},this.reshuffle=function(){i=0},this.next=function(){let{samples:c}=this;i>=o.length&&(gl(o,a),this.reshuffle());let h=o[i++];for(let d=0;d<t;d++)c[d]=(h%e+a())/e,h=Math.floor(h/e);return c}}};var da=class{constructor(e,t,a=Math.random){let n=0;for(let h of t)n+=h;let o=new Float32Array(n),i=[],c=0;for(let h of t){let d=new ma(e,h,a);d.samples=new Float32Array(o.buffer,c,d.samples.length),c+=d.samples.length*4,i.push(d)}this.samples=o,this.strataCount=e,this.next=function(){for(let h of i)h.next();return o},this.reshuffle=function(){for(let h of i)h.reshuffle()},this.reset=function(){for(let h of i)h.reset()}}};var ho=class{constructor(e=0){this.m=2147483648,this.a=1103515245,this.c=12345,this.seed=e}nextInt(){return this.seed=(this.a*this.seed+this.c)%this.m,this.seed}nextFloat(){return this.nextInt()/(this.m-1)}},pa=class extends _e{constructor(e=1,t=1,a=8){super(new Float32Array(1),1,1,pe,ge),this.minFilter=ve,this.magFilter=ve,this.strata=a,this.sampler=null,this.generator=new ho,this.stableNoise=!1,this.random=()=>this.stableNoise?this.generator.nextFloat():Math.random(),this.init(e,t,a)}init(e=this.image.height,t=this.image.width,a=this.strata){let{image:n}=this;if(n.width===t&&n.height===e&&this.sampler!==null)return;let o=new Array(e*t).fill(4),i=new da(a,o,this.random);n.width=t,n.height=e,n.data=i.samples,this.sampler=i,this.dispose(),this.next()}next(){this.sampler.next(),this.needsUpdate=!0}reset(){this.sampler.reset(),this.generator.seed=0}};function cn(r,e=Math.random){for(let t=r.length-1;t>0;t--){let a=~~((e()-1e-6)*t),n=r[t];r[t]=r[a],r[a]=n}}function un(r,e){r.fill(0);for(let t=0;t<e;t++)r[t]=1}var gr=class{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){let{score:e,binaryPattern:t}=this,a=1/0,n=-1;for(let o=0,i=t.length;o<i;o++){if(t[o]!==0)continue;let c=e[o];c<a&&(a=c,n=o)}return n}findCluster(){let{score:e,binaryPattern:t}=this,a=-1/0,n=-1;for(let o=0,i=t.length;o<i;o++){if(t[o]!==1)continue;let c=e[o];c>a&&(a=c,n=o)}return n}setSigma(e){if(e===this.sigma)return;let t=~~(Math.sqrt(20*e**2)+1),a=2*t+1,n=new Float32Array(a*a),o=e*e;for(let i=-t;i<=t;i++)for(let c=-t;c<=t;c++){let h=(t+c)*a+i+t,d=i*i+c*c;n[h]=Math.E**(-d/(2*o))}this.lookupTable=n,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){let{binaryPattern:e,score:t,size:a}=this;t.fill(0);for(let n=0,o=e.length;n<o;n++)if(e[n]===0){let i=~~(n/a),c=n-i*a;this.updateScore(c,i,1),e[n]=1}else e[n]=0}updateScore(e,t,a){let{size:n,score:o,lookupTable:i}=this,c=this.radius,h=2*c+1;for(let d=-c;d<=c;d++)for(let u=-c;u<=c;u++){let l=(c+u)*h+d+c,s=i[l],w=e+d;w=w<0?n+w:w%n;let T=t+u;T=T<0?n+T:T%n;let _=T*n+w;o[_]+=a*s}}addPointIndex(e){this.binaryPattern[e]=1;let t=this.size,a=~~(e/t),n=e-a*t;this.updateScore(n,a,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;let t=this.size,a=~~(e/t),n=e-a*t;this.updateScore(n,a,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}};var ga=class{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new gr(1),this.savedSamples=new gr(1)}generate(){let{samples:e,savedSamples:t,sigma:a,majorityPointsRatio:n,size:o}=this;e.resize(o),e.setSigma(a);let i=Math.floor(o*o*n),c=e.binaryPattern;un(c,i),cn(c,this.random);for(let l=0,s=c.length;l<s;l++)c[l]===1&&e.addPointIndex(l);for(;;){let l=e.findCluster();e.removePointIndex(l);let s=e.findVoid();if(l===s){e.addPointIndex(l);break}e.addPointIndex(s)}let h=new Uint32Array(o*o);t.copy(e);let d;for(d=e.count-1;d>=0;){let l=e.findCluster();e.removePointIndex(l),h[l]=d,d--}let u=o*o;for(d=t.count;d<u/2;){let l=t.findVoid();t.addPointIndex(l),h[l]=d,d++}for(t.invert();d<u;){let l=t.findCluster();t.removePointIndex(l),h[l]=d,d++}return{data:h,maxValue:u}}};function vl(r){return r>=3?4:r}function xl(r){switch(r){case 1:return _t;case 2:return Cr;default:return pe}}var va=class extends _e{constructor(e=64,t=1){super(new Float32Array(4),1,1,pe,ge),this.minFilter=ve,this.magFilter=ve,this.size=e,this.channels=t,this.update()}update(){let e=this.channels,t=this.size,a=new ga;a.channels=e,a.size=t;let n=vl(e),o=xl(n);(this.image.width!==t||o!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*n),this.format=o,this.dispose());let i=this.image.data;for(let c=0,h=e;c<h;c++){let d=a.generate(),u=d.data,l=d.maxValue;for(let s=0,w=u.length;s<w;s++){let T=u[s]/l;i[s*n+c]=T}}this.needsUpdate=!0}};var fn=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

`;var hn=`

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSum;

	};

`;var mn=`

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

`;var dn=`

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

`;var pn=`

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

`;var gn=`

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
`;var vn=`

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

`;var xn=`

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


`;var yn=`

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

`;var bn=`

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

`;var wn=`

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

`;var Tn=`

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

`;var xa=`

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
`;var mo=`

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
`;var Sn=`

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

`;var _n=`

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

`;var Rn=`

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

`;var Mn=`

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

`;var En=`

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

`;var In=`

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

`;var An=`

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

`;var Fn=`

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

`;var Cn=`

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

`;var kn=`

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

`;var Dn=`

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
`;var Pn=`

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

`;var Hn=`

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

`;var ya=class extends xt{onBeforeRender(){this.setDefine("FEATURE_DOF",this.physicalCamera.bokehSize===0?0:1),this.setDefine("FEATURE_BACKGROUND_MAP",this.backgroundMap?1:0),this.setDefine("FEATURE_FOG",this.materials.features.isUsed("FOG")?1:0)}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,FEATURE_FOG:1,RANDOM_TYPE:2,CAMERA_TYPE:0,DEBUG_MODE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3,MATERIAL_PIXELS:ha},uniforms:{resolution:{value:new ue},opacity:{value:1},bounces:{value:10},transmissiveBounces:{value:10},filterGlossyFactor:{value:0},physicalCamera:{value:new oa},cameraWorldMatrix:{value:new ye},invProjectionMatrix:{value:new ye},bvh:{value:new Gr},attributesArray:{value:new ca},materialIndexAttribute:{value:new tr},materials:{value:new fa},textures:{value:new Bt().texture},lights:{value:new sa},iesProfiles:{value:new Bt(360,180,{type:Ae,wrapS:Ue,wrapT:Ue}).texture},environmentIntensity:{value:1},environmentRotation:{value:new ye},envMapInfo:{value:new na},backgroundBlur:{value:0},backgroundMap:{value:null},backgroundAlpha:{value:1},backgroundIntensity:{value:1},backgroundRotation:{value:new ye},seed:{value:0},sobolTexture:{value:null},stratifiedTexture:{value:new pa},stratifiedOffsetTexture:{value:new va(64,1)}},vertexShader:`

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
				${Ct.common_functions}
				${Ct.bvh_struct_definitions}
				${Ct.bvh_ray_functions}

				// uniform structs
				${fn}
				${mn}
				${hn}
				${dn}
				${pn}

				// random
				#if RANDOM_TYPE == 2 	// Stratified List

					${Sn}

				#elif RANDOM_TYPE == 1 	// Sobol

					${mo}
					${ta}
					${Zi}

					#define rand(v) sobol(v)
					#define rand2(v) sobol2(v)
					#define rand3(v) sobol3(v)
					#define rand4(v) sobol4(v)

				#else 					// PCG

				${mo}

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
				${Tn}
				${yn}
				${xa}
				${bn}
				${wn}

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
				${xn}
				${gn}
				${vn}

				${An}
				${Mn}
				${In}
				${En}
				${Rn}
				${_n}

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

				${Pn}
				${Cn}
				${Hn}
				${Fn}
				${kn}
				${Dn}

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

			`}),this.setValues(e)}};function*bl(){let{_renderer:r,_fsQuad:e,_blendQuad:t,_primaryTarget:a,_blendTargets:n,_sobolTarget:o,_subframe:i,alpha:c,material:h}=this,d=new nt,u=new nt,l=t.material,[s,w]=n;for(;;){c?(l.opacity=this._opacityFactor/(this.samples+1),h.blending=$e,h.opacity=1):(h.opacity=this._opacityFactor/(this.samples+1),h.blending=Ar);let[T,_,p,R]=i,M=a.width,z=a.height;h.resolution.set(M*p,z*R),h.sobolTexture=o.texture,h.stratifiedTexture.init(20,h.bounces+h.transmissiveBounces+5),h.stratifiedTexture.next(),h.seed++;let D=this.tiles.x||1,Y=this.tiles.y||1,K=D*Y,ie=Math.ceil(M*p),W=Math.ceil(z*R),te=Math.floor(T*M),se=Math.floor(_*z),C=Math.ceil(ie/D),re=Math.ceil(W/Y);for(let U=0;U<Y;U++)for(let j=0;j<D;j++){let oe=r.getRenderTarget(),k=r.autoClear,L=r.getScissorTest();r.getScissor(d),r.getViewport(u);let O=j,F=U;if(!this.stableTiles){let Q=this._currentTile%(D*Y);O=Q%D,F=~~(Q/D),this._currentTile=Q+1}let J=Y-F-1;a.scissor.set(te+O*C,se+J*re,Math.min(C,ie-O*C),Math.min(re,W-J*re)),a.viewport.set(te,se,ie,W),r.setRenderTarget(a),r.setScissorTest(!0),r.autoClear=!1,e.render(r),r.setViewport(u),r.setScissor(d),r.setScissorTest(L),r.setRenderTarget(oe),r.autoClear=k,c&&(l.target1=s.texture,l.target2=a.texture,r.setRenderTarget(w),t.render(r),r.setRenderTarget(oe)),this.samples+=1/K,j===D-1&&U===Y-1&&(this.samples=Math.round(this.samples)),yield}[s,w]=[w,s]}}var Bn=new ze,vr=class{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material.removeEventListener("recompilation",this._compileFunction),e.addEventListener("recompilation",this._compileFunction),this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get isCompiling(){return!!this._compilePromise}constructor(e){this.camera=null,this.tiles=new ue(3,3),this.stableNoise=!1,this.stableTiles=!0,this.samples=0,this._subframe=new nt(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new Ge(new ya),this._blendQuad=new Ge(new Zr),this._task=null,this._currentTile=0,this._compilePromise=null,this._sobolTarget=new ra().generate(e),this._primaryTarget=new Je(1,1,{format:pe,type:ge,magFilter:ve,minFilter:ve}),this._blendTargets=[new Je(1,1,{format:pe,type:ge,magFilter:ve,minFilter:ve}),new Je(1,1,{format:pe,type:ge,magFilter:ve,minFilter:ve})],this._compileFunction=()=>{let t=this.compileMaterial(this._fsQuad._mesh);t.then(()=>{this._compilePromise===t&&(this._compilePromise=null)}),this._compilePromise=t},this.material.addEventListener("recompilation",this._compileFunction)}compileMaterial(){return this._renderer.compileAsync(this._fsQuad._mesh)}setCamera(e){let{material:t}=this;t.cameraWorldMatrix.copy(e.matrixWorld),t.invProjectionMatrix.copy(e.projectionMatrixInverse),t.physicalCamera.updateFrom(e);let a=0;e.projectionMatrix.elements[15]>0&&(a=1),e.isEquirectCamera&&(a=2),t.setDefine("CAMERA_TYPE",a),this.camera=e}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),!(this._primaryTarget.width===e&&this._primaryTarget.height===t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}getSize(e){e.x=this._primaryTarget.width,e.y=this._primaryTarget.height}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){let{_renderer:e,_primaryTarget:t,_blendTargets:a}=this,n=e.getRenderTarget(),o=e.getClearAlpha();e.getClearColor(Bn),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(a[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(a[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(Bn,o),e.setRenderTarget(n),this.samples=0,this._task=null,this.material.stratifiedTexture.stableNoise=this.stableNoise,this.stableNoise&&(this.material.seed=0,this.material.stratifiedTexture.reset())}update(){this.material.onBeforeRender(),!this.isCompiling&&(this._task||(this._task=bl.call(this)),this._task.next())}};var zt=new ue,zn=new ue,ba=new vi,wa=new ze,Ta=class extends _e{constructor(e=512,t=512){super(new Uint16Array(e*t*4),e,t,pe,Ae,Xt,Pe,Ue,Se,Se),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;let{data:e,width:t,height:a}=this.image;for(let n=0;n<t;n++)for(let o=0;o<a;o++){zn.set(t,a),zt.set(n/t,o/a),zt.x-=.5,zt.y=1-zt.y,ba.theta=zt.x*2*Math.PI,ba.phi=zt.y*Math.PI,ba.radius=1,this.generationCallback(ba,zt,zn,wa);let c=4*(o*t+n);e[c+0]=Me.toHalfFloat(wa.r),e[c+1]=Me.toHalfFloat(wa.g),e[c+2]=Me.toHalfFloat(wa.b),e[c+3]=Me.toHalfFloat(1)}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}};var Ln=new de,Sa=class extends Ta{constructor(e=512){super(e,e),this.topColor=new ze().set(16777215),this.bottomColor=new ze().set(0),this.exponent=2,this.generationCallback=(t,a,n,o)=>{Ln.setFromSpherical(t);let i=Ln.y*.5+.5;o.lerpColors(this.bottomColor,this.topColor,i**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}};var _a=class extends Ke{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}constructor(e){super({uniforms:{map:{value:null},opacity:{value:1}},vertexShader:`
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
			`}),this.setValues(e)}};var po=class extends Ke{constructor(){super({uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:`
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

				${xa}

				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					rayDirection.x *= flipEnvMap;
					gl_FragColor = textureCube( envMap, rayDirection );

				}`}),this.depthWrite=!1,this.depthTest=!1}},xr=class{constructor(e){this._renderer=e,this._quad=new Ge(new po)}generate(e,t=null,a=null){if(!e.isCubeTexture)throw new Error("CubeToEquirectMaterial: Source can only be cube textures.");let n=e.images[0],o=this._renderer,i=this._quad;t===null&&(t=4*n.height),a===null&&(a=2*n.height);let c=new Je(t,a,{type:ge,colorSpace:n.colorSpace}),h=n.height,d=Math.log2(h)-2,u=1/h,l=1/(3*Math.max(Math.pow(2,d),112));i.material.defines.CUBEUV_MAX_MIP=`${d}.0`,i.material.defines.CUBEUV_TEXEL_WIDTH=l,i.material.defines.CUBEUV_TEXEL_HEIGHT=u,i.material.uniforms.envMap.value=e,i.material.uniforms.flipEnvMap.value=e.isRenderTargetTexture?1:-1,i.material.needsUpdate=!0;let s=o.getRenderTarget(),w=o.autoClear;o.autoClear=!0,o.setRenderTarget(c),i.render(o),o.setRenderTarget(s),o.autoClear=w;let T=new Uint16Array(t*a*4),_=new Float32Array(t*a*4);o.readRenderTargetPixels(c,0,0,t,a,_),c.dispose();for(let R=0,M=_.length;R<M;R++)T[R]=Me.toHalfFloat(_[R]);let p=new _e(T,t,a,pe,Ae);return p.minFilter=Zo,p.magFilter=Se,p.wrapS=Pe,p.wrapT=Pe,p.mapping=Xt,p.needsUpdate=!0,p}dispose(){this._quad.dispose()}};function wl(r){return r.extensions.get("EXT_float_blend")}var ir=new ue,Ra=class{get multipleImportanceSampling(){return!!this._pathTracer.material.defines.FEATURE_MIS}set multipleImportanceSampling(e){this._pathTracer.material.setDefine("FEATURE_MIS",e?1:0)}get transmissiveBounces(){return this._pathTracer.material.transmissiveBounces}set transmissiveBounces(e){this._pathTracer.material.transmissiveBounces=e}get bounces(){return this._pathTracer.material.bounces}set bounces(e){this._pathTracer.material.bounces=e}get filterGlossyFactor(){return this._pathTracer.material.filterGlossyFactor}set filterGlossyFactor(e){this._pathTracer.material.filterGlossyFactor=e}get samples(){return this._pathTracer.samples}get target(){return this._pathTracer.target}get tiles(){return this._pathTracer.tiles}get stableNoise(){return this._pathTracer.stableNoise}set stableNoise(e){this._pathTracer.stableNoise=e}get isCompiling(){return!!this._pathTracer.isCompiling}constructor(e){console.warn('WebGLPathTracer: This class has been deprecated and will be removed in a future release. Use "WebGPUPathTracer" instead.'),this._renderer=e,this._generator=new Qr,this._pathTracer=new vr(e),this._queueReset=!1,this._clock=new gi,this._compilePromise=null,this._lowResPathTracer=new vr(e),this._lowResPathTracer.tiles.set(1,1),this._quad=new Ge(new _a({map:null,transparent:!0,blending:$e,premultipliedAlpha:e.getContextAttributes().premultipliedAlpha})),this._materials=null,this._previousEnvironment=null,this._previousBackground=null,this._internalBackground=null,this.renderDelay=100,this.minSamples=5,this.fadeDuration=500,this.enablePathTracing=!0,this.pausePathTracing=!1,this.dynamicLowRes=!1,this.lowResScale=.25,this.renderScale=1,this.synchronizeRenderSize=!0,this.rasterizeScene=!0,this.renderToCanvas=!0,this.textureSize=new ue(1024,1024),this.rasterizeSceneCallback=(t,a)=>{this._renderer.render(t,a)},this.renderToCanvasCallback=(t,a,n)=>{let o=a.autoClear;a.autoClear=!1,n.render(a),a.autoClear=o},this.setScene(new mr,new Zt)}setBVHWorker(e){this._generator.setBVHWorker(e)}setScene(e,t,a={}){e.updateMatrixWorld(!0),t.updateMatrixWorld();let n=this._generator;if(n.setObjects(e),this._buildAsync)return n.generateAsync(a.onProgress).then(o=>this._updateFromResults(e,t,o));{let o=n.generate();return this._updateFromResults(e,t,o)}}setSceneAsync(...e){this._buildAsync=!0;let t=this.setScene(...e);return this._buildAsync=!1,t}setCamera(e){this.camera=e,this.updateCamera()}updateCamera(){let e=this.camera;e.updateMatrixWorld(),this._pathTracer.setCamera(e),this._lowResPathTracer.setCamera(e),this.reset()}updateMaterials(){let e=this._pathTracer.material,t=this._renderer,a=this._materials,n=this.textureSize,o=on(a);e.textures.setTextures(t,o,n.x,n.y),e.materials.updateFrom(a,o),this.reset()}updateLights(){let e=this.scene,t=this._renderer,a=this._pathTracer.material,n=nn(e),o=an(n);a.lights.updateFrom(n,o),a.iesProfiles.setTextures(t,o),this.reset()}updateEnvironment(){let e=this.scene,t=this._pathTracer.material;if(this._internalBackground&&(this._internalBackground.dispose(),this._internalBackground=null),t.backgroundBlur=e.backgroundBlurriness,t.backgroundIntensity=e.backgroundIntensity??1,t.backgroundRotation.makeRotationFromEuler(e.backgroundRotation).invert(),e.background===null)t.backgroundMap=null,t.backgroundAlpha=0;else if(e.background.isColor){this._colorBackground=this._colorBackground||new Sa(16);let a=this._colorBackground;a.topColor.equals(e.background)||(a.topColor.set(e.background),a.bottomColor.set(e.background),a.update()),t.backgroundMap=a,t.backgroundAlpha=1}else if(e.background.isCubeTexture){if(e.background!==this._previousBackground){let a=new xr(this._renderer).generate(e.background);this._internalBackground=a,t.backgroundMap=a,t.backgroundAlpha=1}}else t.backgroundMap=e.background,t.backgroundAlpha=1;if(t.environmentIntensity=e.environment!==null?e.environmentIntensity??1:0,t.environmentRotation.makeRotationFromEuler(e.environmentRotation).invert(),this._previousEnvironment!==e.environment&&e.environment!==null)if(e.environment.isCubeTexture){let a=new xr(this._renderer).generate(e.environment);t.envMapInfo.updateFrom(a)}else t.envMapInfo.updateFrom(e.environment);this._previousEnvironment=e.environment,this._previousBackground=e.background,this.reset()}_updateFromResults(e,t,a){let{materials:n,geometry:o,bvh:i,bvhChanged:c,needsMaterialIndexUpdate:h}=a;this._materials=n;let u=this._pathTracer.material;return c&&(u.bvh.updateFrom(i),u.attributesArray.updateFrom(o.attributes.normal,o.attributes.tangent,o.attributes.uv,o.attributes.color)),h&&u.materialIndexAttribute.updateFrom(o.attributes.materialIndex),this._previousScene=e,this.scene=e,this.camera=t,this.updateCamera(),this.updateMaterials(),this.updateEnvironment(),this.updateLights(),a}renderSample(){let e=this._lowResPathTracer,t=this._pathTracer,a=this._renderer,n=this._clock,o=this._quad;this._updateScale(),this._queueReset&&(t.reset(),e.reset(),this._queueReset=!1,o.material.opacity=0,n.start());let i=n.getDelta()*1e3,c=n.getElapsedTime()*1e3;if(!this.pausePathTracing&&this.enablePathTracing&&this.renderDelay<=c&&!this.isCompiling&&t.update(),t.alpha=t.material.backgroundAlpha!==1||!wl(a),e.alpha=t.alpha,this.renderToCanvas){let h=this._renderer,d=this.minSamples;if(c>=this.renderDelay&&this.samples>=this.minSamples&&(this.fadeDuration!==0?o.material.opacity=Math.min(o.material.opacity+i/this.fadeDuration,1):o.material.opacity=1),!this.enablePathTracing||this.samples<d||o.material.opacity<1){if(this.dynamicLowRes&&!this.isCompiling){e.samples<1&&(e.material=t.material,e.update());let u=o.material.opacity;o.material.opacity=1-o.material.opacity,o.material.map=e.target.texture,o.render(h),o.material.opacity=u}(!this.dynamicLowRes&&this.rasterizeScene||this.dynamicLowRes&&this.isCompiling)&&this.rasterizeSceneCallback(this.scene,this.camera)}this.enablePathTracing&&o.material.opacity>0&&(o.material.opacity<1&&(o.material.blending=this.dynamicLowRes?Xo:Ar),o.material.map=t.target.texture,this.renderToCanvasCallback(t.target,h,o),o.material.blending=$e)}}reset(){this._queueReset=!0,this._pathTracer.samples=0}dispose(){this._quad.dispose(),this._quad.material.dispose(),this._pathTracer.dispose()}_updateScale(){if(this.synchronizeRenderSize){this._renderer.getDrawingBufferSize(ir);let e=Math.floor(this.renderScale*ir.x),t=Math.floor(this.renderScale*ir.y);if(this._pathTracer.getSize(ir),ir.x!==e||ir.y!==t){let a=this.lowResScale;this._pathTracer.setSize(e,t),this._lowResPathTracer.setSize(Math.floor(e*a),Math.floor(t*a))}}}getRenderTime(){return this._clock.getElapsedTime()*1e3}};var Ma=class{constructor(e){this.name="WorkerBase",this.running=!1,this.worker=e,this.worker.onerror=t=>{throw t.message?new Error(`${this.name}: Could not create Web Worker with error "${t.message}"`):new Error(`${this.name}: Could not create Web Worker.`)}}runTask(){}generate(...e){if(this.running)throw new Error("GenerateMeshBVHWorker: Already running job.");if(this.worker===null)throw new Error("GenerateMeshBVHWorker: Worker has been disposed.");this.running=!0;let t=this.runTask(this.worker,...e);return t.finally(()=>{this.running=!1}),t}dispose(){this.worker.terminate(),this.worker=null}};var yr=class extends Ma{constructor(){let e=new Worker(new URL("./generateMeshBVH.worker.js",import.meta.url),{type:"module"});super(e),this.name="GenerateMeshBVHWorker"}runTask(e,t,a={}){return new Promise((n,o)=>{if(t.getAttribute("position").isInterleavedBufferAttribute||t.index&&t.index.isInterleavedBufferAttribute)throw new Error("GenerateMeshBVHWorker: InterleavedBufferAttribute are not supported for the geometry attributes.");e.onerror=d=>{o(new Error(`GenerateMeshBVHWorker: ${d.message}`))},e.onmessage=d=>{let{data:u}=d;if(u.error)o(new Error(u.error)),e.onmessage=null;else if(u.serialized){let{serialized:l,position:s}=u,w=er.deserialize(l,t,{setIndex:!1}),T=Object.assign({setBoundingBox:!0},a);if(t.attributes.position.array=s,l.index)if(t.index)t.index.array=l.index;else{let _=new Re(l.index,1,!1);t.setIndex(_)}T.setBoundingBox&&(t.boundingBox=w.getBoundingBox(new ni)),a.onProgress&&a.onProgress(u.progress),n(w),e.onmessage=null}else a.onProgress&&a.onProgress(u.progress)};let i=t.index?t.index.array:null,c=t.attributes.position.array,h=[c];i&&h.push(i),e.postMessage({index:i,position:c,options:{...a,onProgress:null,includedProgressCallback:!!a.onProgress,groups:[...t.groups]}},h.map(d=>d.buffer).filter(d=>typeof SharedArrayBuffer>"u"||!(d instanceof SharedArrayBuffer)))})}};async function On(){let r=null;try{let e=await Fi();if(e){let t=URL.createObjectURL(e),a=new Worker(t);r=Object.assign(Object.create(yr.prototype),{name:"BVH",running:!1,worker:a}),setTimeout(()=>URL.revokeObjectURL(t),3e4)}else r=new yr}catch{r=null}return{async generate(e,t){let a=e.attributes.position,n=e.index;if(r){let o=a.array.slice(),i=n.array.slice(),c;try{let h=r.runTask(r.worker,e,t),d=new Promise((u,l)=>{c=setTimeout(()=>l(new Error("worker timeout")),2e4)});return await Promise.race([h,d])}catch{r.worker.onmessage=null,a.array=o,n.array=i}finally{clearTimeout(c)}}return new er(e,t)},dispose(){r?.worker?.terminate()}}}var Ea=class extends di{constructor(e){super(e),this.type=Ae}parse(e){let i=function(W,te){switch(W){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(te||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(te||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(te||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(te||""))}},l=function(W,te,se){te=te||1024;let re=W.pos,U=-1,j=0,oe="",k=String.fromCharCode.apply(null,new Uint16Array(W.subarray(re,re+128)));for(;0>(U=k.indexOf(`
`))&&j<te&&re<W.byteLength;)oe+=k,j+=k.length,re+=128,k=String.fromCharCode.apply(null,new Uint16Array(W.subarray(re,re+128)));return-1<U?(se!==!1&&(W.pos+=j+U+1),oe+k.slice(0,U)):!1},s=function(W){let te=/^#\?(\S+)/,se=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,re=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,j={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},oe,k;for((W.pos>=W.byteLength||!(oe=l(W)))&&i(1,"no header found"),(k=oe.match(te))||i(3,"bad initial token"),j.valid|=1,j.programtype=k[1],j.string+=oe+`
`;oe=l(W),oe!==!1;){if(j.string+=oe+`
`,oe.charAt(0)==="#"){j.comments+=oe+`
`;continue}if((k=oe.match(se))&&(j.gamma=parseFloat(k[1])),(k=oe.match(C))&&(j.exposure=parseFloat(k[1])),(k=oe.match(re))&&(j.valid|=2,j.format=k[1]),(k=oe.match(U))&&(j.valid|=4,j.height=parseInt(k[1],10),j.width=parseInt(k[2],10)),j.valid&2&&j.valid&4)break}return j.valid&2||i(3,"missing format specifier"),j.valid&4||i(3,"missing image size specifier"),j},w=function(W,te,se){let C=te;if(C<8||C>32767||W[0]!==2||W[1]!==2||W[2]&128)return new Uint8Array(W);C!==(W[2]<<8|W[3])&&i(3,"wrong scanline width");let re=new Uint8Array(4*te*se);re.length||i(4,"unable to allocate buffer space");let U=0,j=0,oe=4*C,k=new Uint8Array(4),L=new Uint8Array(oe),O=se;for(;O>0&&j<W.byteLength;){j+4>W.byteLength&&i(1),k[0]=W[j++],k[1]=W[j++],k[2]=W[j++],k[3]=W[j++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=C)&&i(3,"bad rgbe scanline format");let F=0,J;for(;F<oe&&j<W.byteLength;){J=W[j++];let ne=J>128;if(ne&&(J-=128),(J===0||F+J>oe)&&i(3,"bad scanline data"),ne){let X=W[j++];for(let me=0;me<J;me++)L[F++]=X}else L.set(W.subarray(j,j+J),F),F+=J,j+=J}let Q=C;for(let ne=0;ne<Q;ne++){let X=0;re[U]=L[ne+X],X+=C,re[U+1]=L[ne+X],X+=C,re[U+2]=L[ne+X],X+=C,re[U+3]=L[ne+X],U+=4}O--}return re},T=function(W,te,se,C){let re=W[te+3],U=Math.pow(2,re-128)/255;se[C+0]=W[te+0]*U,se[C+1]=W[te+1]*U,se[C+2]=W[te+2]*U,se[C+3]=1},_=function(W,te,se,C){let re=W[te+3],U=Math.pow(2,re-128)/255;se[C+0]=Me.toHalfFloat(Math.min(W[te+0]*U,65504)),se[C+1]=Me.toHalfFloat(Math.min(W[te+1]*U,65504)),se[C+2]=Me.toHalfFloat(Math.min(W[te+2]*U,65504)),se[C+3]=Me.toHalfFloat(1)},p=new Uint8Array(e);p.pos=0;let R=s(p),M=R.width,z=R.height,D=w(p.subarray(p.pos),M,z),Y,K,ie;switch(this.type){case ge:ie=D.length/4;let W=new Float32Array(ie*4);for(let se=0;se<ie;se++)T(D,se*4,W,se*4);Y=W,K=ge;break;case Ae:ie=D.length/4;let te=new Uint16Array(ie*4);for(let se=0;se<ie;se++)_(D,se*4,te,se*4);Y=te,K=Ae;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:M,height:z,data:Y,header:R.string,gamma:R.gamma,exposure:R.exposure,type:K,colorSpace:Dr,minFilter:Se,magFilter:Se,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var br=Qt,Ia=class r extends hi{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,a,n){let o=this,i=new mi(o.manager);i.setPriority(o.priority),i.setCache(o.cache),i.setPath(o.path),i.setRequestHeader(o.requestHeader),i.setWithCredentials(o.withCredentials),i.load(e,function(c){try{t(o.parse(c))}catch(h){n?n(h):console.error(h),o.manager.itemError(e)}},a,n)}parse(e){let t=this;function a(f,g){if(f.nodeType!==1||(g=_(f,g),g.display==="none"))return;f.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let m=Y(f),b=!1,N=null;switch(f.nodeName){case"path":f.hasAttribute("d")&&(N=n(f));break;case"rect":N=h(f);break;case"polygon":N=d(f);break;case"polyline":N=u(f);break;case"circle":N=l(f);break;case"ellipse":N=s(f);break;case"line":N=w(f);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":b=!0;break;case"use":let E=(f.getAttributeNS("http://www.w3.org/1999/xlink","href")||f.getAttribute("href")||"").substring(1),S=f.viewportElement.getElementById(E);S?a(S,g):console.warn("SVGLoader: 'use node' references non-existent node id: "+E);break;default:}if(N){Nn.test(g.fill)&&(g.fill=g.color),Nn.test(g.stroke)&&(g.stroke=g.color),g.fill!==void 0&&g.fill!=="none"&&!g.fill.startsWith("url")&&N.color.setStyle(g.fill,br),W(N,ee),oe.push(N);let I=Object.assign({},g);I.strokeWidth=g.strokeWidth*U(ee),N.userData={node:f,style:I,transform:ee.clone(),gradients:L}}let q=f.childNodes;for(let I=0;I<q.length;I++){let E=q[I];b||E.nodeName!=="symbol"&&a(E,g)}m&&(O.pop(),O.length>0?ee.copy(O[O.length-1]):ee.identity())}function n(f){let g=new gt,m=new ue,b=new ue,N=new ue,q=!1,I=f.getAttribute("d");if(I===""||I==="none")return null;let E=I.match(/[a-df-z][^a-df-z]*/ig);for(let S=0,A=E.length;S<A;S++){let G=E[S],V=G.charAt(0),ae=G.slice(1).trim();q===!0&&(V!=="M"&&V!=="m"&&V!=="Z"&&V!=="z"&&g.moveTo(N.x,N.y),q=!1);let y;switch(V){case"M":y=R(ae);for(let x=0,$=y.length;x<$;x+=2)m.x=y[x+0],m.y=y[x+1],b.x=m.x,b.y=m.y,x===0?g.moveTo(m.x,m.y):g.lineTo(m.x,m.y),x===0&&N.copy(m);break;case"H":y=R(ae);for(let x=0,$=y.length;x<$;x++)m.x=y[x],b.x=m.x,b.y=m.y,g.lineTo(m.x,m.y);break;case"V":y=R(ae);for(let x=0,$=y.length;x<$;x++)m.y=y[x],b.x=m.x,b.y=m.y,g.lineTo(m.x,m.y);break;case"L":y=R(ae);for(let x=0,$=y.length;x<$;x+=2)m.x=y[x+0],m.y=y[x+1],b.x=m.x,b.y=m.y,g.lineTo(m.x,m.y);break;case"C":y=R(ae);for(let x=0,$=y.length;x<$;x+=6)g.bezierCurveTo(y[x+0],y[x+1],y[x+2],y[x+3],y[x+4],y[x+5]),b.x=y[x+2],b.y=y[x+3],m.x=y[x+4],m.y=y[x+5];break;case"S":y=R(ae);for(let x=0,$=y.length;x<$;x+=4)g.bezierCurveTo(p(m.x,b.x),p(m.y,b.y),y[x+0],y[x+1],y[x+2],y[x+3]),b.x=y[x+0],b.y=y[x+1],m.x=y[x+2],m.y=y[x+3];break;case"Q":y=R(ae);for(let x=0,$=y.length;x<$;x+=4)g.quadraticCurveTo(y[x+0],y[x+1],y[x+2],y[x+3]),b.x=y[x+0],b.y=y[x+1],m.x=y[x+2],m.y=y[x+3];break;case"T":y=R(ae);for(let x=0,$=y.length;x<$;x+=2){let be=p(m.x,b.x),Ee=p(m.y,b.y);g.quadraticCurveTo(be,Ee,y[x+0],y[x+1]),b.x=be,b.y=Ee,m.x=y[x+0],m.y=y[x+1]}break;case"A":y=R(ae,[3,4],7);for(let x=0,$=y.length;x<$;x+=7){if(y[x+5]==m.x&&y[x+6]==m.y)continue;let be=m.clone();m.x=y[x+5],m.y=y[x+6],b.x=m.x,b.y=m.y,i(g,y[x],y[x+1],y[x+2],y[x+3],y[x+4],be,m)}break;case"m":y=R(ae);for(let x=0,$=y.length;x<$;x+=2)m.x+=y[x+0],m.y+=y[x+1],b.x=m.x,b.y=m.y,x===0?g.moveTo(m.x,m.y):g.lineTo(m.x,m.y),x===0&&N.copy(m);break;case"h":y=R(ae);for(let x=0,$=y.length;x<$;x++)m.x+=y[x],b.x=m.x,b.y=m.y,g.lineTo(m.x,m.y);break;case"v":y=R(ae);for(let x=0,$=y.length;x<$;x++)m.y+=y[x],b.x=m.x,b.y=m.y,g.lineTo(m.x,m.y);break;case"l":y=R(ae);for(let x=0,$=y.length;x<$;x+=2)m.x+=y[x+0],m.y+=y[x+1],b.x=m.x,b.y=m.y,g.lineTo(m.x,m.y);break;case"c":y=R(ae);for(let x=0,$=y.length;x<$;x+=6)g.bezierCurveTo(m.x+y[x+0],m.y+y[x+1],m.x+y[x+2],m.y+y[x+3],m.x+y[x+4],m.y+y[x+5]),b.x=m.x+y[x+2],b.y=m.y+y[x+3],m.x+=y[x+4],m.y+=y[x+5];break;case"s":y=R(ae);for(let x=0,$=y.length;x<$;x+=4)g.bezierCurveTo(p(m.x,b.x),p(m.y,b.y),m.x+y[x+0],m.y+y[x+1],m.x+y[x+2],m.y+y[x+3]),b.x=m.x+y[x+0],b.y=m.y+y[x+1],m.x+=y[x+2],m.y+=y[x+3];break;case"q":y=R(ae);for(let x=0,$=y.length;x<$;x+=4)g.quadraticCurveTo(m.x+y[x+0],m.y+y[x+1],m.x+y[x+2],m.y+y[x+3]),b.x=m.x+y[x+0],b.y=m.y+y[x+1],m.x+=y[x+2],m.y+=y[x+3];break;case"t":y=R(ae);for(let x=0,$=y.length;x<$;x+=2){let be=p(m.x,b.x),Ee=p(m.y,b.y);g.quadraticCurveTo(be,Ee,m.x+y[x+0],m.y+y[x+1]),b.x=be,b.y=Ee,m.x=m.x+y[x+0],m.y=m.y+y[x+1]}break;case"a":y=R(ae,[3,4],7);for(let x=0,$=y.length;x<$;x+=7){if(y[x+5]==0&&y[x+6]==0)continue;let be=m.clone();m.x+=y[x+5],m.y+=y[x+6],b.x=m.x,b.y=m.y,i(g,y[x],y[x+1],y[x+2],y[x+3],y[x+4],be,m)}break;case"Z":case"z":g.currentPath.autoClose=!0,g.currentPath.curves.length>0&&(m.copy(N),g.currentPath.currentPoint.copy(m),q=!0);break;default:console.warn(G)}}return g}function o(f){if(!(!f.sheet||!f.sheet.cssRules||!f.sheet.cssRules.length))for(let g=0;g<f.sheet.cssRules.length;g++){let m=f.sheet.cssRules[g];if(m.type!==1)continue;let b=m.selectorText.split(/,/gm).filter(Boolean).map(q=>q.trim()),N={};for(let q=0;q<m.style.length;q++){let I=m.style[q];N[I]=m.style.getPropertyValue(I)}for(let q=0;q<b.length;q++)k.set(b[q],Object.assign(k.get(b[q])||{},N))}}function i(f,g,m,b,N,q,I,E){if(g==0||m==0){f.lineTo(E.x,E.y);return}b=b*Math.PI/180,g=Math.abs(g),m=Math.abs(m);let S=(I.x-E.x)/2,A=(I.y-E.y)/2,G=Math.cos(b)*S+Math.sin(b)*A,V=-Math.sin(b)*S+Math.cos(b)*A,ae=g*g,y=m*m,x=G*G,$=V*V,be=x/ae+$/y;if(be>1){let qe=Math.sqrt(be);g=qe*g,m=qe*m,ae=g*g,y=m*m}let Ee=ae*$+y*x,tt=(ae*y-Ee)/Ee,Ve=Math.sqrt(Math.max(0,tt));N===q&&(Ve=-Ve);let ke=Ve*g*V/m,rt=-Ve*m*G/g,lt=Math.cos(b)*ke-Math.sin(b)*rt+(I.x+E.x)/2,Oe=Math.sin(b)*ke+Math.cos(b)*rt+(I.y+E.y)/2,Ye=c(1,0,(G-ke)/g,(V-rt)/m),Xe=c((G-ke)/g,(V-rt)/m,(-G-ke)/g,(-V-rt)/m)%(Math.PI*2);f.currentPath.absellipse(lt,Oe,g,m,Ye,Ye+Xe,q===0,b)}function c(f,g,m,b){let N=f*m+g*b,q=Math.sqrt(f*f+g*g)*Math.sqrt(m*m+b*b),I=Math.acos(Math.max(-1,Math.min(1,N/q)));return f*b-g*m<0&&(I=-I),I}function h(f){let g=D(f.getAttribute("x")||0),m=D(f.getAttribute("y")||0),b=D(f.getAttribute("width")),N=D(f.getAttribute("height")),q=Math.min(D(f.getAttribute("rx")||f.getAttribute("ry")||0),b/2),I=Math.min(D(f.getAttribute("ry")||f.getAttribute("rx")||0),N/2);if(b<=0||N<=0)return null;let E=1-.551915024494,S=new gt;return S.moveTo(g+q,m),S.lineTo(g+b-q,m),(q!==0||I!==0)&&S.bezierCurveTo(g+b-q*E,m,g+b,m+I*E,g+b,m+I),S.lineTo(g+b,m+N-I),(q!==0||I!==0)&&S.bezierCurveTo(g+b,m+N-I*E,g+b-q*E,m+N,g+b-q,m+N),S.lineTo(g+q,m+N),(q!==0||I!==0)&&S.bezierCurveTo(g+q*E,m+N,g,m+N-I*E,g,m+N-I),S.lineTo(g,m+I),(q!==0||I!==0)&&S.bezierCurveTo(g,m+I*E,g+q*E,m,g+q,m),S}function d(f){function g(q,I,E){let S=D(I),A=D(E);N===0?b.moveTo(S,A):b.lineTo(S,A),N++}let m=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,b=new gt,N=0;return f.getAttribute("points").replace(m,g),b.currentPath.autoClose=!0,b}function u(f){function g(q,I,E){let S=D(I),A=D(E);N===0?b.moveTo(S,A):b.lineTo(S,A),N++}let m=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,b=new gt,N=0;return f.getAttribute("points").replace(m,g),b.currentPath.autoClose=!1,b}function l(f){let g=D(f.getAttribute("cx")||0),m=D(f.getAttribute("cy")||0),b=D(f.getAttribute("r")||0);if(b===0)return null;let N=new pr;N.absarc(g,m,b,0,Math.PI*2);let q=new gt;return q.subPaths.push(N),q}function s(f){let g=D(f.getAttribute("cx")||0),m=D(f.getAttribute("cy")||0),b=D(f.getAttribute("rx")||0),N=D(f.getAttribute("ry")||0);if(b===0||N===0)return null;let q=new pr;q.absellipse(g,m,b,N,0,Math.PI*2);let I=new gt;return I.subPaths.push(q),I}function w(f){let g=D(f.getAttribute("x1")||0),m=D(f.getAttribute("y1")||0),b=D(f.getAttribute("x2")||0),N=D(f.getAttribute("y2")||0),q=new gt;return q.moveTo(g,m),q.lineTo(b,N),q.currentPath.autoClose=!1,q}function T(f){let g="http://www.w3.org/1999/xlink",m=f.querySelectorAll("linearGradient, radialGradient"),b=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],N=new Map;for(let I of m){let E=I.getAttribute("id");if(!E)continue;let S={type:I.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},A=I.getAttributeNS(g,"href")||I.getAttribute("href")||"";A.startsWith("#")&&(S.href=A.substring(1));for(let V of b)I.hasAttribute(V)&&(S.attrs[V]=I.getAttribute(V));let G=I.querySelectorAll("stop");if(G.length>0){S.stops=[];for(let V of G){let ae=V.getAttribute("stop-color");!ae&&V.style&&(ae=V.style["stop-color"]),ae||(ae="#000");let y=V.getAttribute("stop-opacity");(y===null||y==="")&&V.style&&(y=V.style["stop-opacity"]),y=y===null||y===""||y===void 0?1:Math.max(0,Math.min(1,parseFloat(y)));let x=V.getAttribute("offset")||"0",$=Math.max(0,Math.min(1,parseFloat(x)/(x.trim().endsWith("%")?100:1)));S.stops.push({offset:$,color:ae,opacity:y})}}N.set(E,S)}function q(I,E){let S=N.get(I);if(!S||E.has(I))return S;if(E.add(I),S.href&&N.has(S.href)){let A=q(S.href,E);if(A){S.stops||(S.stops=A.stops);for(let G in A.attrs)G in S.attrs||(S.attrs[G]=A.attrs[G])}}return S}for(let I of N.keys())q(I,new Set);for(let[I,E]of N){let V=function(ae){return typeof ae!="string"?0:ae.endsWith("%")?parseFloat(ae)/100:D(ae)},S=E.attrs,A=S.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",G={type:E.type,gradientUnits:A,spreadMethod:S.spreadMethod==="reflect"||S.spreadMethod==="repeat"?S.spreadMethod:"pad",gradientTransform:null,stops:(E.stops||[]).slice().sort((ae,y)=>ae.offset-y.offset)};if(S.gradientTransform&&(G.gradientTransform=new Ce,ie(S.gradientTransform,G.gradientTransform)),E.type==="linearGradient")G.x1=S.x1!==void 0?V(S.x1):0,G.y1=S.y1!==void 0?V(S.y1):0,G.x2=S.x2!==void 0?V(S.x2):A==="objectBoundingBox"?1:0,G.y2=S.y2!==void 0?V(S.y2):0;else{let ae=A==="objectBoundingBox"?.5:0,y=A==="objectBoundingBox"?.5:0;G.cx=S.cx!==void 0?V(S.cx):ae,G.cy=S.cy!==void 0?V(S.cy):ae,G.r=S.r!==void 0?V(S.r):y,G.fx=S.fx!==void 0?V(S.fx):G.cx,G.fy=S.fy!==void 0?V(S.fy):G.cy}L[I]=G}}function _(f,g){g=Object.assign({},g);let m={};if(f.hasAttribute("class")){let I=f.getAttribute("class").split(/\s/).filter(Boolean).map(E=>E.trim());for(let E=0;E<I.length;E++)m=Object.assign(m,k.get("."+I[E]))}f.hasAttribute("id")&&(m=Object.assign(m,k.get("#"+f.getAttribute("id"))));function b(I,E,S){S===void 0&&(S=function(G){return G}),f.hasAttribute(I)&&(g[E]=S(f.getAttribute(I))),m[I]&&(g[E]=S(m[I])),f.style&&f.style[I]!==""&&(g[E]=S(f.style[I]))}function N(I){return Math.max(0,Math.min(1,D(I)))}function q(I){return Math.max(0,D(I))}return b("color","color"),b("fill","fill"),b("fill-opacity","fillOpacity",N),b("fill-rule","fillRule"),b("opacity","opacity",N),b("stroke","stroke"),b("stroke-opacity","strokeOpacity",N),b("stroke-width","strokeWidth",q),b("stroke-linejoin","strokeLineJoin"),b("stroke-linecap","strokeLineCap"),b("stroke-miterlimit","strokeMiterLimit",q),b("visibility","visibility"),b("display","display"),g}function p(f,g){return f-(g-f)}function R(f,g,m){if(typeof f!="string")throw new TypeError("Invalid input: "+typeof f);let b={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},N=0,q=1,I=2,E=3,S=N,A=!0,G="",V="",ae=[];function y(Ee,tt,Ve){let ke=new SyntaxError('Unexpected character "'+Ee+'" at index '+tt+".");throw ke.partial=Ve,ke}function x(){G!==""&&(V===""?ae.push(Number(G)):ae.push(Number(G)*Math.pow(10,Number(V)))),G="",V=""}let $,be=f.length;for(let Ee=0;Ee<be;Ee++){if($=f[Ee],Array.isArray(g)&&g.includes(ae.length%m)&&b.FLAGS.test($)){S=q,G=$,x();continue}if(S===N){if(b.WHITESPACE.test($))continue;if(b.DIGIT.test($)||b.SIGN.test($)){S=q,G=$;continue}if(b.POINT.test($)){S=I,G=$;continue}b.COMMA.test($)&&(A&&y($,Ee,ae),A=!0)}if(S===q){if(b.DIGIT.test($)){G+=$;continue}if(b.POINT.test($)){G+=$,S=I;continue}if(b.EXP.test($)){S=E;continue}b.SIGN.test($)&&G.length===1&&b.SIGN.test(G[0])&&y($,Ee,ae)}if(S===I){if(b.DIGIT.test($)){G+=$;continue}if(b.EXP.test($)){S=E;continue}b.POINT.test($)&&G[G.length-1]==="."&&y($,Ee,ae)}if(S===E){if(b.DIGIT.test($)){V+=$;continue}if(b.SIGN.test($)){if(V===""){V+=$;continue}V.length===1&&b.SIGN.test(V)&&y($,Ee,ae)}}b.WHITESPACE.test($)?(x(),S=N,A=!1):b.COMMA.test($)?(x(),S=N,A=!0):b.SIGN.test($)?(x(),S=q,G=$):b.POINT.test($)?(x(),S=I,G=$):y($,Ee,ae)}return x(),ae}let M=["mm","cm","in","pt","pc","px"],z={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function D(f){let g="px";if(typeof f=="string"||f instanceof String)for(let b=0,N=M.length;b<N;b++){let q=M[b];if(f.endsWith(q)){g=q,f=f.substring(0,f.length-q.length);break}}let m;return g==="px"&&t.defaultUnit!=="px"?m=z.in[t.defaultUnit]/t.defaultDPI:(m=z[g][t.defaultUnit],m<0&&(m=z[g].in*t.defaultDPI)),m*parseFloat(f)}function Y(f){if(!(f.hasAttribute("transform")||f.nodeName==="use"&&(f.hasAttribute("x")||f.hasAttribute("y"))))return null;let g=K(f);return O.length>0&&g.premultiply(O[O.length-1]),ee.copy(g),O.push(g),g}function K(f){let g=new Ce;if(f.nodeName==="use"&&(f.hasAttribute("x")||f.hasAttribute("y"))){let m=D(f.getAttribute("x")||0),b=D(f.getAttribute("y")||0);g.makeTranslation(m,b)}return f.hasAttribute("transform")&&ie(f.getAttribute("transform"),g),g}function ie(f,g){let m=F,b=f.split(")");for(let N=b.length-1;N>=0;N--){let q=b[N].trim();if(q==="")continue;let I=q.indexOf("("),E=q.length;if(I>0&&I<E){let S=q.slice(N>0&&q[0]===","?1:0,I).trim(),A=R(q.slice(I+1));switch(m.identity(),S){case"translate":if(A.length>=1){let G=A[0],V=0;A.length>=2&&(V=A[1]),m.makeTranslation(G,V)}break;case"rotate":if(A.length>=1){let G=0,V=0,ae=0;G=A[0]*Math.PI/180,A.length>=3&&(V=A[1],ae=A[2]),J.makeTranslation(-V,-ae),Q.makeRotation(G),ne.multiplyMatrices(Q,J),J.makeTranslation(V,ae),m.multiplyMatrices(J,ne)}break;case"scale":if(A.length>=1){let G=A[0],V=G;A.length>=2&&(V=A[1]),m.makeScale(G,V)}break;case"skewX":A.length===1&&m.set(1,Math.tan(A[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":A.length===1&&m.set(1,0,0,Math.tan(A[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":A.length===6&&m.set(A[0],A[2],A[4],A[1],A[3],A[5],0,0,1);break}g.premultiply(m)}}return g}function W(f,g){function m(I){me.set(I.x,I.y,1).applyMatrix3(g),I.set(me.x,me.y)}function b(I){let E=I.xRadius,S=I.yRadius,A=Math.cos(I.aRotation),G=Math.sin(I.aRotation),V=new de(E*A,E*G,0),ae=new de(-S*G,S*A,0),y=V.applyMatrix3(g),x=ae.applyMatrix3(g),$=F.set(y.x,x.x,0,y.y,x.y,0,0,0,1),be=J.copy($).invert(),Ve=Q.copy(be).transpose().multiply(be).elements,ke=j(Ve[0],Ve[1],Ve[4]),rt=Math.sqrt(ke.rt1),lt=Math.sqrt(ke.rt2);if(I.xRadius=1/rt,I.yRadius=1/lt,I.aRotation=Math.atan2(ke.sn,ke.cs),!((I.aEndAngle-I.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let Ye=J.set(rt,0,0,0,lt,0,0,0,1),Xe=Q.set(ke.cs,ke.sn,0,-ke.sn,ke.cs,0,0,0,1),qe=Ye.multiply(Xe).multiply($),wt=Nt=>{let{x:Wt,y:Ut}=new de(Math.cos(Nt),Math.sin(Nt),0).applyMatrix3(qe);return Math.atan2(Ut,Wt)};I.aStartAngle=wt(I.aStartAngle),I.aEndAngle=wt(I.aEndAngle),te(g)&&(I.aClockwise=!I.aClockwise)}}function N(I){let E=C(g),S=re(g);I.xRadius*=E,I.yRadius*=S;let A=E>Number.EPSILON?Math.atan2(g.elements[1],g.elements[0]):Math.atan2(-g.elements[3],g.elements[4]);I.aRotation+=A,te(g)&&(I.aStartAngle*=-1,I.aEndAngle*=-1,I.aClockwise=!I.aClockwise)}let q=f.subPaths;for(let I=0,E=q.length;I<E;I++){let A=q[I].curves;for(let G=0;G<A.length;G++){let V=A[G];V.isLineCurve?(m(V.v1),m(V.v2)):V.isCubicBezierCurve?(m(V.v0),m(V.v1),m(V.v2),m(V.v3)):V.isQuadraticBezierCurve?(m(V.v0),m(V.v1),m(V.v2)):V.isEllipseCurve&&(X.set(V.aX,V.aY),m(X),V.aX=X.x,V.aY=X.y,se(g)?b(V):N(V))}}}function te(f){let g=f.elements;return g[0]*g[4]-g[1]*g[3]<0}function se(f){let g=f.elements,m=g[0]*g[3]+g[1]*g[4];if(m===0)return!1;let b=C(f),N=re(f);return Math.abs(m/(b*N))>Number.EPSILON}function C(f){let g=f.elements;return Math.sqrt(g[0]*g[0]+g[1]*g[1])}function re(f){let g=f.elements;return Math.sqrt(g[3]*g[3]+g[4]*g[4])}function U(f){let g=f.elements,m=g[0]*g[4]-g[1]*g[3];return Math.sqrt(Math.abs(m))}function j(f,g,m){let b,N,q,I,E,S=f+m,A=f-m,G=Math.sqrt(A*A+4*g*g);return S>0?(b=.5*(S+G),E=1/b,N=f*E*m-g*E*g):S<0?N=.5*(S-G):(b=.5*G,N=-.5*G),A>0?q=A+G:q=A-G,Math.abs(q)>2*Math.abs(g)?(E=-2*g/q,I=1/Math.sqrt(1+E*E),q=E*I):Math.abs(g)===0?(q=1,I=0):(E=-.5*q/g,q=1/Math.sqrt(1+E*E),I=E*q),A>0&&(E=q,q=-I,I=E),{rt1:b,rt2:N,cs:q,sn:I}}let oe=[],k=new Map,L=Object.create(null),O=[],F=new Ce,J=new Ce,Q=new Ce,ne=new Ce,X=new ue,me=new de,ee=new Ce,le=new DOMParser().parseFromString(e,"image/svg+xml");return T(le),le.querySelectorAll("style").forEach(o),a(le.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:oe,gradients:L,xml:le.documentElement}}static createFillMaterial(e){let t=e.userData.style;if(t.fill===void 0||t.fill==="none")return null;let a=e.color,n=null,o=Wn.exec(t.fill);if(o){let c=e.userData.gradients&&e.userData.gradients[o[1]];n=Tl(c,e)}let i=new dr({opacity:t.fillOpacity*(t.opacity||1),transparent:!0,side:it,depthWrite:!1});return n!==null?i.map=n:i.color=a,i}static createStrokeMaterial(e){let t=e.userData.style;return t.stroke===void 0||t.stroke==="none"?null:(Wn.test(t.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new dr({color:new ze().setStyle(t.stroke,br),opacity:t.strokeOpacity*(t.opacity||1),transparent:!0,side:it,depthWrite:!1}))}static createShapes(e){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),e.toShapes()}static getStrokeStyle(e,t,a,n,o){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",a=a!==void 0?a:"miter",n=n!==void 0?n:"butt",o=o!==void 0?o:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:a,strokeLineCap:n,strokeMiterLimit:o}}static pointsToStroke(e,t,a,n){let o=[],i=[],c=[];if(r.pointsToStrokeWithBuffers(e,t,a,n,o,i,c)===0)return null;let h=new He;return h.setAttribute("position",new Mt(o,3)),h.setAttribute("normal",new Mt(i,3)),h.setAttribute("uv",new Mt(c,2)),h}static pointsToStrokeWithBuffers(e,t,a,n,o,i,c,h){let d=new ue,u=new ue,l=new ue,s=new ue,w=new ue,T=new ue,_=new ue,p=new ue,R=new ue,M=new ue,z=new ue,D=new ue,Y=new ue,K=new ue,ie=new ue,W=new ue,te=new ue;a=a!==void 0?a:12,n=n!==void 0?n:.001,h=h!==void 0?h:0,e=I(e),(e.length===1||e.length===2&&e[0].distanceTo(e[1])<n)&&(t.strokeLineCap==="round"||t.strokeLineCap==="square")&&(e=[e[0],new ue(e[0].x+n,e[0].y)]);let C=e.length;if(C<2)return 0;let re=e[0].equals(e[C-1]),U,j=e[0],oe,k=t.strokeWidth/2,L=1/(C-1),O=0,F,J,Q,ne,X=!1,me=0,ee=h*3,le=h*2;fe(e[0],e[1],d).multiplyScalar(k),p.copy(e[0]).sub(d),R.copy(e[0]).add(d),M.copy(p),z.copy(R);for(let E=1;E<C;E++){U=e[E],E===C-1?re?oe=e[1]:oe=void 0:oe=e[E+1];let S=d;if(fe(j,U,S),l.copy(S).multiplyScalar(k),D.copy(U).sub(l),Y.copy(U).add(l),F=O+L,J=!1,oe!==void 0){fe(U,oe,u),l.copy(u).multiplyScalar(k),K.copy(U).sub(l),ie.copy(U).add(l),Q=!0,l.subVectors(oe,j),S.dot(l)<0&&(Q=!1),E===1&&(X=Q),l.subVectors(oe,U),l.normalize();let A=Math.abs(S.dot(l));if(A>Number.EPSILON){let G=k/A;l.multiplyScalar(-G),s.subVectors(U,j),w.copy(s).setLength(G).add(l),W.copy(w).negate();let V=w.length(),ae=s.length();s.divideScalar(ae),T.subVectors(oe,U);let y=T.length();if(T.divideScalar(y),-s.dot(W)<ae&&T.dot(W)<y&&(J=!0),te.copy(w).add(U),W.add(U),J){let x=Q?R:p,$=(te.x-x.x)*(W.y-x.y)-(te.y-x.y)*(W.x-x.x);(Q&&$<0||!Q&&$>0)&&W.copy(x)}switch(ne=!1,J?Q?(ie.copy(W),Y.copy(W)):(K.copy(W),D.copy(W)):m(),t.strokeLineJoin){case"bevel":b(Q,J,F);break;case"round":N(Q,J),Q?g(U,D,K,F,0):g(U,ie,Y,F,1);break;default:let x=k*t.strokeMiterLimit/V;if(x<1)if(t.strokeLineJoin!=="miter-clip"){b(Q,J,F);break}else N(Q,J),Q?(T.subVectors(te,D).multiplyScalar(x).add(D),_.subVectors(te,K).multiplyScalar(x).add(K),f(D,F,0),f(T,F,0),f(U,F,.5),f(U,F,.5),f(T,F,0),f(_,F,0),f(U,F,.5),f(_,F,0),f(K,F,0)):(T.subVectors(te,Y).multiplyScalar(x).add(Y),_.subVectors(te,ie).multiplyScalar(x).add(ie),f(Y,F,1),f(U,F,.5),f(T,F,1),f(U,F,.5),f(_,F,1),f(T,F,1),f(U,F,.5),f(ie,F,1),f(_,F,1));else J?(Q?(f(R,O,1),f(p,O,0),f(te,F,0),f(R,O,1),f(te,F,0),f(W,F,1)):(f(R,O,1),f(p,O,0),f(te,F,1),f(p,O,0),f(W,F,0),f(te,F,1)),Q?K.copy(te):ie.copy(te)):Q?(f(D,F,0),f(te,F,0),f(U,F,.5),f(U,F,.5),f(te,F,0),f(K,F,0)):(f(Y,F,1),f(U,F,.5),f(te,F,1),f(U,F,.5),f(ie,F,1),f(te,F,1)),ne=!0;break}}else m()}else m();!re&&E===C-1&&q(e[0],M,z,Q,!0,O),O=F,j=U,p.copy(K),R.copy(ie)}if(!re)q(U,D,Y,Q,!1,F);else if(J&&o){let E=te,S=W;X!==Q&&(E=W,S=te),Q?(ne||X)&&(S.toArray(o,0),S.toArray(o,9),ne&&E.toArray(o,3)):(ne||!X)&&(S.toArray(o,3),S.toArray(o,9),ne&&E.toArray(o,0))}if(o){let E=[new ue,new ue,new ue],S=h*3;for(let A=S;A<ee;A+=9)E[0].set(o[A],o[A+1]),E[1].set(o[A+3],o[A+4]),E[2].set(o[A+6],o[A+7]),zr.area(E)<0&&(o[A+3]=E[0].x,o[A+4]=E[0].y)}return me;function fe(E,S,A){return A.subVectors(S,E),A.set(-A.y,A.x).normalize()}function f(E,S,A){o&&(o[ee]=E.x,o[ee+1]=E.y,o[ee+2]=0,i&&(i[ee]=0,i[ee+1]=0,i[ee+2]=1),ee+=3,c&&(c[le]=S,c[le+1]=A,le+=2)),me+=3}function g(E,S,A,G,V){d.copy(S).sub(E).normalize(),u.copy(A).sub(E).normalize();let ae=Math.PI,y=d.dot(u);Math.abs(y)<1&&(ae=Math.abs(Math.acos(y))),ae/=a,l.copy(S);for(let x=0,$=a-1;x<$;x++)s.copy(l).rotateAround(E,ae),f(l,G,V),f(s,G,V),f(E,G,.5),l.copy(s);f(l,G,V),f(A,G,V),f(E,G,.5)}function m(){f(R,O,1),f(p,O,0),f(D,F,0),f(R,O,1),f(D,F,0),f(Y,F,1)}function b(E,S,A){S?E?(f(R,O,1),f(p,O,0),f(D,F,0),f(R,O,1),f(D,F,0),f(W,F,1),f(D,A,0),f(K,A,0),f(W,A,.5)):(f(R,O,1),f(p,O,0),f(Y,F,1),f(p,O,0),f(W,F,0),f(Y,F,1),f(Y,A,1),f(W,A,0),f(ie,A,1)):E?(f(D,A,0),f(K,A,0),f(U,A,.5)):(f(Y,A,1),f(U,A,.5),f(ie,A,1))}function N(E,S){S&&(E?(f(R,O,1),f(p,O,0),f(D,F,0),f(R,O,1),f(D,F,0),f(W,F,1),f(D,O,0),f(U,F,.5),f(W,F,1),f(U,F,.5),f(K,O,0),f(W,F,1)):(f(R,O,1),f(p,O,0),f(Y,F,1),f(p,O,0),f(W,F,0),f(Y,F,1),f(Y,O,1),f(W,F,0),f(U,F,.5),f(U,F,.5),f(W,F,0),f(ie,O,1)))}function q(E,S,A,G,V,ae){switch(t.strokeLineCap){case"round":V?g(E,A,S,ae,.5):g(E,S,A,ae,.5);break;case"square":if(V)d.subVectors(S,E),u.set(d.y,-d.x),l.addVectors(d,u).add(E),s.subVectors(u,d).add(E),G?(l.toArray(o,3),s.toArray(o,0),s.toArray(o,9)):(l.toArray(o,3),c[7]===1?s.toArray(o,9):l.toArray(o,9),s.toArray(o,0));else{d.subVectors(A,E),u.set(d.y,-d.x),l.addVectors(d,u).add(E),s.subVectors(u,d).add(E);let y=o.length;G?(l.toArray(o,y-3),s.toArray(o,y-6),s.toArray(o,y-12)):(s.toArray(o,y-6),l.toArray(o,y-3),s.toArray(o,y-12))}break;default:break}}function I(E){let S=!1;for(let G=1,V=E.length-1;G<V;G++)if(E[G].distanceTo(E[G+1])<n){S=!0;break}if(!S)return E;let A=[];A.push(E[0]);for(let G=1,V=E.length-1;G<V;G++)E[G].distanceTo(E[G+1])>=n&&A.push(E[G]);return A.push(E[E.length-1]),A}}},Nn=/^\s*currentcolor\s*$/i,Wn=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function Tl(r,e,t=256){if(!r||!Array.isArray(r.stops)||r.stops.length===0)return null;let a=e.userData.transform,n=r.gradientUnits==="objectBoundingBox",o=null;if(n&&(o=Sl(e,a),o===null))return null;function i(l,s,w){w.set(l,s,1),r.gradientTransform&&w.applyMatrix3(r.gradientTransform),n&&w.set(o.minX+w.x*o.width,o.minY+w.y*o.height,1),a&&w.applyMatrix3(a)}let c=document.createElement("canvas"),h;if(r.type==="linearGradient"){c.width=t,c.height=1;let l=c.getContext("2d"),s=l.createLinearGradient(0,0,t,0);Un(s,r.stops),l.fillStyle=s,l.fillRect(0,0,t,1);let w=new de,T=new de;i(r.x1,r.y1,w),i(r.x2,r.y2,T);let _=T.x-w.x,p=T.y-w.y,R=_*_+p*p||1e-20,M=_/R,z=p/R,D=-(M*w.x+z*w.y);h=new Ce().set(M,z,D,0,0,.5,0,0,1)}else{let{cx:l,cy:s,fx:w,fy:T,r:_}=r;if(_<=0)return null;c.width=t,c.height=t;let p=c.getContext("2d"),R=l-_,M=s-_,z=2*_,D=t/z;p.setTransform(D,0,0,D,-R*D,-M*D);let Y=p.createRadialGradient(w,T,0,l,s,_);Un(Y,r.stops),p.fillStyle=Y,p.fillRect(R,M,z,z);let K=a?a.clone():new Ce;if(n&&K.multiply(new Ce().set(o.width,0,o.minX,0,o.height,o.minY,0,0,1)),r.gradientTransform&&K.multiply(r.gradientTransform),K.determinant()===0)return null;h=new Ce().set(1/z,0,-R/z,0,1/z,-M/z,0,0,1).multiply(K.invert())}let d=new Hr(c);d.colorSpace=br,d.flipY=!1,d.matrixAutoUpdate=!1,d.matrix=h;let u=r.spreadMethod==="reflect"?Qo:r.spreadMethod==="repeat"?Pe:Ue;return d.wrapS=u,d.wrapT=u,r.type!=="linearGradient"&&(d.generateMipmaps=!1,d.minFilter=Se),d}function Sl(r,e){let t=e?e.clone().invert():null,a=new ue,n=new xi;for(let o of r.subPaths)for(let i of o.getPoints())a.copy(i),t&&a.applyMatrix3(t),n.expandByPoint(a);return n.isEmpty()?null:{minX:n.min.x,minY:n.min.y,width:n.max.x-n.min.x,height:n.max.y-n.min.y}}function Un(r,e){let t=new ze;for(let a of e){let n=a.color;if(a.opacity<1){t.setStyle(a.color,br);let o=/rgb\(([^)]+)\)/.exec(t.getStyle(br));o&&(n=`rgba(${o[1]},${a.opacity})`)}r.addColorStop(Math.max(0,Math.min(1,a.offset)),n)}}var Fa=16,_l=[[2,1],[0,2],[0,1]];function yt(r,e){let t=r.attributes.position,a=r.attributes.normal,n=r.index,o=n?n.count:t.count,i=new Map,c=[],h=[],d=[],u=[],l=[],s=new de,w=new de,T=new de,_=new Ce().getNormalMatrix(e),p=e.determinant()<0,R=[0,0,0],M=[0,0,0],z=new Float32Array(t.count*3),D=new Float32Array(t.count*3);for(let Y=0;Y<t.count;Y++)s.fromBufferAttribute(t,Y).applyMatrix4(e).toArray(z,Y*3),w.fromBufferAttribute(a,Y).applyMatrix3(_).normalize().toArray(D,Y*3);for(let Y=0;Y<o;Y+=3){for(let se=0;se<3;se++)R[se]=n?n.getX(Y+se):Y+se;if(s.fromArray(z,R[0]*3),w.fromArray(z,R[1]*3).sub(s),T.fromArray(z,R[2]*3).sub(s),w.cross(T),w.lengthSq()<1e-14)continue;let K=[Math.abs(w.x),Math.abs(w.y),Math.abs(w.z)],ie=K[1]>=K[0]&&K[1]>=K[2]?1:K[0]>=K[2]?0:2,[W,te]=_l[ie];for(let se=0;se<3;se++){let C=R[se]*3+ie,re=i.get(C);if(re===void 0){re=c.length/3,i.set(C,re);let U=R[se]*3,j=D[U],oe=D[U+1],k=D[U+2];c.push(z[U],z[U+1],z[U+2]),h.push(j,oe,k),d.push(z[U+W]/Fa,z[U+te]/Fa);let L=[0,0,0];L[W]=1;let O=L[0]*j+L[1]*oe+L[2]*k;L[0]-=O*j,L[1]-=O*oe,L[2]-=O*k;let F=Math.hypot(...L);F>1e-4&&(L[0]/=F,L[1]/=F,L[2]/=F);let J=[oe*L[2]-k*L[1],k*L[0]-j*L[2],j*L[1]-oe*L[0]];u.push(F>1e-4?L[0]:0,F>1e-4?L[1]:0,F>1e-4?L[2]:0,J[te]<0?-1:1)}M[se]=re}p?l.push(M[0],M[2],M[1]):l.push(M[0],M[1],M[2])}return wr(c,h,d,u,l)}function wr(r,e,t,a,n){let o=new He;return o.setAttribute("position",new Re(new Float32Array(r),3)),o.setAttribute("normal",new Re(new Float32Array(e),3)),o.setAttribute("uv",new Re(new Float32Array(t),2)),o.setAttribute("tangent",new Re(new Float32Array(a),4)),o.setIndex(new Re(new Uint32Array(n),1)),o}function qn(r){if(r.length===1)return r[0];let e={position:3,normal:3,uv:2,tangent:4},t=r.reduce((h,d)=>h+d.attributes.position.count,0),a=r.reduce((h,d)=>h+d.index.count,0),n={},o=new Uint32Array(a),i=0,c=0;for(let h in e)n[h]=new Float32Array(t*e[h]);for(let h of r){for(let u in e)n[u].set(h.attributes[u].array,i*e[u]);let d=h.index.array;for(let u=0;u<d.length;u++)o[c+u]=d[u]+i;i+=h.attributes.position.count,c+=d.length}return wr(n.position,n.normal,n.uv,n.tangent,o)}var jn=r=>new de(1,0,0).cross(r);function $n(r,{lo:e,up:t,only:a=()=>!0}){let n=r.attributes.position,o=r.attributes.normal,i=r.index,c=new de,h=jn(t),d=[];for(let u=0;u<i.count;u+=3){let l=!0;for(let s=0;s<3&&l;s++){let w=i.getX(u+s);c.fromBufferAttribute(n,w).sub(e),l=Math.abs(c.dot(h))<.02&&o.getX(w)*h.x+o.getY(w)*h.y+o.getZ(w)*h.z>.99&&a(n.getX(w))}l&&d.push(u)}return d}function Yn(r,e){let t=r.attributes.position,a=new de,n=new Map,o=new Map,i=u=>{a.fromBufferAttribute(t,u);let l=a.x,s=a.sub(e.lo).dot(e.up),w=`${l.toFixed(3)},${s.toFixed(3)}`;return n.set(w,[l,s]),w};for(let u of $n(r,e)){let l=[0,1,2].map(s=>i(r.index.getX(u+s)));for(let s=0;s<3;s++){let w=[l[s],l[(s+1)%3]],T=`${w[1]}|${w[0]}`;o.has(T)?o.delete(T):o.set(w.join("|"),w)}}let c=new Map([...o.values()]),h=c.keys().next().value,d=[];for(let u=h;d.length<=c.size&&(d.push(n.get(u)),u=c.get(u),!(u===h||!u)););if(d.length!==c.size)throw new Error("outline of the marked face is not one loop");return vo(d.map(([u,l])=>({x:u,y:l})))<0?d.reverse():d}var go=new de(0,-7.86,6.46),Xn=new de(0,.37,12.34),Gn=Xn.distanceTo(go),Kn=r=>xo(r,{lo:go,up:Xn.clone().sub(go).normalize(),left:-126.4,width:33.8,mid:Ai.mid,contour:[[-129,0],[129,0],[129,Gn],[-129,Gn]]}),vo=r=>r.reduce((e,t,a)=>{let n=r[(a+1)%r.length];return e+t.x*n.y-n.x*t.y},0)/2;function Aa(r,e){let t=r.length;return r.map((a,n)=>{let o=r[(n+t-1)%t],i=r[(n+1)%t],c=new ue(a.x-o.x,a.y-o.y).normalize(),h=new ue(i.x-a.x,i.y-a.y).normalize(),d=new ue(-c.y-h.y,c.x+h.x),u=d.length();if(u<1e-6)return a.clone();d.divideScalar(u);let l=Math.min(2.5,1/Math.max(.3,d.x*-c.y+d.y*c.x));return new ue(a.x+d.x*e*l,a.y+d.y*e*l)})}var Vn=r=>{let e=[];for(let t of r)(!e.length||e[e.length-1].distanceTo(t)>.004)&&e.push(t);for(;e.length>3&&e[0].distanceTo(e[e.length-1])<=.004;)e.pop();return e};function xo(r,e,t=.1,a=.04){let{lo:n,up:o,left:i,width:c,mid:h,contour:d}=e,u=r.index,l=o,s=jn(o),w=new Set($n(r,e)),T=[];for(let C=0;C<u.count;C+=3)w.has(C)||T.push(u.getX(C),u.getX(C+1),u.getX(C+2));let _=r.clone();_.setIndex(T);let p=c/227,R=C=>new ue(i+C.x*p,h+(15-C.y)*p),M=new Ia().parse(Ii).paths.flatMap(C=>C.toShapes()),z={P:[],N:[],U:[],T:[],I:[]},D={P:[],N:[],U:[],T:[],I:[]},Y=(C,re,U,j)=>{let oe=new de(re.x,0,0).add(n).addScaledVector(l,re.y).addScaledVector(s,U);return C.P.push(oe.x,oe.y,oe.z),C.N.push(j.x,j.y,j.z),C.U.push(re.x/12,re.y/12),C.T.push(1,0,0,1),C.P.length/3-1},K=(C,re,U,j)=>{let oe=[re,...U].flat(),k=zr.triangulateShape(re,U),L=oe.map(O=>Y(C,O,j,s));for(let[O,F,J]of k){let Q=oe[O],ne=oe[F],X=oe[J];(ne.x-Q.x)*(X.y-Q.y)-(ne.y-Q.y)*(X.x-Q.x)>0?C.I.push(L[O],L[F],L[J]):C.I.push(L[O],L[J],L[F])}},ie=(C,re)=>{let U=C.length;for(let j=0;j<U;j++){let oe=(j+1)%U,k=new ue(C[oe].x-C[j].x,C[oe].y-C[j].y).normalize(),L=t,O=2*a,F=Math.hypot(L,O),J=-k.y*L/F,Q=k.x*L/F,ne=new de(J,0,0).addScaledVector(l,Q).addScaledVector(s,O/F),X=[Y(D,C[j],0,ne),Y(D,C[oe],0,ne),Y(D,re[oe],-t,ne),Y(D,re[j],-t,ne)];D.I.push(X[0],X[1],X[2],X[0],X[2],X[3])}},W=[];for(let C of M){let{shape:re,holes:U}=C.extractPoints(24),j=Vn(re.map(R));vo(j)<0&&j.reverse();let oe=U.map(F=>{let J=Vn(F.map(R));return vo(J)>0&&J.reverse(),J}),k=Aa(j,-a),L=Aa(j,a);W.push(k),ie(k,L);let O=[];for(let F of oe){let J=Aa(F,-a),Q=Aa(F,a);ie(J,Q),O.push(Q),K(z,[...J].reverse(),[],0)}K(D,L,O,-t)}let te=d.map(C=>new ue(...C));K(z,te,W.map(C=>[...C].reverse()),0);let se=C=>wr(C.P,C.N,C.U,C.T,C.I);return{rest:_,face:se(z),floor:se(D)}}function Qn(){let n=new Za(1200,26,700,3,2.5),o=n.attributes.position,i=n.attributes.normal,c=[],h=[];for(let d=0;d<o.count;d++){let u=o.getX(d),l=o.getY(d),s=o.getZ(d),w=Math.abs(i.getZ(d))>.7,T=Math.sign(w?i.getZ(d):i.getY(d))||1;c.push(.5+(w?T*700/2-T*(l-26/2):s)/1220,.5+u/1220),w?h.push(0,-T,0,1):h.push(0,0,1,T)}return n.setAttribute("uv",new Re(new Float32Array(c),2)),n.setAttribute("tangent",new Re(new Float32Array(h),4)),n.index||n.setIndex([...Array(o.count).keys()]),n.translate(0,-26/2,60)}function Zn(r,e){let t=new Map,a=new ye,n=(u,l,s,w,T)=>{l.translate(s,w,T);let _=yt(l,a);t.has(u)?t.get(u).push(_):t.set(u,[_])},o=(u,l,s,w,T,_,p,R=.12)=>n(u,R?new Za(T,_,p,1,Math.min(R,_*.45)):new Br(T,_,p),l,s+_/2,w),i=(u,l,s,w,T,_,p=28)=>n(u,new si(T,T,_,p),l,s+_/2,w),c=(u,l,s,w,T,_,p)=>{let R=new li;R.absarc(0,0,T,0,7);let M=new pr;M.absarc(0,0,_,0,7),R.holes.push(M),n(u,new ci(R,{depth:p,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1,curveSegments:20}).rotateX(Math.PI/2),l,s+p,w)},h=(u,l,s,w=1.5)=>{c(e.steel,u,l,s,w,w*.42,.3),i(e.foam,u,l+.22,s,w*.5,.1)},d=(u,l,s,w,T)=>{let _=s/w;o(e.foam,u,2.05,l,T?2.9:s+1.6,.9,T?s+1.6:3.8,.1);for(let p=0;p<w;p++){let R=(p+.5)*_-s/2;o(p%3===1?e.dull:e.magnet,T?u:u+R,1.85,T?l+R:l,T?1.9:_-.35,.6,T?_-.35:2.8,.14)}};o(e.tray,0,2.7,223.4,284,.5,9.6,0);for(let u of[-1,1])o(e.tray,u*145.2,2.7,122,4.8,.5,196,0);for(let u of[-1,1])o(e.tray,0,2.1,223.4+u*4.5,278,.6,.5,.1),o(e.tray,u*147,2.1,122,.5,.6,190,.1);o(e.tape,0,2.5,19.6,292,.4,13.6,.1),o(e.tape2,-6,2.42,22.9,224,.1,5.2,0),o(e.tape2,31,2.38,16.6,150,.1,4.4,0);for(let u of[-1,1]){o(e.steel,u*127,1.95,223.6,20,.4,5.8,.16),o(e.steel,u*118.6,2.2,223.6,4,.4,3.4,.1),h(u*130.5,1.72,223.6,1.6),c(e.dull,u*123,1.85,223.6,1.25,.7,.2),o(e.dull,u*140.6,2,223.4,5.4,.5,5.2,.15),h(u*140.6,1.8,223.4,1.1),d(u*78,223.4,38,5),d(u*106,223.6,7,1),o(e.foam,u*99,2.1,223.4,3.4,.5,6.6,.1),o(e.dull,u*54.6,2.1,221.7,4.2,.5,2.4,.1),i(e.dull,u*47,2,223.4,3.2,.6),c(e.magnet,u*47,1.85,223.4,3.1,1.9,.25),i(e.foam,u*47,1.95,223.4,1.1,.1);for(let[l,s,w]of[[205,11,2],[174,15,3],[141,10,2],[103,15,3],[70,10,2],[38,9,2]])d(u*145.4,l,s,w,!0);for(let l of[190,157,122,86,54])o(e.foam,u*145.4,2.05,l,3,.6,13+r()*5,.1),o(e.dull,u*145.5,1.95,l+9.6,2.6,.4,2,.1);o(e.steel,u*131,1.95,19.4,24,.45,7.4,.18),o(e.steel,u*120.5,2.15,22,9,.4,3,.12),h(u*134,1.7,19.4,1.9),c(e.dull,u*126,1.85,18.6,1.3,.7,.2),o(e.dull,u*143,2,19.4,4.6,.5,6,.15),o(e.pcb,u*108,2.1,19.6,9,.4,8.6,.08);for(let l=0;l<9;l++)o([e.chip,e.gold,e.steel][r()*3|0],u*108+(r()-.5)*7,1.9,19.6+(r()-.5)*6.6,.6+r()*1.6,.25,.5+r()*1.1,.05)}o(e.pcb,0,2.15,223.2,84,.35,7,.08),o(e.steel,30.5,1.8,223.3,9,.4,5,.16),o(e.chip,-31.5,1.85,223.4,4.6,.35,4.2,.08),o(e.chip,20,1.9,224.4,2.6,.3,2.6,.08),o(e.magnet,-12,1.95,226.3,14,.25,.7,.05),o(e.ribbon,48,2.3,221,22,.12,2.2,0),o(e.ribbon,58,2.35,219.4,2.6,.12,4,0);for(let u of[-1,1])h(u*40,1.85,221.2,.9),c(e.gold,u*37.7,1.95,223.28,1.3,.75,.15);for(let u=0;u<110;u++){let l=(r()-.5)*80,s=220.4+r()*5.6;if(Math.abs(l)<4.6||Math.abs(l-30.5)<5.2||Math.abs(l+31.5)<3||Math.abs(l)>5&&Math.abs(l)<17.4&&s>220.6)continue;let w=r()<.16,T=w?1.4+r()*1.6:.35+r()*.5;o([e.chip,e.tan,e.tan,e.steel,e.chip,e.gold][r()*6|0],l,w?1.8:1.98,s,T,w?.4:.22,w?1.1+r():T*(r()<.5?.55:1.7),.04)}for(let u=0;u<4;u++)for(let l=0;l<84;l++)l%21>1&&o(e.pad,(l-41.5)*2.35,2.33,16.4+u*1.95,.8,.06,.5,0);return o(e.back,0,3.4,118,293,.6,206,0),o(e.back,0,3.45,122,281,.5,212,0),t}function Ot(r){let e=r>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function es(r,e,t){let a=new Float32Array(e*e),n=2*t+1;for(let c=0;c<3;c++)for(let[h,d]of[[1,e],[e,1]]){for(let u=0;u<e;u++){let l=0;for(let s=-t;s<=t;s++)l+=r[u*d+(s+e)%e*h];for(let s=0;s<e;s++)a[u*d+s*h]=l/n,l+=r[u*d+(s+t+1)%e*h]-r[u*d+(s-t+e)%e*h]}r.set(a)}let o=0,i=0;for(let c of r)o+=c;o/=r.length;for(let c of r)i+=(c-o)**2;i=Math.sqrt(i/r.length)||1;for(let c=0;c<r.length;c++)r[c]=(r[c]-o)/i;return r}var Ca=(r,e,t)=>{let a=new Float32Array(r*r);for(let n=0;n<a.length;n++)a[n]=t()-.5;return es(a,r,e)};function ts(r,e){let t=new _e(r,e,e,pe,St);return t.wrapS=t.wrapT=Pe,t.magFilter=t.minFilter=Se,t.needsUpdate=!0,t}function rs(r,e,t){let a=new Uint8Array(e*e*4),n=e/t/2;for(let o=0;o<e;o++)for(let i=0;i<e;i++){let c=(r[o*e+(i+1)%e]-r[o*e+(i+e-1)%e])*n,h=(r[(o+1)%e*e+i]-r[(o+e-1)%e*e+i])*n,d=1/Math.hypot(c,h,1),u=(o*e+i)*4;a[u]=(-c*d*.5+.5)*255,a[u+1]=(-h*d*.5+.5)*255,a[u+2]=(d*.5+.5)*255,a[u+3]=255}return ts(a,e)}function as(r,e){let t=Ca(r,1,Ot(3)),a=Ca(r,2,Ot(5)),n=Ca(r,24,Ot(9)),o=new Float32Array(r*r),i=new Uint8Array(r*r*4);for(let c=0;c<o.length;c++){o[c]=(t[c]*.7+a[c]*.9)*45e-5;let h=Math.max(0,Math.min(255,205+t[c]*12+a[c]*10+n[c]*1.5));i[c*4]=i[c*4+1]=i[c*4+2]=h,i[c*4+3]=255}return{normal:rs(o,r,e),rough:ts(i,r)}}function os(r,e){let t=Ot(11),a=62,n=r/a,o=[],i=[],c=[],h=new Float32Array(r*r);for(let l=0;l<a*a;l++)o.push(t()),i.push(t()),c.push(.35+t()*.65);for(let l=0;l<r;l++)for(let s=0;s<r;s++){let w=s/n,T=l/n,_=w|0,p=T|0,R=0;for(let M=-1;M<2;M++)for(let z=-1;z<2;z++){let D=(p+M+a)%a*a+(_+z+a)%a,Y=Math.hypot(_+z+o[D]-w,p+M+i[D]-T);R=Math.max(R,c[D]*Math.max(0,1-Y*Y/1.1))}h[l*r+s]=R}let d=Ca(r,3,Ot(17)),u=es(h.slice(),r,1);for(let l=0;l<h.length;l++)h[l]=u[l]*.0085+d[l]*.0022;return rs(h,r,e)}var Jn=null,Rl=()=>Jn??(Jn=(async()=>{try{let r=document.createElement("canvas");r.width=1,r.height=2;let e=r.getContext("2d",{willReadFrequently:!0});e.fillStyle="#f00",e.fillRect(0,0,1,1);let t=await createImageBitmap(await new Promise(a=>r.toBlob(a)),{imageOrientation:"flipY",colorSpaceConversion:"none"});return e.clearRect(0,0,1,2),e.drawImage(t,0,0),e.getImageData(0,1,1,1).data[0]>200}catch{return!1}})());async function Tr(r,e){let t=new Blob([await Wr(r)],{type:"image/jpeg"}),a;if(await Rl())a=new Ya(await createImageBitmap(t,{imageOrientation:"flipY",colorSpaceConversion:"none"})),a.flipY=!1;else{let n=new Image,o=URL.createObjectURL(t);n.src=o,await n.decode(),URL.revokeObjectURL(o),a=new Ya(n),a.flipY=!0}return e&&(a.colorSpace=Qt),a.wrapS=a.wrapT=Pe,a.generateMipmaps=!1,a.minFilter=Se,a.needsUpdate=!0,a}function is(r,{mat:e,slot:t,grain:a,canvasTex:n,put:o,rect:i,paint:c}){let{keys:h,f:d}=r;for(let M of["cover","bottom","deck"])e(M,a(.45,!1));for(let M of["rim","rimD","foot","cap","pad","key","frame"])e(M,a(.25,!1));for(let M=1;M<5;M++)e(`card${M}`,a(.4,!1));e("logo",{roughness:.42}),e("screw",{metalness:1,roughness:.32,color:"#b9ac98"}),e("ring",{color:"#5b5e61",roughness:.4}),e("screen",{color:"#030304",roughness:.02,ior:Ja}),e("glass",{color:"#030304",roughness:.02,ior:Ja}),e("under",{color:"#0a0a0b",roughness:.7});let u={lid_cover:"cover",lid_lower:"cover",lid_edge:"rim",lid_edge_rear:"rim",lid_logo:"logo",lid_glass:"glass",base_deck:"deck",base_notch_l:"deck",base_notch_r:"deck",base_touchpad:"pad",cap_l:"cap",cap_r:"cap"};for(let M of["base_bottom","base_wall_l","base_wall_r","base_release_l","base_release_r"])u[M]="bottom";for(let M of["base_edge","base_edge_rear","base_power","base_foot_rear"])u[M]="rimD";for(let M of["base_foot_l","base_foot_r"])u[M]="foot";for(let M=1;M<5;M++)u[`card_${M}`]=u[`card_${M}_port`]=`card${M}`;let l=new Map([[r.screwM,"screw"],[r.slitM,"ring"],[r.frameM,"frame"],[r.keyM,"key"]]),s=M=>u[M.name]||l.get(M.material)||null,w=r.legends,T=(d.x0+d.x1)/2,_=(d.x1-d.x0)/2,p=d.z1-d.z0;for(let M of[0,1]){let z=document.createElement("canvas");z.width=w.width/2,z.height=w.height,z.getContext("2d").drawImage(w,-M*w.width/2,0),e(`legend${M}`,{map:n(z),transparent:!0,roughness:.6,color:"#f4f4f3"})}for(let M of h)for(let z of[0,1]){if(M.x1-M.x0>60)continue;let D=Math.max(M.x0+.6,z?T:-1e9),Y=Math.min(M.x1-.6,z?1e9:T);if(Y-D<.2)continue;let K=d.x0+z*_,ie=C=>(C-K)/_,W=C=>1-(C-d.z0)/p,te=M.z0+.6,se=M.z1-.6;o("base",t[`legend${z}`],i(D,Y,te,se,-.1,[[ie(D),W(te)],[ie(Y),W(te)],[ie(Y),W(se)],[ie(D),W(se)]],1))}o("base",t.under,i(d.x0+4,d.x1-4,d.z0+4,d.z1-4,-2.6,[[0,1],[1,1],[1,0],[0,0]],1));let R=n(r.gaps());return r.prints.forEach((M,z)=>{let D=M.geometry.parameters,Y=M.position.z;e(`print${z}`,{map:n(M.material.map.image),transparent:!0,roughness:.5,color:"#a9aaac"}),o("lid",t[`print${z}`],i(-D.width/2,D.width/2,Y-D.height/2,Y+D.height/2,.2,[[0,0],[1,0],[1,1],[0,1]],-1))}),{slotOf:s,paint(M){let z=Qa[M.top],D=Qa[M.bottom],Y=M.backlight&&Ti[M.keyboard].lit,K=(ie,W,te)=>c(t[ie],{color:W},{solid:te});K("cover",z.color,.6),K("rim",z.edge,.74),K("logo",z.logo,.42),K("bottom",D.color,.6),K("rimD",D.edge,.74),K("foot",D.foot||D.edge,.74),K("cap",bi[M.hinge].color,.66),K("pad",wi[M.trackpad].color,.5),K("deck","#d5d5d5",.6),K("key","#a4a4a4",.6),K("frame","#111213",.5),M.cards.forEach((ie,W)=>c(t[`card${W+1}`],Jt[ie],{trans:.88,dist:2.8}));for(let ie of[0,1]){let W=t[`legend${ie}`];W.emissive.set("#eaf0ff"),W.emissiveMap=Y?W.map:null,W.emissiveIntensity=Y?.16:0}t.under.emissive.set("#dfe8ff"),t.under.emissiveMap=Y?R:null,t.under.emissiveIntensity=Y?.14:0}}}function ns(r,{slot:e,mat:t,grain:a,canvasTex:n,put:o,rect:i,size:c,peb:h,solid:d,convert:u,paint:l}){let{P:s,sheets:w,groups:T}=r,_=new ye,p=It.graphite.color,R=C=>C.group.visible,[M,z,D]=w;for(let C of["cover","deck","bottom"])t(C,{metalness:1,...a(1)});t("pad",{metalness:1,...a(.5)});for(let C of["bezel","relief","key","numkey","macrokey","modA","modB","cap"])t(C,a(.35,!1));for(let C=1;C<7;C++)t(`card${C}`,a(.4,!1));t("capFace",{normalMap:h}),t("capFloor"),t("logo",{roughness:.1}),t("brk",{roughness:.8}),t("ring",{color:"#c4c6c8",roughness:.4}),t("screen",{color:"#1e1f20",roughness:.3}),t("lit",{color:"#f4e7c0",roughness:.4}),t("glass",{color:"#ffffff",roughness:.04,transmission:1,ior:1.45,thickness:.3});for(let C of["under","underN","underM"])t(C,{roughness:.6});let Y={lid_cover:"cover",lid_logo:"logo",lid_bezel:"bezel",lid_switch_mic:"bezel",lid_switch_cam:"bezel",lid_switch_mic_mark:"relief",lid_switch_cam_mark:"relief",lid_brk_mic:"brk",lid_brk_cam:"brk",tp_plate:"deck",tp_space_a:"deck",tp_space_b:"deck",one_plate:"deck",tp_pad:"pad",one_pad:"pad",base_power_rim:"ring",mod_a:"modA",mod_b:"modB",shell_cap:"cap",gpu_top:"cap"};for(let C of["base_bottom","base_release_l","base_release_r","base_latch_l","base_latch_r","shell_grille","gpu_grille"])Y[C]="bottom";let K={key:"key",num:"numkey",macro:"macrokey"},ie=C=>{let[re,U,j]=C.name.split("_");return Y[C.name]||j!==void 0&&U!=="frame"&&K[re]||(re==="card"?`card${U}`:C.name==="led_cover"?"glass":C.material===r.litM?"lit":null)};{let C=(T.shell.visible?s.shell_cap:s.gpu_top).geometry,re={lo:new de(0,Ft.y,Ft.z),up:new de(0,...Ft.up),left:Ft.left,width:Ft.width,mid:Ft.mid,only:j=>j<-141},U=xo(C,{...re,contour:Yn(C,re)});o("base",e.cap,yt(U.rest,_)),o("base",e.capFace,U.face),o("base",e.capFloor,U.floor)}{let C=new ye,re=.9;r.inner.updateMatrixWorld(!0);let U=r.lidIn.matrixWorld.clone().invert();r.inner.traverse(j=>{j.isMesh&&(C.multiplyMatrices(U,j.matrixWorld).premultiply(_.clone().makeTranslation(0,re,0)),o("lid",u(j.material),yt(j.geometry,C)))}),o("lid",u(d),yt(new Br(345,.8,248),new ye().makeTranslation(0,3.4,143)))}let W=[];function te(C,re){let U=C.draw.legends,{f:j}=C,oe=j.x1-j.x0,k=C.legends.geometry,L=C.group.position.x,O=k.attributes.uv,F=k.attributes.position,J=k.attributes.normal,Q=re===1?1:.56;for(let ne=0;ne<re;ne++){let X=ne*(1-Q),me=S=>{let A=document.createElement("canvas");return A.width=Math.round(U.width*Q),A.height=U.height,A.getContext("2d").drawImage(S,-X*U.width,0),n(A)},ee=`legend${W.length}`;t(ee,{map:me(U),transparent:!0,roughness:.6});let le=e[ee].map;W.push({m:e[ee],b:C,white:le,get color(){return this.c??(this.c=me(Or(U)))}});let fe=[],f=[],g=[],m=[],b=[],N=new Map,q=X+Q;for(let S of C.keys)S.half=re===1||(S.x0+S.x1)/2<(j.x0+j.x1)/2?0:1;let I=C.keys.find(S=>S.x1-S.x0>60),E=S=>C.keys.find(A=>A.x0-.01<=F.getX(S)&&A.x1+.01>=F.getX(S)&&A.z0-.01<=F.getZ(S)&&A.z1+.01>=F.getZ(S));for(let S=0;S<k.index.count;S+=3){let A=[0,1,2].map(V=>k.index.getX(S+V)),G=E(A[0]);if(!(!G||G===I||G.half!==ne))for(let V of A)N.has(V)||(N.set(V,N.size),fe.push(F.getX(V)+L,F.getY(V)+.012,F.getZ(V)),f.push(J.getX(V),J.getY(V),J.getZ(V)),g.push((O.getX(V)-X)/Q,O.getY(V)),m.push(1,0,0,1)),b.push(N.get(V))}if(o("base",e[ee],Ml(fe,f,g,m,b)),I&&I.half===ne){let S=I.x0+2,A=I.x0+16,G=I.z0+1.5,V=I.z1-1.5,ae=$=>(($-j.x0)/oe-X)/Q,y=$=>1-($-j.z0)/(j.z1-j.z0),x=I.mesh.geometry.boundingBox.max.y;ae(A)<q&&o("base",e[ee],i(S+L,A+L,G,V,x+.02,[[ae(S),y(G)],[ae(A),y(G)],[ae(A),y(V)],[ae(S),y(V)]],1))}}}M.legends&&te(M,2),R(z)&&te(z,1);let se=[];for(let[C,re]of[[M,"under"],[z,"underN"],[D,"underM"]])if(R(C)){let{f:U}=C,j=C.group.position.x,oe={},k=(L,O)=>oe[L]??(oe[L]=n(O()));o("base",e[re],i(U.x0+j+4,U.x1+j-4,U.z0+4,U.z1-4,-1.25,[[4,4],[-4,4],[-4,-4],[4,-4]].map(([L,O])=>[(L<0?1:0)+L/(U.x1-U.x0),(O<0?0:1)-O/(U.z1-U.z0)]),1)),se.push({o:e[re],b:C,switches:()=>k("s",C.draw.switches),glow:L=>k(L?"gr":"g",()=>{let O=Nr(C.keys,Math.min(c,2048),!0);return L?Or(O):O}),gaps:L=>k(L?"pr":"p",()=>{let O=Ei(C.keys,1024);return L?Or(O):O})})}return{slotOf:ie,paint(C){let re=Si[C.bezel],U=At[C.keyboard],j=It.silver,oe=C.backlight;l(e.bezel,re,{}),l(e.relief,re,{}),re.clear||e.relief.color.multiplyScalar(C.bezel==="black"?1.5:.85),e.brk.color.set(re.clear?"#2a2c2e":"#121314"),l(e.cover,j,{}),l(e.deck,j,{}),l(e.pad,j,{}),e.pad.roughness=.37,e.pad.color.multiplyScalar(.93),l(e.bottom,j,{}),e.bottom.roughness=.48,e.bottom.color.multiplyScalar(.96);for(let k of["cap","capFace","capFloor"])l(e[k],{color:"#242527"},{solid:k==="capFloor"?.34:.54});e.capFace.normalScale.setScalar(.8),e.logo.color.set("#08090a"),e.logo.specularIntensity=.6,C.cards.forEach((k,L)=>l(e[`card${L+1}`],Jt[k],{trans:.88,dist:2.8})),C.modules.forEach((k,L)=>l(e[L?"modB":"modA"],Lr[k].led?Lr.black:Lr[k],{}));for(let[k,L]of[["key",U],["numkey",At.black],["macrokey",At.clear]])l(e[k],L,{solid:.48,glass:!0,dist:14,rough:.16,trans:.97}),L.clear||e[k].color.set("#141516");for(let k of W){let L=k.b===M?U:At.black,O=!!L.rgb;k.m.opacity=L.legends?1:0,k.m.color.set("#eceded"),k.m.emissive.set(O?"#ffffff":"#e4ecff"),k.m.emissiveMap=O&&oe?k.color:null,k.m.emissiveIntensity=oe?O?.5:.12:0}for(let k of se){let L=k.b===M?U:k.b===z?At.black:At.clear,O=!!L.rgb;k.o.map=L.clear?k.switches():null,k.o.color.set(L.clear?"#d8d8d6":"#0a0a0b"),k.o.emissive.set(O?"#ffffff":"#dfe8ff"),k.o.emissiveMap=oe?L.clear?k.glow(O):k.gaps(O):null,k.o.emissiveIntensity=oe?L.clear?.5:.16:0}e.lit.emissive.set("#f3f5ff"),e.lit.emissiveIntensity=oe?1.6:0}}}var Ml=(r,e,t,a,n)=>{let o=new He;for(let[i,c,h]of[["position",r,3],["normal",e,3],["uv",t,2],["tangent",a,4]])o.setAttribute(i,new Re(new Float32Array(c),h));return o.setIndex(new Re(new Uint32Array(n),1)),o};var ka=8;function ss(r,e,t,a){let n=r.getContext(),o=e._generator.geometry,i=e._generator.bvh,{position:c,normal:h,tangent:d}=o.attributes,u=o.index.array,l=i._indirectBuffer,s=i._roots[0],w=new Float32Array(s),T=new Uint32Array(s),_=new Uint16Array(s),p=s.byteLength/32,R=[...e._generator.staticGeometryGenerator._getMeshes()],M=new Map,z=0;for(let L of R)M.set(L,z),z+=L.geometry.attributes.position.count;let D=a.map(L=>{let O=L.map(X=>({m:X,o:M.get(X),n:X.geometry.attributes.position.count})),F=Math.min(...O.map(X=>X.o)),J=Math.max(...O.map(X=>X.o+X.n));if(J-F!==O.reduce((X,me)=>X+me.n,0))throw new Error("mesh ranges are not contiguous");let Q=new Uint8Array(p),ne=[];for(let X=p-1;X>=0;X--){let me=X*ka;if(_[me*2+15]===65535)for(let ee=T[me+6],le=ee+_[me*2+14];ee<le;ee++){let fe=u[l[ee]*3];fe>=F&&fe<J&&(Q[X]=1)}else(Q[X+1]||Q[X+T[me+6]])&&(Q[X]=1);Q[X]&&ne.push(X)}return{parts:O,lo:F,hi:J,list:Uint32Array.from(ne)}}),Y=new Ce,K=c.array,ie=h.array,W=d.array;function te({parts:L}){for(let{m:O,o:F,n:J}of L){let Q=O.geometry.attributes,ne=Q.position.array,X=Q.normal.array,me=Q.tangent.array,ee=O.matrixWorld.elements,le=Y.getNormalMatrix(O.matrixWorld).elements;for(let fe=0;fe<J;fe++){let f=fe*3,g=(F+fe)*3,m=ne[f],b=ne[f+1],N=ne[f+2],q=1/(ee[3]*m+ee[7]*b+ee[11]*N+ee[15]);K[g]=(ee[0]*m+ee[4]*b+ee[8]*N+ee[12])*q,K[g+1]=(ee[1]*m+ee[5]*b+ee[9]*N+ee[13])*q,K[g+2]=(ee[2]*m+ee[6]*b+ee[10]*N+ee[14])*q,m=X[f],b=X[f+1],N=X[f+2];let I=le[0]*m+le[3]*b+le[6]*N,E=le[1]*m+le[4]*b+le[7]*N,S=le[2]*m+le[5]*b+le[8]*N,A=1/(Math.sqrt(I*I+E*E+S*S)||1);ie[g]=I*A,ie[g+1]=E*A,ie[g+2]=S*A;let G=fe*4,V=(F+fe)*4;m=me[G],b=me[G+1],N=me[G+2],I=ee[0]*m+ee[4]*b+ee[8]*N,E=ee[1]*m+ee[5]*b+ee[9]*N,S=ee[2]*m+ee[6]*b+ee[10]*N,A=1/(Math.sqrt(I*I+E*E+S*S)||1),W[V]=I*A,W[V+1]=E*A,W[V+2]=S*A}}}let se=t.bvh.bvhBounds.image,C=t.bvh.position.image,re=t.attributesArray.image;function U(L,O){let F=se.data,J=se.width;for(let Q=0;Q<L.length;Q++){let ne=L[Q],X=ne*ka,me=1/0,ee=1/0,le=1/0,fe=-1/0,f=-1/0,g=-1/0;if(_[X*2+15]===65535)for(let b=T[X+6],N=b+_[X*2+14];b<N;b++)for(let q=0;q<3;q++){let I=u[l[b]*3+q]*3,E=K[I],S=K[I+1],A=K[I+2];E<me&&(me=E),E>fe&&(fe=E),S<ee&&(ee=S),S>f&&(f=S),A<le&&(le=A),A>g&&(g=A)}else{let b=X+ka,N=X+T[X+6]*ka;me=Math.min(w[b],w[N]),ee=Math.min(w[b+1],w[N+1]),le=Math.min(w[b+2],w[N+2]),fe=Math.max(w[b+3],w[N+3]),f=Math.max(w[b+4],w[N+4]),g=Math.max(w[b+5],w[N+5])}w[X]=me,w[X+1]=ee,w[X+2]=le,w[X+3]=fe,w[X+4]=f,w[X+5]=g;let m=ne*8;F[m]=me,F[m+1]=ee,F[m+2]=le,F[m+4]=fe,F[m+5]=f,F[m+6]=g,O[ne*2/J|0]=1}}function j(L,O,F,J=-1){let Q=r.properties.get(L).__webglTexture,{width:ne,height:X,data:me}=L.image,ee=J<0?n.TEXTURE_2D:n.TEXTURE_2D_ARRAY;if(!Q){L.needsUpdate=!0;return}r.state.bindTexture(ee,Q,n.TEXTURE0);let le=((J<0?0:J*X)+O)*ne*4;J<0?n.texSubImage2D(ee,0,0,O,ne,F-O,n.RGBA,n.FLOAT,me,le):n.texSubImage3D(ee,0,0,O,J,ne,F-O,1,n.RGBA,n.FLOAT,me,le)}function oe(L){let O=new Uint8Array(se.height),F=r.state.pixelStorei?r.state:n;for(let[J,Q]of[[n.UNPACK_FLIP_Y_WEBGL,!1],[n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1],[n.UNPACK_ALIGNMENT,4],[n.UNPACK_ROW_LENGTH,0],[n.UNPACK_SKIP_ROWS,0],[n.UNPACK_SKIP_PIXELS,0]])F.pixelStorei(J,Q);for(let J of L.map(Q=>D[Q])){te(J);let{lo:Q,hi:ne}=J,X=re.data,me=re.width*re.height*4,ee=C.data;for(let le=Q;le<ne;le++){let fe=le*3,f=le*4;ee[f]=K[fe],ee[f+1]=K[fe+1],ee[f+2]=K[fe+2],X[f]=ie[fe],X[f+1]=ie[fe+1],X[f+2]=ie[fe+2],X[me+f]=W[f],X[me+f+1]=W[f+1],X[me+f+2]=W[f+2]}j(t.bvh.position,Math.floor(Q/C.width),Math.ceil(ne/C.width));for(let le of[0,1])j(t.attributesArray,Math.floor(Q/re.width),Math.ceil(ne/re.width),le)}for(let J of L)U(D[J].list,O);if(L.length>1)for(let J of L)U(D[J].list,O);for(let J=0;J<O.length;J++)if(O[J]){let Q=J+1;for(;Q<O.length&&(O[Q]||O[Q+1]||O[Q+2]);)Q++;j(t.bvh.bvhBounds,J,Math.min(Q,O.length)),J=Q}}function k(){let L=new de,O=new Ce,F=0,J=(ee,le,fe)=>{F=Math.max(F,Math.abs(ee[le]-Math.fround(fe.x)),Math.abs(ee[le+1]-Math.fround(fe.y)),Math.abs(ee[le+2]-Math.fround(fe.z)))};for(let ee of R){let le=M.get(ee),fe=ee.geometry.attributes;O.getNormalMatrix(ee.matrixWorld);for(let f=0;f<fe.position.count;f++)J(K,(le+f)*3,L.fromBufferAttribute(fe.position,f).applyMatrix4(ee.matrixWorld)),J(ie,(le+f)*3,L.fromBufferAttribute(fe.normal,f).applyNormalMatrix(O)),J(W,(le+f)*4,L.fromBufferAttribute(fe.tangent,f).transformDirection(ee.matrixWorld))}let Q=w.slice();i.refit();let ne=0,X=0,me=0;for(let ee=0;ee<p;ee++)for(let le=0;le<6;le++){let fe=Q[ee*8+le],f=w[ee*8+le];ne=Math.max(ne,Math.abs(fe-f)),(le<3?fe>f:fe<f)&&X++,se.data[ee*8+le+(le>2?1:0)]!==fe&&me++}return w.set(Q),{worst:F,slack:ne,outside:X,tex:me}}return{apply:oe,check:k}}var yo=20,bo=24,wo=r=>(r=r>>>1&1431655765|(r&1431655765)<<1,r=r>>>2&858993459|(r&858993459)<<2,r=r>>>4&252645135|(r&252645135)<<4,r=r>>>8&16711935|(r&16711935)<<8,(r>>>16|r<<16)>>>0),El=(r,e)=>(r^=Math.imul(r,1025551850),r=r+e|0,r=Math.imul(r,e>>>16|1),r^=Math.imul(r,89287766),r^=Math.imul(r,1403136100),r>>>0),Il=r=>(r=Math.imul(r^r>>>16,73244475),r=Math.imul(r^r>>>16,73244475),(r^r>>>16)>>>0),Al=[null,[1,0,[1]],[2,1,[1,3]],[3,1,[1,3,1]]].map(r=>{let e=new Uint32Array(32);if(!r){for(let o=0;o<32;o++)e[o]=1<<31-o;return e}let[t,a,n]=r;for(let o=0;o<32;o++){if(o<t){e[o]=n[o]<<31-o;continue}let i=e[o-t]^e[o-t]>>>t;for(let c=1;c<t;c++)a>>>t-1-c&1&&(i^=e[o-c]);e[o]=i}return e}),Fl=(r,e)=>{let t=0;for(let a=0;r;a++,r>>>=1)r&1&&(t^=Al[e][a]);return t>>>0};function ls(){let r=new Uint32Array(yo*bo*4),e=new _e(r,yo,bo,Kt,Ze);e.internalFormat="RGBA32UI",e.minFilter=e.magFilter=ve;let t=0,a=()=>{let n=wo(t++);for(let o=0;o<yo*bo;o++){let i=wo(El(n,Il(o+1)));for(let c=0;c<4;c++)r[o*4+c]=wo(Fl(i,c))}e.needsUpdate=!0};return a(),t=0,{texture:e,next:a,restart(){t=0}}}var cs=`
uniform highp usampler2D sobol; uint pixelKey = 0u;
uint mixed( uint x ) { x = ( x ^ ( x >> 16u ) ) * 0x45d9f3bu; x = ( x ^ ( x >> 16u ) ) * 0x45d9f3bu; return x ^ ( x >> 16u ); }
vec4 owen( int v ) {
  uvec4 x = texelFetch( sobol, ivec2( v, int( sobolBounceIndex ) ), 0 ); uint k = mixed( pixelKey + uint( v ) * 0x9e3779b9u + sobolBounceIndex * 0x85ebca6bu ); uvec4 s = k * uvec4( 1u, 0x2c1b3c6du, 0x297a2d39u, 0x5bd1e995u ) + uvec4( 0u, 0x6a09e667u, 0xbb67ae85u, 0x3c6ef372u ); s ^= s >> 15u;
  x ^= x * 0x3d20adeau; x += s; x *= ( s >> 16u ) | 1u; x ^= x * 0x05526c56u; x ^= x * 0x53a22864u;
  x = ( ( x >> 1u ) & 0x55555555u ) | ( ( x & 0x55555555u ) << 1u ); x = ( ( x >> 2u ) & 0x33333333u ) | ( ( x & 0x33333333u ) << 2u ); x = ( ( x >> 4u ) & 0x0f0f0f0fu ) | ( ( x & 0x0f0f0f0fu ) << 4u ); x = ( ( x >> 8u ) & 0x00ff00ffu ) | ( ( x & 0x00ff00ffu ) << 8u ); x = ( x >> 16u ) | ( x << 16u );
  return vec4( x >> 8u ) * exp2( - 24.0 );
}
vec4 rand4( int v ) { if ( paired < 0.5 ) return owen( v ); return fract( texelFetch( stratifiedTexture, ivec2( v, sobolBounceIndex ), 0 ) + pixelSeed.r ); }`;var nr=2048,Cl=11,Da=[0,1,2,3,4,5,11,12,13,14],kl=`
uniform sampler2D mats; uniform uvec4 solid; uniform float paired; uniform vec2 lens;
ivec2 cell( uint i ) { return ivec2( i & ${nr-1}u, i >> ${Cl}u ); }
bool isSolid( uint m ) { return m < 128u && ( solid[ m >> 5u ] >> ( m & 31u ) & 1u ) == 1u; }
`,us=(r,e)=>`
  uint stack[ BVH_STACK_DEPTH ]; float waits[ BVH_STACK_DEPTH ]; int top = 0; uint node = 0u; vec2 info; vec3 inv = 1.0 / rayDirection; float far = INFINITY;
  info = vec2( texelFetch( bvh_bvhBounds, ivec2( 0, 0 ), 0 ).w, texelFetch( bvh_bvhBounds, ivec2( 1, 0 ), 0 ).w );
  for ( int guard = 0; guard < 4096; guard ++ ) {
    if ( info.x < 0.0 ) {
      for ( uint i = uint( info.y ), l = i + uint( - info.x ); i < l; i ++ ) {
        uvec4 tri = texelFetch( bvh_index, cell( i ), 0 );
        vec3 a = texelFetch( bvh_position, cell( tri.x ), 0 ).xyz, e1 = texelFetch( bvh_position, cell( tri.y ), 0 ).xyz - a, e2 = texelFetch( bvh_position, cell( tri.z ), 0 ).xyz - a;
        vec3 n = cross( e1, e2 ); float det = - dot( rayDirection, n ), k = 1.0 / det; vec3 ao = rayOrigin - a, dao = cross( ao, rayDirection );
        float u = dot( e2, dao ) * k, v = - dot( e1, dao ) * k, t = dot( ao, n ) * k;
        if ( min( min( u, v ), min( t, 1.0 - u - v ) ) >= - TRI_INTERSECT_EPSILON && t < far ) { ${r} }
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
  ${e}`,Dl=`bool _bvhIntersectFirstHit( sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents, vec3 rayOrigin, vec3 rayDirection,
  inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout float dist ) {
  vec3 best; float sign_ = 1.0; ${us("far = t; best = n; sign_ = sign( det ); barycoord = vec3( 1.0 - u - v, u, v ); faceIndices = tri;","if ( far >= INFINITY ) return false; dist = far; side = sign_; faceNormal = sign_ * normalize( best ); return true;")}
}
/* 0: nothing in the way, 1: something solid, 2: only parts that let light through */
int inTheWay( sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, vec3 rayOrigin, vec3 rayDirection ) {
  int found = 0; ${us("if ( isSolid( tri.w ) ) return 1; found = 2;","return found;")}
}`,Pl=`Material readMaterialInfo( sampler2D tex, uint index ) {
  int y = int( index ); vec4 s0 = texelFetch( mats, ivec2( 0, y ), 0 ), s1 = texelFetch( mats, ivec2( 1, y ), 0 ), s2 = texelFetch( mats, ivec2( 2, y ), 0 ), s3 = texelFetch( mats, ivec2( 3, y ), 0 ), s4 = texelFetch( mats, ivec2( 4, y ), 0 ), s5 = texelFetch( mats, ivec2( 5, y ), 0 ), s6 = texelFetch( mats, ivec2( 6, y ), 0 ), s7 = texelFetch( mats, ivec2( 7, y ), 0 ), s8 = texelFetch( mats, ivec2( 8, y ), 0 ), s9 = texelFetch( mats, ivec2( 9, y ), 0 );
  Material m; m.color = s0.rgb; m.map = int( round( s0.a ) ); m.metalness = s1.r; m.roughness = s1.b; m.roughnessMap = int( round( s1.a ) ); m.ior = s2.r; m.transmission = s2.g; m.emissiveIntensity = s2.a; m.emissive = s3.rgb; m.emissiveMap = int( round( s3.a ) );
  m.normalMap = int( round( s4.r ) ); m.normalScale = s4.gb; m.clearcoat = s4.a; m.clearcoatRoughness = s5.g; m.specularIntensity = s6.r; m.thinFilm = bool( s6.b ); m.attenuationColor = s7.rgb; m.attenuationDistance = s7.a;
  m.opacity = s8.g; m.side = 0.0; m.matte = false; m.castShadow = true; m.fogVolume = false; m.transparent = bool( s9.a ); return m;
}`,Hl=`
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
}`,Bl=`bool attenuateHit( RenderState state, Ray ray, float rayDist, out vec3 color ) {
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
}`,zl=`vec3 directLightContribution( vec3 worldWo, SurfaceRecord surf, RenderState state, vec3 rayOrigin ) {
  vec3 envColor, envDirection, tint, sampleColor; float envPdf = sampleEquirectProbability( rand2( 7 ), envColor, envDirection ); envDirection = invEnvRotation3x3 * envDirection;
  if ( envPdf <= 0.0 || dot( surf.faceNormal, envDirection ) < 0.0 || ! isDirectionValid( envDirection, surf.normal, surf.faceNormal ) ) return vec3( 0.0 );
  float pdf = bsdfResult( worldWo, envDirection, surf, sampleColor ); if ( ! ( pdf > 0.0 && all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) ) ) ) return vec3( 0.0 );
  Ray envRay; envRay.origin = rayOrigin; envRay.direction = envDirection; if ( attenuateHit( state, envRay, INFINITY, tint ) ) return vec3( 0.0 );
  return tint * environmentIntensity * envColor * state.throughputColor * sampleColor * misHeuristic( envPdf, pdf ) / envPdf;
}`,Ll={"float ggxShadowMaskG1(":`float ggxLamdaZ( float z, float roughness ) { float c = max( z * z, 1e-12 ); return 0.5 * sqrt( 1.0 + roughness * roughness * max( 1.0 - c, 0.0 ) / c ) - 0.5; }
float ggxShadowMaskG1( float z, float roughness ) { return 1.0 / ( 1.0 + ggxLamdaZ( z, roughness ) ); }`,"float ggxShadowMaskG2(":"float ggxShadowMaskG2( vec3 wi, vec3 wo, float roughness ) { return 1.0 / ( 1.0 + ggxLamdaZ( wi.z, roughness ) + ggxLamdaZ( wo.z, roughness ) ); }","float ggxDistribution(":"float ggxDistribution( vec3 h, float roughness ) { float a2 = max( EPSILON, roughness * roughness ), k = h.z * h.z * a2 + dot( h.xy, h.xy ); return h.z == 0.0 ? 0.0 : a2 / ( PI * k * k ); }","float ggxPDF(":"float ggxPDF( vec3 wi, vec3 h, float roughness ) { return ggxDistribution( h, roughness ) * ggxShadowMaskG1( wi.z, roughness ) * max( 0.0, dot( wi, h ) ) / wi.z; }"};function fs(r){let e=r.fragmentShader,t=()=>{throw new Error("path tracer shader changed")},a=(i,c)=>{e.includes(i)||t(),e=e.replaceAll(i,()=>c)},n=(i,c)=>{let h=e.indexOf(i);h<0&&t();let d=e.indexOf("{",h),u=0;do e[d]==="{"?u++:e[d]==="}"&&u--,d++;while(u);e=e.slice(0,h)+c+e.slice(d)};a("precision highp sampler2DArray;",`precision highp sampler2DArray;${kl}`),n("bool _bvhIntersectFirstHit(",Dl),n("Material readMaterialInfo(",Pl),n("vec4 rand4( int v )",cs),a("pixelSeed = texture( stratifiedOffsetTexture, uv );","pixelSeed = texture( stratifiedOffsetTexture, uv ); pixelKey = mixed( uint( screenCoord.x ) | uint( screenCoord.y ) << 16u );");for(let[i,c]of Object.entries(Ll))n(i,c);a("float incidentTheta = acos( wo.z );",""),a("ggxShadowMaskG1( incidentTheta, roughness )","ggxShadowMaskG1( wo.z, roughness )"),a("vec3 iridescenceF = evalIridescence( 1.0, surf.iridescenceIor, dot( wi, wh ), surf.iridescenceThickness, f0Color );",""),a("F = mix( F, iridescenceF,  surf.iridescence );",""),a("color *= mix( 1.0, sheenAlbedoScaling( wo, wi, surf ), surf.sheen );",""),a("color += sheenColor( wo, wi, halfVector, surf ) * surf.sheen;",""),a("color = surf.transmission * surf.color;","color = vec3(surf.transmission);"),a("color *= 1.0 - surf.transmission;",""),a("vec2 jitteredUv = vUv + vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );","vec2 jitteredUv = vUv + ( 1.0 - paired ) * vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );"),/ray\.direction = normalize\( ray\.direction \);\s+return ray;/.test(e)||t(),e=e.replace(/ray\.direction = normalize\( ray\.direction \);\s+return ray;/,()=>`ray.direction = normalize( ray.direction );
  if ( paired < 0.5 && lens.x > 0.0 ) { vec2 q = rand2( 17 ); float a = 6.2831853 * q.x; vec3 eye = cameraWorldMatrix[ 3 ].xyz, spot = eye + ray.direction * lens.y / dot( ray.direction, - cameraWorldMatrix[ 2 ].xyz ); ray.origin = eye + lens.x * sqrt( q.y ) * ( cos( a ) * cameraWorldMatrix[ 0 ].xyz + sin( a ) * cameraWorldMatrix[ 1 ].xyz ); ray.direction = normalize( spot - ray.origin ); }
  return ray;`),e=e.replace(/#define SKIP_SURFACE 0\s+#define HIT_SURFACE 1/,""),n("int getSurfaceRecord(",""),n("bool attenuateHit(",Hl+Bl),n("vec3 directLightContribution(",zl),a("uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;","uint materialIndex = surfaceHit.faceIndices.w;"),n("if ( ! state.firstRay && ! state.transmissiveRay ) {",""),n("vec3 sampleBackground(","vec3 sampleBackground( vec3 direction, vec2 uv ) { return backgroundIntensity * sampleEquirectColor( backgroundMap, normalize( mat3( backgroundRotation ) * direction ) ); }"),a("gl_FragColor.a *= opacity;",`gl_FragColor.rgb=any(isnan(gl_FragColor.rgb))||any(isinf(gl_FragColor.rgb))?vec3(0.):min(gl_FragColor.rgb,vec3(9.));
gl_FragColor.a *= opacity;`),r.fragmentShader=e,Object.assign(r.defines,{FEATURE_FOG:0,FEATURE_DOF:0,FEATURE_BACKGROUND_MAP:1});let o=new _e(new Float32Array(4),1,1,pe,ge);Object.assign(r.uniforms,{paired:{value:0},lens:{value:new ue},sobol:{value:null},mats:{value:o},solid:{value:new nt}})}function hs(r,e){let{index:t,position:a,bvhBounds:n,bvhContents:o}=e.bvh,i=e.attributesArray,c=e.materialIndexAttribute.image.data,h=o.image.data,d=r._generator.bvh._roots[0].byteLength/32,u=(_,p,R=1,M=1)=>{let{data:z,width:D,height:Y}=_.image,K=D*Y,ie=Math.ceil(K/nr),W=new p(nr*ie*4*R);for(let te=0;te<R;te++)W.set(z.subarray(te*K*4,(te+1)*K*4),te*nr*ie*4);return _.dispose(),_.image=M>1?{data:W,width:nr,height:ie,depth:R}:{data:W,width:nr,height:ie},_.needsUpdate=!0,W},l=u(n,Float32Array);for(let _=0;_<d;_++){let p=h[_*2];l[_*8+3]=p>>>16?-(p&65535):0,l[_*8+7]=h[_*2+1]}let s=u(t,Uint32Array);t.type=Ze,t.internalFormat="RGBA32UI";for(let _=0;_<s.length;_+=4)s[_+3]=c[s[_]];u(a,Float32Array),u(i,Float32Array,3,i.image.depth);let w=new Uint8Array(d),T=0;for(let _=0;_<d;_++)T=Math.max(T,w[_]),h[_*2]>>>16||(w[_+1]=w[_+h[_*2+1]]=w[_]+1);e.setDefine("BVH_STACK_DEPTH",T+1),To(r,e)}function To(r,e){let t=r._materials,a=e.materials.image.data,n=e.defines.MATERIAL_PIXELS*4,o=new Float32Array(Da.length*t.length*4),i=[0,0,0,0];t.forEach((h,d)=>{Da.forEach((u,l)=>{for(let s=0;s<4;s++)o[(d*Da.length+l)*4+s]=a[d*n+u*4+s]}),d<128&&!h.transmission&&!h.transparent&&(i[d>>5]=(i[d>>5]|1<<(d&31))>>>0)});let c=e.uniforms.mats.value;c.image.height!==t.length&&c.dispose(),c.image={data:o,width:Da.length,height:t.length},c.needsUpdate=!0,e.uniforms.solid.value.set(...i)}var ms="out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",bt=(r,e,t={})=>new Ke({glslVersion:Pr,uniforms:r,vertexShader:ms,fragmentShader:e,depthTest:!1,depthWrite:!1,blending:$e,toneMapped:!1,...t}),ce=r=>({value:r}),ds=.9,ps=()=>bt({map:ce(null),exposure:ce(ds)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D map;uniform float exposure;
void main(){vec3 c=texture(map,vUv).rgb;c=mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));
float p=max(c.r,max(c.g,c.b));if(p>.76){float n=min(p,.94),k=.0576/(1.-n)-.24+.76;c*=k/max(p,1e-4);}
float x=min(c.r,min(c.g,c.b)),off=x>=.04?.04:sqrt(max(x,0.)/6.25)-x;o=vec4((c+off)/exposure,1.);}`),gs=()=>bt({map:ce(null),dir:ce(new ue)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D map;uniform vec2 dir;
void main(){vec3 s=vec3(0.);float w=0.;for(int i=-9;i<=9;i++){float k=exp(-float(i*i)/12.);s+=texture(map,vUv+dir*float(i)).rgb*k;w+=k;}o=vec4(s/w,1.);}`),vs=()=>new Ke({glslVersion:Pr,side:it,toneMapped:!1,blending:$e,uniforms:{color:ce(new ze),emissive:ce(new ze),map:ce(null),emissiveMap:ce(null),flags:ce(new de),cap:ce(32),id:ce(1)},vertexShader:"out vec2 vU;out vec3 vN;out float vD;void main(){vU=uv;vN=mat3(modelMatrix)*normal;vec4 p=modelViewMatrix*vec4(position,1.);vD=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:`precision highp float;layout(location=0) out vec4 a;layout(location=1) out vec4 b;layout(location=2) out vec4 c_;in vec2 vU;in vec3 vN;in float vD;uniform vec3 color,emissive,flags;uniform float cap,id;uniform sampler2D map,emissiveMap;
void main(){vec4 c=vec4(color,1.);if(flags.x>.5)c*=texture(map,vU);if(flags.z<.999&&c.a*flags.z<.5)discard;vec3 e=emissive;if(flags.y>.5)e*=texture(emissiveMap,vU).rgb;a=vec4(c.rgb+.05,cap);b=vec4(normalize(vN)*(gl_FrontFacing?1.:-1.),vD);c_=vec4(e,id);}`}),xs=()=>new Ke({glslVersion:Pr,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:$e,uniforms:{map:ce(null),inv:ce(new ye),cam:ce(new ye),rot:ce(new Ce)},vertexShader:ms,fragmentShader:`precision highp float;layout(location=0) out vec4 a;layout(location=1) out vec4 b;layout(location=2) out vec4 c;in vec2 vUv;uniform sampler2D map;uniform mat4 inv,cam;uniform mat3 rot;
void main(){vec4 p=inv*vec4(vUv*2.-1.,1.,1.);vec3 d=normalize(rot*mat3(cam)*(p.xyz/p.w));vec2 q=vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);a=vec4(0.);b=vec4(0.,0.,0.,1e5);c=vec4(textureLod(map,q,0.).rgb,0.);}`}),ys=`vec3 sharp(sampler2D t,vec2 uv,vec2 sz){vec2 p=uv*sz,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,o=w2/w12;vec2 a=(c-1.)/sz,b=(c+o)/sz,d=(c+2.)/sz;
vec3 s=textureLod(t,vec2(b.x,a.y),0.).rgb*w12.x*w0.y+textureLod(t,vec2(a.x,b.y),0.).rgb*w0.x*w12.y+textureLod(t,b,0.).rgb*w12.x*w12.y+textureLod(t,vec2(d.x,b.y),0.).rgb*w3.x*w12.y+textureLod(t,vec2(b.x,d.y),0.).rgb*w12.x*w3.y;return s/(w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y);}`,mt=()=>ce(new ye),bs=()=>bt({low:ce(null),la:ce(null),lb:ce(null),lc:ce(null),ga:ce(null),gb:ce(null),gc:ce(null),pb:ce(null),pc:ce(null),hl:ce(null),invP:mt(),cam:mt(),vp:mt(),pvp:mt(),lvp:mt(),motion:ce([0,1,2,3].map(()=>new ye)),rest:ce(0),fresh:ce(1),gloss:ce(99)},`precision highp float;out vec4 oL;in vec2 vUv;
uniform sampler2D low,la,lb,lc,ga,gb,gc,pb,pc,hl;uniform mat4 invP,cam,vp,pvp,lvp,motion[4];uniform float rest,fresh,gloss;
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec2 uvOf(vec4 p){return p.xy/p.w*.5+.5;}
${ys}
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
else if(n>0.)oL=vec4(h,n);else if(aw>0.)oL=vec4(min(any_/aw,vec3(4.)),.03);else oL=vec4(vec3(.5),.01);}`),ws=`float share(float still,float hist){if(still<.5)return 0.;float k=2.2*hist*(1.-smoothstep(30.,80.,still));return still/(still+k);}
float held(sampler2D t,ivec2 p){float m=0.;ivec2 S=textureSize(t,0)-1;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)m=max(m,texelFetch(t,clamp(p+ivec2(x,y),ivec2(0),S),0).a);return m;}`,Ts=()=>bt({hl:ce(null),ga:ce(null),gb:ce(null),gc:ce(null),hc:ce(null),invP:mt(),cam:mt(),vp:mt(),pvp:mt(),motion:ce(null),rest:ce(0),fresh:ce(1),keep:ce(.12)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D hl,ga,gb,gc,hc;uniform mat4 invP,cam,vp,pvp,motion[4];uniform float rest,fresh,keep;
vec2 uvOf(vec4 p){return p.xy/p.w*.5+.5;}
vec3 soft(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));}vec3 hard(vec3 c){return c/max(1.-max(c.r,max(c.g,c.b)),.02);}
${ys}
void main(){ivec2 px=ivec2(gl_FragCoord.xy),S=textureSize(ga,0);vec3 now=vec3(0.),lo=vec3(9.),hi=vec3(-9.);float sure=0.,best=1e9;ivec2 near=px;
for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ivec2 t=clamp(px+ivec2(x,y),ivec2(0),S-1);vec4 l=texelFetch(hl,t,0),e=texelFetch(gc,t,0);float d=texelFetch(gb,t,0).w;if(d<best){best=d;near=t;}bool ok=e.a<.5||l.a>.02;vec3 c=soft(l.rgb*texelFetch(ga,t,0).rgb+e.rgb);if(x==0&&y==0){now=c;sure=e.a<.5?1.:clamp(l.a,.02,1.);}if(ok){lo=min(lo,c);hi=max(hi,c);}}
if(hi.r<lo.r){lo=hi=now;}
vec2 at=(vec2(near)+.5)/vec2(S);vec4 v=invP*vec4(at*2.-1.,0.,1.);v.xyz*=-best/v.z;vec4 W=cam*vec4(v.xyz,1.);int g=int(texelFetch(gc,near,0).a+.5)/128;vec4 q=pvp*(best>9e4?W:motion[g]*W);vec2 huv=vUv+uvOf(q)-uvOf(vp*W);
if(fresh>.5||q.w<=0.||any(lessThan(huv,vec2(0.)))||any(greaterThan(huv,vec2(1.)))){o=vec4(hard(now),1.);return;}
vec3 h=rest>.5?soft(texelFetch(hc,px,0).rgb):clamp(soft(max(sharp(hc,huv,vec2(S)),0.)),lo,hi);float speed=length((huv-vUv)*vec2(S));o=vec4(hard(mix(h,now,max(keep,.24*smoothstep(6.,40.,speed))*sure)),1.); /* fast movement: rely on the light history, or grain is drawn out into streaks */}`),Ss=()=>bt({still:ce(null),hl:ce(null),hc:ce(null),ga:ce(null),gb:ce(null),gc:ce(null),count:ce(0),lens:ce(new de)},`precision highp float;in vec2 vUv;layout(location=0) out vec4 o;layout(location=1) out vec4 oc;uniform sampler2D still,hl,hc,ga,gb,gc;uniform float count;uniform vec3 lens;${ws}
void main(){ivec2 p=ivec2(gl_FragCoord.xy),S=textureSize(hl,0)-1;vec4 h=texelFetch(hl,p,0),e=texelFetch(gc,p,0);vec3 s=textureLod(still,vUv,0.).rgb;oc=vec4(mix(texelFetch(hc,p,0).rgb,s,share(count,held(hl,p))),1.);o=h;if(h.a<=0.)return;
for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)if(abs(texelFetch(gc,clamp(p+ivec2(x,y),ivec2(0),S),0).a-e.a)>.5)return;
float d=texelFetch(gb,p,0).w,blur=lens.x*abs(1./lens.y-1./max(d,1.))*lens.z,k=1.-smoothstep(.5,1.5,blur); /* out of focus: the surface color cannot be divided out, so keep the light from before */
o=vec4(mix(h.rgb,min(max(s-e.rgb,0.)/texelFetch(ga,p,0).rgb,vec3(40.)),share(count,h.a)*k),min(32.,h.a+count*k));}`),_s=()=>bt({hl:ce(null),hc:ce(null),still:ce(null),count:ce(0)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D hl,hc,still;uniform float count;${ws}
void main(){ivec2 S=textureSize(hc,0),p=clamp(ivec2(vUv*vec2(S)),ivec2(0),S-1);vec3 c=texelFetch(hc,p,0).rgb;if(count>.5)c=mix(c,textureLod(still,vUv,0.).rgb,share(count,held(hl,p)));o=vec4(max(c,0.),1.);}`),Rs=()=>bt({map:ce(null),dir:ce(new ue)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D map;uniform vec2 dir;
void main(){vec3 s=vec3(0.);for(int y=0;y<4;y++)for(int x=0;x<4;x++)s+=textureLod(map,vUv+(vec2(x,y)-1.5)*dir,0.).rgb;o=vec4(s/16.,1.);}`),Ms=()=>bt({map:ce(null),near:ce(null),far:ce(null),glare:ce(new ue(.03,.018)),corner:ce(.1),exposure:ce(ds)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D map,near,far;uniform vec2 glare;uniform float exposure,corner;
vec3 neutral(vec3 c){float x=min(c.r,min(c.g,c.b)),off=x<.08?x-6.25*x*x:.04;c-=off;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float n=1.-.0576/(p+.24-.76);c*=n/p;return mix(vec3(n),c,1./(.15*(p-n)+1.));}
void main(){vec3 c=textureLod(map,vUv,0.).rgb*(1.-glare.x-glare.y)+textureLod(near,vUv,0.).rgb*glare.x+textureLod(far,vUv,0.).rgb*glare.y;vec2 r=vUv*2.-1.;c*=1.-corner*.5*dot(r,r);c=max(neutral(c*exposure),0.);
o=vec4(mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c))+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.,1.);}`);var Nl=50*Math.PI/180,Wl=14,Ul=r=>r&&1.25*r**.4,Pa=r=>new Promise(e=>setTimeout(e,r));async function nm(r,e){let{renderer:t,camera:a,base:n,lidIn:o,P:i,keys:c,f:h}=r,d=r.id!=="13",u=t.getContext();if(!t.capabilities.isWebGL2||!u.getExtension("EXT_color_buffer_float")||!u.getExtension("OES_texture_float_linear"))throw new Error("float targets missing");let l=Math.min(innerWidth,innerHeight)<600,s=l?1024:2048,w=new Ge(null),T=(v,P)=>{let H=t.getRenderTarget(),B=t.autoClear;t.autoClear=!1,t.setRenderTarget(P),w.material=v,w.render(t),t.setRenderTarget(H),t.autoClear=B},_=(v,P,H={})=>new Je(v,P,{type:Ae,minFilter:Se,magFilter:Se,depthBuffer:!1,...H}),p=!1;t.debug.onShaderError=(v,P,H,B)=>{p=!0,console.warn("Realistic shader:",(v.getProgramInfoLog(P)||v.getShaderInfoLog(B)||v.getShaderInfoLog(H)||"").slice(0,400))};let R={},M=v=>R[v]??(R[v]=(async()=>{let[P,H]=await Promise.all([Wr(`desk/${v}.hdr`).then(Gl),Tr(`desk/${v}.jpg`)]),B=_(H.image.width,H.image.height,{wrapS:Pe}),Z=ps();return Z.uniforms.map.value=H,T(Z,B),Z.dispose(),H.image.close?.(),H.dispose(),B.texture.mapping=P.mapping=Xt,{env:P,bg:B}})().catch(P=>{throw delete R[v],P})),z=v=>v.light==="night"?"night":"day",D=z(r.state()),Y=D,[K,ie,W,te]=await Promise.all([M(D),Tr("desk/oak.jpg",!0),Tr("desk/oak_normal.jpg"),Tr("desk/oak_rough.jpg")]);await Pa(0);let se=l?512:1024,C=as(se,Fa);await Pa(0);let re=os(se,12);await Pa(0);let U=v=>{let P=new Hr(v);return P.colorSpace=Qt,P.generateMipmaps=!1,P.minFilter=Se,P},j,oe;if(!d){let v=Mi(c,s*2),P=H=>{let B=document.createElement("canvas");return B.width=v.width/2,B.height=v.height,B.getContext("2d").drawImage(v,-H*v.width/2,0),U(B)};j=[P(0),P(1)],oe=U(Nr(c,s))}let k={},L=(v,P={})=>k[v]=Object.assign(new Xa({side:it,...P}),{name:v}),O=(v,P=!0)=>({normalMap:C.normal,normalScale:new ue(v,v),...P?{roughnessMap:C.rough}:{}});if(!d){for(let v of["cover","deck","pad","power","bottom"])L(v,{metalness:1,...O(v==="pad"||v==="power"?.5:1)});for(let v of["bezel","relief","strip","key","key1","key2"])L(v,O(.35,!1));L("stripFace",{normalMap:re}),L("stripFloor");for(let v=1;v<5;v++)L(`card${v}`,O(.4,!1));for(let v of[0,1])L(`legend${v}`,{map:j[v],transparent:!0,roughness:.6});L("logo",{roughness:.1}),L("brk",{roughness:.8}),L("under",{roughness:.6}),L("ring",{color:"#c4c6c8",roughness:.4}),L("screw",{metalness:1,roughness:.32}),L("screen",{color:"#1e1f20",roughness:.3})}L("desk",{color:"#fff",map:ie,normalMap:W,normalScale:new ue(.7,.7),roughnessMap:te,roughness:1});let F=(v,P,H=0)=>new Xa({color:v,roughness:P,metalness:H,side:it}),J={steel:F("#eeece7",.3,1),dull:F("#8b8c8c",.42,1),magnet:F("#f4f3f0",.2,1),tray:F("#8b8d8f",.6),tape:F("#4b4d50",.42),tape2:F("#606368",.3),foam:F("#0c0d0e",.95),pcb:F("#16241c",.45),chip:F("#101112",.4),gold:F("#d0a050",.28,1),tan:F("#a08a6c",.5),ribbon:F("#a8692c",.35),pad:F("#8f8878",.35,.8),back:F("#141516",.7)},Q={base:new Map,lid:new Map,caps:new Map},ne=(v,P,H)=>{let B=Q[v];B.has(P)?B.get(P).push(H):B.set(P,[H])},X=new Map,me={lid_cover:"cover",lid_logo:"logo",lid_bezel:"bezel",lid_switch_mic:"bezel",lid_switch_cam:"bezel",lid_switch_mic_mark:"relief",lid_switch_cam_mark:"relief",lid_brk_mic:"brk",lid_brk_cam:"brk",base_deck:"deck",base_touchpad:"pad",base_power:"power",base_bottom:"bottom",base_release_l:"bottom",base_release_r:"bottom",base_power_ring:"ring",...Object.fromEntries([1,2,3,4].flatMap(v=>[[`card_${v}`,`card${v}`],[`card_${v}_port`,`card${v}`]]))},ee=v=>(X.has(v)||X.set(v,Object.assign(F("#fff",.5),{color:v.color.clone().multiplyScalar(v===r.rubber?.45:1),roughness:Math.max(.12,v.roughness),metalness:v.metalness,clearcoat:v.clearcoat||0})),X.get(v)),le=(v,P,H,B,Z,xe,he)=>{let Ie=he;return wr([v,Z,H,P,Z,H,P,Z,B,v,Z,B],Array(4).fill([0,Ie,0]).flat(),xe.flat(),Array(4).fill([1,0,0,1]).flat(),Ie>0?[0,2,1,0,3,2]:[0,1,2,0,2,3])};n.parent.updateMatrixWorld(!0);let fe=d&&(r.id==="12"?is:ns)(r,{slot:k,mat:L,grain:O,canvasTex:U,put:ne,rect:le,size:s,peb:re,convert:ee,paint:pt,solid:new fi({color:"#0c0d0e",roughness:.8})}),f=new ye;for(let[v,P]of[["base",n],["lid",o],...r.capsIn?[["caps",r.capsIn]]:[]]){let H=P.matrixWorld.clone().invert(),B=Z=>r.skip.has(Z)||r.groups&&Object.values(r.groups).includes(Z)&&!Z.visible;P.traverse(Z=>{if(!Z.isMesh||Z.name==="lid_panel"||Z.name==="lid_hinge_cap"||Z.name==="shell_cap"||Z.name==="gpu_top")return;for(let he=Z;he;he=he.parent)if(B(he))return;f.multiplyMatrices(H,Z.matrixWorld);let xe=d?fe.slotOf(Z):Z.name.startsWith("key_")?(()=>{let he=Z.name.slice(4);return Ri.has(he)?"key2":_i.has(he)?"key1":"key"})():me[Z.name]||(Z.material===r.screwM?"screw":null);ne(v,xe?k[xe]:ee(Z.material),yt(Z.geometry,f))})}if(await Pa(0),!d){let v=new ye,P=Kn(i.lid_hinge_cap.geometry);ne("lid",k.strip,yt(P.rest,v)),ne("lid",k.stripFace,P.face),ne("lid",k.stripFloor,P.floor);for(let[H,B]of Zn(Ot(21),J))for(let Z of B)ne("lid",H,Z)}if(!d){let v=(h.x0+h.x1)/2,P=(h.x1-h.x0)/2,H=h.z1-h.z0;for(let B of c)for(let Z of[0,1]){let xe=Math.max(B.x0+.5,Z?v:-1e9),he=Math.min(B.x1-.5,Z?1e9:v);if(he-xe<.2)continue;let Ie=h.x0+Z*P,De=Fe=>(Fe-Ie)/P,Ne=Fe=>1-(Fe-h.z0)/H,ot=B.z0+.4,Te=B.z1-.4;ne("base",k[`legend${Z}`],le(xe,he,ot,Te,.055,[[De(xe),Ne(ot)],[De(he),Ne(ot)],[De(he),Ne(Te)],[De(xe),Ne(Te)]],1))}ne("base",k.under,le(h.x0,h.x1,h.z0,h.z1,-1.74,[[0,1],[1,1],[1,0],[0,0]],1))}{let v=r.id==="12"?r.picture:i.lid_display.geometry.boundingBox,P=r.id==="13"?.8:0,H=r.state().fold==="tent"?[[1,1],[0,1],[0,0],[1,0]]:[[0,0],[1,0],[1,1],[0,1]];ne("lid",k.screen,le(v.min.x+P,v.max.x-P,v.min.z+P,v.max.z-P,v.min.y-.05,H,-1))}let g=new mr,m=new Rt,b=new Rt,N=new Rt,q=new Rt,I=new Rt,E=new Rt,S=[g,N,q,E],A=v=>Math.max(0,S.indexOf(v.parent));b.add(q),I.add(E),m.add(N,b,I),g.add(m),b.position.copy(r.lid.position),q.position.copy(o.position),r.caps&&(I.position.copy(r.caps.position),E.position.copy(r.capsIn.position));let G=[],V=(v,P,H)=>{let B=new Et(P,H);v.add(B),G.push(B),B.uuid=A(B)+B.uuid};for(let[v,P]of[["base",N],["lid",q],["caps",E]])for(let[H,B]of Q[v])V(P,qn(B),H);V(g,Qn(),k.desk),g.environment=K.env,g.background=K.bg.texture,g.environmentRotation.y=g.backgroundRotation.y=Nl;let ae=console.warn;console.warn=(...v)=>/WebGLPathTracer/.test(v[0])||ae(...v);let y=new Ra(t);console.warn=ae,y.textureSize.set(s,s),y.synchronizeRenderSize=!1,y.renderToCanvas=!1,y.filterGlossyFactor=.6;let x=y._pathTracer,$=y._lowResPathTracer,be=x.material,Ee=new Bt;$.material=be,be.textures=Ee.texture,fs(be);let tt=ls(),Ve=be.stratifiedTexture,ke=Ve.next.bind(Ve);be.uniforms.sobol.value=tt.texture,Ve.next=()=>{ke(),tt.next()};let rt=!!u.getExtension("EXT_float_blend");x.alpha=$.alpha=!rt;let lt=v=>{let P=new Je(4,4,{count:v?3:2,type:Ae,minFilter:ve,magFilter:ve,depthBuffer:v});if(v)P.textures[1].type=ge;else for(let H of P.textures)H.minFilter=H.magFilter=Se;return P},Oe=[lt(!0),lt(!0)],Ye=[_(4,4),_(4,4)],Xe=[_(4,4),_(4,4)],qe=lt(!0),wt=lt(!1),Nt=Ts(),Wt=bs(),Ut=_s(),Ha=Ms(),Sr=Rs(),_r=gs(),sr=_(4,4),ct=[_(4,4),_(4,4),_(4,4),_(4,4)],Rr=Ss(),Tt=xs(),Ba=new Et(new ui(2,2),Tt);Ba.frustumCulled=!1;let So=new mr;So.add(Ba),Tt.uniforms.map.value=K.bg.texture;for(let v of[Wt,Ut,Rr])v.uniforms.still&&(v.uniforms.still.value=x.target.texture);let Es=new ze("#fff"),lr=G.map((v,P)=>{let H=vs(),B=v.material;return H.uniforms.id.value=A(v)*128+P%127+1,{q:v,o:B,g:H,key:null,changed:!1}}),Is=v=>v.transmission>.5?14.5:v.metalness>.5?14:v.roughness<.3?9:32;function As(){let v=!1;for(let P of lr){let{o:H,g:B}=P,Z=B.uniforms;H.transmission>.5?Z.color.value.copy(H.attenuationColor).lerp(Es,.25):Z.color.value.copy(H.color),Z.emissive.value.copy(H.emissive).multiplyScalar(H.emissiveIntensity),Z.map.value=H.map,Z.emissiveMap.value=H.emissiveMap,Z.flags.value.set(H.map?1:0,H.emissiveMap?1:0,H.transparent?H.opacity:1);let xe=[H.color.getHex(),H.transmission,H.attenuationColor.getHex(),H.roughness,H.metalness,H.opacity,!!H.map].join();P.key!==null&&P.key!==xe&&(P.changed=v=!0),P.key=xe}return v}let Gt=l?128:256,ut=null,za=!1,Vt=!1,qt="move",cr=!0,_o=0,ft=l?.3:.45,at=null,Ro=0,La=null,Mo=0,Eo=[1],dt=0,Oa=null,Na=null,Wa=null,ur=!1,Be={refit:0,builds:0,moves:[],passMs:0,compile:0},Mr=0,jt=!1,Io=null,Ao=!1,fr=v=>{v!==Io&&(Io=v,e(v))};function Ua(){let v=ut.view==="underside",P=v?0:r.lidDeg(),H=r.follow&&!v?[...r.root.position.toArray(),...r.root.quaternion.toArray()].join():"";if(P===Oa&&v===Na&&H===Wa)return!1;if(Eo=v!==Na||H!==Wa?r.caps?[0,1,2]:[0,1]:r.caps?[1,2]:[1],Oa=P,Na=v,Wa=H,b.rotation.x=-P*Math.PI/180,r.follow)if(v)b.position.copy(r.lidRest),I.rotation.x=0;else return b.position.copy(r.lid.position),I.rotation.copy(r.caps.rotation),m.position.copy(r.root.position),m.quaternion.copy(r.root.quaternion),g.updateMatrixWorld(!0),!0;let B=r.rest(ut);return m.rotation.set(v?0:B.tilt,0,v?Math.PI:0),m.position.set(0,v?B.flipped:B.y,0),g.updateMatrixWorld(!0),!0}let Ga=new ue;function Fo(){let v=t.domElement,P=v.clientWidth||1,H=v.clientHeight||1,B=l?5e5:17e5,Z=Math.min(devicePixelRatio||1,1.5),xe=Math.min(Z,Math.sqrt(B/(P*H)));return{w:P,h:H,k:xe}}let Le=new Zt,Qe={vp:new ye,m:[0,1,2,3].map(()=>new ye),valid:!1},ht={vp:new ye,m:[0,1,2,3].map(()=>new ye)};Le.matrixAutoUpdate=Le.matrixWorldAutoUpdate=!1;let Er=0,Va=0,hr=0,Co=(v,P)=>{let H=1,B=0;for(;v>0;)H/=P,B+=H*(v%P),v=Math.floor(v/P);return B};function ko(v,P,H){return Le.matrixWorld.copy(a.matrixWorld),Le.matrixWorldInverse.copy(a.matrixWorldInverse),Le.projectionMatrix.copy(a.projectionMatrix),Le.projectionMatrix.elements[8]+=(Co(H,2)-.5)*2/v,Le.projectionMatrix.elements[9]+=(Co(H,3)-.5)*2/P,Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le}function Do(v){let P=t.getRenderTarget(),H=t.autoClear;Tt.uniforms.inv.value.copy(Le.projectionMatrixInverse),Tt.uniforms.cam.value.copy(Le.matrixWorld),Tt.uniforms.rot.value.setFromMatrix4(new ye().makeRotationY(g.backgroundRotation.y).invert());let B=g.background,Z=g.environment,xe=t.shadowMap.enabled;g.background=g.environment=null;for(let{q:he,o:Ie,g:De,changed:Ne}of lr)he.material=De,he.visible=!(Ie.transparent&&!Ie.opacity),De.uniforms.cap.value=Is(Ie)*(Ne?-1:1);t.setRenderTarget(v),t.autoClear=!1,t.clear(),t.render(So,Le),t.render(g,Le),t.shadowMap.enabled=xe;for(let{q:he,o:Ie}of lr)he.material=Ie,he.visible=!0;g.background=B,g.environment=Z,t.setRenderTarget(P),t.autoClear=H}let Po=()=>qt==="still"?Math.floor(x.samples+.001):0;function qa(){let v=Ut.uniforms,P=Xe[0].width,H=Xe[0].height,B=(xe,he)=>{let Ie=Math.ceil(P/he),De=Math.ceil(H/he);(xe.width!==Ie||xe.height!==De)&&xe.setSize(Ie,De)};B(sr,1),ct.forEach((xe,he)=>B(xe,he<2?8:32)),v.hl.value=Ye[0].texture,v.hc.value=Xe[0].texture,v.still.value=x.target.texture,v.count.value=Po(),T(Ut,sr);for(let[xe,he,Ie]of[[sr,ct[0],ct[1]],[ct[0],ct[2],ct[3]]]){Sr.uniforms.map.value=xe.texture,Sr.uniforms.dir.value.set(1/(he.width*4),1/(he.height*4)),T(Sr,he);for(let[De,Ne,ot,Te]of[[he,Ie,1/he.width,0],[Ie,he,0,1/he.height]])_r.uniforms.map.value=De.texture,_r.uniforms.dir.value.set(ot,Te),T(_r,Ne)}let Z=Ha.uniforms;Z.map.value=sr.texture,Z.near.value=ct[0].texture,Z.far.value=ct[2].texture,T(Ha,null),Mo=performance.now()}let Ir=be.uniforms.lens.value;function Fs(){let{width:v,height:P}=qe,H=new Float32Array(v*P*4),B=new Uint16Array(v*P*4),Z=[],xe=[];Ir.set(0,1);try{t.readRenderTargetPixels(qe,0,0,v,P,H,void 0,1),t.readRenderTargetPixels(qe,0,0,v,P,B,void 0,2)}catch{return}for(let Fe=1;Fe<P;Fe+=3)for(let We=1;We<v;We+=3){let we=(Fe*v+We)*4,Yt=Me.fromHalfFloat(B[we+3]),Vo=H[we+3];if(Yt<.5||!(Vo>0))continue;let qo=(We/v-.5)*a.aspect,jo=Fe/P-.5;(Yt>=128?Z:xe).push([Vo,Math.exp(-(qo*qo+jo*jo)/.03)])}let he=Z.length>40?Z:xe;if(he.length<40)return;he.sort((Fe,We)=>Fe[0]-We[0]);let Ie=0,De=0,Ne=0;for(let Fe of he)Ie+=Fe[1];for(let Fe of he)if(De+=Fe[1],De>=Ie/2){Ne=Fe[0];break}let ot=a.projectionMatrix.elements[5]*x.target.height/2,Te=Math.max(...[.05,.95].map(Fe=>Math.abs(1/Ne-1/he[he.length*Fe|0][0])))*ot;Ir.set(Math.min(Wl,.0035*x.target.height/Math.max(Te,1e-6))/2,Ne)}let Ho=v=>{at=u.fenceSync(u.SYNC_GPU_COMMANDS_COMPLETE,0),u.flush(),Ro=performance.now(),La=v},Cs=()=>{if(!at)return!0;if(u.getSyncParameter(at,u.SYNC_STATUS)!==u.SIGNALED)return!1;u.deleteSync(at),at=null;let v=La;return La=null,v?.(performance.now()-Ro),!0},ja=null,Bo=()=>{let v=performance.now();ja.apply(Eo),Be.refit=performance.now()-v};function zo(){let v=Ua();v&&(Bo(),ft=Math.min(ft,.38));let{w:P,h:H,k:B}=Fo(),Z=Math.round(Math.max(64,P*B*ft)),xe=Math.round(Math.max(48,H*B*ft));if(a.updateMatrixWorld(),Er=Er%4096+1,y.bounces=4,y.transmissiveBounces=7,be.uniforms.paired.value=1,$.setSize(Z,xe),$.setCamera(ko(Z,xe,Er)),$.reset(),$.update(),$.samples<1)return;t.getDrawingBufferSize(Ga);let he=Ga.x,Ie=Ga.y;if(Oe[0].width!==he||Oe[0].height!==Ie){for(let we of[...Oe,...Ye,...Xe,wt])we.setSize(he,Ie);Qe.valid=!1}let De=Ye[0].texture,Ne=Xe[0].texture,ot=Po();if(ot&&Qe.valid){let we=Rr.uniforms;we.still.value=x.target.texture,we.hl.value=De,we.hc.value=Ne,we.ga.value=Oe[0].textures[0],we.gb.value=Oe[0].textures[1],we.gc.value=Oe[0].textures[2],we.count.value=ot,we.lens.value.set(Ir.x*2,Ir.y,a.projectionMatrix.elements[5]*x.target.height/2),T(Rr,wt),[De,Ne]=wt.textures}As()&&(hr=3),(qe.width!==Z||qe.height!==xe)&&qe.setSize(Z,xe),Do(qe);let Te=Wt.uniforms;Te.lvp.value.multiplyMatrices(Le.projectionMatrix,Le.matrixWorldInverse),Oe.reverse(),ko(he,Ie,Er),Do(Oe[0]);for(let we of lr)we.changed=!1;ht.vp.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),ht.m[1].copy(N.matrixWorld),ht.m[2].copy(q.matrixWorld),ht.m[3].copy(E.matrixWorld);for(let we of[1,2,3])Te.motion.value[we].copy(ht.m[we]).invert().premultiply(Qe.m[we]);let Fe=Qe.valid&&!hr&&ht.vp.elements.every((we,Yt)=>Math.abs(we-Qe.vp.elements[Yt])<1e-9)&&!v;Va=Fe?Va+1:0,Te.low.value=$.target.texture,[Te.la.value,Te.lb.value,Te.lc.value]=qe.textures,[Te.ga.value,Te.gb.value,Te.gc.value]=Oe[0].textures,Te.pb.value=Oe[1].textures[1],Te.pc.value=Oe[1].textures[2],Te.hl.value=De,Te.invP.value.copy(Le.projectionMatrixInverse),Te.cam.value.copy(a.matrixWorld),Te.vp.value.copy(ht.vp),Te.pvp.value.copy(Qe.vp),Te.rest.value=Fe?1:0,Te.fresh.value=Qe.valid?0:1,Te.gloss.value=hr?1.5:99,hr&&hr--,Ye.reverse(),T(Wt,Ye[0]);let We=Nt.uniforms;We.hl.value=Ye[0].texture,[We.ga.value,We.gb.value,We.gc.value]=Oe[0].textures,We.hc.value=Ne,We.motion.value=Te.motion.value;for(let we of["invP","cam","vp","pvp","rest","fresh"])We[we].value=Te[we].value;We.keep.value=Fe?1/Math.min(24,8+Va):.14,Xe.reverse(),T(Nt,Xe[0]),Qe.vp.copy(ht.vp);for(let we of[1,2,3])Qe.m[we].copy(ht.m[we]);Qe.valid=!0,cr=!1,qt="move",qa(),ur||(ur=!0,Be.compile=performance.now()-Be.t0,fr("Rendering 0 %")),Ho(we=>{Be.moves.push([performance.now(),we]),Be.moves.length>400&&Be.moves.shift();let Yt=Math.sqrt(45/Math.max(we,8));ft=Math.min(l?.5:.75,Math.max(l?.22:.28,ft*Math.min(1.25,Math.max(.6,Yt))))})}function ks(){let{w:v,h:P,k:H}=Fo();qt="still",y.bounces=4,y.transmissiveBounces=7,be.uniforms.paired.value=0,x.setSize(v*H,P*H),a.updateMatrixWorld(),x.setCamera(a),Fs(),x.reset(),tt.restart(),jt=!1,Mr=performance.now();let B=Be.moves.at(-1)?.[1]||200,Z=B/(ft*ft)*1.4;Lo(Z)}function Lo(v){let P=Math.min(64,Math.max(1,Math.ceil(v/70))),H=Math.ceil(Math.sqrt(P)),B=Math.ceil(P/H);x.tiles.set(H,B)}function Ds(){if(!Vt||document.hidden||!Cs())return;let v=performance.now();if(p)throw new Error("shader not supported");if(cr)return zo();if(qt==="move"){if(v-_o<260)return zo();ks()}if(jt)return;let P=Math.floor(x.samples+.001);x.update();let H=Math.floor(x.samples+.001);H>P&&((H<12||performance.now()-Mo>160||H>=Gt)&&qa(),fr(H>=Gt?"":Ao&&H<3?"Realistic is slow on this device.":`Rendering ${Math.round(H/Gt*100)} %`),H>=Gt&&(jt=!0,Be.doneAt=performance.now())),Ho(()=>{H>P&&(Be.passMs=performance.now()-Mr,Mr=performance.now(),Ao=Be.passMs>4e3,Lo(Be.passMs))})}function Oo(){if(clearTimeout(dt),!(!Vt||document.hidden)){try{Ds()}catch(v){Vt=!1,r.fail(v);return}!jt||cr||at?dt=setTimeout(Oo,at?3:0):dt=0}}let No=()=>{Vt&&!dt&&(dt=setTimeout(Oo,0))},Wo=()=>{dt=0,Mr=performance.now(),No()};document.addEventListener("visibilitychange",Wo);let $t=(v=0)=>{cr=!0,jt=!1,_o=performance.now()-v,ur&&fr("Rendering 0 %"),No()};function pt(v,P,H){v.metalness=0,v.transmission=0,v.ior=1.5,v.thickness=0,v.attenuationDistance=1/0,v.clearcoat=0,v.specularIntensity=1;let B=P.color===It.graphite.color;if(v.color.set(P.color),P.metal)v.metalness=1,v.color.set(B?"#2f3032":"#eae9e6"),v.roughness=B?.5:.42;else if(P.clear){let Z=new ze(P.color);v.color.copy(Z),H.glass&&v.color.set("#fff"),v.transmission=H.trans??.83,v.ior=1.54,v.thickness=1,v.roughness=H.rough??.3,v.attenuationColor.copy(Z),v.attenuationDistance=H.dist??4}else v.roughness=H.solid??.5}function Uo(v){let P=ut;ut=v;let H=r.lidDeg()>2;if(d?fe.paint(v):Hs(v),k.ring.emissive.set("#f6f8ff"),k.ring.emissiveIntensity=v.power&&H?.75:0,v.light==="night")for(let B of Object.values(k))B!==k.screen&&B.emissiveMap!==void 0&&B.emissive.getHex()&&(B.emissiveIntensity=Ul(B.emissiveIntensity));if(k.screen.emissive.set("#fff"),k.screen.emissiveMap=r.wall,k.screen.emissiveIntensity=v.screen&&H?v.light==="night"?.8:1.3:0,Ps(v),P){let B=performance.now();y.updateMaterials(),To(y,be),Be.materials=performance.now()-B,$t(120)}}function Ps(v){let P=z(v);P!==D&&(D=P,M(P).then(({env:H,bg:B})=>{D!==P||za||(Y=P,g.environment=H,g.background=Tt.uniforms.map.value=B.texture,y.updateEnvironment(),Qe.valid=!1,$t(120))}).catch(H=>{za||(console.warn("Room not loaded:",H?.message||H),fr("This light could not be loaded."))}))}function Hs(v){let P=Ka[v.bezel],H=yi[v.keyboard];pt(k.bezel,P,{}),pt(k.relief,P,{}),P.clear||k.relief.color.multiplyScalar(P.color===Ka.black.color?1.5:.85);for(let B of["strip","stripFace","stripFloor"])pt(k[B],P,{solid:B==="stripFloor"?.38:.46,rough:B==="stripFloor"?.24:.32});k.stripFace.normalScale.setScalar(P.clear?.8:1),k.brk.color.set(P.clear?"#66696b":"#121314");for(let[B,Z]of[["cover","top"],["deck","deck"],["bottom","bottom"]])pt(k[B],It[v[Z]],{});for(let B of["pad","power"])pt(k[B],It[v.deck],{}),k[B].roughness=v.deck==="silver"?.37:.4,k[B].color.multiplyScalar(.93);k.logo.color.set(v.top==="silver"?"#08090a":"#0a0b0c"),k.logo.specularIntensity=.6,k.screw.color.set(v.bottom==="silver"?"#b9b8b5":"#4c4d50"),v.cards.forEach((B,Z)=>pt(k[`card${Z+1}`],Jt[B],{trans:.88,dist:2.8}));for(let[B,Z]of[["key",null],["key1",H.accent],["key2",H.accent2]])pt(k[B],Z?{color:Z}:H,{solid:.48,glass:!0,dist:14,rough:.16,trans:.97}),!H.clear&&!Z&&k[B].color.set("#141516");for(let B of[0,1]){let Z=k[`legend${B}`];Z.opacity=H.legends?1:0,Z.color.set("#eceded"),Z.emissive.set("#e4ecff"),Z.emissiveIntensity=v.backlight?.12:0}k.under.map=H.clear?oe:null,k.under.color.set(H.clear?"#d8d8d6":"#0a0a0b"),k.under.emissive.set("#dfe8ff"),k.under.emissiveIntensity=v.backlight?H.clear?.28:.1:0}Uo(r.state()),Oa=null;let Bs=ut.view;ut={...ut,view:"front"},Ua(),ut={...ut,view:Bs};let Go=await On();y.setBVHWorker(Go),Be.t0=performance.now(),await y.setSceneAsync(g,a),Go.dispose(),hs(y,be),Be.builds=1,Be.bvh=performance.now()-Be.t0;let zs=y._generator.generate.bind(y._generator);return y._generator.generate=(...v)=>{let P=y._generator.bvh,H=zs(...v);return H.bvh!==P&&Be.builds++,H},ja=ss(t,y,be,[N,q,...r.caps?[E]:[]].map(v=>G.filter(P=>P.parent===v))),x.update(),x.reset(),Ua()&&Bo(),{check:()=>ja.check(),restartNoise:tt.restart,dispose(){za=!0,document.removeEventListener("visibilitychange",Wo),at&&(u.deleteSync(at),at=null),y.dispose(),$.dispose(),w.dispose(),Ee.dispose();for(let B of Object.values(R))B.then(({env:Z,bg:xe})=>{Z.dispose(),xe.dispose()},()=>{});tt.texture.dispose();for(let B of[...Oe,...Ye,...Xe,qe,wt,sr,...ct])B.dispose();for(let B of[Wt,Nt,Ut,Ha,Sr,_r,Rr,Tt,...lr.map(Z=>Z.g)])B.dispose();Ba.geometry.dispose();let v=B=>{(B?.isTexture||B?.isWebGLRenderTarget)&&B.dispose()},P=be.uniforms;for(let{value:B}of Object.values(P))if(B!==r.wall&&(v(B),B&&!B.isTexture&&typeof B=="object"))for(let Z of Object.values(B))v(Z);for(let B of Object.values(y))v(B);let H=new Set([ie,W,te,C.normal,C.rough,re]);for(let B of G){B.geometry.dispose();for(let Z of["map","emissiveMap","normalMap","roughnessMap"])B.material[Z]&&B.material[Z]!==r.wall&&H.add(B.material[Z]);B.material.dispose()}for(let B of H)B.dispose();t.debug.onShaderError=null},apply:Uo,touch:$t,stats:Be,slot:k,scene:g,pt:y,get samples(){return cr||qt==="move"?0:Math.floor(x.samples+.001)},get ready(){return ur},get lit(){return Y},get done(){return jt},get mode(){return qt},get scale(){return ft},get max(){return Gt},set max(v){Gt=v},start(){Vt=!0,$t()},stop(){Vt=!1,clearTimeout(dt),dt=0,fr("")},present(){ur&&qa()},moved(){$t()},resize(){$t()}}}function Gl(r){let e=new Ea().setDataType(ge).parse(r),t=new _e(e.data,e.width,e.height,pe,ge);return t.colorSpace=Dr,t.minFilter=t.magFilter=Se,t.flipY=!0,t.needsUpdate=!0,t}export{nm as createRealistic};
