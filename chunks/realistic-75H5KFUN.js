import{A as kr,B as fi,C as Pr,D as hi,G as di,H as mi,S as It,T as Dr,U as pi,_ as At,a as Uo,b as ai,c as Mt,d as Yt,e as Vo,f as ii,g as ni,h as si,j as li,k as Et,l as Cr,x as ci,y as ui}from"./chunk-YMU3VDJJ.js";import{a as gi,b as vi,c as xi,d as yi,e as bi,f as wi,g as Xt}from"./chunk-UCA2X7LQ.js";import{$ as Wo,A as Ba,B as La,C as Tr,D as wt,E as pe,F as Ie,G as me,H as Tt,I as za,Ia as Ir,J as Sr,Ja as lr,K as _r,L as Rr,La as Ar,Ma as Va,Na as cr,Oa as qa,Pa as Fr,Qa as ja,R as jt,Ra as $a,S as Mr,Sa as Ya,T as Er,V as ce,Va as Xa,W as Oa,X as de,Xa as qe,Y as Ce,Ya as Ka,Za as Go,_ as Na,a as ms,aa as dt,ba as Xe,ca as Wa,da as Ga,db as Qa,e as Fa,ea as ve,eb as Za,f as Ca,fb as Ja,g as Je,ga as St,h as We,ha as He,hb as $t,i as wr,ia as nr,j as ka,k as Pa,ka as Ua,kb as ei,la as be,ma as _t,n as qt,o as ke,oa as Pe,p as Le,q as Da,qb as ti,r as ge,rb as ri,sb as oi,u as ye,ua as sr,ub as mt,va as Rt,wb as Ae,x as Ha,y as bt,ya as _e,z as No}from"./chunk-ATTPYM2S.js";function ps(r){switch(r){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function gs(r){switch(r){case 1:return Tt;case 2:return Sr;case 3:return me;case 4:return me}}function Ti(r){switch(r){case 1:return za;case 2:return _r;case 3:return Rr;case 4:return Rr}}var Hr=class extends _e{constructor(){super(),this.minFilter=ge,this.magFilter=ge,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,o=e.itemSize,n=e.count;if(t!==null){if(o*n%t!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");e.itemSize=t,e.count=n*o/t}let a=e.itemSize,i=e.count,c=e.normalized,h=e.array.constructor,p=h.BYTES_PER_ELEMENT,u=this._forcedType,l=a;if(u===null)switch(h){case Float32Array:u=pe;break;case Uint8Array:case Uint16Array:case Uint32Array:u=wt;break;case Int8Array:case Int16Array:case Int32Array:u=Tr;break}let s,w,T,C,m=ps(a);switch(u){case pe:T=1,w=gs(a),c&&p===1?(C=h,m+="8",h===Uint8Array?s=bt:(s=No,m+="_SNORM")):(C=Float32Array,m+="32F",s=pe);break;case Tr:m+=p*8+"I",T=c?Math.pow(2,h.BYTES_PER_ELEMENT*8-1):1,w=Ti(a),p===1?(C=Int8Array,s=No):p===2?(C=Int16Array,s=Ba):(C=Int32Array,s=Tr);break;case wt:m+=p*8+"UI",T=c?Math.pow(2,h.BYTES_PER_ELEMENT*8-1):1,w=Ti(a),p===1?(C=Uint8Array,s=bt):p===2?(C=Uint16Array,s=La):(C=Uint32Array,s=wt);break}l===3&&(w===me||w===Rr)&&(l=4);let _=Math.ceil(Math.sqrt(i))||1,R=l*_*_,L=new C(R),P=e.normalized;e.normalized=!1;for(let Y=0;Y<i;Y++){let J=l*Y;L[J]=e.getX(Y)/T,a>=2&&(L[J+1]=e.getY(Y)/T),a>=3&&(L[J+2]=e.getZ(Y)/T,l===4&&(L[J+3]=1)),a>=4&&(L[J+3]=e.getW(Y)/T)}e.normalized=P,this.internalFormat=m,this.format=w,this.type=s,this.image.width=_,this.image.height=_,this.image.data=L,this.needsUpdate=!0,this.dispose(),e.itemSize=o,e.count=n}},Kt=class extends Hr{constructor(){super(),this._forcedType=wt}};var Qt=class extends Hr{constructor(){super(),this._forcedType=pe}};var Br=class{constructor(){this.index=new Kt,this.position=new Qt,this.bvhBounds=new _e,this.bvhContents=new _e,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if(ys(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let o=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==o.length)if(t.index)this._cachedIndexAttr=t.index.clone();else{let n=wi(bi(t));this._cachedIndexAttr=new be(n,1,!1)}xs(t,o,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:o,bvhContents:n}=this;e&&e.dispose(),t&&t.dispose(),o&&o.dispose(),n&&n.dispose()}};function xs(r,e,t){let o=t.array,n=r.index?r.index.array:null;for(let a=0,i=e.length;a<i;a++){let c=3*a,h=3*e[a];for(let p=0;p<3;p++)o[c+p]=n?n[h+p]:h+p}}function ys(r,e,t){let o=r._roots;if(o.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let n=o[0],a=new Uint16Array(n),i=new Uint32Array(n),c=new Float32Array(n),h=n.byteLength/32,p=2*Math.ceil(Math.sqrt(h/2)),u=new Float32Array(4*p*p),l=Math.ceil(Math.sqrt(h)),s=new Uint32Array(2*l*l);for(let w=0;w<h;w++){let T=w*32/4,C=T*2,m=T;for(let _=0;_<3;_++)u[8*w+0+_]=c[m+0+_],u[8*w+4+_]=c[m+3+_];if(gi(C,a)){let _=xi(C,a),R=vi(T,i),L=-65536|_;s[w*2+0]=L,s[w*2+1]=R}else{let _=i[T+6],R=yi(T,i);s[w*2+0]=R,s[w*2+1]=_}}e.image.data=u,e.image.width=p,e.image.height=p,e.format=me,e.type=pe,e.internalFormat="RGBA32F",e.minFilter=ge,e.magFilter=ge,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose(),t.image.data=s,t.image.width=l,t.image.height=l,t.format=_r,t.type=wt,t.internalFormat="RG32UI",t.minFilter=ge,t.magFilter=ge,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose()}var Ft={};ms(Ft,{bvh_distance_functions:()=>Si,bvh_ray_functions:()=>jo,bvh_struct_definitions:()=>_i,common_functions:()=>qo});var qo=`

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
`;var Si=`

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
`;var jo=`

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
`;var _i=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var _l=`
	${qo}
	${jo}
`;function Lr(r,e,t=0){if(r.isInterleavedBufferAttribute){let o=r.itemSize;for(let n=0,a=r.count;n<a;n++){let i=n+t;e.setX(i,r.getX(n)),o>=2&&e.setY(i,r.getY(n)),o>=3&&e.setZ(i,r.getZ(n)),o>=4&&e.setW(i,r.getW(n))}}else{let o=e.array,n=o.constructor,a=o.BYTES_PER_ELEMENT*r.itemSize*t;new n(o.buffer,a,r.array.length).set(r.array)}}function Ct(r,e=null){let t=r.array.constructor,o=r.normalized,n=r.itemSize,a=e===null?r.count:e;return new be(new t(n*a),n,o)}function pt(r,e){if(!r&&!e)return!0;if(!!r!=!!e)return!1;let t=r.count===e.count,o=r.normalized===e.normalized,n=r.array.constructor===e.array.constructor,a=r.itemSize===e.itemSize;return!(!t||!o||!n||!a)}function bs(r){let e=r[0].index!==null,t=new Set(Object.keys(r[0].attributes));if(!r[0].getAttribute("position"))throw new Error("StaticGeometryGenerator: position attribute is required.");for(let o=0;o<r.length;++o){let n=r[o],a=0;if(e!==(n.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let i in n.attributes){if(!t.has(i))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+i+'" attribute exists among all geometries, or in none of them.');a++}if(a!==t.size)throw new Error("StaticGeometryGenerator: All geometries must have the same number of attributes.")}}function ws(r){let e=0;for(let t=0,o=r.length;t<o;t++)e+=r[t].getIndex().count;return e}function Ts(r){let e=0;for(let t=0,o=r.length;t<o;t++)e+=r[t].getAttribute("position").count;return e}function Ss(r,e,t){r.index&&r.index.count!==e&&r.setIndex(null);let o=r.attributes;for(let n in o)o[n].count!==t&&r.deleteAttribute(n)}function Ri(r,e={},t=new Pe){let{useGroups:o=!1,forceUpdate:n=!1,skipAssigningAttributes:a=[],overwriteIndex:i=!0}=e;bs(r);let c=r[0].index!==null,h=c?ws(r):-1,p=Ts(r);if(Ss(t,h,p),o){let l=0;for(let s=0,w=r.length;s<w;s++){let T=r[s],C;c?C=T.getIndex().count:C=T.getAttribute("position").count,t.addGroup(l,C,s),l+=C}}if(c){let l=!1;if(t.index||(t.setIndex(new be(new Uint32Array(h),1,!1)),l=!0),l||i){let s=0,w=0,T=t.getIndex();for(let C=0,m=r.length;C<m;C++){let _=r[C],R=_.getIndex();if(!(!n&&!l&&a[C]))for(let P=0;P<R.count;++P)T.setX(s+P,R.getX(P)+w);s+=R.count,w+=_.getAttribute("position").count}}}let u=Object.keys(r[0].attributes);for(let l=0,s=u.length;l<s;l++){let w=!1,T=u[l];if(!t.getAttribute(T)){let _=r[0].getAttribute(T);t.setAttribute(T,Ct(_,p)),w=!0}let C=0,m=t.getAttribute(T);for(let _=0,R=r.length;_<R;_++){let L=r[_],P=!n&&!w&&a[_],Y=L.getAttribute(T);if(!P)if(T==="color"&&m.itemSize!==Y.itemSize)for(let J=C,ne=Y.count;J<ne;J++)Y.setXYZW(J,m.getX(J),m.getY(J),m.getZ(J),1);else Lr(Y,m,C);C+=Y.count}}}function Mi(r,e,t){let o=r.index,a=r.attributes.position.count,i=o?o.count:a,c=r.groups;c.length===0&&(c=[{count:i,start:0,materialIndex:0}]);let h=r.getAttribute("materialIndex");if(!h||h.count!==a){let u;t.length<=255?u=new Uint8Array(a):u=new Uint16Array(a),h=new be(u,1,!1),r.deleteAttribute("materialIndex"),r.setAttribute("materialIndex",h)}let p=h.array;for(let u=0;u<c.length;u++){let l=c[u],s=l.start,w=l.count,T=Math.min(w,i-s),C=Array.isArray(e)?e[l.materialIndex]:e,m=t.indexOf(C);for(let _=0;_<T;_++){let R=s+_;o&&(R=o.getX(R)),p[R]=m}}}function Ei(r,e){if(!r.index){let t=r.attributes.position.count,o=new Array(t);for(let n=0;n<t;n++)o[n]=n;r.setIndex(o)}if(!r.attributes.normal&&e&&e.includes("normal")&&r.computeVertexNormals(),!r.attributes.uv&&e&&e.includes("uv")){let t=r.attributes.position.count;r.setAttribute("uv",new be(new Float32Array(t*2),2,!1))}if(!r.attributes.uv2&&e&&e.includes("uv2")){let t=r.attributes.position.count;r.setAttribute("uv2",new be(new Float32Array(t*2),2,!1))}if(!r.attributes.tangent&&e&&e.includes("tangent"))if(r.attributes.uv&&r.attributes.normal)r.computeTangents();else{let t=r.attributes.position.count;r.setAttribute("tangent",new be(new Float32Array(t*4),4,!1))}if(!r.attributes.color&&e&&e.includes("color")){let t=r.attributes.position.count,o=new Float32Array(t*4);o.fill(1),r.setAttribute("color",new be(o,4))}}function Zt(r){let e=0;if(r.byteLength!==0){let t=new Uint8Array(r);for(let o=0;o<r.byteLength;o++){let n=t[o];e=(e<<5)-e+n,e|=0}}return e}function Ii(r){let e=r.uuid,t=Object.values(r.attributes);r.index&&(t.push(r.index),e+=`index|${r.index.version}`);let o=Object.keys(t).sort();for(let n of o){let a=t[n];e+=`${n}_${a.version}|`}return e}function Ai(r){let e=r.skeleton;return e?(e.boneTexture||e.computeBoneTexture(),`${Zt(e.boneTexture.image.data.buffer)}_${e.boneTexture.uuid}`):null}var zr=class{constructor(e=null){this.matrixWorld=new ve,this.geometryHash=null,this.skeletonHash=null,this.primitiveCount=-1,e!==null&&this.updateFrom(e)}updateFrom(e){let t=e.geometry,o=(t.index?t.index.count:t.attributes.position.count)/3;this.matrixWorld.copy(e.matrixWorld),this.geometryHash=Ii(t),this.primitiveCount=o,this.skeletonHash=Ai(e)}didChange(e){let t=e.geometry,o=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===Ii(t)&&this.skeletonHash===Ai(e)&&this.primitiveCount===o)}};var kt=new de,Pt=new de,Dt=new de,Fi=new dt,Or=new de,$o=new de,Ci=new dt,ki=new dt,Nr=new ve,Pi=new ve;function Di(r,e,t){let o=r.skeleton,n=r.geometry,a=o.bones,i=o.boneInverses;Ci.fromBufferAttribute(n.attributes.skinIndex,e),ki.fromBufferAttribute(n.attributes.skinWeight,e),Nr.elements.fill(0);for(let c=0;c<4;c++){let h=ki.getComponent(c);if(h!==0){let p=Ci.getComponent(c);Pi.multiplyMatrices(a[p].matrixWorld,i[p]),_s(Nr,Pi,h)}}return Nr.multiply(r.bindMatrix).premultiply(r.bindMatrixInverse),t.transformDirection(Nr),t}function Yo(r,e,t,o,n){Or.set(0,0,0);for(let a=0,i=r.length;a<i;a++){let c=e[a],h=r[a];c!==0&&($o.fromBufferAttribute(h,o),t?Or.addScaledVector($o,c):Or.addScaledVector($o.sub(n),c))}n.add(Or)}function _s(r,e,t){let o=r.elements,n=e.elements;for(let a=0,i=n.length;a<i;a++)o[a]+=n[a]*t}function Rs(r){let{index:e,attributes:t}=r;if(e)for(let o=0,n=e.count;o<n;o+=3){let a=e.getX(o),i=e.getX(o+2);e.setX(o,i),e.setX(o+2,a)}else for(let o in t){let n=t[o],a=n.itemSize;for(let i=0,c=n.count;i<c;i+=3)for(let h=0;h<a;h++){let p=n.getComponent(i,h),u=n.getComponent(i+2,h);n.setComponent(i,h,u),n.setComponent(i+2,h,p)}}return r}function Hi(r,e={},t=new Pe){e={applyWorldTransforms:!0,attributes:[],...e};let o=r.geometry,n=e.applyWorldTransforms,a=e.attributes.includes("normal"),i=e.attributes.includes("tangent"),c=o.attributes,h=t.attributes;for(let R in t.attributes)(!e.attributes.includes(R)||!(R in o.attributes))&&t.deleteAttribute(R);!t.index&&o.index&&(t.index=o.index.clone()),h.position||t.setAttribute("position",Ct(c.position)),a&&!h.normal&&c.normal&&t.setAttribute("normal",Ct(c.normal)),i&&!h.tangent&&c.tangent&&t.setAttribute("tangent",Ct(c.tangent)),pt(o.index,t.index),pt(c.position,h.position),a&&pt(c.normal,h.normal),i&&pt(c.tangent,h.tangent);let p=c.position,u=a?c.normal:null,l=i?c.tangent:null,s=o.morphAttributes.position,w=o.morphAttributes.normal,T=o.morphAttributes.tangent,C=o.morphTargetsRelative,m=r.morphTargetInfluences,_=new Ce;_.getNormalMatrix(r.matrixWorld),o.index&&t.index.array.set(o.index.array);for(let R=0,L=c.position.count;R<L;R++)kt.fromBufferAttribute(p,R),u&&Pt.fromBufferAttribute(u,R),l&&(Fi.fromBufferAttribute(l,R),Dt.fromBufferAttribute(l,R)),m&&(s&&Yo(s,m,C,R,kt),w&&Yo(w,m,C,R,Pt),T&&Yo(T,m,C,R,Dt)),r.isSkinnedMesh&&(r.applyBoneTransform(R,kt),u&&Di(r,R,Pt),l&&Di(r,R,Dt)),n&&kt.applyMatrix4(r.matrixWorld),h.position.setXYZ(R,kt.x,kt.y,kt.z),u&&(n&&Pt.applyNormalMatrix(_),h.normal.setXYZ(R,Pt.x,Pt.y,Pt.z)),l&&(n&&Dt.transformDirection(r.matrixWorld),h.tangent.setXYZW(R,Dt.x,Dt.y,Dt.z,Fi.w));for(let R in e.attributes){let L=e.attributes[R];L==="position"||L==="tangent"||L==="normal"||!(L in c)||(h[L]||t.setAttribute(L,Ct(c[L])),pt(c[L],h[L]),Lr(c[L],h[L]))}return r.matrixWorld.determinant()<0&&Rs(t),t}var Wr=class extends Pe{constructor(){super(),this.version=0,this.hash=null,this._diff=new zr}isCompatible(e,t){let o=e.geometry;for(let n=0;n<t.length;n++){let a=t[n],i=o.attributes[a],c=this.attributes[a];if(i&&!pt(i,c))return!1}return!0}updateFrom(e,t){let o=this._diff;return o.didChange(e)?(Hi(e,t,this),o.updateFrom(e),this.version++,this.hash=`${this.uuid}_${this.version}`,!0):!1}};var Ur=0,Xo=1,Ko=2;function Ms(r,e){for(let t=0,o=r.length;t<o;t++)r[t].traverseVisible(a=>{a.isMesh&&e(a)})}function Es(r){let e=[];for(let t=0,o=r.length;t<o;t++){let n=r[t];Array.isArray(n.material)?e.push(...n.material):e.push(n.material)}return e}function Is(r,e,t){if(r.length===0){e.setIndex(null);let o=e.attributes;for(let n in o)e.deleteAttribute(n);for(let n in t.attributes)e.setAttribute(t.attributes[n],new be(new Float32Array(0),4,!1))}else Ri(r,t,e);for(let o in e.attributes)e.attributes[o].needsUpdate=!0}var Gr=class{constructor(e){this.objects=null,this.useGroups=!0,this.applyWorldTransforms=!0,this.generateMissingAttributes=!0,this.overwriteIndex=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Map,this._geometryMergeSets=new WeakMap,this._mergeOrder=[],this._dummyMesh=null,this.setObjects(e||[])}_getDummyMesh(){if(!this._dummyMesh){let e=new sr,t=new Pe;t.setAttribute("position",new be(new Float32Array(9),3)),this._dummyMesh=new Rt(t,e)}return this._dummyMesh}_getMeshes(){let e=[];return Ms(this.objects,t=>{e.push(t)}),e.sort((t,o)=>t.uuid>o.uuid?1:t.uuid<o.uuid?-1:0),e.length===0&&e.push(this._getDummyMesh()),e}_updateIntermediateGeometries(){let{_intermediateGeometry:e}=this,t=this._getMeshes(),o=new Set(e.keys()),n={attributes:this.attributes,applyWorldTransforms:this.applyWorldTransforms};for(let a=0,i=t.length;a<i;a++){let c=t[a],h=c.uuid;o.delete(h);let p=e.get(h);(!p||!p.isCompatible(c,this.attributes))&&(p&&p.dispose(),p=new Wr,e.set(h,p)),p.updateFrom(c,n)&&this.generateMissingAttributes&&Ei(p,this.attributes)}o.forEach(a=>{e.delete(a)})}setObjects(e){Array.isArray(e)?this.objects=[...e]:this.objects=[e]}generate(e=new Pe){let{useGroups:t,overwriteIndex:o,_intermediateGeometry:n,_geometryMergeSets:a}=this,i=this._getMeshes(),c=[],h=[],p=a.get(e)||[];this._updateIntermediateGeometries();let u=!1;i.length!==p.length&&(u=!0);for(let s=0,w=i.length;s<w;s++){let T=i[s],C=n.get(T.uuid);h.push(C);let m=p[s];!m||m.uuid!==C.uuid?(c.push(!1),u=!0):m.version!==C.version?c.push(!1):c.push(!0)}Is(h,e,{useGroups:t,forceUpdate:u,skipAssigningAttributes:c,overwriteIndex:o}),u&&e.dispose(),a.set(e,h.map(s=>({version:s.version,uuid:s.uuid})));let l=Ur;return u?l=Ko:c.includes(!1)&&(l=Xo),{changeType:l,materials:Es(i),geometry:e}}};function Fs(r){let e=new Set;for(let t=0,o=r.length;t<o;t++){let n=r[t];for(let a in n){let i=n[a];i&&i.isTexture&&e.add(i)}}return Array.from(e)}function Cs(r){let e=[],t=new Set;for(let n=0,a=r.length;n<a;n++)r[n].traverse(i=>{i.visible&&(i.isRectAreaLight||i.isSpotLight||i.isPointLight||i.isDirectionalLight)&&(e.push(i),i.iesMap&&t.add(i.iesMap))});let o=Array.from(t).sort((n,a)=>n.uuid<a.uuid?1:n.uuid>a.uuid?-1:0);return{lights:e,iesTextures:o}}var Vr=class{get initialized(){return!!this.bvh}constructor(e){this.bvhOptions={},this.attributes=["position","normal","tangent","color","uv","uv2"],this.generateBVH=!0,this.bvh=null,this.geometry=new Pe,this.staticGeometryGenerator=new Gr(e),this._bvhWorker=null,this._pendingGenerate=null,this._buildAsync=!1,this._materialUuids=null}setObjects(e){this.staticGeometryGenerator.setObjects(e)}setBVHWorker(e){this._bvhWorker=e}async generateAsync(e=null){if(!this._bvhWorker)throw new Error('PathTracingSceneGenerator: "setBVHWorker" must be called before "generateAsync" can be called.');if(this.bvh instanceof Promise)return this._pendingGenerate||(this._pendingGenerate=new Promise(async()=>(await this.bvh,this._pendingGenerate=null,this.generateAsync(e)))),this._pendingGenerate;{this._buildAsync=!0;let t=this.generate(e);return this._buildAsync=!1,t.bvh=this.bvh=await t.bvh,t}}generate(e=null){let{staticGeometryGenerator:t,geometry:o,attributes:n}=this,a=t.objects;t.attributes=n,a.forEach(s=>{s.traverse(w=>{w.isSkinnedMesh&&w.skeleton&&w.skeleton.update()})});let i=t.generate(o),c=i.materials,h=i.changeType!==Ur||this._materialUuids===null||this._materialUuids.length!==c.length;if(!h){for(let s=0,w=c.length;s<w;s++)if(c[s].uuid!==this._materialUuids[s]){h=!0;break}}let p=Fs(c),{lights:u,iesTextures:l}=Cs(a);if(h&&(Mi(o,c,c),this._materialUuids=c.map(s=>s.uuid)),this.generateBVH){if(this.bvh instanceof Promise)throw new Error("PathTracingSceneGenerator: BVH is already building asynchronously.");if(i.changeType===Ko){let s={strategy:2,maxLeafTris:1,indirect:!0,onProgress:e,...this.bvhOptions};this._buildAsync?this.bvh=this._bvhWorker.generate(o,s):this.bvh=new Xt(o,s)}else i.changeType===Xo&&this.bvh.refit()}return{bvhChanged:i.changeType!==Ur,bvh:this.bvh,needsMaterialIndexUpdate:h,lights:u,iesTextures:l,geometry:o,materials:c,textures:p,objects:a}}};var ks=new ei(-1,1,1,-1,0,1),Qo=class extends Pe{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}},Ps=new Qo,ze=class{constructor(e){this._mesh=new Rt(Ps,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ks)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var gt=class extends qe{set needsUpdate(e){super.needsUpdate=!0,this.dispatchEvent({type:"recompilation"})}constructor(e){super(e);for(let t in this.uniforms)Object.defineProperty(this,t,{get(){return this.uniforms[t].value},set(o){this.uniforms[t].value=o}})}setDefine(e,t=void 0){if(t==null){if(e in this.defines)return delete this.defines[e],this.needsUpdate=!0,!0}else if(this.defines[e]!==t)return this.defines[e]=t,this.needsUpdate=!0,!0;return!1}};var qr=class extends gt{constructor(e){super({blending:We,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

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

				}`}),this.setValues(e)}};function jr(r=1){let e="uint";return r>1&&(e="uvec"+r),`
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
	`}function $r(r=1){let e="uint",t="float",o="",n=".r",a="1u";return r>1&&(e="uvec"+r,t="vec"+r,o=r+"",r===2?(n=".rg",a="uvec2( 1u, 2u )"):r===3?(n=".rgb",a="uvec3( 1u, 2u, 3u )"):(n="",a="uvec4( 1u, 2u, 3u, 4u )")),`

		${t} sobol${o}( int effect ) {

			uint seed = sobolGetSeed( sobolBounceIndex, uint( effect ) );
			uint index = sobolPathIndex;

			uint shuffle_seed = sobolHashCombine( seed, 0u );
			uint shuffled_index = nestedUniformScrambleBase2( sobolReverseBits( index ), shuffle_seed );
			${t} sobol_pt = sobolGetTexturePoint( shuffled_index )${n};
			${e} result = ${e}( sobol_pt * 16777216.0 );

			${e} seed2 = sobolHashCombine( seed, ${a} );
			result = nestedUniformScrambleBase2( result, seed2 );

			return SOBOL_FACTOR * ${t}( result >> 8 );

		}
	`}var Yr=`

	// Utils
	const float SOBOL_FACTOR = 1.0 / 16777216.0;
	const uint SOBOL_MAX_POINTS = 256u * 256u;

	${jr(1)}
	${jr(2)}
	${jr(3)}
	${jr(4)}

	uint sobolHash( uint x ) {

		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}

`,Bi=`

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

`,Li=`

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

	${$r(1)}
	${$r(2)}
	${$r(3)}
	${$r(4)}

`;var Zo=class extends gt{constructor(){super({blending:We,uniforms:{resolution:{value:new ce}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${Yr}
				${Bi}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}},Xr=class{generate(e,t=256){let o=new Xe(t,t,{type:pe,format:me,minFilter:ge,magFilter:ge,generateMipmaps:!1}),n=e.getRenderTarget();e.setRenderTarget(o);let a=new ze(new Zo);return a.material.resolution.set(t,t),a.render(e),e.setRenderTarget(n),a.dispose(),o}};var Kr=class extends $t{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}};var Qr=class{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof Kr?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}};function Zr(r){let e=new Uint16Array(r.length);for(let t=0,o=r.length;t<o;++t)e[t]=Ae.toHalfFloat(r[t]);return e}function zi(r,e,t=0,o=r.length){let n=t,a=t+o-1;for(;n<a;){let i=n+a>>1;r[i]<e?n=i+1:a=i}return n-t}function Ds(r,e,t){return .2126*r+.7152*e+.0722*t}function Hs(r,e=Ie){let t=r.clone();t.source=new Na({...t.image});let{width:o,height:n,data:a}=t.image,i=a;if(t.type!==e){e===Ie?i=new Uint16Array(a.length):i=new Float32Array(a.length);let c;a instanceof Int8Array||a instanceof Int16Array||a instanceof Int32Array?c=2**(8*a.BYTES_PER_ELEMENT-1)-1:c=2**(8*a.BYTES_PER_ELEMENT)-1;for(let h=0,p=a.length;h<p;h++){let u=a[h];t.type===Ie&&(u=Ae.fromHalfFloat(a[h])),t.type!==pe&&t.type!==Ie&&(u/=c),e===Ie&&(i[h]=Ae.toHalfFloat(u))}t.image.data=i,t.type=e}if(t.flipY){let c=i;i=i.slice();for(let h=0;h<n;h++)for(let p=0;p<o;p++){let u=n-h-1,l=4*(h*o+p),s=4*(u*o+p);i[s+0]=c[l+0],i[s+1]=c[l+1],i[s+2]=c[l+2],i[s+3]=c[l+3]}t.flipY=!1,t.image.data=i}return t}var Jr=class{constructor(){let e=new _e(Zr(new Float32Array([0,0,0,0])),1,1);e.type=Ie,e.format=me,e.minFilter=ye,e.magFilter=ye,e.wrapS=ke,e.wrapT=ke,e.generateMipmaps=!1,e.needsUpdate=!0;let t=new _e(Zr(new Float32Array([0,1])),1,2);t.type=Ie,t.format=Tt,t.minFilter=ye,t.magFilter=ye,t.generateMipmaps=!1,t.needsUpdate=!0;let o=new _e(Zr(new Float32Array([0,0,1,1])),2,2);o.type=Ie,o.format=Tt,o.minFilter=ye,o.magFilter=ye,o.generateMipmaps=!1,o.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=o,this.totalSum=0}getPixelWeight(e,t,o){return Ds(e,t,o)}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){let t=Hs(e);t.wrapS=ke,t.wrapT=Le;let{width:o,height:n,data:a}=t.image,i=new Float32Array(o*n),c=new Float32Array(o*n),h=new Float32Array(n),p=new Float32Array(n),u=0,l=0;for(let m=0;m<n;m++){let _=0;for(let R=0;R<o;R++){let L=m*o+R,P=Ae.fromHalfFloat(a[4*L+0]),Y=Ae.fromHalfFloat(a[4*L+1]),J=Ae.fromHalfFloat(a[4*L+2]),ne=this.getPixelWeight(P,Y,J,m,n);_+=ne,u+=ne,i[L]=ne,c[L]=_}if(_!==0)for(let R=m*o,L=m*o+o;R<L;R++)i[R]/=_,c[R]/=_;l+=_,h[m]=_,p[m]=l}if(l!==0)for(let m=0,_=h.length;m<_;m++)h[m]/=l,p[m]/=l;let s=new Uint16Array(n),w=new Uint16Array(o*n);for(let m=0;m<n;m++){let _=(m+1)/n,R=zi(p,_);s[m]=Ae.toHalfFloat((R+.5)/n)}for(let m=0;m<n;m++)for(let _=0;_<o;_++){let R=m*o+_,L=(_+1)/o,P=zi(c,L,m*o,o);w[R]=Ae.toHalfFloat((P+.5)/o)}this.dispose();let{marginalWeights:T,conditionalWeights:C}=this;T.image={width:n,height:1,data:s},T.needsUpdate=!0,C.image={width:o,height:n,data:w},C.needsUpdate=!0,this.totalSum=u,this.map=t,this.cdfMarginal=p,this.cdfConditional=c}};var Jo=6,Bs=11,Ls=0,zs=1,Os=2,Ns=3,Ws=4,Ke=new de,Ne=new de,Oi=new ve,Jt=new Oa,Ni=new de,et=new de,Gs=new de(0,1,0),eo=class{constructor(){let e=new _e(new Float32Array(4),1,1);e.format=me,e.type=pe,e.wrapS=Le,e.wrapT=Le,e.generateMipmaps=!1,e.minFilter=ge,e.magFilter=ge,this.tex=e,this.count=0}updateFrom(e,t=[]){let o=this.tex,n=Math.max(e.length*Jo,1),a=Math.ceil(Math.sqrt(n));o.image.width!==a&&(o.dispose(),o.image.data=new Float32Array(a*a*4),o.image.width=a,o.image.height=a);let i=o.image.data;for(let h=0,p=e.length;h<p;h++){let u=e[h],l=h*Jo*4,s=0;for(let T=0;T<Jo*4;T++)i[l+T]=0;u.getWorldPosition(Ne),i[l+s++]=Ne.x,i[l+s++]=Ne.y,i[l+s++]=Ne.z;let w=Ls;if(u.isRectAreaLight&&u.isCircular?w=zs:u.isSpotLight?w=Os:u.isDirectionalLight||u.isSunLight?w=Ns:u.isPointLight&&(w=Ws),i[l+s++]=w,i[l+s++]=u.color.r,i[l+s++]=u.color.g,i[l+s++]=u.color.b,i[l+s++]=u.intensity,u.getWorldQuaternion(Jt),u.isRectAreaLight)Ke.set(u.width,0,0).applyQuaternion(Jt),i[l+s++]=Ke.x,i[l+s++]=Ke.y,i[l+s++]=Ke.z,s++,Ne.set(0,u.height,0).applyQuaternion(Jt),i[l+s++]=Ne.x,i[l+s++]=Ne.y,i[l+s++]=Ne.z,i[l+s++]=Ke.cross(Ne).length()*(u.isCircular?Math.PI/4:1);else if(u.isSpotLight){let T=u.radius||0;Ni.setFromMatrixPosition(u.matrixWorld),et.setFromMatrixPosition(u.target.matrixWorld),Oi.lookAt(Ni,et,Gs),Jt.setFromRotationMatrix(Oi),Ke.set(1,0,0).applyQuaternion(Jt),i[l+s++]=Ke.x,i[l+s++]=Ke.y,i[l+s++]=Ke.z,s++,Ne.set(0,1,0).applyQuaternion(Jt),i[l+s++]=Ne.x,i[l+s++]=Ne.y,i[l+s++]=Ne.z,i[l+s++]=Math.PI*T*T,i[l+s++]=T,i[l+s++]=u.decay,i[l+s++]=u.distance,i[l+s++]=Math.cos(u.angle),i[l+s++]=Math.cos(u.angle*(1-u.penumbra)),i[l+s++]=u.iesMap?t.indexOf(u.iesMap):-1}else if(u.isPointLight){let T=Ke.setFromMatrixPosition(u.matrixWorld);i[l+s++]=T.x,i[l+s++]=T.y,i[l+s++]=T.z,s++,s+=4,s+=1,i[l+s++]=u.decay,i[l+s++]=u.distance}else if(u.isDirectionalLight){let T=Ke.setFromMatrixPosition(u.matrixWorld),C=Ne.setFromMatrixPosition(u.target.matrixWorld);et.subVectors(T,C).normalize(),i[l+s++]=et.x,i[l+s++]=et.y,i[l+s++]=et.z}else u.isSunLight&&(et.setFromMatrixPosition(u.matrixWorld).normalize(),i[l+s++]=et.x,i[l+s++]=et.y,i[l+s++]=et.z);i[l+Bs]=u.visibleToCameraRays?1:0}this.count=e.length;let c=Zt(i.buffer);return this.hash!==c?(this.hash=c,o.needsUpdate=!0,!0):!1}};function Wi(r,e,t,o,n){if(e>o)throw new Error;let a=r.length/e,i=r.constructor.BYTES_PER_ELEMENT*8,c=1;switch(r.constructor){case Uint8Array:case Uint16Array:case Uint32Array:c=2**i-1;break;case Int8Array:case Int16Array:case Int32Array:c=2**(i-1)-1;break}for(let h=0;h<a;h++){let p=4*h,u=e*h;for(let l=0;l<o;l++)t[n+p+l]=e>=l+1?r[u+l]/c:0}}var to=class extends Wa{constructor(){super(),this._textures=[],this.type=pe,this.format=me,this.internalFormat="RGBA32F"}updateAttribute(e,t){let o=this._textures[e];o.updateFrom(t);let n=o.image,a=this.image;if(n.width!==a.width||n.height!==a.height)throw new Error("FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.");let{width:i,height:c,data:h}=a,u=i*c*4*e,l=t.itemSize;l===3&&(l=4),Wi(o.image.data,l,h,4,u),this.dispose(),this.needsUpdate=!0}setAttributes(e){let t=e[0].count,o=e.length;for(let l=0,s=o;l<s;l++)if(e[l].count!==t)throw new Error("FloatAttributeTextureArray: All attributes must have the same item count.");let n=this._textures;for(;n.length<o;){let l=new Qt;n.push(l)}for(;n.length>o;)n.pop();for(let l=0,s=o;l<s;l++)n[l].updateFrom(e[l]);let i=n[0].image,c=this.image;(i.width!==c.width||i.height!==c.height||i.depth!==o)&&(c.width=i.width,c.height=i.height,c.depth=o,c.data=new Float32Array(c.width*c.height*c.depth*4));let{data:h,width:p,height:u}=c;for(let l=0,s=o;l<s;l++){let w=n[l],C=p*u*4*l,m=e[l].itemSize;m===3&&(m=4),Wi(w.image.data,m,h,4,C)}this.dispose(),this.needsUpdate=!0}};var ro=class extends to{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,o,n){this.setAttributes([e,t,o,n])}};function ea(r,e){return r.uuid<e.uuid?1:r.uuid>e.uuid?-1:0}function oo(r){return`${r.source.uuid}:${r.colorSpace}`}function Us(r){let e=new Set,t=[];for(let o=0,n=r.length;o<n;o++){let a=r[o],i=oo(a);e.has(i)||(e.add(i),t.push(a))}return t}function Gi(r){let e=r.map(o=>o.iesMap||null).filter(o=>o),t=new Set(e);return Array.from(t).sort(ea)}function Ui(r){let e=new Set;for(let o=0,n=r.length;o<n;o++){let a=r[o];for(let i in a){let c=a[i];c&&c.isTexture&&e.add(c)}}let t=Array.from(e);return Us(t).sort(ea)}function Vi(r){let e=[];return r.traverseVisible(t=>{(t.isRectAreaLight||t.isSpotLight||t.isPointLight||t.isDirectionalLight||t.isSunLight)&&e.push(t)}),e.sort(ea)}var io=47,qi=io*4,ta=class{constructor(){this._features={}}isUsed(e){return e in this._features}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}},ao=class extends _e{constructor(){super(new Float32Array(4),1,1),this.format=me,this.type=pe,this.wrapS=Le,this.wrapT=Le,this.minFilter=ge,this.magFilter=ge,this.generateMipmaps=!1,this.features=new ta}updateFrom(e,t){function o(T,C,m=-1){if(C in T&&T[C]){let _=oo(T[C]);return l[_]}else return m}function n(T,C,m){return C in T?T[C]:m}function a(T,C,m,_){let R=T[C]&&T[C].isTexture?T[C]:null;if(R){R.matrixAutoUpdate&&R.updateMatrix();let L=R.matrix.elements,P=0;m[_+P++]=L[0],m[_+P++]=L[3],m[_+P++]=L[6],P++,m[_+P++]=L[1],m[_+P++]=L[4],m[_+P++]=L[7],P++}return 8}let i=0,c=e.length*io,h=Math.ceil(Math.sqrt(c))||1,{image:p,features:u}=this,l={};for(let T=0,C=t.length;T<C;T++)l[oo(t[T])]=T;p.width!==h&&(this.dispose(),p.data=new Float32Array(h*h*4),p.width=h,p.height=h);let s=p.data;u.reset();for(let T=0,C=e.length;T<C;T++){let m=e[T];if(m.isFogVolumeMaterial){u.setUsed("FOG");for(let L=0;L<qi;L++)s[i+L]=0;s[i+0+0]=m.color.r,s[i+0+1]=m.color.g,s[i+0+2]=m.color.b,s[i+8+3]=n(m,"emissiveIntensity",0),s[i+12+0]=m.emissive.r,s[i+12+1]=m.emissive.g,s[i+12+2]=m.emissive.b,s[i+52+1]=m.density,s[i+52+3]=0,s[i+56+2]=4,i+=qi;continue}s[i++]=m.color.r,s[i++]=m.color.g,s[i++]=m.color.b,s[i++]=o(m,"map"),s[i++]=n(m,"metalness",0),s[i++]=o(m,"metalnessMap"),s[i++]=n(m,"roughness",0),s[i++]=o(m,"roughnessMap"),s[i++]=n(m,"ior",1.5),s[i++]=n(m,"transmission",0),s[i++]=o(m,"transmissionMap"),s[i++]=n(m,"emissiveIntensity",0),"emissive"in m?(s[i++]=m.emissive.r,s[i++]=m.emissive.g,s[i++]=m.emissive.b):(s[i++]=0,s[i++]=0,s[i++]=0),s[i++]=o(m,"emissiveMap"),s[i++]=o(m,"normalMap"),"normalScale"in m?(s[i++]=m.normalScale.x,s[i++]=m.normalScale.y):(s[i++]=1,s[i++]=1),s[i++]=n(m,"clearcoat",0),s[i++]=o(m,"clearcoatMap"),s[i++]=n(m,"clearcoatRoughness",0),s[i++]=o(m,"clearcoatRoughnessMap"),s[i++]=o(m,"clearcoatNormalMap"),"clearcoatNormalScale"in m?(s[i++]=m.clearcoatNormalScale.x,s[i++]=m.clearcoatNormalScale.y):(s[i++]=1,s[i++]=1),i++,s[i++]=n(m,"sheen",0),"sheenColor"in m?(s[i++]=m.sheenColor.r,s[i++]=m.sheenColor.g,s[i++]=m.sheenColor.b):(s[i++]=0,s[i++]=0,s[i++]=0),s[i++]=o(m,"sheenColorMap"),s[i++]=n(m,"sheenRoughness",0),s[i++]=o(m,"sheenRoughnessMap"),s[i++]=o(m,"iridescenceMap"),s[i++]=o(m,"iridescenceThicknessMap"),s[i++]=n(m,"iridescence",0),s[i++]=n(m,"iridescenceIOR",1.3);let _=n(m,"iridescenceThicknessRange",[100,400]);s[i++]=_[0],s[i++]=_[1],"specularColor"in m?(s[i++]=m.specularColor.r,s[i++]=m.specularColor.g,s[i++]=m.specularColor.b):(s[i++]=1,s[i++]=1,s[i++]=1),s[i++]=o(m,"specularColorMap"),s[i++]=n(m,"specularIntensity",1),s[i++]=o(m,"specularIntensityMap");let R=n(m,"thickness",0)===0&&n(m,"attenuationDistance",1/0)===1/0;if(s[i++]=Number(R),i++,"attenuationColor"in m?(s[i++]=m.attenuationColor.r,s[i++]=m.attenuationColor.g,s[i++]=m.attenuationColor.b):(s[i++]=1,s[i++]=1,s[i++]=1),s[i++]=n(m,"attenuationDistance",1/0),s[i++]=o(m,"alphaMap"),s[i++]=m.opacity,s[i++]=m.alphaTest,!R&&m.transmission>0)s[i++]=0;else switch(m.side){case Fa:s[i++]=1;break;case Ca:s[i++]=-1;break;case Je:s[i++]=0;break}s[i++]=Number(n(m,"matte",!1)),s[i++]=Number(n(m,"castShadow",!0)),s[i++]=Number(m.vertexColors)|Number(m.flatShading)<<1,s[i++]=Number(m.transparent),i+=a(m,"map",s,i),i+=a(m,"metalnessMap",s,i),i+=a(m,"roughnessMap",s,i),i+=a(m,"transmissionMap",s,i),i+=a(m,"emissiveMap",s,i),i+=a(m,"normalMap",s,i),i+=a(m,"clearcoatMap",s,i),i+=a(m,"clearcoatNormalMap",s,i),i+=a(m,"clearcoatRoughnessMap",s,i),i+=a(m,"sheenColorMap",s,i),i+=a(m,"sheenRoughnessMap",s,i),i+=a(m,"iridescenceMap",s,i),i+=a(m,"iridescenceThicknessMap",s,i),i+=a(m,"specularColorMap",s,i),i+=a(m,"specularIntensityMap",s,i),i+=a(m,"alphaMap",s,i)}let w=Zt(s.buffer);return this.hash!==w?(this.hash=w,this.needsUpdate=!0,!0):!1}};var ji=new He;function Vs(r){return r?`${r.uuid}:${r.version}`:null}function qs(r,e){for(let t in e)t in r&&(r[t]=e[t])}var Ht=class extends Ga{constructor(e,t,o){let n={format:me,type:bt,minFilter:ye,magFilter:ye,wrapS:ke,wrapT:ke,generateMipmaps:!1,...o};super(e,t,1,n),qs(this.texture,n),this.texture.setTextures=(...i)=>{this.setTextures(...i)},this.hashes=[null];let a=new ze(new ra);this.fsQuad=a}setTextures(e,t,o=this.width,n=this.height){let a=e.getRenderTarget(),i=e.toneMapping,c=e.getClearAlpha();e.getClearColor(ji);let h=t.length||1;(o!==this.width||n!==this.height||this.depth!==h)&&(this.setSize(o,n,h),this.hashes=new Array(h).fill(null)),e.setClearColor(0,0),e.toneMapping=Pa;let p=this.fsQuad,u=this.hashes,l=!1;for(let s=0,w=h;s<w;s++){let T=t[s],C=Vs(T);T&&(u[s]!==C||T.isWebGLRenderTarget)&&(T.matrixAutoUpdate=!1,T.matrix.identity(),p.material.map=T,e.setRenderTarget(this,s),p.render(e),T.updateMatrix(),T.matrixAutoUpdate=!0,u[s]=C,l=!0)}return p.material.map=null,e.setClearColor(ji,c),e.setRenderTarget(a),e.toneMapping=i,l}dispose(){super.dispose(),this.fsQuad.dispose()}},ra=class extends qe{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}constructor(){super({uniforms:{map:{value:null}},vertexShader:`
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
			`})}};function js(r,e=Math.random()){for(let t=r.length-1;t>0;t--){let o=Math.floor(e()*(t+1)),n=r[t];r[t]=r[o],r[o]=n}return r}var no=class{constructor(e,t,o=Math.random){let n=e**t,a=new Uint16Array(n),i=n;for(let c=0;c<n;c++)a[c]=c;this.samples=new Float32Array(t),this.strataCount=e,this.reset=function(){for(let c=0;c<n;c++)a[c]=c;i=0},this.reshuffle=function(){i=0},this.next=function(){let{samples:c}=this;i>=a.length&&(js(a,o),this.reshuffle());let h=a[i++];for(let p=0;p<t;p++)c[p]=(h%e+o())/e,h=Math.floor(h/e);return c}}};var so=class{constructor(e,t,o=Math.random){let n=0;for(let h of t)n+=h;let a=new Float32Array(n),i=[],c=0;for(let h of t){let p=new no(e,h,o);p.samples=new Float32Array(a.buffer,c,p.samples.length),c+=p.samples.length*4,i.push(p)}this.samples=a,this.strataCount=e,this.next=function(){for(let h of i)h.next();return a},this.reshuffle=function(){for(let h of i)h.reshuffle()},this.reset=function(){for(let h of i)h.reset()}}};var oa=class{constructor(e=0){this.m=2147483648,this.a=1103515245,this.c=12345,this.seed=e}nextInt(){return this.seed=(this.a*this.seed+this.c)%this.m,this.seed}nextFloat(){return this.nextInt()/(this.m-1)}},lo=class extends _e{constructor(e=1,t=1,o=8){super(new Float32Array(1),1,1,me,pe),this.minFilter=ge,this.magFilter=ge,this.strata=o,this.sampler=null,this.generator=new oa,this.stableNoise=!1,this.random=()=>this.stableNoise?this.generator.nextFloat():Math.random(),this.init(e,t,o)}init(e=this.image.height,t=this.image.width,o=this.strata){let{image:n}=this;if(n.width===t&&n.height===e&&this.sampler!==null)return;let a=new Array(e*t).fill(4),i=new so(o,a,this.random);n.width=t,n.height=e,n.data=i.samples,this.sampler=i,this.dispose(),this.next()}next(){this.sampler.next(),this.needsUpdate=!0}reset(){this.sampler.reset(),this.generator.seed=0}};function $i(r,e=Math.random){for(let t=r.length-1;t>0;t--){let o=~~((e()-1e-6)*t),n=r[t];r[t]=r[o],r[o]=n}}function Yi(r,e){r.fill(0);for(let t=0;t<e;t++)r[t]=1}var ur=class{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){let{score:e,binaryPattern:t}=this,o=1/0,n=-1;for(let a=0,i=t.length;a<i;a++){if(t[a]!==0)continue;let c=e[a];c<o&&(o=c,n=a)}return n}findCluster(){let{score:e,binaryPattern:t}=this,o=-1/0,n=-1;for(let a=0,i=t.length;a<i;a++){if(t[a]!==1)continue;let c=e[a];c>o&&(o=c,n=a)}return n}setSigma(e){if(e===this.sigma)return;let t=~~(Math.sqrt(20*e**2)+1),o=2*t+1,n=new Float32Array(o*o),a=e*e;for(let i=-t;i<=t;i++)for(let c=-t;c<=t;c++){let h=(t+c)*o+i+t,p=i*i+c*c;n[h]=Math.E**(-p/(2*a))}this.lookupTable=n,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){let{binaryPattern:e,score:t,size:o}=this;t.fill(0);for(let n=0,a=e.length;n<a;n++)if(e[n]===0){let i=~~(n/o),c=n-i*o;this.updateScore(c,i,1),e[n]=1}else e[n]=0}updateScore(e,t,o){let{size:n,score:a,lookupTable:i}=this,c=this.radius,h=2*c+1;for(let p=-c;p<=c;p++)for(let u=-c;u<=c;u++){let l=(c+u)*h+p+c,s=i[l],w=e+p;w=w<0?n+w:w%n;let T=t+u;T=T<0?n+T:T%n;let C=T*n+w;a[C]+=o*s}}addPointIndex(e){this.binaryPattern[e]=1;let t=this.size,o=~~(e/t),n=e-o*t;this.updateScore(n,o,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;let t=this.size,o=~~(e/t),n=e-o*t;this.updateScore(n,o,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}};var co=class{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new ur(1),this.savedSamples=new ur(1)}generate(){let{samples:e,savedSamples:t,sigma:o,majorityPointsRatio:n,size:a}=this;e.resize(a),e.setSigma(o);let i=Math.floor(a*a*n),c=e.binaryPattern;Yi(c,i),$i(c,this.random);for(let l=0,s=c.length;l<s;l++)c[l]===1&&e.addPointIndex(l);for(;;){let l=e.findCluster();e.removePointIndex(l);let s=e.findVoid();if(l===s){e.addPointIndex(l);break}e.addPointIndex(s)}let h=new Uint32Array(a*a);t.copy(e);let p;for(p=e.count-1;p>=0;){let l=e.findCluster();e.removePointIndex(l),h[l]=p,p--}let u=a*a;for(p=t.count;p<u/2;){let l=t.findVoid();t.addPointIndex(l),h[l]=p,p++}for(t.invert();p<u;){let l=t.findCluster();t.removePointIndex(l),h[l]=p,p++}return{data:h,maxValue:u}}};function $s(r){return r>=3?4:r}function Ys(r){switch(r){case 1:return Tt;case 2:return Sr;default:return me}}var uo=class extends _e{constructor(e=64,t=1){super(new Float32Array(4),1,1,me,pe),this.minFilter=ge,this.magFilter=ge,this.size=e,this.channels=t,this.update()}update(){let e=this.channels,t=this.size,o=new co;o.channels=e,o.size=t;let n=$s(e),a=Ys(n);(this.image.width!==t||a!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*n),this.format=a,this.dispose());let i=this.image.data;for(let c=0,h=e;c<h;c++){let p=o.generate(),u=p.data,l=p.maxValue;for(let s=0,w=u.length;s<w;s++){let T=u[s]/l;i[s*n+c]=T}}this.needsUpdate=!0}};var Xi=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

`;var Ki=`

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSum;

	};

`;var Qi=`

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

`;var Zi=`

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

`;var Ji=`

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

`;var en=`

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
`;var tn=`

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

`;var rn=`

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


`;var on=`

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

`;var an=`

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

`;var nn=`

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

`;var sn=`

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

`;var fo=`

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
`;var aa=`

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
`;var ln=`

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

`;var cn=`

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

`;var un=`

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

`;var fn=`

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

`;var hn=`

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

`;var dn=`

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

`;var mn=`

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

`;var pn=`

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

`;var gn=`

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

`;var vn=`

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

`;var xn=`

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
`;var yn=`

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

`;var bn=`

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

`;var ho=class extends gt{onBeforeRender(){this.setDefine("FEATURE_DOF",this.physicalCamera.bokehSize===0?0:1),this.setDefine("FEATURE_BACKGROUND_MAP",this.backgroundMap?1:0),this.setDefine("FEATURE_FOG",this.materials.features.isUsed("FOG")?1:0)}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,FEATURE_FOG:1,RANDOM_TYPE:2,CAMERA_TYPE:0,DEBUG_MODE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3,MATERIAL_PIXELS:io},uniforms:{resolution:{value:new ce},opacity:{value:1},bounces:{value:10},transmissiveBounces:{value:10},filterGlossyFactor:{value:0},physicalCamera:{value:new Qr},cameraWorldMatrix:{value:new ve},invProjectionMatrix:{value:new ve},bvh:{value:new Br},attributesArray:{value:new ro},materialIndexAttribute:{value:new Kt},materials:{value:new ao},textures:{value:new Ht().texture},lights:{value:new eo},iesProfiles:{value:new Ht(360,180,{type:Ie,wrapS:Le,wrapT:Le}).texture},environmentIntensity:{value:1},environmentRotation:{value:new ve},envMapInfo:{value:new Jr},backgroundBlur:{value:0},backgroundMap:{value:null},backgroundAlpha:{value:1},backgroundIntensity:{value:1},backgroundRotation:{value:new ve},seed:{value:0},sobolTexture:{value:null},stratifiedTexture:{value:new lo},stratifiedOffsetTexture:{value:new uo(64,1)}},vertexShader:`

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
				${Ft.common_functions}
				${Ft.bvh_struct_definitions}
				${Ft.bvh_ray_functions}

				// uniform structs
				${Xi}
				${Qi}
				${Ki}
				${Zi}
				${Ji}

				// random
				#if RANDOM_TYPE == 2 	// Stratified List

					${ln}

				#elif RANDOM_TYPE == 1 	// Sobol

					${aa}
					${Yr}
					${Li}

					#define rand(v) sobol(v)
					#define rand2(v) sobol2(v)
					#define rand3(v) sobol3(v)
					#define rand4(v) sobol4(v)

				#else 					// PCG

				${aa}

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
				${sn}
				${on}
				${fo}
				${an}
				${nn}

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
				${rn}
				${en}
				${tn}

				${mn}
				${fn}
				${dn}
				${hn}
				${un}
				${cn}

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

				${yn}
				${gn}
				${bn}
				${pn}
				${vn}
				${xn}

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

			`}),this.setValues(e)}};function*Ks(){let{_renderer:r,_fsQuad:e,_blendQuad:t,_primaryTarget:o,_blendTargets:n,_sobolTarget:a,_subframe:i,alpha:c,material:h}=this,p=new dt,u=new dt,l=t.material,[s,w]=n;for(;;){c?(l.opacity=this._opacityFactor/(this.samples+1),h.blending=We,h.opacity=1):(h.opacity=this._opacityFactor/(this.samples+1),h.blending=wr);let[T,C,m,_]=i,R=o.width,L=o.height;h.resolution.set(R*m,L*_),h.sobolTexture=a.texture,h.stratifiedTexture.init(20,h.bounces+h.transmissiveBounces+5),h.stratifiedTexture.next(),h.seed++;let P=this.tiles.x||1,Y=this.tiles.y||1,J=P*Y,ne=Math.ceil(R*m),V=Math.ceil(L*_),ae=Math.floor(T*R),se=Math.floor(C*L),F=Math.ceil(ne/P),te=Math.ceil(V/Y);for(let W=0;W<Y;W++)for(let j=0;j<P;j++){let oe=r.getRenderTarget(),k=r.autoClear,D=r.getScissorTest();r.getScissor(p),r.getViewport(u);let z=j,A=W;if(!this.stableTiles){let K=this._currentTile%(P*Y);z=K%P,A=~~(K/P),this._currentTile=K+1}let Q=Y-A-1;o.scissor.set(ae+z*F,se+Q*te,Math.min(F,ne-z*F),Math.min(te,V-Q*te)),o.viewport.set(ae,se,ne,V),r.setRenderTarget(o),r.setScissorTest(!0),r.autoClear=!1,e.render(r),r.setViewport(u),r.setScissor(p),r.setScissorTest(D),r.setRenderTarget(oe),r.autoClear=k,c&&(l.target1=s.texture,l.target2=o.texture,r.setRenderTarget(w),t.render(r),r.setRenderTarget(oe)),this.samples+=1/J,j===P-1&&W===Y-1&&(this.samples=Math.round(this.samples)),yield}[s,w]=[w,s]}}var wn=new He,fr=class{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material.removeEventListener("recompilation",this._compileFunction),e.addEventListener("recompilation",this._compileFunction),this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get isCompiling(){return!!this._compilePromise}constructor(e){this.camera=null,this.tiles=new ce(3,3),this.stableNoise=!1,this.stableTiles=!0,this.samples=0,this._subframe=new dt(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new ze(new ho),this._blendQuad=new ze(new qr),this._task=null,this._currentTile=0,this._compilePromise=null,this._sobolTarget=new Xr().generate(e),this._primaryTarget=new Xe(1,1,{format:me,type:pe,magFilter:ge,minFilter:ge}),this._blendTargets=[new Xe(1,1,{format:me,type:pe,magFilter:ge,minFilter:ge}),new Xe(1,1,{format:me,type:pe,magFilter:ge,minFilter:ge})],this._compileFunction=()=>{let t=this.compileMaterial(this._fsQuad._mesh);t.then(()=>{this._compilePromise===t&&(this._compilePromise=null)}),this._compilePromise=t},this.material.addEventListener("recompilation",this._compileFunction)}compileMaterial(){return this._renderer.compileAsync(this._fsQuad._mesh)}setCamera(e){let{material:t}=this;t.cameraWorldMatrix.copy(e.matrixWorld),t.invProjectionMatrix.copy(e.projectionMatrixInverse),t.physicalCamera.updateFrom(e);let o=0;e.projectionMatrix.elements[15]>0&&(o=1),e.isEquirectCamera&&(o=2),t.setDefine("CAMERA_TYPE",o),this.camera=e}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),!(this._primaryTarget.width===e&&this._primaryTarget.height===t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}getSize(e){e.x=this._primaryTarget.width,e.y=this._primaryTarget.height}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){let{_renderer:e,_primaryTarget:t,_blendTargets:o}=this,n=e.getRenderTarget(),a=e.getClearAlpha();e.getClearColor(wn),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(o[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(o[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(wn,a),e.setRenderTarget(n),this.samples=0,this._task=null,this.material.stratifiedTexture.stableNoise=this.stableNoise,this.stableNoise&&(this.material.seed=0,this.material.stratifiedTexture.reset())}update(){this.material.onBeforeRender(),!this.isCompiling&&(this._task||(this._task=Ks.call(this)),this._task.next())}};var Bt=new ce,Tn=new ce,mo=new ri,po=new He,go=class extends _e{constructor(e=512,t=512){super(new Uint16Array(e*t*4),e,t,me,Ie,qt,ke,Le,ye,ye),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;let{data:e,width:t,height:o}=this.image;for(let n=0;n<t;n++)for(let a=0;a<o;a++){Tn.set(t,o),Bt.set(n/t,a/o),Bt.x-=.5,Bt.y=1-Bt.y,mo.theta=Bt.x*2*Math.PI,mo.phi=Bt.y*Math.PI,mo.radius=1,this.generationCallback(mo,Bt,Tn,po);let c=4*(a*t+n);e[c+0]=Ae.toHalfFloat(po.r),e[c+1]=Ae.toHalfFloat(po.g),e[c+2]=Ae.toHalfFloat(po.b),e[c+3]=Ae.toHalfFloat(1)}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}};var Sn=new de,vo=class extends go{constructor(e=512){super(e,e),this.topColor=new He().set(16777215),this.bottomColor=new He().set(0),this.exponent=2,this.generationCallback=(t,o,n,a)=>{Sn.setFromSpherical(t);let i=Sn.y*.5+.5;a.lerpColors(this.bottomColor,this.topColor,i**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}};var xo=class extends qe{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}constructor(e){super({uniforms:{map:{value:null},opacity:{value:1}},vertexShader:`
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
			`}),this.setValues(e)}};var ia=class extends qe{constructor(){super({uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:`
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

				${fo}

				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					rayDirection.x *= flipEnvMap;
					gl_FragColor = textureCube( envMap, rayDirection );

				}`}),this.depthWrite=!1,this.depthTest=!1}},hr=class{constructor(e){this._renderer=e,this._quad=new ze(new ia)}generate(e,t=null,o=null){if(!e.isCubeTexture)throw new Error("CubeToEquirectMaterial: Source can only be cube textures.");let n=e.images[0],a=this._renderer,i=this._quad;t===null&&(t=4*n.height),o===null&&(o=2*n.height);let c=new Xe(t,o,{type:pe,colorSpace:n.colorSpace}),h=n.height,p=Math.log2(h)-2,u=1/h,l=1/(3*Math.max(Math.pow(2,p),112));i.material.defines.CUBEUV_MAX_MIP=`${p}.0`,i.material.defines.CUBEUV_TEXEL_WIDTH=l,i.material.defines.CUBEUV_TEXEL_HEIGHT=u,i.material.uniforms.envMap.value=e,i.material.uniforms.flipEnvMap.value=e.isRenderTargetTexture?1:-1,i.material.needsUpdate=!0;let s=a.getRenderTarget(),w=a.autoClear;a.autoClear=!0,a.setRenderTarget(c),i.render(a),a.setRenderTarget(s),a.autoClear=w;let T=new Uint16Array(t*o*4),C=new Float32Array(t*o*4);a.readRenderTargetPixels(c,0,0,t,o,C),c.dispose();for(let _=0,R=C.length;_<R;_++)T[_]=Ae.toHalfFloat(C[_]);let m=new _e(T,t,o,me,Ie);return m.minFilter=Ha,m.magFilter=ye,m.wrapS=ke,m.wrapT=ke,m.mapping=qt,m.needsUpdate=!0,m}dispose(){this._quad.dispose()}};function Qs(r){return r.extensions.get("EXT_float_blend")}var er=new ce,yo=class{get multipleImportanceSampling(){return!!this._pathTracer.material.defines.FEATURE_MIS}set multipleImportanceSampling(e){this._pathTracer.material.setDefine("FEATURE_MIS",e?1:0)}get transmissiveBounces(){return this._pathTracer.material.transmissiveBounces}set transmissiveBounces(e){this._pathTracer.material.transmissiveBounces=e}get bounces(){return this._pathTracer.material.bounces}set bounces(e){this._pathTracer.material.bounces=e}get filterGlossyFactor(){return this._pathTracer.material.filterGlossyFactor}set filterGlossyFactor(e){this._pathTracer.material.filterGlossyFactor=e}get samples(){return this._pathTracer.samples}get target(){return this._pathTracer.target}get tiles(){return this._pathTracer.tiles}get stableNoise(){return this._pathTracer.stableNoise}set stableNoise(e){this._pathTracer.stableNoise=e}get isCompiling(){return!!this._pathTracer.isCompiling}constructor(e){console.warn('WebGLPathTracer: This class has been deprecated and will be removed in a future release. Use "WebGPUPathTracer" instead.'),this._renderer=e,this._generator=new Vr,this._pathTracer=new fr(e),this._queueReset=!1,this._clock=new ti,this._compilePromise=null,this._lowResPathTracer=new fr(e),this._lowResPathTracer.tiles.set(1,1),this._quad=new ze(new xo({map:null,transparent:!0,blending:We,premultipliedAlpha:e.getContextAttributes().premultipliedAlpha})),this._materials=null,this._previousEnvironment=null,this._previousBackground=null,this._internalBackground=null,this.renderDelay=100,this.minSamples=5,this.fadeDuration=500,this.enablePathTracing=!0,this.pausePathTracing=!1,this.dynamicLowRes=!1,this.lowResScale=.25,this.renderScale=1,this.synchronizeRenderSize=!0,this.rasterizeScene=!0,this.renderToCanvas=!0,this.textureSize=new ce(1024,1024),this.rasterizeSceneCallback=(t,o)=>{this._renderer.render(t,o)},this.renderToCanvasCallback=(t,o,n)=>{let a=o.autoClear;o.autoClear=!1,n.render(o),o.autoClear=a},this.setScene(new nr,new $t)}setBVHWorker(e){this._generator.setBVHWorker(e)}setScene(e,t,o={}){e.updateMatrixWorld(!0),t.updateMatrixWorld();let n=this._generator;if(n.setObjects(e),this._buildAsync)return n.generateAsync(o.onProgress).then(a=>this._updateFromResults(e,t,a));{let a=n.generate();return this._updateFromResults(e,t,a)}}setSceneAsync(...e){this._buildAsync=!0;let t=this.setScene(...e);return this._buildAsync=!1,t}setCamera(e){this.camera=e,this.updateCamera()}updateCamera(){let e=this.camera;e.updateMatrixWorld(),this._pathTracer.setCamera(e),this._lowResPathTracer.setCamera(e),this.reset()}updateMaterials(){let e=this._pathTracer.material,t=this._renderer,o=this._materials,n=this.textureSize,a=Ui(o);e.textures.setTextures(t,a,n.x,n.y),e.materials.updateFrom(o,a),this.reset()}updateLights(){let e=this.scene,t=this._renderer,o=this._pathTracer.material,n=Vi(e),a=Gi(n);o.lights.updateFrom(n,a),o.iesProfiles.setTextures(t,a),this.reset()}updateEnvironment(){let e=this.scene,t=this._pathTracer.material;if(this._internalBackground&&(this._internalBackground.dispose(),this._internalBackground=null),t.backgroundBlur=e.backgroundBlurriness,t.backgroundIntensity=e.backgroundIntensity??1,t.backgroundRotation.makeRotationFromEuler(e.backgroundRotation).invert(),e.background===null)t.backgroundMap=null,t.backgroundAlpha=0;else if(e.background.isColor){this._colorBackground=this._colorBackground||new vo(16);let o=this._colorBackground;o.topColor.equals(e.background)||(o.topColor.set(e.background),o.bottomColor.set(e.background),o.update()),t.backgroundMap=o,t.backgroundAlpha=1}else if(e.background.isCubeTexture){if(e.background!==this._previousBackground){let o=new hr(this._renderer).generate(e.background);this._internalBackground=o,t.backgroundMap=o,t.backgroundAlpha=1}}else t.backgroundMap=e.background,t.backgroundAlpha=1;if(t.environmentIntensity=e.environment!==null?e.environmentIntensity??1:0,t.environmentRotation.makeRotationFromEuler(e.environmentRotation).invert(),this._previousEnvironment!==e.environment&&e.environment!==null)if(e.environment.isCubeTexture){let o=new hr(this._renderer).generate(e.environment);t.envMapInfo.updateFrom(o)}else t.envMapInfo.updateFrom(e.environment);this._previousEnvironment=e.environment,this._previousBackground=e.background,this.reset()}_updateFromResults(e,t,o){let{materials:n,geometry:a,bvh:i,bvhChanged:c,needsMaterialIndexUpdate:h}=o;this._materials=n;let u=this._pathTracer.material;return c&&(u.bvh.updateFrom(i),u.attributesArray.updateFrom(a.attributes.normal,a.attributes.tangent,a.attributes.uv,a.attributes.color)),h&&u.materialIndexAttribute.updateFrom(a.attributes.materialIndex),this._previousScene=e,this.scene=e,this.camera=t,this.updateCamera(),this.updateMaterials(),this.updateEnvironment(),this.updateLights(),o}renderSample(){let e=this._lowResPathTracer,t=this._pathTracer,o=this._renderer,n=this._clock,a=this._quad;this._updateScale(),this._queueReset&&(t.reset(),e.reset(),this._queueReset=!1,a.material.opacity=0,n.start());let i=n.getDelta()*1e3,c=n.getElapsedTime()*1e3;if(!this.pausePathTracing&&this.enablePathTracing&&this.renderDelay<=c&&!this.isCompiling&&t.update(),t.alpha=t.material.backgroundAlpha!==1||!Qs(o),e.alpha=t.alpha,this.renderToCanvas){let h=this._renderer,p=this.minSamples;if(c>=this.renderDelay&&this.samples>=this.minSamples&&(this.fadeDuration!==0?a.material.opacity=Math.min(a.material.opacity+i/this.fadeDuration,1):a.material.opacity=1),!this.enablePathTracing||this.samples<p||a.material.opacity<1){if(this.dynamicLowRes&&!this.isCompiling){e.samples<1&&(e.material=t.material,e.update());let u=a.material.opacity;a.material.opacity=1-a.material.opacity,a.material.map=e.target.texture,a.render(h),a.material.opacity=u}(!this.dynamicLowRes&&this.rasterizeScene||this.dynamicLowRes&&this.isCompiling)&&this.rasterizeSceneCallback(this.scene,this.camera)}this.enablePathTracing&&a.material.opacity>0&&(a.material.opacity<1&&(a.material.blending=this.dynamicLowRes?ka:wr),a.material.map=t.target.texture,this.renderToCanvasCallback(t.target,h,a),a.material.blending=We)}}reset(){this._queueReset=!0,this._pathTracer.samples=0}dispose(){this._quad.dispose(),this._quad.material.dispose(),this._pathTracer.dispose()}_updateScale(){if(this.synchronizeRenderSize){this._renderer.getDrawingBufferSize(er);let e=Math.floor(this.renderScale*er.x),t=Math.floor(this.renderScale*er.y);if(this._pathTracer.getSize(er),er.x!==e||er.y!==t){let o=this.lowResScale;this._pathTracer.setSize(e,t),this._lowResPathTracer.setSize(Math.floor(e*o),Math.floor(t*o))}}}getRenderTime(){return this._clock.getElapsedTime()*1e3}};var bo=class{constructor(e){this.name="WorkerBase",this.running=!1,this.worker=e,this.worker.onerror=t=>{throw t.message?new Error(`${this.name}: Could not create Web Worker with error "${t.message}"`):new Error(`${this.name}: Could not create Web Worker.`)}}runTask(){}generate(...e){if(this.running)throw new Error("GenerateMeshBVHWorker: Already running job.");if(this.worker===null)throw new Error("GenerateMeshBVHWorker: Worker has been disposed.");this.running=!0;let t=this.runTask(this.worker,...e);return t.finally(()=>{this.running=!1}),t}dispose(){this.worker.terminate(),this.worker=null}};var dr=class extends bo{constructor(){let e=new Worker(new URL("./generateMeshBVH.worker.js",import.meta.url),{type:"module"});super(e),this.name="GenerateMeshBVHWorker"}runTask(e,t,o={}){return new Promise((n,a)=>{if(t.getAttribute("position").isInterleavedBufferAttribute||t.index&&t.index.isInterleavedBufferAttribute)throw new Error("GenerateMeshBVHWorker: InterleavedBufferAttribute are not supported for the geometry attributes.");e.onerror=p=>{a(new Error(`GenerateMeshBVHWorker: ${p.message}`))},e.onmessage=p=>{let{data:u}=p;if(u.error)a(new Error(u.error)),e.onmessage=null;else if(u.serialized){let{serialized:l,position:s}=u,w=Xt.deserialize(l,t,{setIndex:!1}),T=Object.assign({setBoundingBox:!0},o);if(t.attributes.position.array=s,l.index)if(t.index)t.index.array=l.index;else{let C=new be(l.index,1,!1);t.setIndex(C)}T.setBoundingBox&&(t.boundingBox=w.getBoundingBox(new Ua)),o.onProgress&&o.onProgress(u.progress),n(w),e.onmessage=null}else o.onProgress&&o.onProgress(u.progress)};let i=t.index?t.index.array:null,c=t.attributes.position.array,h=[c];i&&h.push(i),e.postMessage({index:i,position:c,options:{...o,onProgress:null,includedProgressCallback:!!o.onProgress,groups:[...t.groups]}},h.map(p=>p.buffer).filter(p=>typeof SharedArrayBuffer>"u"||!(p instanceof SharedArrayBuffer)))})}};async function _n(){let r=null;try{let e=await pi();if(e){let t=URL.createObjectURL(e),o=new Worker(t);r=Object.assign(Object.create(dr.prototype),{name:"BVH",running:!1,worker:o}),setTimeout(()=>URL.revokeObjectURL(t),3e4)}else r=new dr}catch{r=null}return{async generate(e,t){let o=e.attributes.position,n=e.index;if(r){let a=o.array.slice(),i=n.array.slice(),c;try{let h=r.runTask(r.worker,e,t),p=new Promise((u,l)=>{c=setTimeout(()=>l(new Error("worker timeout")),2e4)});return await Promise.race([h,p])}catch{r.worker.onmessage=null,o.array=a,n.array=i}finally{clearTimeout(c)}}return new Xt(e,t)},dispose(){r?.worker?.terminate()}}}var wo=class extends Ja{constructor(e){super(e),this.type=Ie}parse(e){let i=function(V,ae){switch(V){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(ae||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(ae||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(ae||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(ae||""))}},l=function(V,ae,se){ae=ae||1024;let te=V.pos,W=-1,j=0,oe="",k=String.fromCharCode.apply(null,new Uint16Array(V.subarray(te,te+128)));for(;0>(W=k.indexOf(`
`))&&j<ae&&te<V.byteLength;)oe+=k,j+=k.length,te+=128,k=String.fromCharCode.apply(null,new Uint16Array(V.subarray(te,te+128)));return-1<W?(se!==!1&&(V.pos+=j+W+1),oe+k.slice(0,W)):!1},s=function(V){let ae=/^#\?(\S+)/,se=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,F=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,te=/^\s*FORMAT=(\S+)\s*$/,W=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,j={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},oe,k;for((V.pos>=V.byteLength||!(oe=l(V)))&&i(1,"no header found"),(k=oe.match(ae))||i(3,"bad initial token"),j.valid|=1,j.programtype=k[1],j.string+=oe+`
`;oe=l(V),oe!==!1;){if(j.string+=oe+`
`,oe.charAt(0)==="#"){j.comments+=oe+`
`;continue}if((k=oe.match(se))&&(j.gamma=parseFloat(k[1])),(k=oe.match(F))&&(j.exposure=parseFloat(k[1])),(k=oe.match(te))&&(j.valid|=2,j.format=k[1]),(k=oe.match(W))&&(j.valid|=4,j.height=parseInt(k[1],10),j.width=parseInt(k[2],10)),j.valid&2&&j.valid&4)break}return j.valid&2||i(3,"missing format specifier"),j.valid&4||i(3,"missing image size specifier"),j},w=function(V,ae,se){let F=ae;if(F<8||F>32767||V[0]!==2||V[1]!==2||V[2]&128)return new Uint8Array(V);F!==(V[2]<<8|V[3])&&i(3,"wrong scanline width");let te=new Uint8Array(4*ae*se);te.length||i(4,"unable to allocate buffer space");let W=0,j=0,oe=4*F,k=new Uint8Array(4),D=new Uint8Array(oe),z=se;for(;z>0&&j<V.byteLength;){j+4>V.byteLength&&i(1),k[0]=V[j++],k[1]=V[j++],k[2]=V[j++],k[3]=V[j++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=F)&&i(3,"bad rgbe scanline format");let A=0,Q;for(;A<oe&&j<V.byteLength;){Q=V[j++];let ie=Q>128;if(ie&&(Q-=128),(Q===0||A+Q>oe)&&i(3,"bad scanline data"),ie){let X=V[j++];for(let he=0;he<Q;he++)D[A++]=X}else D.set(V.subarray(j,j+Q),A),A+=Q,j+=Q}let K=F;for(let ie=0;ie<K;ie++){let X=0;te[W]=D[ie+X],X+=F,te[W+1]=D[ie+X],X+=F,te[W+2]=D[ie+X],X+=F,te[W+3]=D[ie+X],W+=4}z--}return te},T=function(V,ae,se,F){let te=V[ae+3],W=Math.pow(2,te-128)/255;se[F+0]=V[ae+0]*W,se[F+1]=V[ae+1]*W,se[F+2]=V[ae+2]*W,se[F+3]=1},C=function(V,ae,se,F){let te=V[ae+3],W=Math.pow(2,te-128)/255;se[F+0]=Ae.toHalfFloat(Math.min(V[ae+0]*W,65504)),se[F+1]=Ae.toHalfFloat(Math.min(V[ae+1]*W,65504)),se[F+2]=Ae.toHalfFloat(Math.min(V[ae+2]*W,65504)),se[F+3]=Ae.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let _=s(m),R=_.width,L=_.height,P=w(m.subarray(m.pos),R,L),Y,J,ne;switch(this.type){case pe:ne=P.length/4;let V=new Float32Array(ne*4);for(let se=0;se<ne;se++)T(P,se*4,V,se*4);Y=V,J=pe;break;case Ie:ne=P.length/4;let ae=new Uint16Array(ne*4);for(let se=0;se<ne;se++)C(P,se*4,ae,se*4);Y=ae,J=Ie;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:R,height:L,data:Y,header:_.string,gamma:_.gamma,exposure:_.exposure,type:J,colorSpace:Mr,minFilter:ye,magFilter:ye,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var mr=jt,To=class r extends Qa{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,o,n){let a=this,i=new Za(a.manager);i.setPriority(a.priority),i.setCache(a.cache),i.setPath(a.path),i.setRequestHeader(a.requestHeader),i.setWithCredentials(a.withCredentials),i.load(e,function(c){try{t(a.parse(c))}catch(h){n?n(h):console.error(h),a.manager.itemError(e)}},o,n)}parse(e){let t=this;function o(f,g){if(f.nodeType!==1||(g=C(f,g),g.display==="none"))return;f.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let d=Y(f),b=!1,O=null;switch(f.nodeName){case"path":f.hasAttribute("d")&&(O=n(f));break;case"rect":O=h(f);break;case"polygon":O=p(f);break;case"polyline":O=u(f);break;case"circle":O=l(f);break;case"ellipse":O=s(f);break;case"line":O=w(f);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":b=!0;break;case"use":let M=(f.getAttributeNS("http://www.w3.org/1999/xlink","href")||f.getAttribute("href")||"").substring(1),S=f.viewportElement.getElementById(M);S?o(S,g):console.warn("SVGLoader: 'use node' references non-existent node id: "+M);break;default:}if(O){Rn.test(g.fill)&&(g.fill=g.color),Rn.test(g.stroke)&&(g.stroke=g.color),g.fill!==void 0&&g.fill!=="none"&&!g.fill.startsWith("url")&&O.color.setStyle(g.fill,mr),V(O,Z),oe.push(O);let E=Object.assign({},g);E.strokeWidth=g.strokeWidth*W(Z),O.userData={node:f,style:E,transform:Z.clone(),gradients:D}}let q=f.childNodes;for(let E=0;E<q.length;E++){let M=q[E];b||M.nodeName!=="symbol"&&o(M,g)}d&&(z.pop(),z.length>0?Z.copy(z[z.length-1]):Z.identity())}function n(f){let g=new mt,d=new ce,b=new ce,O=new ce,q=!1,E=f.getAttribute("d");if(E===""||E==="none")return null;let M=E.match(/[a-df-z][^a-df-z]*/ig);for(let S=0,I=M.length;S<I;S++){let G=M[S],U=G.charAt(0),re=G.slice(1).trim();q===!0&&(U!=="M"&&U!=="m"&&U!=="Z"&&U!=="z"&&g.moveTo(O.x,O.y),q=!1);let y;switch(U){case"M":y=_(re);for(let x=0,$=y.length;x<$;x+=2)d.x=y[x+0],d.y=y[x+1],b.x=d.x,b.y=d.y,x===0?g.moveTo(d.x,d.y):g.lineTo(d.x,d.y),x===0&&O.copy(d);break;case"H":y=_(re);for(let x=0,$=y.length;x<$;x++)d.x=y[x],b.x=d.x,b.y=d.y,g.lineTo(d.x,d.y);break;case"V":y=_(re);for(let x=0,$=y.length;x<$;x++)d.y=y[x],b.x=d.x,b.y=d.y,g.lineTo(d.x,d.y);break;case"L":y=_(re);for(let x=0,$=y.length;x<$;x+=2)d.x=y[x+0],d.y=y[x+1],b.x=d.x,b.y=d.y,g.lineTo(d.x,d.y);break;case"C":y=_(re);for(let x=0,$=y.length;x<$;x+=6)g.bezierCurveTo(y[x+0],y[x+1],y[x+2],y[x+3],y[x+4],y[x+5]),b.x=y[x+2],b.y=y[x+3],d.x=y[x+4],d.y=y[x+5];break;case"S":y=_(re);for(let x=0,$=y.length;x<$;x+=4)g.bezierCurveTo(m(d.x,b.x),m(d.y,b.y),y[x+0],y[x+1],y[x+2],y[x+3]),b.x=y[x+0],b.y=y[x+1],d.x=y[x+2],d.y=y[x+3];break;case"Q":y=_(re);for(let x=0,$=y.length;x<$;x+=4)g.quadraticCurveTo(y[x+0],y[x+1],y[x+2],y[x+3]),b.x=y[x+0],b.y=y[x+1],d.x=y[x+2],d.y=y[x+3];break;case"T":y=_(re);for(let x=0,$=y.length;x<$;x+=2){let xe=m(d.x,b.x),Re=m(d.y,b.y);g.quadraticCurveTo(xe,Re,y[x+0],y[x+1]),b.x=xe,b.y=Re,d.x=y[x+0],d.y=y[x+1]}break;case"A":y=_(re,[3,4],7);for(let x=0,$=y.length;x<$;x+=7){if(y[x+5]==d.x&&y[x+6]==d.y)continue;let xe=d.clone();d.x=y[x+5],d.y=y[x+6],b.x=d.x,b.y=d.y,i(g,y[x],y[x+1],y[x+2],y[x+3],y[x+4],xe,d)}break;case"m":y=_(re);for(let x=0,$=y.length;x<$;x+=2)d.x+=y[x+0],d.y+=y[x+1],b.x=d.x,b.y=d.y,x===0?g.moveTo(d.x,d.y):g.lineTo(d.x,d.y),x===0&&O.copy(d);break;case"h":y=_(re);for(let x=0,$=y.length;x<$;x++)d.x+=y[x],b.x=d.x,b.y=d.y,g.lineTo(d.x,d.y);break;case"v":y=_(re);for(let x=0,$=y.length;x<$;x++)d.y+=y[x],b.x=d.x,b.y=d.y,g.lineTo(d.x,d.y);break;case"l":y=_(re);for(let x=0,$=y.length;x<$;x+=2)d.x+=y[x+0],d.y+=y[x+1],b.x=d.x,b.y=d.y,g.lineTo(d.x,d.y);break;case"c":y=_(re);for(let x=0,$=y.length;x<$;x+=6)g.bezierCurveTo(d.x+y[x+0],d.y+y[x+1],d.x+y[x+2],d.y+y[x+3],d.x+y[x+4],d.y+y[x+5]),b.x=d.x+y[x+2],b.y=d.y+y[x+3],d.x+=y[x+4],d.y+=y[x+5];break;case"s":y=_(re);for(let x=0,$=y.length;x<$;x+=4)g.bezierCurveTo(m(d.x,b.x),m(d.y,b.y),d.x+y[x+0],d.y+y[x+1],d.x+y[x+2],d.y+y[x+3]),b.x=d.x+y[x+0],b.y=d.y+y[x+1],d.x+=y[x+2],d.y+=y[x+3];break;case"q":y=_(re);for(let x=0,$=y.length;x<$;x+=4)g.quadraticCurveTo(d.x+y[x+0],d.y+y[x+1],d.x+y[x+2],d.y+y[x+3]),b.x=d.x+y[x+0],b.y=d.y+y[x+1],d.x+=y[x+2],d.y+=y[x+3];break;case"t":y=_(re);for(let x=0,$=y.length;x<$;x+=2){let xe=m(d.x,b.x),Re=m(d.y,b.y);g.quadraticCurveTo(xe,Re,d.x+y[x+0],d.y+y[x+1]),b.x=xe,b.y=Re,d.x=d.x+y[x+0],d.y=d.y+y[x+1]}break;case"a":y=_(re,[3,4],7);for(let x=0,$=y.length;x<$;x+=7){if(y[x+5]==0&&y[x+6]==0)continue;let xe=d.clone();d.x+=y[x+5],d.y+=y[x+6],b.x=d.x,b.y=d.y,i(g,y[x],y[x+1],y[x+2],y[x+3],y[x+4],xe,d)}break;case"Z":case"z":g.currentPath.autoClose=!0,g.currentPath.curves.length>0&&(d.copy(O),g.currentPath.currentPoint.copy(d),q=!0);break;default:console.warn(G)}}return g}function a(f){if(!(!f.sheet||!f.sheet.cssRules||!f.sheet.cssRules.length))for(let g=0;g<f.sheet.cssRules.length;g++){let d=f.sheet.cssRules[g];if(d.type!==1)continue;let b=d.selectorText.split(/,/gm).filter(Boolean).map(q=>q.trim()),O={};for(let q=0;q<d.style.length;q++){let E=d.style[q];O[E]=d.style.getPropertyValue(E)}for(let q=0;q<b.length;q++)k.set(b[q],Object.assign(k.get(b[q])||{},O))}}function i(f,g,d,b,O,q,E,M){if(g==0||d==0){f.lineTo(M.x,M.y);return}b=b*Math.PI/180,g=Math.abs(g),d=Math.abs(d);let S=(E.x-M.x)/2,I=(E.y-M.y)/2,G=Math.cos(b)*S+Math.sin(b)*I,U=-Math.sin(b)*S+Math.cos(b)*I,re=g*g,y=d*d,x=G*G,$=U*U,xe=x/re+$/y;if(xe>1){let ct=Math.sqrt(xe);g=ct*g,d=ct*d,re=g*g,y=d*d}let Re=re*$+y*x,Ge=(re*y-Re)/Re,Ue=Math.sqrt(Math.max(0,Ge));O===q&&(Ue=-Ue);let Ee=Ue*g*U/d,Fe=-Ue*d*G/g,Ve=Math.cos(b)*Ee-Math.sin(b)*Fe+(E.x+M.x)/2,tt=Math.sin(b)*Ee+Math.cos(b)*Fe+(E.y+M.y)/2,je=c(1,0,(G-Ee)/g,(U-Fe)/d),lt=c((G-Ee)/g,(U-Fe)/d,(-G-Ee)/g,(-U-Fe)/d)%(Math.PI*2);f.currentPath.absellipse(Ve,tt,g,d,je,je+lt,q===0,b)}function c(f,g,d,b){let O=f*d+g*b,q=Math.sqrt(f*f+g*g)*Math.sqrt(d*d+b*b),E=Math.acos(Math.max(-1,Math.min(1,O/q)));return f*b-g*d<0&&(E=-E),E}function h(f){let g=P(f.getAttribute("x")||0),d=P(f.getAttribute("y")||0),b=P(f.getAttribute("width")),O=P(f.getAttribute("height")),q=Math.min(P(f.getAttribute("rx")||f.getAttribute("ry")||0),b/2),E=Math.min(P(f.getAttribute("ry")||f.getAttribute("rx")||0),O/2);if(b<=0||O<=0)return null;let M=1-.551915024494,S=new mt;return S.moveTo(g+q,d),S.lineTo(g+b-q,d),(q!==0||E!==0)&&S.bezierCurveTo(g+b-q*M,d,g+b,d+E*M,g+b,d+E),S.lineTo(g+b,d+O-E),(q!==0||E!==0)&&S.bezierCurveTo(g+b,d+O-E*M,g+b-q*M,d+O,g+b-q,d+O),S.lineTo(g+q,d+O),(q!==0||E!==0)&&S.bezierCurveTo(g+q*M,d+O,g,d+O-E*M,g,d+O-E),S.lineTo(g,d+E),(q!==0||E!==0)&&S.bezierCurveTo(g,d+E*M,g+q*M,d,g+q,d),S}function p(f){function g(q,E,M){let S=P(E),I=P(M);O===0?b.moveTo(S,I):b.lineTo(S,I),O++}let d=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,b=new mt,O=0;return f.getAttribute("points").replace(d,g),b.currentPath.autoClose=!0,b}function u(f){function g(q,E,M){let S=P(E),I=P(M);O===0?b.moveTo(S,I):b.lineTo(S,I),O++}let d=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,b=new mt,O=0;return f.getAttribute("points").replace(d,g),b.currentPath.autoClose=!1,b}function l(f){let g=P(f.getAttribute("cx")||0),d=P(f.getAttribute("cy")||0),b=P(f.getAttribute("r")||0);if(b===0)return null;let O=new cr;O.absarc(g,d,b,0,Math.PI*2);let q=new mt;return q.subPaths.push(O),q}function s(f){let g=P(f.getAttribute("cx")||0),d=P(f.getAttribute("cy")||0),b=P(f.getAttribute("rx")||0),O=P(f.getAttribute("ry")||0);if(b===0||O===0)return null;let q=new cr;q.absellipse(g,d,b,O,0,Math.PI*2);let E=new mt;return E.subPaths.push(q),E}function w(f){let g=P(f.getAttribute("x1")||0),d=P(f.getAttribute("y1")||0),b=P(f.getAttribute("x2")||0),O=P(f.getAttribute("y2")||0),q=new mt;return q.moveTo(g,d),q.lineTo(b,O),q.currentPath.autoClose=!1,q}function T(f){let g="http://www.w3.org/1999/xlink",d=f.querySelectorAll("linearGradient, radialGradient"),b=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],O=new Map;for(let E of d){let M=E.getAttribute("id");if(!M)continue;let S={type:E.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},I=E.getAttributeNS(g,"href")||E.getAttribute("href")||"";I.startsWith("#")&&(S.href=I.substring(1));for(let U of b)E.hasAttribute(U)&&(S.attrs[U]=E.getAttribute(U));let G=E.querySelectorAll("stop");if(G.length>0){S.stops=[];for(let U of G){let re=U.getAttribute("stop-color");!re&&U.style&&(re=U.style["stop-color"]),re||(re="#000");let y=U.getAttribute("stop-opacity");(y===null||y==="")&&U.style&&(y=U.style["stop-opacity"]),y=y===null||y===""||y===void 0?1:Math.max(0,Math.min(1,parseFloat(y)));let x=U.getAttribute("offset")||"0",$=Math.max(0,Math.min(1,parseFloat(x)/(x.trim().endsWith("%")?100:1)));S.stops.push({offset:$,color:re,opacity:y})}}O.set(M,S)}function q(E,M){let S=O.get(E);if(!S||M.has(E))return S;if(M.add(E),S.href&&O.has(S.href)){let I=q(S.href,M);if(I){S.stops||(S.stops=I.stops);for(let G in I.attrs)G in S.attrs||(S.attrs[G]=I.attrs[G])}}return S}for(let E of O.keys())q(E,new Set);for(let[E,M]of O){let U=function(re){return typeof re!="string"?0:re.endsWith("%")?parseFloat(re)/100:P(re)},S=M.attrs,I=S.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",G={type:M.type,gradientUnits:I,spreadMethod:S.spreadMethod==="reflect"||S.spreadMethod==="repeat"?S.spreadMethod:"pad",gradientTransform:null,stops:(M.stops||[]).slice().sort((re,y)=>re.offset-y.offset)};if(S.gradientTransform&&(G.gradientTransform=new Ce,ne(S.gradientTransform,G.gradientTransform)),M.type==="linearGradient")G.x1=S.x1!==void 0?U(S.x1):0,G.y1=S.y1!==void 0?U(S.y1):0,G.x2=S.x2!==void 0?U(S.x2):I==="objectBoundingBox"?1:0,G.y2=S.y2!==void 0?U(S.y2):0;else{let re=I==="objectBoundingBox"?.5:0,y=I==="objectBoundingBox"?.5:0;G.cx=S.cx!==void 0?U(S.cx):re,G.cy=S.cy!==void 0?U(S.cy):re,G.r=S.r!==void 0?U(S.r):y,G.fx=S.fx!==void 0?U(S.fx):G.cx,G.fy=S.fy!==void 0?U(S.fy):G.cy}D[E]=G}}function C(f,g){g=Object.assign({},g);let d={};if(f.hasAttribute("class")){let E=f.getAttribute("class").split(/\s/).filter(Boolean).map(M=>M.trim());for(let M=0;M<E.length;M++)d=Object.assign(d,k.get("."+E[M]))}f.hasAttribute("id")&&(d=Object.assign(d,k.get("#"+f.getAttribute("id"))));function b(E,M,S){S===void 0&&(S=function(G){return G}),f.hasAttribute(E)&&(g[M]=S(f.getAttribute(E))),d[E]&&(g[M]=S(d[E])),f.style&&f.style[E]!==""&&(g[M]=S(f.style[E]))}function O(E){return Math.max(0,Math.min(1,P(E)))}function q(E){return Math.max(0,P(E))}return b("color","color"),b("fill","fill"),b("fill-opacity","fillOpacity",O),b("fill-rule","fillRule"),b("opacity","opacity",O),b("stroke","stroke"),b("stroke-opacity","strokeOpacity",O),b("stroke-width","strokeWidth",q),b("stroke-linejoin","strokeLineJoin"),b("stroke-linecap","strokeLineCap"),b("stroke-miterlimit","strokeMiterLimit",q),b("visibility","visibility"),b("display","display"),g}function m(f,g){return f-(g-f)}function _(f,g,d){if(typeof f!="string")throw new TypeError("Invalid input: "+typeof f);let b={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},O=0,q=1,E=2,M=3,S=O,I=!0,G="",U="",re=[];function y(Re,Ge,Ue){let Ee=new SyntaxError('Unexpected character "'+Re+'" at index '+Ge+".");throw Ee.partial=Ue,Ee}function x(){G!==""&&(U===""?re.push(Number(G)):re.push(Number(G)*Math.pow(10,Number(U)))),G="",U=""}let $,xe=f.length;for(let Re=0;Re<xe;Re++){if($=f[Re],Array.isArray(g)&&g.includes(re.length%d)&&b.FLAGS.test($)){S=q,G=$,x();continue}if(S===O){if(b.WHITESPACE.test($))continue;if(b.DIGIT.test($)||b.SIGN.test($)){S=q,G=$;continue}if(b.POINT.test($)){S=E,G=$;continue}b.COMMA.test($)&&(I&&y($,Re,re),I=!0)}if(S===q){if(b.DIGIT.test($)){G+=$;continue}if(b.POINT.test($)){G+=$,S=E;continue}if(b.EXP.test($)){S=M;continue}b.SIGN.test($)&&G.length===1&&b.SIGN.test(G[0])&&y($,Re,re)}if(S===E){if(b.DIGIT.test($)){G+=$;continue}if(b.EXP.test($)){S=M;continue}b.POINT.test($)&&G[G.length-1]==="."&&y($,Re,re)}if(S===M){if(b.DIGIT.test($)){U+=$;continue}if(b.SIGN.test($)){if(U===""){U+=$;continue}U.length===1&&b.SIGN.test(U)&&y($,Re,re)}}b.WHITESPACE.test($)?(x(),S=O,I=!1):b.COMMA.test($)?(x(),S=O,I=!0):b.SIGN.test($)?(x(),S=q,G=$):b.POINT.test($)?(x(),S=E,G=$):y($,Re,re)}return x(),re}let R=["mm","cm","in","pt","pc","px"],L={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function P(f){let g="px";if(typeof f=="string"||f instanceof String)for(let b=0,O=R.length;b<O;b++){let q=R[b];if(f.endsWith(q)){g=q,f=f.substring(0,f.length-q.length);break}}let d;return g==="px"&&t.defaultUnit!=="px"?d=L.in[t.defaultUnit]/t.defaultDPI:(d=L[g][t.defaultUnit],d<0&&(d=L[g].in*t.defaultDPI)),d*parseFloat(f)}function Y(f){if(!(f.hasAttribute("transform")||f.nodeName==="use"&&(f.hasAttribute("x")||f.hasAttribute("y"))))return null;let g=J(f);return z.length>0&&g.premultiply(z[z.length-1]),Z.copy(g),z.push(g),g}function J(f){let g=new Ce;if(f.nodeName==="use"&&(f.hasAttribute("x")||f.hasAttribute("y"))){let d=P(f.getAttribute("x")||0),b=P(f.getAttribute("y")||0);g.makeTranslation(d,b)}return f.hasAttribute("transform")&&ne(f.getAttribute("transform"),g),g}function ne(f,g){let d=A,b=f.split(")");for(let O=b.length-1;O>=0;O--){let q=b[O].trim();if(q==="")continue;let E=q.indexOf("("),M=q.length;if(E>0&&E<M){let S=q.slice(O>0&&q[0]===","?1:0,E).trim(),I=_(q.slice(E+1));switch(d.identity(),S){case"translate":if(I.length>=1){let G=I[0],U=0;I.length>=2&&(U=I[1]),d.makeTranslation(G,U)}break;case"rotate":if(I.length>=1){let G=0,U=0,re=0;G=I[0]*Math.PI/180,I.length>=3&&(U=I[1],re=I[2]),Q.makeTranslation(-U,-re),K.makeRotation(G),ie.multiplyMatrices(K,Q),Q.makeTranslation(U,re),d.multiplyMatrices(Q,ie)}break;case"scale":if(I.length>=1){let G=I[0],U=G;I.length>=2&&(U=I[1]),d.makeScale(G,U)}break;case"skewX":I.length===1&&d.set(1,Math.tan(I[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":I.length===1&&d.set(1,0,0,Math.tan(I[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":I.length===6&&d.set(I[0],I[2],I[4],I[1],I[3],I[5],0,0,1);break}g.premultiply(d)}}return g}function V(f,g){function d(E){he.set(E.x,E.y,1).applyMatrix3(g),E.set(he.x,he.y)}function b(E){let M=E.xRadius,S=E.yRadius,I=Math.cos(E.aRotation),G=Math.sin(E.aRotation),U=new de(M*I,M*G,0),re=new de(-S*G,S*I,0),y=U.applyMatrix3(g),x=re.applyMatrix3(g),$=A.set(y.x,x.x,0,y.y,x.y,0,0,0,1),xe=Q.copy($).invert(),Ue=K.copy(xe).transpose().multiply(xe).elements,Ee=j(Ue[0],Ue[1],Ue[4]),Fe=Math.sqrt(Ee.rt1),Ve=Math.sqrt(Ee.rt2);if(E.xRadius=1/Fe,E.yRadius=1/Ve,E.aRotation=Math.atan2(Ee.sn,Ee.cs),!((E.aEndAngle-E.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let je=Q.set(Fe,0,0,0,Ve,0,0,0,1),lt=K.set(Ee.cs,Ee.sn,0,-Ee.sn,Ee.cs,0,0,0,1),ct=je.multiply(lt).multiply($),vt=xt=>{let{x:zt,y:rt}=new de(Math.cos(xt),Math.sin(xt),0).applyMatrix3(ct);return Math.atan2(rt,zt)};E.aStartAngle=vt(E.aStartAngle),E.aEndAngle=vt(E.aEndAngle),ae(g)&&(E.aClockwise=!E.aClockwise)}}function O(E){let M=F(g),S=te(g);E.xRadius*=M,E.yRadius*=S;let I=M>Number.EPSILON?Math.atan2(g.elements[1],g.elements[0]):Math.atan2(-g.elements[3],g.elements[4]);E.aRotation+=I,ae(g)&&(E.aStartAngle*=-1,E.aEndAngle*=-1,E.aClockwise=!E.aClockwise)}let q=f.subPaths;for(let E=0,M=q.length;E<M;E++){let I=q[E].curves;for(let G=0;G<I.length;G++){let U=I[G];U.isLineCurve?(d(U.v1),d(U.v2)):U.isCubicBezierCurve?(d(U.v0),d(U.v1),d(U.v2),d(U.v3)):U.isQuadraticBezierCurve?(d(U.v0),d(U.v1),d(U.v2)):U.isEllipseCurve&&(X.set(U.aX,U.aY),d(X),U.aX=X.x,U.aY=X.y,se(g)?b(U):O(U))}}}function ae(f){let g=f.elements;return g[0]*g[4]-g[1]*g[3]<0}function se(f){let g=f.elements,d=g[0]*g[3]+g[1]*g[4];if(d===0)return!1;let b=F(f),O=te(f);return Math.abs(d/(b*O))>Number.EPSILON}function F(f){let g=f.elements;return Math.sqrt(g[0]*g[0]+g[1]*g[1])}function te(f){let g=f.elements;return Math.sqrt(g[3]*g[3]+g[4]*g[4])}function W(f){let g=f.elements,d=g[0]*g[4]-g[1]*g[3];return Math.sqrt(Math.abs(d))}function j(f,g,d){let b,O,q,E,M,S=f+d,I=f-d,G=Math.sqrt(I*I+4*g*g);return S>0?(b=.5*(S+G),M=1/b,O=f*M*d-g*M*g):S<0?O=.5*(S-G):(b=.5*G,O=-.5*G),I>0?q=I+G:q=I-G,Math.abs(q)>2*Math.abs(g)?(M=-2*g/q,E=1/Math.sqrt(1+M*M),q=M*E):Math.abs(g)===0?(q=1,E=0):(M=-.5*q/g,q=1/Math.sqrt(1+M*M),E=M*q),I>0&&(M=q,q=-E,E=M),{rt1:b,rt2:O,cs:q,sn:E}}let oe=[],k=new Map,D=Object.create(null),z=[],A=new Ce,Q=new Ce,K=new Ce,ie=new Ce,X=new ce,he=new de,Z=new Ce,le=new DOMParser().parseFromString(e,"image/svg+xml");return T(le),le.querySelectorAll("style").forEach(a),o(le.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:oe,gradients:D,xml:le.documentElement}}static createFillMaterial(e){let t=e.userData.style;if(t.fill===void 0||t.fill==="none")return null;let o=e.color,n=null,a=Mn.exec(t.fill);if(a){let c=e.userData.gradients&&e.userData.gradients[a[1]];n=Zs(c,e)}let i=new sr({opacity:t.fillOpacity*(t.opacity||1),transparent:!0,side:Je,depthWrite:!1});return n!==null?i.map=n:i.color=o,i}static createStrokeMaterial(e){let t=e.userData.style;return t.stroke===void 0||t.stroke==="none"?null:(Mn.test(t.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new sr({color:new He().setStyle(t.stroke,mr),opacity:t.strokeOpacity*(t.opacity||1),transparent:!0,side:Je,depthWrite:!1}))}static createShapes(e){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),e.toShapes()}static getStrokeStyle(e,t,o,n,a){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",o=o!==void 0?o:"miter",n=n!==void 0?n:"butt",a=a!==void 0?a:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:o,strokeLineCap:n,strokeMiterLimit:a}}static pointsToStroke(e,t,o,n){let a=[],i=[],c=[];if(r.pointsToStrokeWithBuffers(e,t,o,n,a,i,c)===0)return null;let h=new Pe;return h.setAttribute("position",new _t(a,3)),h.setAttribute("normal",new _t(i,3)),h.setAttribute("uv",new _t(c,2)),h}static pointsToStrokeWithBuffers(e,t,o,n,a,i,c,h){let p=new ce,u=new ce,l=new ce,s=new ce,w=new ce,T=new ce,C=new ce,m=new ce,_=new ce,R=new ce,L=new ce,P=new ce,Y=new ce,J=new ce,ne=new ce,V=new ce,ae=new ce;o=o!==void 0?o:12,n=n!==void 0?n:.001,h=h!==void 0?h:0,e=E(e),(e.length===1||e.length===2&&e[0].distanceTo(e[1])<n)&&(t.strokeLineCap==="round"||t.strokeLineCap==="square")&&(e=[e[0],new ce(e[0].x+n,e[0].y)]);let F=e.length;if(F<2)return 0;let te=e[0].equals(e[F-1]),W,j=e[0],oe,k=t.strokeWidth/2,D=1/(F-1),z=0,A,Q,K,ie,X=!1,he=0,Z=h*3,le=h*2;fe(e[0],e[1],p).multiplyScalar(k),m.copy(e[0]).sub(p),_.copy(e[0]).add(p),R.copy(m),L.copy(_);for(let M=1;M<F;M++){W=e[M],M===F-1?te?oe=e[1]:oe=void 0:oe=e[M+1];let S=p;if(fe(j,W,S),l.copy(S).multiplyScalar(k),P.copy(W).sub(l),Y.copy(W).add(l),A=z+D,Q=!1,oe!==void 0){fe(W,oe,u),l.copy(u).multiplyScalar(k),J.copy(W).sub(l),ne.copy(W).add(l),K=!0,l.subVectors(oe,j),S.dot(l)<0&&(K=!1),M===1&&(X=K),l.subVectors(oe,W),l.normalize();let I=Math.abs(S.dot(l));if(I>Number.EPSILON){let G=k/I;l.multiplyScalar(-G),s.subVectors(W,j),w.copy(s).setLength(G).add(l),V.copy(w).negate();let U=w.length(),re=s.length();s.divideScalar(re),T.subVectors(oe,W);let y=T.length();if(T.divideScalar(y),-s.dot(V)<re&&T.dot(V)<y&&(Q=!0),ae.copy(w).add(W),V.add(W),Q){let x=K?_:m,$=(ae.x-x.x)*(V.y-x.y)-(ae.y-x.y)*(V.x-x.x);(K&&$<0||!K&&$>0)&&V.copy(x)}switch(ie=!1,Q?K?(ne.copy(V),Y.copy(V)):(J.copy(V),P.copy(V)):d(),t.strokeLineJoin){case"bevel":b(K,Q,A);break;case"round":O(K,Q),K?g(W,P,J,A,0):g(W,ne,Y,A,1);break;default:let x=k*t.strokeMiterLimit/U;if(x<1)if(t.strokeLineJoin!=="miter-clip"){b(K,Q,A);break}else O(K,Q),K?(T.subVectors(ae,P).multiplyScalar(x).add(P),C.subVectors(ae,J).multiplyScalar(x).add(J),f(P,A,0),f(T,A,0),f(W,A,.5),f(W,A,.5),f(T,A,0),f(C,A,0),f(W,A,.5),f(C,A,0),f(J,A,0)):(T.subVectors(ae,Y).multiplyScalar(x).add(Y),C.subVectors(ae,ne).multiplyScalar(x).add(ne),f(Y,A,1),f(W,A,.5),f(T,A,1),f(W,A,.5),f(C,A,1),f(T,A,1),f(W,A,.5),f(ne,A,1),f(C,A,1));else Q?(K?(f(_,z,1),f(m,z,0),f(ae,A,0),f(_,z,1),f(ae,A,0),f(V,A,1)):(f(_,z,1),f(m,z,0),f(ae,A,1),f(m,z,0),f(V,A,0),f(ae,A,1)),K?J.copy(ae):ne.copy(ae)):K?(f(P,A,0),f(ae,A,0),f(W,A,.5),f(W,A,.5),f(ae,A,0),f(J,A,0)):(f(Y,A,1),f(W,A,.5),f(ae,A,1),f(W,A,.5),f(ne,A,1),f(ae,A,1)),ie=!0;break}}else d()}else d();!te&&M===F-1&&q(e[0],R,L,K,!0,z),z=A,j=W,m.copy(J),_.copy(ne)}if(!te)q(W,P,Y,K,!1,A);else if(Q&&a){let M=ae,S=V;X!==K&&(M=V,S=ae),K?(ie||X)&&(S.toArray(a,0),S.toArray(a,9),ie&&M.toArray(a,3)):(ie||!X)&&(S.toArray(a,3),S.toArray(a,9),ie&&M.toArray(a,0))}if(a){let M=[new ce,new ce,new ce],S=h*3;for(let I=S;I<Z;I+=9)M[0].set(a[I],a[I+1]),M[1].set(a[I+3],a[I+4]),M[2].set(a[I+6],a[I+7]),Fr.area(M)<0&&(a[I+3]=M[0].x,a[I+4]=M[0].y)}return he;function fe(M,S,I){return I.subVectors(S,M),I.set(-I.y,I.x).normalize()}function f(M,S,I){a&&(a[Z]=M.x,a[Z+1]=M.y,a[Z+2]=0,i&&(i[Z]=0,i[Z+1]=0,i[Z+2]=1),Z+=3,c&&(c[le]=S,c[le+1]=I,le+=2)),he+=3}function g(M,S,I,G,U){p.copy(S).sub(M).normalize(),u.copy(I).sub(M).normalize();let re=Math.PI,y=p.dot(u);Math.abs(y)<1&&(re=Math.abs(Math.acos(y))),re/=o,l.copy(S);for(let x=0,$=o-1;x<$;x++)s.copy(l).rotateAround(M,re),f(l,G,U),f(s,G,U),f(M,G,.5),l.copy(s);f(l,G,U),f(I,G,U),f(M,G,.5)}function d(){f(_,z,1),f(m,z,0),f(P,A,0),f(_,z,1),f(P,A,0),f(Y,A,1)}function b(M,S,I){S?M?(f(_,z,1),f(m,z,0),f(P,A,0),f(_,z,1),f(P,A,0),f(V,A,1),f(P,I,0),f(J,I,0),f(V,I,.5)):(f(_,z,1),f(m,z,0),f(Y,A,1),f(m,z,0),f(V,A,0),f(Y,A,1),f(Y,I,1),f(V,I,0),f(ne,I,1)):M?(f(P,I,0),f(J,I,0),f(W,I,.5)):(f(Y,I,1),f(W,I,.5),f(ne,I,1))}function O(M,S){S&&(M?(f(_,z,1),f(m,z,0),f(P,A,0),f(_,z,1),f(P,A,0),f(V,A,1),f(P,z,0),f(W,A,.5),f(V,A,1),f(W,A,.5),f(J,z,0),f(V,A,1)):(f(_,z,1),f(m,z,0),f(Y,A,1),f(m,z,0),f(V,A,0),f(Y,A,1),f(Y,z,1),f(V,A,0),f(W,A,.5),f(W,A,.5),f(V,A,0),f(ne,z,1)))}function q(M,S,I,G,U,re){switch(t.strokeLineCap){case"round":U?g(M,I,S,re,.5):g(M,S,I,re,.5);break;case"square":if(U)p.subVectors(S,M),u.set(p.y,-p.x),l.addVectors(p,u).add(M),s.subVectors(u,p).add(M),G?(l.toArray(a,3),s.toArray(a,0),s.toArray(a,9)):(l.toArray(a,3),c[7]===1?s.toArray(a,9):l.toArray(a,9),s.toArray(a,0));else{p.subVectors(I,M),u.set(p.y,-p.x),l.addVectors(p,u).add(M),s.subVectors(u,p).add(M);let y=a.length;G?(l.toArray(a,y-3),s.toArray(a,y-6),s.toArray(a,y-12)):(s.toArray(a,y-6),l.toArray(a,y-3),s.toArray(a,y-12))}break;default:break}}function E(M){let S=!1;for(let G=1,U=M.length-1;G<U;G++)if(M[G].distanceTo(M[G+1])<n){S=!0;break}if(!S)return M;let I=[];I.push(M[0]);for(let G=1,U=M.length-1;G<U;G++)M[G].distanceTo(M[G+1])>=n&&I.push(M[G]);return I.push(M[M.length-1]),I}}},Rn=/^\s*currentcolor\s*$/i,Mn=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function Zs(r,e,t=256){if(!r||!Array.isArray(r.stops)||r.stops.length===0)return null;let o=e.userData.transform,n=r.gradientUnits==="objectBoundingBox",a=null;if(n&&(a=Js(e,o),a===null))return null;function i(l,s,w){w.set(l,s,1),r.gradientTransform&&w.applyMatrix3(r.gradientTransform),n&&w.set(a.minX+w.x*a.width,a.minY+w.y*a.height,1),o&&w.applyMatrix3(o)}let c=document.createElement("canvas"),h;if(r.type==="linearGradient"){c.width=t,c.height=1;let l=c.getContext("2d"),s=l.createLinearGradient(0,0,t,0);En(s,r.stops),l.fillStyle=s,l.fillRect(0,0,t,1);let w=new de,T=new de;i(r.x1,r.y1,w),i(r.x2,r.y2,T);let C=T.x-w.x,m=T.y-w.y,_=C*C+m*m||1e-20,R=C/_,L=m/_,P=-(R*w.x+L*w.y);h=new Ce().set(R,L,P,0,0,.5,0,0,1)}else{let{cx:l,cy:s,fx:w,fy:T,r:C}=r;if(C<=0)return null;c.width=t,c.height=t;let m=c.getContext("2d"),_=l-C,R=s-C,L=2*C,P=t/L;m.setTransform(P,0,0,P,-_*P,-R*P);let Y=m.createRadialGradient(w,T,0,l,s,C);En(Y,r.stops),m.fillStyle=Y,m.fillRect(_,R,L,L);let J=o?o.clone():new Ce;if(n&&J.multiply(new Ce().set(a.width,0,a.minX,0,a.height,a.minY,0,0,1)),r.gradientTransform&&J.multiply(r.gradientTransform),J.determinant()===0)return null;h=new Ce().set(1/L,0,-_/L,0,1/L,-R/L,0,0,1).multiply(J.invert())}let p=new Ir(c);p.colorSpace=mr,p.flipY=!1,p.matrixAutoUpdate=!1,p.matrix=h;let u=r.spreadMethod==="reflect"?Da:r.spreadMethod==="repeat"?ke:Le;return p.wrapS=u,p.wrapT=u,r.type!=="linearGradient"&&(p.generateMipmaps=!1,p.minFilter=ye),p}function Js(r,e){let t=e?e.clone().invert():null,o=new ce,n=new oi;for(let a of r.subPaths)for(let i of a.getPoints())o.copy(i),t&&o.applyMatrix3(t),n.expandByPoint(o);return n.isEmpty()?null:{minX:n.min.x,minY:n.min.y,width:n.max.x-n.min.x,height:n.max.y-n.min.y}}function En(r,e){let t=new He;for(let o of e){let n=o.color;if(o.opacity<1){t.setStyle(o.color,mr);let a=/rgb\(([^)]+)\)/.exec(t.getStyle(mr));a&&(n=`rgba(${a[1]},${o.opacity})`)}r.addColorStop(Math.max(0,Math.min(1,o.offset)),n)}}var _o=16,el=[[2,1],[0,2],[0,1]];function nt(r,e){let t=r.attributes.position,o=r.attributes.normal,n=r.index,a=n?n.count:t.count,i=new Map,c=[],h=[],p=[],u=[],l=[],s=new de,w=new de,T=new de,C=new Ce().getNormalMatrix(e),m=e.determinant()<0,_=[0,0,0],R=[0,0,0],L=new Float32Array(t.count*3),P=new Float32Array(t.count*3);for(let Y=0;Y<t.count;Y++)s.fromBufferAttribute(t,Y).applyMatrix4(e).toArray(L,Y*3),w.fromBufferAttribute(o,Y).applyMatrix3(C).normalize().toArray(P,Y*3);for(let Y=0;Y<a;Y+=3){for(let se=0;se<3;se++)_[se]=n?n.getX(Y+se):Y+se;if(s.fromArray(L,_[0]*3),w.fromArray(L,_[1]*3).sub(s),T.fromArray(L,_[2]*3).sub(s),w.cross(T),w.lengthSq()<1e-14)continue;let J=[Math.abs(w.x),Math.abs(w.y),Math.abs(w.z)],ne=J[1]>=J[0]&&J[1]>=J[2]?1:J[0]>=J[2]?0:2,[V,ae]=el[ne];for(let se=0;se<3;se++){let F=_[se]*3+ne,te=i.get(F);if(te===void 0){te=c.length/3,i.set(F,te);let W=_[se]*3,j=P[W],oe=P[W+1],k=P[W+2];c.push(L[W],L[W+1],L[W+2]),h.push(j,oe,k),p.push(L[W+V]/_o,L[W+ae]/_o);let D=[0,0,0];D[V]=1;let z=D[0]*j+D[1]*oe+D[2]*k;D[0]-=z*j,D[1]-=z*oe,D[2]-=z*k;let A=Math.hypot(...D);A>1e-4&&(D[0]/=A,D[1]/=A,D[2]/=A);let Q=[oe*D[2]-k*D[1],k*D[0]-j*D[2],j*D[1]-oe*D[0]];u.push(A>1e-4?D[0]:0,A>1e-4?D[1]:0,A>1e-4?D[2]:0,Q[ae]<0?-1:1)}R[se]=te}m?l.push(R[0],R[2],R[1]):l.push(R[0],R[1],R[2])}return gr(c,h,p,u,l)}function gr(r,e,t,o,n){let a=new Pe;return a.setAttribute("position",new be(new Float32Array(r),3)),a.setAttribute("normal",new be(new Float32Array(e),3)),a.setAttribute("uv",new be(new Float32Array(t),2)),a.setAttribute("tangent",new be(new Float32Array(o),4)),a.setIndex(new be(new Uint32Array(n),1)),a}function Fn(r){if(r.length===1)return r[0];let e={position:3,normal:3,uv:2,tangent:4},t=r.reduce((h,p)=>h+p.attributes.position.count,0),o=r.reduce((h,p)=>h+p.index.count,0),n={},a=new Uint32Array(o),i=0,c=0;for(let h in e)n[h]=new Float32Array(t*e[h]);for(let h of r){for(let u in e)n[u].set(h.attributes[u].array,i*e[u]);let p=h.index.array;for(let u=0;u<p.length;u++)a[c+u]=p[u]+i;i+=h.attributes.position.count,c+=p.length}return gr(n.position,n.normal,n.uv,n.tangent,a)}var Cn=r=>new de(1,0,0).cross(r);function kn(r,{lo:e,up:t,only:o=()=>!0}){let n=r.attributes.position,a=r.attributes.normal,i=r.index,c=new de,h=Cn(t),p=[];for(let u=0;u<i.count;u+=3){let l=!0;for(let s=0;s<3&&l;s++){let w=i.getX(u+s);c.fromBufferAttribute(n,w).sub(e),l=Math.abs(c.dot(h))<.02&&a.getX(w)*h.x+a.getY(w)*h.y+a.getZ(w)*h.z>.99&&o(n.getX(w))}l&&p.push(u)}return p}function Pn(r,e){let t=r.attributes.position,o=new de,n=new Map,a=new Map,i=u=>{o.fromBufferAttribute(t,u);let l=o.x,s=o.sub(e.lo).dot(e.up),w=`${l.toFixed(3)},${s.toFixed(3)}`;return n.set(w,[l,s]),w};for(let u of kn(r,e)){let l=[0,1,2].map(s=>i(r.index.getX(u+s)));for(let s=0;s<3;s++){let w=[l[s],l[(s+1)%3]],T=`${w[1]}|${w[0]}`;a.has(T)?a.delete(T):a.set(w.join("|"),w)}}let c=new Map([...a.values()]),h=c.keys().next().value,p=[];for(let u=h;p.length<=c.size&&(p.push(n.get(u)),u=c.get(u),!(u===h||!u)););if(p.length!==c.size)throw new Error("outline of the marked face is not one loop");return sa(p.map(([u,l])=>({x:u,y:l})))<0?p.reverse():p}var na=new de(0,-7.86,6.46),Dn=new de(0,.37,12.34),In=Dn.distanceTo(na),Hn=r=>la(r,{lo:na,up:Dn.clone().sub(na).normalize(),left:-126.4,width:33.8,mid:mi.mid,contour:[[-129,0],[129,0],[129,In],[-129,In]]}),sa=r=>r.reduce((e,t,o)=>{let n=r[(o+1)%r.length];return e+t.x*n.y-n.x*t.y},0)/2;function So(r,e){let t=r.length;return r.map((o,n)=>{let a=r[(n+t-1)%t],i=r[(n+1)%t],c=new ce(o.x-a.x,o.y-a.y).normalize(),h=new ce(i.x-o.x,i.y-o.y).normalize(),p=new ce(-c.y-h.y,c.x+h.x),u=p.length();if(u<1e-6)return o.clone();p.divideScalar(u);let l=Math.min(2.5,1/Math.max(.3,p.x*-c.y+p.y*c.x));return new ce(o.x+p.x*e*l,o.y+p.y*e*l)})}var An=r=>{let e=[];for(let t of r)(!e.length||e[e.length-1].distanceTo(t)>.004)&&e.push(t);for(;e.length>3&&e[0].distanceTo(e[e.length-1])<=.004;)e.pop();return e};function la(r,e,t=.1,o=.04){let{lo:n,up:a,left:i,width:c,mid:h,contour:p}=e,u=r.index,l=a,s=Cn(a),w=new Set(kn(r,e)),T=[];for(let F=0;F<u.count;F+=3)w.has(F)||T.push(u.getX(F),u.getX(F+1),u.getX(F+2));let C=r.clone();C.setIndex(T);let m=c/227,_=F=>new ce(i+F.x*m,h+(15-F.y)*m),R=new To().parse(di).paths.flatMap(F=>F.toShapes()),L={P:[],N:[],U:[],T:[],I:[]},P={P:[],N:[],U:[],T:[],I:[]},Y=(F,te,W,j)=>{let oe=new de(te.x,0,0).add(n).addScaledVector(l,te.y).addScaledVector(s,W);return F.P.push(oe.x,oe.y,oe.z),F.N.push(j.x,j.y,j.z),F.U.push(te.x/12,te.y/12),F.T.push(1,0,0,1),F.P.length/3-1},J=(F,te,W,j)=>{let oe=[te,...W].flat(),k=Fr.triangulateShape(te,W),D=oe.map(z=>Y(F,z,j,s));for(let[z,A,Q]of k){let K=oe[z],ie=oe[A],X=oe[Q];(ie.x-K.x)*(X.y-K.y)-(ie.y-K.y)*(X.x-K.x)>0?F.I.push(D[z],D[A],D[Q]):F.I.push(D[z],D[Q],D[A])}},ne=(F,te)=>{let W=F.length;for(let j=0;j<W;j++){let oe=(j+1)%W,k=new ce(F[oe].x-F[j].x,F[oe].y-F[j].y).normalize(),D=t,z=2*o,A=Math.hypot(D,z),Q=-k.y*D/A,K=k.x*D/A,ie=new de(Q,0,0).addScaledVector(l,K).addScaledVector(s,z/A),X=[Y(P,F[j],0,ie),Y(P,F[oe],0,ie),Y(P,te[oe],-t,ie),Y(P,te[j],-t,ie)];P.I.push(X[0],X[1],X[2],X[0],X[2],X[3])}},V=[];for(let F of R){let{shape:te,holes:W}=F.extractPoints(24),j=An(te.map(_));sa(j)<0&&j.reverse();let oe=W.map(A=>{let Q=An(A.map(_));return sa(Q)>0&&Q.reverse(),Q}),k=So(j,-o),D=So(j,o);V.push(k),ne(k,D);let z=[];for(let A of oe){let Q=So(A,-o),K=So(A,o);ne(Q,K),z.push(K),J(L,[...Q].reverse(),[],0)}J(P,D,z,-t)}let ae=p.map(F=>new ce(...F));J(L,ae,V.map(F=>[...F].reverse()),0);let se=F=>gr(F.P,F.N,F.U,F.T,F.I);return{rest:C,face:se(L),floor:se(P)}}function Bn(r,e){let t=[],o=(n,a,i=0,c=0,h=0,p=0)=>t.push([nt(n,new ve().makeRotationY(p).setPosition(i,c,h)),a]);{let h=new It(1200,26,700,3,2.5),p=h.attributes.position,u=h.attributes.normal,l=[],s=[];for(let w=0;w<p.count;w++){let T=p.getX(w),C=p.getY(w),m=p.getZ(w),_=Math.abs(u.getZ(w))>.7,R=Math.sign(_?u.getZ(w):u.getY(w))||1;l.push(.5+(_?R*700/2-R*(C-26/2):m)/1220,.5+T/1220),_?s.push(0,-R,0,1):s.push(0,0,1,R)}h.setAttribute("uv",new be(new Float32Array(l),2)),h.setAttribute("tangent",new be(new Float32Array(s),4)),h.index||h.setIndex([...Array(p.count).keys()]),h.translate(0,-26/2,60),t.push([h,r])}{let n=e("#dcd8cf",.28),a=-292,i=-96,c=[[0,0],[33,0],[36,1.2],[38.6,5],[40.5,14],[41,40],[41,90],[40.6,92.4],[39.4,93.4],[38.2,92.6],[37.8,90],[37.6,60],[37.2,14],[34,7],[0,6]].map(p=>new ce(...p));o(new $a(c,72),n,a,0,i);let h=new Va([[38,78],[52,79],[64,70],[67,52],[61,33],[49,22],[38,19]].map(([p,u])=>new de(p,u,0)));o(new Xa(h,40,5,14).scale(1,1,1.25),n,a,0,i,3.6),o(new Ar(37.4,37.4,.4,64),e("#1b0d06",.06),a,80,i)}{let c=(s,w,T,C,m)=>{let _=Math.cos(-.2),R=Math.sin(-.2);o(s,w,300+T*_+m*R,C,10-T*R+m*_,-.2)},h=e("#34424a",.62),p=e("#e9e3d4",.85);c(new It(148,2.2,210,2,.9),h,0,1.1,0),c(new lr(143,9.6,204),p,1,7,0),c(new It(148,2.2,210,2,.9),h,0,12.9,0),c(new It(4,11.8,210,2,1.6),h,-72,7,0),c(new It(6,14.6,211,1,.5),e("#1c2327",.8),58,7,0);let u=(s,w,T,C,m,_,R)=>o(new Ar(T,C,w-s,R).rotateX(Math.PI/2).translate(0,0,(s+w)/2),_,300+m[0],14+3.6,10+m[1],.55),l=[-28,-8];u(-70,78,3.7,3.7,l,e("#c99a2e",.4),6),u(78,94,.9,3.7,l,e("#d9b88a",.7),18),u(94,98,.2,.9,l,e("#2a2b2d",.4),12),u(-80,-70,3.8,3.8,l,e("#b9bbbd",.3,1),24),u(-90,-80,3.6,3.6,l,e("#c97f79",.8),24)}return t}function Ln(r,e){let t=new Map,o=new ve,n=(u,l,s,w,T)=>{l.translate(s,w,T);let C=nt(l,o);t.has(u)?t.get(u).push(C):t.set(u,[C])},a=(u,l,s,w,T,C,m,_=.12)=>n(u,_?new It(T,C,m,1,Math.min(_,C*.45)):new lr(T,C,m),l,s+C/2,w),i=(u,l,s,w,T,C,m=28)=>n(u,new Ar(T,T,C,m),l,s+C/2,w),c=(u,l,s,w,T,C,m)=>{let _=new qa;_.absarc(0,0,T,0,7);let R=new cr;R.absarc(0,0,C,0,7),_.holes.push(R),n(u,new ja(_,{depth:m,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1,curveSegments:20}).rotateX(Math.PI/2),l,s+m,w)},h=(u,l,s,w=1.5)=>{c(e.steel,u,l,s,w,w*.42,.3),i(e.foam,u,l+.22,s,w*.5,.1)},p=(u,l,s,w,T)=>{let C=s/w;a(e.foam,u,2.05,l,T?2.9:s+1.6,.9,T?s+1.6:3.8,.1);for(let m=0;m<w;m++){let _=(m+.5)*C-s/2;a(m%3===1?e.dull:e.magnet,T?u:u+_,1.85,T?l+_:l,T?1.9:C-.35,.6,T?C-.35:2.8,.14)}};a(e.tray,0,2.7,223.4,284,.5,9.6,0);for(let u of[-1,1])a(e.tray,u*145.2,2.7,122,4.8,.5,196,0);for(let u of[-1,1])a(e.tray,0,2.1,223.4+u*4.5,278,.6,.5,.1),a(e.tray,u*147,2.1,122,.5,.6,190,.1);a(e.tape,0,2.5,19.6,292,.4,13.6,.1),a(e.tape2,-6,2.42,22.9,224,.1,5.2,0),a(e.tape2,31,2.38,16.6,150,.1,4.4,0);for(let u of[-1,1]){a(e.steel,u*127,1.95,223.6,20,.4,5.8,.16),a(e.steel,u*118.6,2.2,223.6,4,.4,3.4,.1),h(u*130.5,1.72,223.6,1.6),c(e.dull,u*123,1.85,223.6,1.25,.7,.2),a(e.dull,u*140.6,2,223.4,5.4,.5,5.2,.15),h(u*140.6,1.8,223.4,1.1),p(u*78,223.4,38,5),p(u*106,223.6,7,1),a(e.foam,u*99,2.1,223.4,3.4,.5,6.6,.1),a(e.dull,u*54.6,2.1,221.7,4.2,.5,2.4,.1),i(e.dull,u*47,2,223.4,3.2,.6),c(e.magnet,u*47,1.85,223.4,3.1,1.9,.25),i(e.foam,u*47,1.95,223.4,1.1,.1);for(let[l,s,w]of[[205,11,2],[174,15,3],[141,10,2],[103,15,3],[70,10,2],[38,9,2]])p(u*145.4,l,s,w,!0);for(let l of[190,157,122,86,54])a(e.foam,u*145.4,2.05,l,3,.6,13+r()*5,.1),a(e.dull,u*145.5,1.95,l+9.6,2.6,.4,2,.1);a(e.steel,u*131,1.95,19.4,24,.45,7.4,.18),a(e.steel,u*120.5,2.15,22,9,.4,3,.12),h(u*134,1.7,19.4,1.9),c(e.dull,u*126,1.85,18.6,1.3,.7,.2),a(e.dull,u*143,2,19.4,4.6,.5,6,.15),a(e.pcb,u*108,2.1,19.6,9,.4,8.6,.08);for(let l=0;l<9;l++)a([e.chip,e.gold,e.steel][r()*3|0],u*108+(r()-.5)*7,1.9,19.6+(r()-.5)*6.6,.6+r()*1.6,.25,.5+r()*1.1,.05)}a(e.pcb,0,2.15,223.2,84,.35,7,.08),a(e.steel,30.5,1.8,223.3,9,.4,5,.16),a(e.chip,-31.5,1.85,223.4,4.6,.35,4.2,.08),a(e.chip,20,1.9,224.4,2.6,.3,2.6,.08),a(e.magnet,-12,1.95,226.3,14,.25,.7,.05),a(e.ribbon,48,2.3,221,22,.12,2.2,0),a(e.ribbon,58,2.35,219.4,2.6,.12,4,0);for(let u of[-1,1])h(u*40,1.85,221.2,.9),c(e.gold,u*37.7,1.95,223.28,1.3,.75,.15);for(let u=0;u<110;u++){let l=(r()-.5)*80,s=220.4+r()*5.6;if(Math.abs(l)<4.6||Math.abs(l-30.5)<5.2||Math.abs(l+31.5)<3||Math.abs(l)>5&&Math.abs(l)<17.4&&s>220.6)continue;let w=r()<.16,T=w?1.4+r()*1.6:.35+r()*.5;a([e.chip,e.tan,e.tan,e.steel,e.chip,e.gold][r()*6|0],l,w?1.8:1.98,s,T,w?.4:.22,w?1.1+r():T*(r()<.5?.55:1.7),.04)}for(let u=0;u<4;u++)for(let l=0;l<84;l++)l%21>1&&a(e.pad,(l-41.5)*2.35,2.33,16.4+u*1.95,.8,.06,.5,0);return a(e.back,0,3.4,118,293,.6,206,0),a(e.back,0,3.45,122,281,.5,212,0),t}function Lt(r){let e=r>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function On(r,e,t){let o=new Float32Array(e*e),n=2*t+1;for(let c=0;c<3;c++)for(let[h,p]of[[1,e],[e,1]]){for(let u=0;u<e;u++){let l=0;for(let s=-t;s<=t;s++)l+=r[u*p+(s+e)%e*h];for(let s=0;s<e;s++)o[u*p+s*h]=l/n,l+=r[u*p+(s+t+1)%e*h]-r[u*p+(s-t+e)%e*h]}r.set(o)}let a=0,i=0;for(let c of r)a+=c;a/=r.length;for(let c of r)i+=(c-a)**2;i=Math.sqrt(i/r.length)||1;for(let c=0;c<r.length;c++)r[c]=(r[c]-a)/i;return r}var Ro=(r,e,t)=>{let o=new Float32Array(r*r);for(let n=0;n<o.length;n++)o[n]=t()-.5;return On(o,r,e)};function Nn(r,e){let t=new _e(r,e,e,me,bt);return t.wrapS=t.wrapT=ke,t.magFilter=t.minFilter=ye,t.needsUpdate=!0,t}function Wn(r,e,t){let o=new Uint8Array(e*e*4),n=e/t/2;for(let a=0;a<e;a++)for(let i=0;i<e;i++){let c=(r[a*e+(i+1)%e]-r[a*e+(i+e-1)%e])*n,h=(r[(a+1)%e*e+i]-r[(a+e-1)%e*e+i])*n,p=1/Math.hypot(c,h,1),u=(a*e+i)*4;o[u]=(-c*p*.5+.5)*255,o[u+1]=(-h*p*.5+.5)*255,o[u+2]=(p*.5+.5)*255,o[u+3]=255}return Nn(o,e)}function Gn(r,e){let t=Ro(r,1,Lt(3)),o=Ro(r,2,Lt(5)),n=Ro(r,24,Lt(9)),a=new Float32Array(r*r),i=new Uint8Array(r*r*4);for(let c=0;c<a.length;c++){a[c]=(t[c]*.7+o[c]*.9)*45e-5;let h=Math.max(0,Math.min(255,205+t[c]*12+o[c]*10+n[c]*1.5));i[c*4]=i[c*4+1]=i[c*4+2]=h,i[c*4+3]=255}return{normal:Wn(a,r,e),rough:Nn(i,r)}}function Un(r,e){let t=Lt(11),o=62,n=r/o,a=[],i=[],c=[],h=new Float32Array(r*r);for(let l=0;l<o*o;l++)a.push(t()),i.push(t()),c.push(.35+t()*.65);for(let l=0;l<r;l++)for(let s=0;s<r;s++){let w=s/n,T=l/n,C=w|0,m=T|0,_=0;for(let R=-1;R<2;R++)for(let L=-1;L<2;L++){let P=(m+R+o)%o*o+(C+L+o)%o,Y=Math.hypot(C+L+a[P]-w,m+R+i[P]-T);_=Math.max(_,c[P]*Math.max(0,1-Y*Y/1.1))}h[l*r+s]=_}let p=Ro(r,3,Lt(17)),u=On(h.slice(),r,1);for(let l=0;l<h.length;l++)h[l]=u[l]*.0085+p[l]*.0022;return Wn(h,r,e)}var zn=null,tl=()=>zn??(zn=(async()=>{try{let r=document.createElement("canvas");r.width=1,r.height=2;let e=r.getContext("2d",{willReadFrequently:!0});e.fillStyle="#f00",e.fillRect(0,0,1,1);let t=await createImageBitmap(await new Promise(o=>r.toBlob(o)),{imageOrientation:"flipY",colorSpaceConversion:"none"});return e.clearRect(0,0,1,2),e.drawImage(t,0,0),e.getImageData(0,1,1,1).data[0]>200}catch{return!1}})());async function vr(r,e){let t=new Blob([await Dr(r)],{type:"image/jpeg"}),o;if(await tl())o=new Wo(await createImageBitmap(t,{imageOrientation:"flipY",colorSpaceConversion:"none"})),o.flipY=!1;else{let n=new Image,a=URL.createObjectURL(t);n.src=a,await n.decode(),URL.revokeObjectURL(a),o=new Wo(n),o.flipY=!0}return e&&(o.colorSpace=jt),o.wrapS=o.wrapT=ke,o.generateMipmaps=!1,o.minFilter=ye,o.needsUpdate=!0,o}function Vn(r,{mat:e,slot:t,grain:o,canvasTex:n,put:a,rect:i,paint:c}){let{keys:h,f:p}=r;for(let R of["cover","bottom","deck"])e(R,o(.45,!1));for(let R of["rim","rimD","foot","cap","pad","key","frame"])e(R,o(.25,!1));for(let R=1;R<5;R++)e(`card${R}`,o(.4,!1));e("logo",{roughness:.42}),e("screw",{metalness:1,roughness:.32,color:"#b9ac98"}),e("ring",{color:"#5b5e61",roughness:.4}),e("screen",{color:"#050506",roughness:.09,specularIntensity:.8}),e("glass",{color:"#050506",roughness:.06,specularIntensity:.8}),e("under",{color:"#0a0a0b",roughness:.7});let u={lid_cover:"cover",lid_lower:"cover",lid_edge:"rim",lid_edge_rear:"rim",lid_logo:"logo",lid_glass:"glass",base_deck:"deck",base_notch_l:"deck",base_notch_r:"deck",base_touchpad:"pad",cap_l:"cap",cap_r:"cap"};for(let R of["base_bottom","base_wall_l","base_wall_r","base_release_l","base_release_r"])u[R]="bottom";for(let R of["base_edge","base_edge_rear","base_power","base_foot_rear"])u[R]="rimD";for(let R of["base_foot_l","base_foot_r"])u[R]="foot";for(let R=1;R<5;R++)u[`card_${R}`]=`card${R}`;let l=new Map([[r.screwM,"screw"],[r.slitM,"ring"],[r.frameM,"frame"],[r.keyM,"key"]]),s=R=>u[R.name]||l.get(R.material)||null,w=r.legends,T=(p.x0+p.x1)/2,C=(p.x1-p.x0)/2,m=p.z1-p.z0;for(let R of[0,1]){let L=document.createElement("canvas");L.width=w.width/2,L.height=w.height,L.getContext("2d").drawImage(w,-R*w.width/2,0),e(`legend${R}`,{map:n(L),transparent:!0,roughness:.6,color:"#f4f4f3"})}for(let R of h)for(let L of[0,1]){if(R.x1-R.x0>60)continue;let P=Math.max(R.x0+.6,L?T:-1e9),Y=Math.min(R.x1-.6,L?1e9:T);if(Y-P<.2)continue;let J=p.x0+L*C,ne=F=>(F-J)/C,V=F=>1-(F-p.z0)/m,ae=R.z0+.6,se=R.z1-.6;a("base",t[`legend${L}`],i(P,Y,ae,se,-.1,[[ne(P),V(ae)],[ne(Y),V(ae)],[ne(Y),V(se)],[ne(P),V(se)]],1))}a("base",t.under,i(p.x0+4,p.x1-4,p.z0+4,p.z1-4,-2.6,[[0,1],[1,1],[1,0],[0,0]],1));let _=n(r.gaps());return r.prints.forEach((R,L)=>{let P=R.geometry.parameters,Y=R.position.z;e(`print${L}`,{map:n(R.material.map.image),transparent:!0,roughness:.5,color:"#a9aaac"}),a("lid",t[`print${L}`],i(-P.width/2,P.width/2,Y-P.height/2,Y+P.height/2,.2,[[0,0],[1,0],[1,1],[0,1]],-1))}),{slotOf:s,paint(R){let L=Vo[R.top],P=Vo[R.bottom],Y=R.backlight&&si[R.keyboard].lit,J=(ne,V,ae)=>c(t[ne],{color:V},{solid:ae});J("cover",L.color,.6),J("rim",L.edge,.74),J("logo",L.logo,.42),J("bottom",P.color,.6),J("rimD",P.edge,.74),J("foot",P.foot||P.edge,.74),J("cap",ii[R.hinge].color,.66),J("pad",ni[R.trackpad].color,.5),J("deck","#d5d5d5",.6),J("key","#a4a4a4",.6),J("frame","#111213",.5),R.cards.forEach((ne,V)=>c(t[`card${V+1}`],Yt[ne],{trans:.88,dist:2.8}));for(let ne of[0,1]){let V=t[`legend${ne}`];V.emissive.set("#eaf0ff"),V.emissiveMap=Y?V.map:null,V.emissiveIntensity=Y?.16:0}t.under.emissive.set("#dfe8ff"),t.under.emissiveMap=Y?_:null,t.under.emissiveIntensity=Y?.14:0}}}function qn(r,{slot:e,mat:t,grain:o,canvasTex:n,put:a,rect:i,size:c,peb:h,solid:p,convert:u,paint:l}){let{P:s,sheets:w,groups:T}=r,C=new ve,m=Mt.graphite.color,_=F=>F.group.visible,[R,L,P]=w;for(let F of["cover","deck","bottom"])t(F,{metalness:1,...o(1)});t("pad",{metalness:1,...o(.5)});for(let F of["bezel","relief","key","numkey","macrokey","modA","modB","cap"])t(F,o(.35,!1));for(let F=1;F<7;F++)t(`card${F}`,o(.4,!1));t("capFace",{normalMap:h}),t("capFloor"),t("logo",{roughness:.1}),t("brk",{roughness:.8}),t("ring",{color:"#c4c6c8",roughness:.4}),t("screen",{color:"#1e1f20",roughness:.42,specularIntensity:.5}),t("lit",{color:"#f4e7c0",roughness:.4}),t("glass",{color:"#ffffff",roughness:.04,transmission:1,ior:1.45,thickness:.3});for(let F of["under","underN","underM"])t(F,{roughness:.6});let Y={lid_cover:"cover",lid_logo:"logo",lid_bezel:"bezel",lid_switch_mic:"bezel",lid_switch_cam:"bezel",lid_switch_mic_mark:"relief",lid_switch_cam_mark:"relief",lid_brk_mic:"brk",lid_brk_cam:"brk",tp_plate:"deck",tp_space_a:"deck",tp_space_b:"deck",one_plate:"deck",tp_pad:"pad",one_pad:"pad",base_power_rim:"ring",mod_a:"modA",mod_b:"modB",shell_cap:"cap",gpu_top:"cap"};for(let F of["base_bottom","base_release_l","base_release_r","base_latch_l","base_latch_r","shell_grille","gpu_grille"])Y[F]="bottom";let J={key:"key",num:"numkey",macro:"macrokey"},ne=F=>{let[te,W,j]=F.name.split("_");return Y[F.name]||j!==void 0&&W!=="frame"&&J[te]||(te==="card"?`card${W}`:F.name==="led_cover"?"glass":F.material===r.litM?"lit":null)};{let F=(T.shell.visible?s.shell_cap:s.gpu_top).geometry,te={lo:new de(0,At.y,At.z),up:new de(0,...At.up),left:At.left,width:At.width,mid:At.mid,only:j=>j<-141},W=la(F,{...te,contour:Pn(F,te)});a("base",e.cap,nt(W.rest,C)),a("base",e.capFace,W.face),a("base",e.capFloor,W.floor)}{let F=new ve,te=.9;r.inner.updateMatrixWorld(!0);let W=r.lidIn.matrixWorld.clone().invert();r.inner.traverse(j=>{j.isMesh&&(F.multiplyMatrices(W,j.matrixWorld).premultiply(C.clone().makeTranslation(0,te,0)),a("lid",u(j.material),nt(j.geometry,F)))}),a("lid",u(p),nt(new lr(345,.8,248),new ve().makeTranslation(0,3.4,143)))}let V=[];function ae(F,te){let W=F.draw.legends,{f:j}=F,oe=j.x1-j.x0,k=F.legends.geometry,D=F.group.position.x,z=k.attributes.uv,A=k.attributes.position,Q=k.attributes.normal,K=te===1?1:.56;for(let ie=0;ie<te;ie++){let X=ie*(1-K),he=S=>{let I=document.createElement("canvas");return I.width=Math.round(W.width*K),I.height=W.height,I.getContext("2d").drawImage(S,-X*W.width,0),n(I)},Z=`legend${V.length}`;t(Z,{map:he(W),transparent:!0,roughness:.6});let le=e[Z].map;V.push({m:e[Z],b:F,white:le,get color(){return this.c??(this.c=he(kr(W)))}});let fe=[],f=[],g=[],d=[],b=[],O=new Map,q=X+K;for(let S of F.keys)S.half=te===1||(S.x0+S.x1)/2<(j.x0+j.x1)/2?0:1;let E=F.keys.find(S=>S.x1-S.x0>60),M=S=>F.keys.find(I=>I.x0-.01<=A.getX(S)&&I.x1+.01>=A.getX(S)&&I.z0-.01<=A.getZ(S)&&I.z1+.01>=A.getZ(S));for(let S=0;S<k.index.count;S+=3){let I=[0,1,2].map(U=>k.index.getX(S+U)),G=M(I[0]);if(!(!G||G===E||G.half!==ie))for(let U of I)O.has(U)||(O.set(U,O.size),fe.push(A.getX(U)+D,A.getY(U)+.012,A.getZ(U)),f.push(Q.getX(U),Q.getY(U),Q.getZ(U)),g.push((z.getX(U)-X)/K,z.getY(U)),d.push(1,0,0,1)),b.push(O.get(U))}if(a("base",e[Z],rl(fe,f,g,d,b)),E&&E.half===ie){let S=E.x0+2,I=E.x0+16,G=E.z0+1.5,U=E.z1-1.5,re=$=>(($-j.x0)/oe-X)/K,y=$=>1-($-j.z0)/(j.z1-j.z0),x=E.mesh.geometry.boundingBox.max.y;re(I)<q&&a("base",e[Z],i(S+D,I+D,G,U,x+.02,[[re(S),y(G)],[re(I),y(G)],[re(I),y(U)],[re(S),y(U)]],1))}}}R.legends&&ae(R,2),_(L)&&ae(L,1);let se=[];for(let[F,te]of[[R,"under"],[L,"underN"],[P,"underM"]])if(_(F)){let{f:W}=F,j=F.group.position.x,oe={},k=(D,z)=>oe[D]??(oe[D]=n(z()));a("base",e[te],i(W.x0+j+4,W.x1+j-4,W.z0+4,W.z1-4,-1.25,[[4,4],[-4,4],[-4,-4],[4,-4]].map(([D,z])=>[(D<0?1:0)+D/(W.x1-W.x0),(z<0?0:1)-z/(W.z1-W.z0)]),1)),se.push({o:e[te],b:F,switches:()=>k("s",F.draw.switches),glow:D=>k(D?"gr":"g",()=>{let z=Pr(F.keys,Math.min(c,2048),!0);return D?kr(z):z}),gaps:D=>k(D?"pr":"p",()=>{let z=hi(F.keys,1024);return D?kr(z):z})})}return{slotOf:ne,paint(F){let te=li[F.bezel],W=Et[F.keyboard],j=Mt.silver,oe=F.backlight;l(e.bezel,te,{}),l(e.relief,te,{}),te.clear||e.relief.color.multiplyScalar(F.bezel==="black"?1.5:.85),e.brk.color.set(te.clear?"#2a2c2e":"#121314"),l(e.cover,j,{}),l(e.deck,j,{}),l(e.pad,j,{}),e.pad.roughness=.37,e.pad.color.multiplyScalar(.93),l(e.bottom,j,{}),e.bottom.roughness=.48,e.bottom.color.multiplyScalar(.96);for(let k of["cap","capFace","capFloor"])l(e[k],{color:"#242527"},{solid:k==="capFloor"?.34:.54});e.capFace.normalScale.setScalar(.8),e.logo.color.set("#08090a"),e.logo.specularIntensity=.6,F.cards.forEach((k,D)=>l(e[`card${D+1}`],Yt[k],{trans:.88,dist:2.8})),F.modules.forEach((k,D)=>l(e[D?"modB":"modA"],Cr[k].led?Cr.black:Cr[k],{}));for(let[k,D]of[["key",W],["numkey",Et.black],["macrokey",Et.clear]])l(e[k],D,{solid:.48,glass:!0,dist:14,rough:.16,trans:.97}),D.clear||e[k].color.set("#141516");for(let k of V){let D=k.b===R?W:Et.black,z=!!D.rgb;k.m.opacity=D.legends?1:0,k.m.color.set("#eceded"),k.m.emissive.set(z?"#ffffff":"#e4ecff"),k.m.emissiveMap=z&&oe?k.color:null,k.m.emissiveIntensity=oe?z?.5:.12:0}for(let k of se){let D=k.b===R?W:k.b===L?Et.black:Et.clear,z=!!D.rgb;k.o.map=D.clear?k.switches():null,k.o.color.set(D.clear?"#d8d8d6":"#0a0a0b"),k.o.emissive.set(z?"#ffffff":"#dfe8ff"),k.o.emissiveMap=oe?D.clear?k.glow(z):k.gaps(z):null,k.o.emissiveIntensity=oe?D.clear?.5:.16:0}e.lit.emissive.set("#f3f5ff"),e.lit.emissiveIntensity=oe?1.6:0}}}var rl=(r,e,t,o,n)=>{let a=new Pe;for(let[i,c,h]of[["position",r,3],["normal",e,3],["uv",t,2],["tangent",o,4]])a.setAttribute(i,new be(new Float32Array(c),h));return a.setIndex(new be(new Uint32Array(n),1)),a};var Mo=8;function jn(r,e,t,o){let n=r.getContext(),a=e._generator.geometry,i=e._generator.bvh,{position:c,normal:h,tangent:p}=a.attributes,u=a.index.array,l=i._indirectBuffer,s=i._roots[0],w=new Float32Array(s),T=new Uint32Array(s),C=new Uint16Array(s),m=s.byteLength/32,_=[...e._generator.staticGeometryGenerator._getMeshes()],R=new Map,L=0;for(let D of _)R.set(D,L),L+=D.geometry.attributes.position.count;let P=o.map(D=>{let z=D.map(X=>({m:X,o:R.get(X),n:X.geometry.attributes.position.count})),A=Math.min(...z.map(X=>X.o)),Q=Math.max(...z.map(X=>X.o+X.n));if(Q-A!==z.reduce((X,he)=>X+he.n,0))throw new Error("mesh ranges are not contiguous");let K=new Uint8Array(m),ie=[];for(let X=m-1;X>=0;X--){let he=X*Mo;if(C[he*2+15]===65535)for(let Z=T[he+6],le=Z+C[he*2+14];Z<le;Z++){let fe=u[l[Z]*3];fe>=A&&fe<Q&&(K[X]=1)}else(K[X+1]||K[X+T[he+6]])&&(K[X]=1);K[X]&&ie.push(X)}return{parts:z,lo:A,hi:Q,list:Uint32Array.from(ie)}}),Y=new Ce,J=c.array,ne=h.array,V=p.array;function ae({parts:D}){for(let{m:z,o:A,n:Q}of D){let K=z.geometry.attributes,ie=K.position.array,X=K.normal.array,he=K.tangent.array,Z=z.matrixWorld.elements,le=Y.getNormalMatrix(z.matrixWorld).elements;for(let fe=0;fe<Q;fe++){let f=fe*3,g=(A+fe)*3,d=ie[f],b=ie[f+1],O=ie[f+2],q=1/(Z[3]*d+Z[7]*b+Z[11]*O+Z[15]);J[g]=(Z[0]*d+Z[4]*b+Z[8]*O+Z[12])*q,J[g+1]=(Z[1]*d+Z[5]*b+Z[9]*O+Z[13])*q,J[g+2]=(Z[2]*d+Z[6]*b+Z[10]*O+Z[14])*q,d=X[f],b=X[f+1],O=X[f+2];let E=le[0]*d+le[3]*b+le[6]*O,M=le[1]*d+le[4]*b+le[7]*O,S=le[2]*d+le[5]*b+le[8]*O,I=1/(Math.sqrt(E*E+M*M+S*S)||1);ne[g]=E*I,ne[g+1]=M*I,ne[g+2]=S*I;let G=fe*4,U=(A+fe)*4;d=he[G],b=he[G+1],O=he[G+2],E=Z[0]*d+Z[4]*b+Z[8]*O,M=Z[1]*d+Z[5]*b+Z[9]*O,S=Z[2]*d+Z[6]*b+Z[10]*O,I=1/(Math.sqrt(E*E+M*M+S*S)||1),V[U]=E*I,V[U+1]=M*I,V[U+2]=S*I}}}let se=t.bvh.bvhBounds.image,F=t.bvh.position.image,te=t.attributesArray.image;function W(D,z){let A=se.data,Q=se.width;for(let K=0;K<D.length;K++){let ie=D[K],X=ie*Mo,he=1/0,Z=1/0,le=1/0,fe=-1/0,f=-1/0,g=-1/0;if(C[X*2+15]===65535)for(let b=T[X+6],O=b+C[X*2+14];b<O;b++)for(let q=0;q<3;q++){let E=u[l[b]*3+q]*3,M=J[E],S=J[E+1],I=J[E+2];M<he&&(he=M),M>fe&&(fe=M),S<Z&&(Z=S),S>f&&(f=S),I<le&&(le=I),I>g&&(g=I)}else{let b=X+Mo,O=X+T[X+6]*Mo;he=Math.min(w[b],w[O]),Z=Math.min(w[b+1],w[O+1]),le=Math.min(w[b+2],w[O+2]),fe=Math.max(w[b+3],w[O+3]),f=Math.max(w[b+4],w[O+4]),g=Math.max(w[b+5],w[O+5])}w[X]=he,w[X+1]=Z,w[X+2]=le,w[X+3]=fe,w[X+4]=f,w[X+5]=g;let d=ie*8;A[d]=he,A[d+1]=Z,A[d+2]=le,A[d+4]=fe,A[d+5]=f,A[d+6]=g,z[ie*2/Q|0]=1}}function j(D,z,A,Q=-1){let K=r.properties.get(D).__webglTexture,{width:ie,height:X,data:he}=D.image,Z=Q<0?n.TEXTURE_2D:n.TEXTURE_2D_ARRAY;if(!K){D.needsUpdate=!0;return}r.state.bindTexture(Z,K,n.TEXTURE0);let le=((Q<0?0:Q*X)+z)*ie*4;Q<0?n.texSubImage2D(Z,0,0,z,ie,A-z,n.RGBA,n.FLOAT,he,le):n.texSubImage3D(Z,0,0,z,Q,ie,A-z,1,n.RGBA,n.FLOAT,he,le)}function oe(D){let z=new Uint8Array(se.height),A=r.state.pixelStorei?r.state:n;for(let[Q,K]of[[n.UNPACK_FLIP_Y_WEBGL,!1],[n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1],[n.UNPACK_ALIGNMENT,4],[n.UNPACK_ROW_LENGTH,0],[n.UNPACK_SKIP_ROWS,0],[n.UNPACK_SKIP_PIXELS,0]])A.pixelStorei(Q,K);for(let Q of D.map(K=>P[K])){ae(Q);let{lo:K,hi:ie}=Q,X=te.data,he=te.width*te.height*4,Z=F.data;for(let le=K;le<ie;le++){let fe=le*3,f=le*4;Z[f]=J[fe],Z[f+1]=J[fe+1],Z[f+2]=J[fe+2],X[f]=ne[fe],X[f+1]=ne[fe+1],X[f+2]=ne[fe+2],X[he+f]=V[f],X[he+f+1]=V[f+1],X[he+f+2]=V[f+2]}j(t.bvh.position,Math.floor(K/F.width),Math.ceil(ie/F.width));for(let le of[0,1])j(t.attributesArray,Math.floor(K/te.width),Math.ceil(ie/te.width),le)}for(let Q of D)W(P[Q].list,z);if(D.length>1)for(let Q of D)W(P[Q].list,z);for(let Q=0;Q<z.length;Q++)if(z[Q]){let K=Q+1;for(;K<z.length&&(z[K]||z[K+1]||z[K+2]);)K++;j(t.bvh.bvhBounds,Q,Math.min(K,z.length)),Q=K}}function k(){let D=new de,z=new Ce,A=0,Q=(Z,le,fe)=>{A=Math.max(A,Math.abs(Z[le]-Math.fround(fe.x)),Math.abs(Z[le+1]-Math.fround(fe.y)),Math.abs(Z[le+2]-Math.fround(fe.z)))};for(let Z of _){let le=R.get(Z),fe=Z.geometry.attributes;z.getNormalMatrix(Z.matrixWorld);for(let f=0;f<fe.position.count;f++)Q(J,(le+f)*3,D.fromBufferAttribute(fe.position,f).applyMatrix4(Z.matrixWorld)),Q(ne,(le+f)*3,D.fromBufferAttribute(fe.normal,f).applyNormalMatrix(z)),Q(V,(le+f)*4,D.fromBufferAttribute(fe.tangent,f).transformDirection(Z.matrixWorld))}let K=w.slice();i.refit();let ie=0,X=0,he=0;for(let Z=0;Z<m;Z++)for(let le=0;le<6;le++){let fe=K[Z*8+le],f=w[Z*8+le];ie=Math.max(ie,Math.abs(fe-f)),(le<3?fe>f:fe<f)&&X++,se.data[Z*8+le+(le>2?1:0)]!==fe&&he++}return w.set(K),{worst:A,slack:ie,outside:X,tex:he}}return{apply:oe,check:k}}var $n="out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",xr=(r,e,t={})=>new qe({glslVersion:Er,uniforms:r,vertexShader:$n,fragmentShader:e,depthTest:!1,depthWrite:!1,blending:We,toneMapped:!1,...t}),ue=r=>({value:r}),Yn=.9,Xn=()=>xr({map:ue(null),exposure:ue(Yn)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D map;uniform float exposure;
void main(){vec3 c=texture(map,vUv).rgb;c=mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));
float p=max(c.r,max(c.g,c.b));if(p>.76){float n=min(p,.94),k=.0576/(1.-n)-.24+.76;c*=k/max(p,1e-4);}
float x=min(c.r,min(c.g,c.b)),off=x>=.04?.04:sqrt(max(x,0.)/6.25)-x;o=vec4((c+off)/exposure,1.);}`);var Kn=()=>new qe({glslVersion:Er,side:Je,toneMapped:!1,blending:We,uniforms:{color:ue(new He),emissive:ue(new He),map:ue(null),emissiveMap:ue(null),flags:ue(new de),cap:ue(32),id:ue(1)},vertexShader:"out vec2 vU;out vec3 vN;out float vD;void main(){vU=uv;vN=mat3(modelMatrix)*normal;vec4 p=modelViewMatrix*vec4(position,1.);vD=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:`precision highp float;layout(location=0) out vec4 a;layout(location=1) out vec4 b;layout(location=2) out vec4 c_;in vec2 vU;in vec3 vN;in float vD;uniform vec3 color,emissive,flags;uniform float cap,id;uniform sampler2D map,emissiveMap;
void main(){vec4 c=vec4(color,1.);if(flags.x>.5)c*=texture(map,vU);if(flags.z<.999&&c.a*flags.z<.5)discard;vec3 e=emissive;if(flags.y>.5)e*=texture(emissiveMap,vU).rgb;a=vec4(c.rgb+.05,cap);b=vec4(normalize(vN)*(gl_FrontFacing?1.:-1.),vD);c_=vec4(e,id);}`}),Qn=()=>new qe({glslVersion:Er,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:We,uniforms:{map:ue(null),inv:ue(new ve),cam:ue(new ve),rot:ue(new Ce)},vertexShader:$n,fragmentShader:`precision highp float;layout(location=0) out vec4 a;layout(location=1) out vec4 b;layout(location=2) out vec4 c;in vec2 vUv;uniform sampler2D map;uniform mat4 inv,cam;uniform mat3 rot;
void main(){vec4 p=inv*vec4(vUv*2.-1.,1.,1.);vec3 d=normalize(rot*mat3(cam)*(p.xyz/p.w));vec2 q=vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);a=vec4(0.);b=vec4(0.,0.,0.,1e5);c=vec4(textureLod(map,q,0.).rgb,0.);}`}),Zn=`vec3 sharp(sampler2D t,vec2 uv,vec2 sz){vec2 p=uv*sz,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,o=w2/w12;vec2 a=(c-1.)/sz,b=(c+o)/sz,d=(c+2.)/sz;
vec3 s=textureLod(t,vec2(b.x,a.y),0.).rgb*w12.x*w0.y+textureLod(t,vec2(a.x,b.y),0.).rgb*w0.x*w12.y+textureLod(t,b,0.).rgb*w12.x*w12.y+textureLod(t,vec2(d.x,b.y),0.).rgb*w3.x*w12.y+textureLod(t,vec2(b.x,d.y),0.).rgb*w12.x*w3.y;return s/(w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y);}`,st=()=>ue(new ve),Jn=()=>xr({low:ue(null),la:ue(null),lb:ue(null),lc:ue(null),ga:ue(null),gb:ue(null),gc:ue(null),pb:ue(null),pc:ue(null),hl:ue(null),invP:st(),cam:st(),vp:st(),pvp:st(),lvp:st(),motion:ue([0,1,2,3].map(()=>new ve)),rest:ue(0),fresh:ue(1),gloss:ue(99)},`precision highp float;out vec4 oL;in vec2 vUv;
uniform sampler2D low,la,lb,lc,ga,gb,gc,pb,pc,hl;uniform mat4 invP,cam,vp,pvp,lvp,motion[4];uniform float rest,fresh,gloss;
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec2 uvOf(vec4 p){return p.xy/p.w*.5+.5;}
${Zn}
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
else if(n>0.)oL=vec4(h,n);else if(aw>0.)oL=vec4(min(any_/aw,vec3(4.)),.03);else oL=vec4(vec3(.5),.01);}`),es=`float share(float still,float hist){if(still<.5)return 0.;float k=2.2*hist*(1.-smoothstep(30.,80.,still));return still/(still+k);}
float held(sampler2D t,ivec2 p){float m=0.;ivec2 S=textureSize(t,0)-1;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)m=max(m,texelFetch(t,clamp(p+ivec2(x,y),ivec2(0),S),0).a);return m;}`,ts=()=>xr({hl:ue(null),ga:ue(null),gb:ue(null),gc:ue(null),hc:ue(null),invP:st(),cam:st(),vp:st(),pvp:st(),motion:ue(null),rest:ue(0),fresh:ue(1),keep:ue(.12)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D hl,ga,gb,gc,hc;uniform mat4 invP,cam,vp,pvp,motion[4];uniform float rest,fresh,keep;
vec2 uvOf(vec4 p){return p.xy/p.w*.5+.5;}
vec3 soft(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));}vec3 hard(vec3 c){return c/max(1.-max(c.r,max(c.g,c.b)),.02);}
${Zn}
void main(){ivec2 px=ivec2(gl_FragCoord.xy),S=textureSize(ga,0);vec3 now=vec3(0.),lo=vec3(9.),hi=vec3(-9.);float sure=0.,best=1e9;ivec2 near=px;
for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ivec2 t=clamp(px+ivec2(x,y),ivec2(0),S-1);vec4 l=texelFetch(hl,t,0),e=texelFetch(gc,t,0);float d=texelFetch(gb,t,0).w;if(d<best){best=d;near=t;}bool ok=e.a<.5||l.a>.02;vec3 c=soft(l.rgb*texelFetch(ga,t,0).rgb+e.rgb);if(x==0&&y==0){now=c;sure=e.a<.5?1.:clamp(l.a,.02,1.);}if(ok){lo=min(lo,c);hi=max(hi,c);}}
if(hi.r<lo.r){lo=hi=now;}
vec2 at=(vec2(near)+.5)/vec2(S);vec4 v=invP*vec4(at*2.-1.,0.,1.);v.xyz*=-best/v.z;vec4 W=cam*vec4(v.xyz,1.);int g=int(texelFetch(gc,near,0).a+.5)/128;vec4 q=pvp*(best>9e4?W:motion[g]*W);vec2 huv=vUv+uvOf(q)-uvOf(vp*W);
if(fresh>.5||q.w<=0.||any(lessThan(huv,vec2(0.)))||any(greaterThan(huv,vec2(1.)))){o=vec4(hard(now),1.);return;}
vec3 h=rest>.5?soft(texelFetch(hc,px,0).rgb):clamp(soft(max(sharp(hc,huv,vec2(S)),0.)),lo,hi);float speed=length((huv-vUv)*vec2(S));o=vec4(hard(mix(h,now,max(keep,.24*smoothstep(6.,40.,speed))*sure)),1.); /* fast movement: rely on the light history, or grain is drawn out into streaks */}`),rs=()=>xr({still:ue(null),hl:ue(null),hc:ue(null),ga:ue(null),gc:ue(null),count:ue(0)},`precision highp float;in vec2 vUv;layout(location=0) out vec4 o;layout(location=1) out vec4 oc;uniform sampler2D still,hl,hc,ga,gc;uniform float count;${es}
void main(){ivec2 p=ivec2(gl_FragCoord.xy),S=textureSize(hl,0)-1;vec4 h=texelFetch(hl,p,0),e=texelFetch(gc,p,0);vec3 s=textureLod(still,vUv,0.).rgb;oc=vec4(mix(texelFetch(hc,p,0).rgb,s,share(count,held(hl,p))),1.);o=h;if(h.a<=0.)return;
for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)if(abs(texelFetch(gc,clamp(p+ivec2(x,y),ivec2(0),S),0).a-e.a)>.5)return;
o=vec4(mix(h.rgb,min(max(s-e.rgb,0.)/texelFetch(ga,p,0).rgb,vec3(40.)),share(count,h.a)),min(32.,h.a+count));}`),os=()=>xr({hl:ue(null),hc:ue(null),still:ue(null),count:ue(0),exposure:ue(Yn)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D hl,hc,still;uniform float count,exposure;${es}
vec3 neutral(vec3 c){float x=min(c.r,min(c.g,c.b)),off=x<.08?x-6.25*x*x:.04;c-=off;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float n=1.-.0576/(p+.24-.76);c*=n/p;return mix(vec3(n),c,1./(.15*(p-n)+1.));}
void main(){ivec2 S=textureSize(hc,0),p=clamp(ivec2(vUv*vec2(S)),ivec2(0),S-1);vec3 c=texelFetch(hc,p,0).rgb;if(count>.5)c=mix(c,textureLod(still,vUv,0.).rgb,share(count,held(hl,p)));c=max(neutral(c*exposure),0.);o=vec4(mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)),1.);}`);var al=50*Math.PI/180,il=r=>r&&1.25*r**.4,Eo=r=>new Promise(e=>setTimeout(e,r));async function vh(r,e){let{renderer:t,camera:o,base:n,lidIn:a,P:i,keys:c,f:h}=r,p=r.id!=="13",u=t.getContext();if(!t.capabilities.isWebGL2||!u.getExtension("EXT_color_buffer_float")||!u.getExtension("OES_texture_float_linear"))throw new Error("float targets missing");let l=Math.min(innerWidth,innerHeight)<600,s=l?1024:2048,w=new ze(null),T=(v,H)=>{let B=t.getRenderTarget(),N=t.autoClear;t.autoClear=!1,t.setRenderTarget(H),w.material=v,w.render(t),t.setRenderTarget(B),t.autoClear=N},C=(v,H,B={})=>new Xe(v,H,{type:Ie,minFilter:ye,magFilter:ye,depthBuffer:!1,...B}),m=!1;t.debug.onShaderError=(v,H,B,N)=>{m=!0,console.warn("Realistic shader:",(v.getProgramInfoLog(H)||v.getShaderInfoLog(N)||v.getShaderInfoLog(B)||"").slice(0,400))};let _={},R=v=>_[v]??(_[v]=(async()=>{let[H,B]=await Promise.all([Dr(`desk/${v}.hdr`).then(nl),vr(`desk/${v}.jpg`)]),N=C(B.image.width,B.image.height,{wrapS:ke}),ee=Xn();return ee.uniforms.map.value=B,T(ee,N),ee.dispose(),B.image.close?.(),B.dispose(),N.texture.mapping=H.mapping=qt,{env:H,bg:N}})().catch(H=>{throw delete _[v],H})),L=v=>v.light==="night"?"night":"day",P=L(r.state()),Y=P,[J,ne,V,ae]=await Promise.all([R(P),vr("desk/oak.jpg",!0),vr("desk/oak_normal.jpg"),vr("desk/oak_rough.jpg")]);await Eo(0);let se=l?512:1024,F=Gn(se,_o);await Eo(0);let te=Un(se,12);await Eo(0);let W=v=>{let H=new Ir(v);return H.colorSpace=jt,H.generateMipmaps=!1,H.minFilter=ye,H},j,oe;if(!p){let v=fi(c,s*2),H=B=>{let N=document.createElement("canvas");return N.width=v.width/2,N.height=v.height,N.getContext("2d").drawImage(v,-B*v.width/2,0),W(N)};j=[H(0),H(1)],oe=W(Pr(c,s))}let k={},D=(v,H={})=>k[v]=Object.assign(new Go({side:Je,...H}),{name:v}),z=(v,H=!0)=>({normalMap:F.normal,normalScale:new ce(v,v),...H?{roughnessMap:F.rough}:{}});if(!p){for(let v of["cover","deck","pad","power","bottom"])D(v,{metalness:1,...z(v==="pad"||v==="power"?.5:1)});for(let v of["bezel","relief","strip","key","key1","key2"])D(v,z(.35,!1));D("stripFace",{normalMap:te}),D("stripFloor");for(let v=1;v<5;v++)D(`card${v}`,z(.4,!1));for(let v of[0,1])D(`legend${v}`,{map:j[v],transparent:!0,roughness:.6});D("logo",{roughness:.1}),D("brk",{roughness:.8}),D("under",{roughness:.6}),D("ring",{color:"#c4c6c8",roughness:.4}),D("screw",{metalness:1,roughness:.32}),D("screen",{color:"#1e1f20",roughness:.42,specularIntensity:.5})}D("desk",{color:"#fff",map:ne,normalMap:V,normalScale:new ce(.7,.7),roughnessMap:ae,roughness:1});let A=(v,H,B=0)=>new Go({color:v,roughness:H,metalness:B,side:Je}),Q={steel:A("#eeece7",.3,1),dull:A("#8b8c8c",.42,1),magnet:A("#f4f3f0",.2,1),tray:A("#8b8d8f",.6),tape:A("#4b4d50",.42),tape2:A("#606368",.3),foam:A("#0c0d0e",.95),pcb:A("#16241c",.45),chip:A("#101112",.4),gold:A("#d0a050",.28,1),tan:A("#a08a6c",.5),ribbon:A("#a8692c",.35),pad:A("#8f8878",.35,.8),back:A("#141516",.7)},K={base:new Map,lid:new Map,caps:new Map},ie=(v,H,B)=>{let N=K[v];N.has(H)?N.get(H).push(B):N.set(H,[B])},X=new Map,he={lid_cover:"cover",lid_logo:"logo",lid_bezel:"bezel",lid_switch_mic:"bezel",lid_switch_cam:"bezel",lid_switch_mic_mark:"relief",lid_switch_cam_mark:"relief",lid_brk_mic:"brk",lid_brk_cam:"brk",base_deck:"deck",base_touchpad:"pad",base_power:"power",base_bottom:"bottom",base_release_l:"bottom",base_release_r:"bottom",base_power_ring:"ring",card_1:"card1",card_2:"card2",card_3:"card3",card_4:"card4"},Z=v=>(X.has(v)||X.set(v,Object.assign(A("#fff",.5),{color:v.color.clone().multiplyScalar(v===r.rubber?.45:1),roughness:Math.max(.12,v.roughness),metalness:v.metalness,clearcoat:v.clearcoat||0})),X.get(v)),le=(v,H,B,N,ee,Me,we)=>{let Oe=we;return gr([v,ee,B,H,ee,B,H,ee,N,v,ee,N],Array(4).fill([0,Oe,0]).flat(),Me.flat(),Array(4).fill([1,0,0,1]).flat(),Oe>0?[0,2,1,0,3,2]:[0,1,2,0,2,3])};n.parent.updateMatrixWorld(!0);let fe=p&&(r.id==="12"?Vn:qn)(r,{slot:k,mat:D,grain:z,canvasTex:W,put:ie,rect:le,size:s,peb:te,convert:Z,paint:ft,solid:new Ka({color:"#0c0d0e",roughness:.8})}),f=new ve;for(let[v,H]of[["base",n],["lid",a],...r.capsIn?[["caps",r.capsIn]]:[]]){let B=H.matrixWorld.clone().invert(),N=ee=>r.skip.has(ee)||r.groups&&Object.values(r.groups).includes(ee)&&!ee.visible;H.traverse(ee=>{if(!ee.isMesh||ee.name==="lid_panel"||ee.name==="lid_hinge_cap"||ee.name==="shell_cap"||ee.name==="gpu_top")return;for(let we=ee;we;we=we.parent)if(N(we))return;f.multiplyMatrices(B,ee.matrixWorld),r.cardIn.some(we=>we===ee.parent)&&f.premultiply(new ve().makeTranslation(0,1.05,0));let Me=p?fe.slotOf(ee):ee.name.startsWith("key_")?(()=>{let we=ee.name.slice(4);return ui.has(we)?"key2":ci.has(we)?"key1":"key"})():he[ee.name]||(ee.material===r.screwM?"screw":null);ie(v,Me?k[Me]:Z(ee.material),nt(ee.geometry,f))})}if(await Eo(0),!p){let v=new ve,H=Hn(i.lid_hinge_cap.geometry);ie("lid",k.strip,nt(H.rest,v)),ie("lid",k.stripFace,H.face),ie("lid",k.stripFloor,H.floor);for(let[B,N]of Ln(Lt(21),Q))for(let ee of N)ie("lid",B,ee)}if(!p){let v=(h.x0+h.x1)/2,H=(h.x1-h.x0)/2,B=h.z1-h.z0;for(let N of c)for(let ee of[0,1]){let Me=Math.max(N.x0+.5,ee?v:-1e9),we=Math.min(N.x1-.5,ee?1e9:v);if(we-Me<.2)continue;let Oe=h.x0+ee*H,Ye=yt=>(yt-Oe)/H,Ze=yt=>1-(yt-h.z0)/B,Vt=N.z0+.4,Te=N.z1-.4;ie("base",k[`legend${ee}`],le(Me,we,Vt,Te,.055,[[Ye(Me),Ze(Vt)],[Ye(we),Ze(Vt)],[Ye(we),Ze(Te)],[Ye(Me),Ze(Te)]],1))}ie("base",k.under,le(h.x0,h.x1,h.z0,h.z1,-1.74,[[0,1],[1,1],[1,0],[0,0]],1))}{let v=r.id==="12"?r.picture:i.lid_display.geometry.boundingBox,H=r.id==="13"?.8:0,B=r.state().fold==="tent"?[[1,1],[0,1],[0,0],[1,0]]:[[0,0],[1,0],[1,1],[0,1]];ie("lid",k.screen,le(v.min.x+H,v.max.x-H,v.min.z+H,v.max.z-H,v.min.y-.05,B,-1))}let g=new nr,d=new St,b=new St,O=new St,q=new St,E=new St,M=new St,S=[g,O,q,M],I=v=>Math.max(0,S.indexOf(v.parent));b.add(q),E.add(M),d.add(O,b,E),g.add(d),b.position.copy(r.lid.position),q.position.copy(a.position),r.caps&&(E.position.copy(r.caps.position),M.position.copy(r.capsIn.position));let G=[],U=(v,H,B)=>{let N=new Rt(H,B);v.add(N),G.push(N),N.uuid=I(N)+N.uuid};for(let[v,H]of[["base",O],["lid",q],["caps",M]])for(let[B,N]of K[v])U(H,Fn(N),B);for(let[v,H]of Bn(k.desk,A))U(g,v,H);g.environment=J.env,g.background=J.bg.texture,g.environmentRotation.y=g.backgroundRotation.y=al;let re=console.warn;console.warn=(...v)=>/WebGLPathTracer/.test(v[0])||re(...v);let y=new yo(t);console.warn=re,y.textureSize.set(s,s),y.synchronizeRenderSize=!1,y.renderToCanvas=!1,y.filterGlossyFactor=.6;let x=y._pathTracer,$=y._lowResPathTracer,xe=x.material,Re=new Ht;$.material=xe,xe.textures=Re.texture;let Ge=(v,H)=>{if(!xe.fragmentShader.includes(v))throw new Error("path tracer shader changed");xe.fragmentShader=xe.fragmentShader.replaceAll(v,H)};Ge("color = surf.transmission * surf.color;","color = vec3(surf.transmission);"),Ge("color *= mix( vec3( 1.0 ), albedo.rgb, transmissionFactor );",""),Ge("color *= 1.0 - surf.transmission;",""),xe.uniforms.paired={value:0},Ge("uniform float filterGlossyFactor;","uniform float filterGlossyFactor; uniform float paired;"),Ge("vec2 jitteredUv = vUv + vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );","vec2 jitteredUv = vUv + ( 1.0 - paired ) * vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );"),Ge("albedo.a < rand( 3 )","albedo.a < ( paired > 0.5 ? 0.5 : rand( 3 ) )"),Ge("albedo.a < rand( 10 )","albedo.a < ( paired > 0.5 ? 0.5 : rand( 10 ) )"),xe.fragmentShader=xe.fragmentShader.replace("gl_FragColor.a *= opacity;",`gl_FragColor.rgb=any(isnan(gl_FragColor.rgb))||any(isinf(gl_FragColor.rgb))?vec3(0.):min(gl_FragColor.rgb,vec3(9.));
gl_FragColor.a *= opacity;`);let Ue=!!u.getExtension("EXT_float_blend");x.alpha=$.alpha=!Ue;let Ee=v=>{let H=new Xe(4,4,{count:v?3:2,type:Ie,minFilter:ge,magFilter:ge,depthBuffer:v});if(v)H.textures[1].type=pe;else for(let B of H.textures)B.minFilter=B.magFilter=ye;return H},Fe=[Ee(!0),Ee(!0)],Ve=[C(4,4),C(4,4)],tt=[C(4,4),C(4,4)],je=Ee(!0),lt=Ee(!1),ct=ts(),vt=Jn(),xt=os(),zt=rs(),rt=Qn(),Io=new Rt(new Ya(2,2),rt);Io.frustumCulled=!1;let ca=new nr;ca.add(Io),rt.uniforms.map.value=J.bg.texture;for(let v of[vt,xt,zt])v.uniforms.still&&(v.uniforms.still.value=x.target.texture);let as=new He("#fff"),tr=G.map((v,H)=>{let B=Kn(),N=v.material;return B.uniforms.id.value=I(v)*128+H%127+1,{q:v,o:N,g:B,key:null,changed:!1}}),is=v=>v.transmission>.5?14.5:v.metalness>.5?14:v.roughness<.3?9:32;function ns(){let v=!1;for(let H of tr){let{o:B,g:N}=H,ee=N.uniforms;B.transmission>.5?ee.color.value.copy(B.attenuationColor).lerp(as,.25):ee.color.value.copy(B.color),ee.emissive.value.copy(B.emissive).multiplyScalar(B.emissiveIntensity),ee.map.value=B.map,ee.emissiveMap.value=B.emissiveMap,ee.flags.value.set(B.map?1:0,B.emissiveMap?1:0,B.transparent?B.opacity:1);let Me=[B.color.getHex(),B.transmission,B.attenuationColor.getHex(),B.roughness,B.metalness,B.opacity,!!B.map].join();H.key!==null&&H.key!==Me&&(H.changed=v=!0),H.key=Me}return v}let Ot=l?200:320,ot=null,Ao=!1,Nt=!1,Wt="move",rr=!0,ua=0,at=l?.3:.45,Qe=null,fa=0,Fo=null,ha=0,da=[1],ut=0,Co=null,ko=null,Po=null,or=!1,De={refit:0,builds:0,moves:[],passMs:0,compile:0},yr=0,Gt=!1,ma=null,pa=!1,ar=v=>{v!==ma&&(ma=v,e(v))};function Do(){let v=ot.view==="underside",H=v?0:r.lidDeg(),B=r.follow&&!v?[...r.root.position.toArray(),...r.root.quaternion.toArray()].join():"";if(H===Co&&v===ko&&B===Po)return!1;if(da=v!==ko||B!==Po?r.caps?[0,1,2]:[0,1]:r.caps?[1,2]:[1],Co=H,ko=v,Po=B,b.rotation.x=-H*Math.PI/180,r.follow)if(v)b.position.copy(r.lidRest),E.rotation.x=0;else return b.position.copy(r.lid.position),E.rotation.copy(r.caps.rotation),d.position.copy(r.root.position),d.quaternion.copy(r.root.quaternion),g.updateMatrixWorld(!0),!0;let N=r.rest(ot);return d.rotation.set(v?0:N.tilt,0,v?Math.PI:0),d.position.set(0,v?N.flipped:N.y,0),g.updateMatrixWorld(!0),!0}let Ho=new ce;function ga(){let v=t.domElement,H=v.clientWidth||1,B=v.clientHeight||1,N=l?5e5:17e5,ee=Math.min(devicePixelRatio||1,1.5),Me=Math.min(ee,Math.sqrt(N/(H*B)));return{w:H,h:B,k:Me}}let Be=new $t,$e={vp:new ve,m:[0,1,2,3].map(()=>new ve),valid:!1},it={vp:new ve,m:[0,1,2,3].map(()=>new ve)};Be.matrixAutoUpdate=Be.matrixWorldAutoUpdate=!1;let br=0,Bo=0,ir=0,va=(v,H)=>{let B=1,N=0;for(;v>0;)B/=H,N+=B*(v%H),v=Math.floor(v/H);return N};function xa(v,H,B){return Be.matrixWorld.copy(o.matrixWorld),Be.matrixWorldInverse.copy(o.matrixWorldInverse),Be.projectionMatrix.copy(o.projectionMatrix),Be.projectionMatrix.elements[8]+=(va(B,2)-.5)*2/v,Be.projectionMatrix.elements[9]+=(va(B,3)-.5)*2/H,Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be}function ya(v){let H=t.getRenderTarget(),B=t.autoClear;rt.uniforms.inv.value.copy(Be.projectionMatrixInverse),rt.uniforms.cam.value.copy(Be.matrixWorld),rt.uniforms.rot.value.setFromMatrix4(new ve().makeRotationY(g.backgroundRotation.y).invert());let N=g.background,ee=g.environment,Me=t.shadowMap.enabled;g.background=g.environment=null;for(let{q:we,o:Oe,g:Ye,changed:Ze}of tr)we.material=Ye,we.visible=!(Oe.transparent&&!Oe.opacity),Ye.uniforms.cap.value=is(Oe)*(Ze?-1:1);t.setRenderTarget(v),t.autoClear=!1,t.clear(),t.render(ca,Be),t.render(g,Be),t.shadowMap.enabled=Me;for(let{q:we,o:Oe}of tr)we.material=Oe,we.visible=!0;g.background=N,g.environment=ee,t.setRenderTarget(H),t.autoClear=B}let ba=()=>Wt==="still"?Math.floor(x.samples+.001):0;function Lo(){let v=xt.uniforms;v.hl.value=Ve[0].texture,v.hc.value=tt[0].texture,v.still.value=x.target.texture,v.count.value=ba(),T(xt,null),ha=performance.now()}let wa=v=>{Qe=u.fenceSync(u.SYNC_GPU_COMMANDS_COMPLETE,0),u.flush(),fa=performance.now(),Fo=v},ss=()=>{if(!Qe)return!0;if(u.getSyncParameter(Qe,u.SYNC_STATUS)!==u.SIGNALED)return!1;u.deleteSync(Qe),Qe=null;let v=Fo;return Fo=null,v?.(performance.now()-fa),!0},zo=null,Ta=()=>{let v=performance.now();zo.apply(da),De.refit=performance.now()-v};function Sa(){let v=Do();v&&(Ta(),at=Math.min(at,.38));let{w:H,h:B,k:N}=ga(),ee=Math.round(Math.max(64,H*N*at)),Me=Math.round(Math.max(48,B*N*at));if(o.updateMatrixWorld(),br=br%4096+1,y.bounces=4,y.transmissiveBounces=7,xe.uniforms.paired.value=1,$.setSize(ee,Me),$.setCamera(xa(ee,Me,br)),$.reset(),$.update(),$.samples<1)return;t.getDrawingBufferSize(Ho);let we=Ho.x,Oe=Ho.y;if(Fe[0].width!==we||Fe[0].height!==Oe){for(let Se of[...Fe,...Ve,...tt,lt])Se.setSize(we,Oe);$e.valid=!1}let Ye=Ve[0].texture,Ze=tt[0].texture,Vt=ba();if(Vt&&$e.valid){let Se=zt.uniforms;Se.still.value=x.target.texture,Se.hl.value=Ye,Se.hc.value=Ze,Se.ga.value=Fe[0].textures[0],Se.gc.value=Fe[0].textures[2],Se.count.value=Vt,T(zt,lt),[Ye,Ze]=lt.textures}ns()&&(ir=3),(je.width!==ee||je.height!==Me)&&je.setSize(ee,Me),ya(je);let Te=vt.uniforms;Te.lvp.value.multiplyMatrices(Be.projectionMatrix,Be.matrixWorldInverse),Fe.reverse(),xa(we,Oe,br),ya(Fe[0]);for(let Se of tr)Se.changed=!1;it.vp.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),it.m[1].copy(O.matrixWorld),it.m[2].copy(q.matrixWorld),it.m[3].copy(M.matrixWorld);for(let Se of[1,2,3])Te.motion.value[Se].copy(it.m[Se]).invert().premultiply($e.m[Se]);let yt=$e.valid&&!ir&&it.vp.elements.every((Se,Oo)=>Math.abs(Se-$e.vp.elements[Oo])<1e-9)&&!v;Bo=yt?Bo+1:0,Te.low.value=$.target.texture,[Te.la.value,Te.lb.value,Te.lc.value]=je.textures,[Te.ga.value,Te.gb.value,Te.gc.value]=Fe[0].textures,Te.pb.value=Fe[1].textures[1],Te.pc.value=Fe[1].textures[2],Te.hl.value=Ye,Te.invP.value.copy(Be.projectionMatrixInverse),Te.cam.value.copy(o.matrixWorld),Te.vp.value.copy(it.vp),Te.pvp.value.copy($e.vp),Te.rest.value=yt?1:0,Te.fresh.value=$e.valid?0:1,Te.gloss.value=ir?1.5:99,ir&&ir--,Ve.reverse(),T(vt,Ve[0]);let ht=ct.uniforms;ht.hl.value=Ve[0].texture,[ht.ga.value,ht.gb.value,ht.gc.value]=Fe[0].textures,ht.hc.value=Ze,ht.motion.value=Te.motion.value;for(let Se of["invP","cam","vp","pvp","rest","fresh"])ht[Se].value=Te[Se].value;ht.keep.value=yt?1/Math.min(24,8+Bo):.14,tt.reverse(),T(ct,tt[0]),$e.vp.copy(it.vp);for(let Se of[1,2,3])$e.m[Se].copy(it.m[Se]);$e.valid=!0,rr=!1,Wt="move",Lo(),or||(or=!0,De.compile=performance.now()-De.t0,ar("Rendering 0 %")),wa(Se=>{De.moves.push([performance.now(),Se]),De.moves.length>400&&De.moves.shift();let Oo=Math.sqrt((v?80:95)/Math.max(Se,8));at=Math.min(l?.5:.75,Math.max(l?.22:.28,at*Math.min(1.25,Math.max(.6,Oo))))})}function ls(){let{w:v,h:H,k:B}=ga();Wt="still",y.bounces=4,y.transmissiveBounces=7,xe.uniforms.paired.value=0,x.setSize(v*B,H*B),o.updateMatrixWorld(),x.setCamera(o),x.reset(),Gt=!1,yr=performance.now();let N=De.moves.at(-1)?.[1]||200,ee=N/(at*at)*1.4;_a(ee)}function _a(v){let H=Math.min(64,Math.max(1,Math.ceil(v/70))),B=Math.ceil(Math.sqrt(H)),N=Math.ceil(H/B);x.tiles.set(B,N)}function cs(){if(!Nt||document.hidden||!ss())return;let v=performance.now();if(m)throw new Error("shader not supported");if(rr)return Sa();if(Wt==="move"){if(v-ua<260)return Sa();ls()}if(Gt)return;let H=Math.floor(x.samples+.001);x.update();let B=Math.floor(x.samples+.001);B>H&&((B<12||performance.now()-ha>160||B>=Ot)&&Lo(),ar(B>=Ot?"":pa&&B<3?"Realistic is slow on this device.":`Rendering ${Math.round(B/Ot*100)} %`),B>=Ot&&(Gt=!0,De.doneAt=performance.now())),wa(()=>{B>H&&(De.passMs=performance.now()-yr,yr=performance.now(),pa=De.passMs>4e3,_a(De.passMs))})}function Ra(){if(clearTimeout(ut),!(!Nt||document.hidden)){try{cs()}catch(v){Nt=!1,r.fail(v);return}!Gt||rr||Qe?ut=setTimeout(Ra,Qe?3:0):ut=0}}let Ma=()=>{Nt&&!ut&&(ut=setTimeout(Ra,0))},Ea=()=>{ut=0,yr=performance.now(),Ma()};document.addEventListener("visibilitychange",Ea);let Ut=(v=0)=>{rr=!0,Gt=!1,ua=performance.now()-v,or&&ar("Rendering 0 %"),Ma()};function ft(v,H,B){v.metalness=0,v.transmission=0,v.ior=1.5,v.thickness=0,v.attenuationDistance=1/0,v.clearcoat=0,v.specularIntensity=1;let N=H.color===Mt.graphite.color;if(v.color.set(H.color),H.metal)v.metalness=1,v.color.set(N?"#2f3032":"#eae9e6"),v.roughness=N?.5:.42;else if(H.clear){let ee=new He(H.color);v.color.copy(ee),B.glass&&v.color.set("#fff"),v.transmission=B.trans??.83,v.ior=1.54,v.thickness=1,v.roughness=B.rough??.3,v.attenuationColor.copy(ee),v.attenuationDistance=B.dist??4}else v.roughness=B.solid??.5}function Ia(v){let H=ot;ot=v;let B=r.lidDeg()>2;if(p?fe.paint(v):fs(v),k.ring.emissive.set("#f6f8ff"),k.ring.emissiveIntensity=v.power&&B?.75:0,v.light==="night")for(let N of Object.values(k))N!==k.screen&&N.emissiveMap!==void 0&&N.emissive.getHex()&&(N.emissiveIntensity=il(N.emissiveIntensity));if(k.screen.emissive.set("#fff"),k.screen.emissiveMap=r.wall,k.screen.emissiveIntensity=v.screen&&B?v.light==="night"?.8:1.05:0,us(v),H){let N=performance.now();y.updateMaterials(),De.materials=performance.now()-N,Ut(120)}}function us(v){let H=L(v);H!==P&&(P=H,R(H).then(({env:B,bg:N})=>{P!==H||Ao||(Y=H,g.environment=B,g.background=rt.uniforms.map.value=N.texture,y.updateEnvironment(),$e.valid=!1,Ut(120))}).catch(B=>{Ao||(console.warn("Room not loaded:",B?.message||B),ar("This light could not be loaded."))}))}function fs(v){let H=Uo[v.bezel],B=ai[v.keyboard];ft(k.bezel,H,{}),ft(k.relief,H,{}),H.clear||k.relief.color.multiplyScalar(H.color===Uo.black.color?1.5:.85);for(let N of["strip","stripFace","stripFloor"])ft(k[N],H,{solid:N==="stripFloor"?.38:.46,rough:N==="stripFloor"?.24:.32});k.stripFace.normalScale.setScalar(H.clear?.8:1),k.brk.color.set(H.clear?"#66696b":"#121314");for(let[N,ee]of[["cover","top"],["deck","deck"],["bottom","bottom"]])ft(k[N],Mt[v[ee]],{});for(let N of["pad","power"])ft(k[N],Mt[v.deck],{}),k[N].roughness=v.deck==="silver"?.37:.4,k[N].color.multiplyScalar(.93);k.logo.color.set(v.top==="silver"?"#08090a":"#0a0b0c"),k.logo.specularIntensity=.6,k.screw.color.set(v.bottom==="silver"?"#b9b8b5":"#4c4d50"),v.cards.forEach((N,ee)=>ft(k[`card${ee+1}`],Yt[N],{trans:.88,dist:2.8}));for(let[N,ee]of[["key",null],["key1",B.accent],["key2",B.accent2]])ft(k[N],ee?{color:ee}:B,{solid:.48,glass:!0,dist:14,rough:.16,trans:.97}),!B.clear&&!ee&&k[N].color.set("#141516");for(let N of[0,1]){let ee=k[`legend${N}`];ee.opacity=B.legends?1:0,ee.color.set("#eceded"),ee.emissive.set("#e4ecff"),ee.emissiveIntensity=v.backlight?.12:0}k.under.map=B.clear?oe:null,k.under.color.set(B.clear?"#d8d8d6":"#0a0a0b"),k.under.emissive.set("#dfe8ff"),k.under.emissiveIntensity=v.backlight?B.clear?.28:.1:0}Ia(r.state()),Co=null;let hs=ot.view;ot={...ot,view:"front"},Do(),ot={...ot,view:hs};let Aa=await _n();y.setBVHWorker(Aa),De.t0=performance.now(),await y.setSceneAsync(g,o),Aa.dispose(),De.builds=1,De.bvh=performance.now()-De.t0;let ds=y._generator.generate.bind(y._generator);return y._generator.generate=(...v)=>{let H=y._generator.bvh,B=ds(...v);return B.bvh!==H&&De.builds++,B},zo=jn(t,y,xe,[O,q,...r.caps?[M]:[]].map(v=>G.filter(H=>H.parent===v))),x.update(),x.reset(),Do()&&Ta(),{check:()=>zo.check(),dispose(){Ao=!0,document.removeEventListener("visibilitychange",Ea),Qe&&(u.deleteSync(Qe),Qe=null),y.dispose(),$.dispose(),w.dispose(),Re.dispose();for(let N of Object.values(_))N.then(({env:ee,bg:Me})=>{ee.dispose(),Me.dispose()},()=>{});for(let N of[...Fe,...Ve,...tt,je,lt])N.dispose();for(let N of[vt,ct,xt,zt,rt,...tr.map(ee=>ee.g)])N.dispose();Io.geometry.dispose();let v=N=>{(N?.isTexture||N?.isWebGLRenderTarget)&&N.dispose()},H=xe.uniforms;for(let{value:N}of Object.values(H))if(N!==r.wall&&(v(N),N&&!N.isTexture&&typeof N=="object"))for(let ee of Object.values(N))v(ee);for(let N of Object.values(y))v(N);let B=new Set([ne,V,ae,F.normal,F.rough,te]);for(let N of G){N.geometry.dispose();for(let ee of["map","emissiveMap","normalMap","roughnessMap"])N.material[ee]&&N.material[ee]!==r.wall&&B.add(N.material[ee]);N.material.dispose()}for(let N of B)N.dispose();t.debug.onShaderError=null},apply:Ia,touch:Ut,stats:De,slot:k,scene:g,pt:y,get samples(){return rr||Wt==="move"?0:Math.floor(x.samples+.001)},get ready(){return or},get lit(){return Y},get done(){return Gt},get mode(){return Wt},get scale(){return at},get max(){return Ot},set max(v){Ot=v},start(){Nt=!0,Ut()},stop(){Nt=!1,clearTimeout(ut),ut=0,ar("")},present(){or&&Lo()},moved(){Ut()},resize(){Ut()}}}function nl(r){let e=new wo().setDataType(pe).parse(r),t=new _e(e.data,e.width,e.height,me,pe);return t.colorSpace=Mr,t.minFilter=t.magFilter=ye,t.flipY=!0,t.needsUpdate=!0,t}export{vh as createRealistic};
