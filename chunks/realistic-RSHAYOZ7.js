import{A as Cr,B as ui,C as kr,D as fi,G as hi,H as mi,S as Ua,T as Dr,U as di,_ as It,a as Wa,b as ai,c as Rt,d as jt,e as Ga,f as oi,g as ii,h as ni,j as si,k as Mt,l as Fr,x as li,y as ci}from"./chunk-PQ6QMVIG.js";import{a as pi,b as gi,c as vi,d as xi,e as yi,f as bi,g as $t}from"./chunk-L6K6BHI4.js";import{$ as Oa,A as zo,B as Lo,C as wr,D as st,E as pe,F as Ee,G as de,H as wt,I as Oo,Ia as Ir,J as Tr,Ja as Er,K as Sr,L as _r,La as qo,Ma as cr,Na as jo,Oa as Ar,Pa as $o,Qa as Yo,R as Vt,S as Rr,T as Mr,Ua as Ue,V as ce,Va as Xo,W as No,Wa as Na,X as me,Y as Fe,_ as Wo,a as gs,aa as Ze,ab as Ko,ba as $e,bb as Qo,ca as Go,cb as Zo,da as Uo,e as Co,ea as ve,eb as qt,f as ko,g as Qe,ga as Tt,h as Ge,ha as Pe,hb as Jo,i as br,ia as sr,j as Do,k as Po,ka as Vo,la as be,ma as St,n as Ut,nb as ei,o as Ce,oa as ke,ob as ti,p as Le,pb as ri,q as Ho,r as ge,rb as ht,tb as Ae,u as ye,ua as lr,va as _t,x as Bo,y as bt,ya as Te,z as La}from"./chunk-GE4NJZMQ.js";function vs(r){switch(r){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function xs(r){switch(r){case 1:return wt;case 2:return Tr;case 3:return de;case 4:return de}}function wi(r){switch(r){case 1:return Oo;case 2:return Sr;case 3:return _r;case 4:return _r}}var Pr=class extends Te{constructor(){super(),this.minFilter=ge,this.magFilter=ge,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,a=e.itemSize,n=e.count;if(t!==null){if(a*n%t!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");e.itemSize=t,e.count=n*a/t}let o=e.itemSize,i=e.count,c=e.normalized,h=e.array.constructor,d=h.BYTES_PER_ELEMENT,u=this._forcedType,l=o;if(u===null)switch(h){case Float32Array:u=pe;break;case Uint8Array:case Uint16Array:case Uint32Array:u=st;break;case Int8Array:case Int16Array:case Int32Array:u=wr;break}let s,w,T,_,p=vs(o);switch(u){case pe:T=1,w=xs(o),c&&d===1?(_=h,p+="8",h===Uint8Array?s=bt:(s=La,p+="_SNORM")):(_=Float32Array,p+="32F",s=pe);break;case wr:p+=d*8+"I",T=c?Math.pow(2,h.BYTES_PER_ELEMENT*8-1):1,w=wi(o),d===1?(_=Int8Array,s=La):d===2?(_=Int16Array,s=zo):(_=Int32Array,s=wr);break;case st:p+=d*8+"UI",T=c?Math.pow(2,h.BYTES_PER_ELEMENT*8-1):1,w=wi(o),d===1?(_=Uint8Array,s=bt):d===2?(_=Uint16Array,s=Lo):(_=Uint32Array,s=st);break}l===3&&(w===de||w===_r)&&(l=4);let R=Math.ceil(Math.sqrt(i))||1,M=l*R*R,P=new _(M),D=e.normalized;e.normalized=!1;for(let Y=0;Y<i;Y++){let K=l*Y;P[K]=e.getX(Y)/T,o>=2&&(P[K+1]=e.getY(Y)/T),o>=3&&(P[K+2]=e.getZ(Y)/T,l===4&&(P[K+3]=1)),o>=4&&(P[K+3]=e.getW(Y)/T)}e.normalized=D,this.internalFormat=p,this.format=w,this.type=s,this.image.width=R,this.image.height=R,this.image.data=P,this.needsUpdate=!0,this.dispose(),e.itemSize=a,e.count=n}},Yt=class extends Pr{constructor(){super(),this._forcedType=st}};var Xt=class extends Pr{constructor(){super(),this._forcedType=pe}};var Hr=class{constructor(){this.index=new Yt,this.position=new Xt,this.bvhBounds=new Te,this.bvhContents=new Te,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if(ws(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let a=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==a.length)if(t.index)this._cachedIndexAttr=t.index.clone();else{let n=bi(yi(t));this._cachedIndexAttr=new be(n,1,!1)}bs(t,a,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:a,bvhContents:n}=this;e&&e.dispose(),t&&t.dispose(),a&&a.dispose(),n&&n.dispose()}};function bs(r,e,t){let a=t.array,n=r.index?r.index.array:null;for(let o=0,i=e.length;o<i;o++){let c=3*o,h=3*e[o];for(let d=0;d<3;d++)a[c+d]=n?n[h+d]:h+d}}function ws(r,e,t){let a=r._roots;if(a.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let n=a[0],o=new Uint16Array(n),i=new Uint32Array(n),c=new Float32Array(n),h=n.byteLength/32,d=2*Math.ceil(Math.sqrt(h/2)),u=new Float32Array(4*d*d),l=Math.ceil(Math.sqrt(h)),s=new Uint32Array(2*l*l);for(let w=0;w<h;w++){let T=w*32/4,_=T*2,p=T;for(let R=0;R<3;R++)u[8*w+0+R]=c[p+0+R],u[8*w+4+R]=c[p+3+R];if(pi(_,o)){let R=vi(_,o),M=gi(T,i),P=-65536|R;s[w*2+0]=P,s[w*2+1]=M}else{let R=i[T+6],M=xi(T,i);s[w*2+0]=M,s[w*2+1]=R}}e.image.data=u,e.image.width=d,e.image.height=d,e.format=de,e.type=pe,e.internalFormat="RGBA32F",e.minFilter=ge,e.magFilter=ge,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose(),t.image.data=s,t.image.width=l,t.image.height=l,t.format=Sr,t.type=st,t.internalFormat="RG32UI",t.minFilter=ge,t.magFilter=ge,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose()}var Et={};gs(Et,{bvh_distance_functions:()=>Ti,bvh_ray_functions:()=>qa,bvh_struct_definitions:()=>Si,common_functions:()=>Va});var Va=`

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
`;var Ti=`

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
`;var qa=`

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
`;var Si=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var Pl=`
	${Va}
	${qa}
`;function Br(r,e,t=0){if(r.isInterleavedBufferAttribute){let a=r.itemSize;for(let n=0,o=r.count;n<o;n++){let i=n+t;e.setX(i,r.getX(n)),a>=2&&e.setY(i,r.getY(n)),a>=3&&e.setZ(i,r.getZ(n)),a>=4&&e.setW(i,r.getW(n))}}else{let a=e.array,n=a.constructor,o=a.BYTES_PER_ELEMENT*r.itemSize*t;new n(a.buffer,o,r.array.length).set(r.array)}}function At(r,e=null){let t=r.array.constructor,a=r.normalized,n=r.itemSize,o=e===null?r.count:e;return new be(new t(n*o),n,a)}function mt(r,e){if(!r&&!e)return!0;if(!!r!=!!e)return!1;let t=r.count===e.count,a=r.normalized===e.normalized,n=r.array.constructor===e.array.constructor,o=r.itemSize===e.itemSize;return!(!t||!a||!n||!o)}function Ts(r){let e=r[0].index!==null,t=new Set(Object.keys(r[0].attributes));if(!r[0].getAttribute("position"))throw new Error("StaticGeometryGenerator: position attribute is required.");for(let a=0;a<r.length;++a){let n=r[a],o=0;if(e!==(n.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let i in n.attributes){if(!t.has(i))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+i+'" attribute exists among all geometries, or in none of them.');o++}if(o!==t.size)throw new Error("StaticGeometryGenerator: All geometries must have the same number of attributes.")}}function Ss(r){let e=0;for(let t=0,a=r.length;t<a;t++)e+=r[t].getIndex().count;return e}function _s(r){let e=0;for(let t=0,a=r.length;t<a;t++)e+=r[t].getAttribute("position").count;return e}function Rs(r,e,t){r.index&&r.index.count!==e&&r.setIndex(null);let a=r.attributes;for(let n in a)a[n].count!==t&&r.deleteAttribute(n)}function _i(r,e={},t=new ke){let{useGroups:a=!1,forceUpdate:n=!1,skipAssigningAttributes:o=[],overwriteIndex:i=!0}=e;Ts(r);let c=r[0].index!==null,h=c?Ss(r):-1,d=_s(r);if(Rs(t,h,d),a){let l=0;for(let s=0,w=r.length;s<w;s++){let T=r[s],_;c?_=T.getIndex().count:_=T.getAttribute("position").count,t.addGroup(l,_,s),l+=_}}if(c){let l=!1;if(t.index||(t.setIndex(new be(new Uint32Array(h),1,!1)),l=!0),l||i){let s=0,w=0,T=t.getIndex();for(let _=0,p=r.length;_<p;_++){let R=r[_],M=R.getIndex();if(!(!n&&!l&&o[_]))for(let D=0;D<M.count;++D)T.setX(s+D,M.getX(D)+w);s+=M.count,w+=R.getAttribute("position").count}}}let u=Object.keys(r[0].attributes);for(let l=0,s=u.length;l<s;l++){let w=!1,T=u[l];if(!t.getAttribute(T)){let R=r[0].getAttribute(T);t.setAttribute(T,At(R,d)),w=!0}let _=0,p=t.getAttribute(T);for(let R=0,M=r.length;R<M;R++){let P=r[R],D=!n&&!w&&o[R],Y=P.getAttribute(T);if(!D)if(T==="color"&&p.itemSize!==Y.itemSize)for(let K=_,ie=Y.count;K<ie;K++)Y.setXYZW(K,p.getX(K),p.getY(K),p.getZ(K),1);else Br(Y,p,_);_+=Y.count}}}function Ri(r,e,t){let a=r.index,o=r.attributes.position.count,i=a?a.count:o,c=r.groups;c.length===0&&(c=[{count:i,start:0,materialIndex:0}]);let h=r.getAttribute("materialIndex");if(!h||h.count!==o){let u;t.length<=255?u=new Uint8Array(o):u=new Uint16Array(o),h=new be(u,1,!1),r.deleteAttribute("materialIndex"),r.setAttribute("materialIndex",h)}let d=h.array;for(let u=0;u<c.length;u++){let l=c[u],s=l.start,w=l.count,T=Math.min(w,i-s),_=Array.isArray(e)?e[l.materialIndex]:e,p=t.indexOf(_);for(let R=0;R<T;R++){let M=s+R;a&&(M=a.getX(M)),d[M]=p}}}function Mi(r,e){if(!r.index){let t=r.attributes.position.count,a=new Array(t);for(let n=0;n<t;n++)a[n]=n;r.setIndex(a)}if(!r.attributes.normal&&e&&e.includes("normal")&&r.computeVertexNormals(),!r.attributes.uv&&e&&e.includes("uv")){let t=r.attributes.position.count;r.setAttribute("uv",new be(new Float32Array(t*2),2,!1))}if(!r.attributes.uv2&&e&&e.includes("uv2")){let t=r.attributes.position.count;r.setAttribute("uv2",new be(new Float32Array(t*2),2,!1))}if(!r.attributes.tangent&&e&&e.includes("tangent"))if(r.attributes.uv&&r.attributes.normal)r.computeTangents();else{let t=r.attributes.position.count;r.setAttribute("tangent",new be(new Float32Array(t*4),4,!1))}if(!r.attributes.color&&e&&e.includes("color")){let t=r.attributes.position.count,a=new Float32Array(t*4);a.fill(1),r.setAttribute("color",new be(a,4))}}function Kt(r){let e=0;if(r.byteLength!==0){let t=new Uint8Array(r);for(let a=0;a<r.byteLength;a++){let n=t[a];e=(e<<5)-e+n,e|=0}}return e}function Ii(r){let e=r.uuid,t=Object.values(r.attributes);r.index&&(t.push(r.index),e+=`index|${r.index.version}`);let a=Object.keys(t).sort();for(let n of a){let o=t[n];e+=`${n}_${o.version}|`}return e}function Ei(r){let e=r.skeleton;return e?(e.boneTexture||e.computeBoneTexture(),`${Kt(e.boneTexture.image.data.buffer)}_${e.boneTexture.uuid}`):null}var zr=class{constructor(e=null){this.matrixWorld=new ve,this.geometryHash=null,this.skeletonHash=null,this.primitiveCount=-1,e!==null&&this.updateFrom(e)}updateFrom(e){let t=e.geometry,a=(t.index?t.index.count:t.attributes.position.count)/3;this.matrixWorld.copy(e.matrixWorld),this.geometryHash=Ii(t),this.primitiveCount=a,this.skeletonHash=Ei(e)}didChange(e){let t=e.geometry,a=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===Ii(t)&&this.skeletonHash===Ei(e)&&this.primitiveCount===a)}};var Ft=new me,Ct=new me,kt=new me,Ai=new Ze,Lr=new me,ja=new me,Fi=new Ze,Ci=new Ze,Or=new ve,ki=new ve;function Di(r,e,t){let a=r.skeleton,n=r.geometry,o=a.bones,i=a.boneInverses;Fi.fromBufferAttribute(n.attributes.skinIndex,e),Ci.fromBufferAttribute(n.attributes.skinWeight,e),Or.elements.fill(0);for(let c=0;c<4;c++){let h=Ci.getComponent(c);if(h!==0){let d=Fi.getComponent(c);ki.multiplyMatrices(o[d].matrixWorld,i[d]),Ms(Or,ki,h)}}return Or.multiply(r.bindMatrix).premultiply(r.bindMatrixInverse),t.transformDirection(Or),t}function $a(r,e,t,a,n){Lr.set(0,0,0);for(let o=0,i=r.length;o<i;o++){let c=e[o],h=r[o];c!==0&&(ja.fromBufferAttribute(h,a),t?Lr.addScaledVector(ja,c):Lr.addScaledVector(ja.sub(n),c))}n.add(Lr)}function Ms(r,e,t){let a=r.elements,n=e.elements;for(let o=0,i=n.length;o<i;o++)a[o]+=n[o]*t}function Is(r){let{index:e,attributes:t}=r;if(e)for(let a=0,n=e.count;a<n;a+=3){let o=e.getX(a),i=e.getX(a+2);e.setX(a,i),e.setX(a+2,o)}else for(let a in t){let n=t[a],o=n.itemSize;for(let i=0,c=n.count;i<c;i+=3)for(let h=0;h<o;h++){let d=n.getComponent(i,h),u=n.getComponent(i+2,h);n.setComponent(i,h,u),n.setComponent(i+2,h,d)}}return r}function Pi(r,e={},t=new ke){e={applyWorldTransforms:!0,attributes:[],...e};let a=r.geometry,n=e.applyWorldTransforms,o=e.attributes.includes("normal"),i=e.attributes.includes("tangent"),c=a.attributes,h=t.attributes;for(let M in t.attributes)(!e.attributes.includes(M)||!(M in a.attributes))&&t.deleteAttribute(M);!t.index&&a.index&&(t.index=a.index.clone()),h.position||t.setAttribute("position",At(c.position)),o&&!h.normal&&c.normal&&t.setAttribute("normal",At(c.normal)),i&&!h.tangent&&c.tangent&&t.setAttribute("tangent",At(c.tangent)),mt(a.index,t.index),mt(c.position,h.position),o&&mt(c.normal,h.normal),i&&mt(c.tangent,h.tangent);let d=c.position,u=o?c.normal:null,l=i?c.tangent:null,s=a.morphAttributes.position,w=a.morphAttributes.normal,T=a.morphAttributes.tangent,_=a.morphTargetsRelative,p=r.morphTargetInfluences,R=new Fe;R.getNormalMatrix(r.matrixWorld),a.index&&t.index.array.set(a.index.array);for(let M=0,P=c.position.count;M<P;M++)Ft.fromBufferAttribute(d,M),u&&Ct.fromBufferAttribute(u,M),l&&(Ai.fromBufferAttribute(l,M),kt.fromBufferAttribute(l,M)),p&&(s&&$a(s,p,_,M,Ft),w&&$a(w,p,_,M,Ct),T&&$a(T,p,_,M,kt)),r.isSkinnedMesh&&(r.applyBoneTransform(M,Ft),u&&Di(r,M,Ct),l&&Di(r,M,kt)),n&&Ft.applyMatrix4(r.matrixWorld),h.position.setXYZ(M,Ft.x,Ft.y,Ft.z),u&&(n&&Ct.applyNormalMatrix(R),h.normal.setXYZ(M,Ct.x,Ct.y,Ct.z)),l&&(n&&kt.transformDirection(r.matrixWorld),h.tangent.setXYZW(M,kt.x,kt.y,kt.z,Ai.w));for(let M in e.attributes){let P=e.attributes[M];P==="position"||P==="tangent"||P==="normal"||!(P in c)||(h[P]||t.setAttribute(P,At(c[P])),mt(c[P],h[P]),Br(c[P],h[P]))}return r.matrixWorld.determinant()<0&&Is(t),t}var Nr=class extends ke{constructor(){super(),this.version=0,this.hash=null,this._diff=new zr}isCompatible(e,t){let a=e.geometry;for(let n=0;n<t.length;n++){let o=t[n],i=a.attributes[o],c=this.attributes[o];if(i&&!mt(i,c))return!1}return!0}updateFrom(e,t){let a=this._diff;return a.didChange(e)?(Pi(e,t,this),a.updateFrom(e),this.version++,this.hash=`${this.uuid}_${this.version}`,!0):!1}};var Gr=0,Ya=1,Xa=2;function Es(r,e){for(let t=0,a=r.length;t<a;t++)r[t].traverseVisible(o=>{o.isMesh&&e(o)})}function As(r){let e=[];for(let t=0,a=r.length;t<a;t++){let n=r[t];Array.isArray(n.material)?e.push(...n.material):e.push(n.material)}return e}function Fs(r,e,t){if(r.length===0){e.setIndex(null);let a=e.attributes;for(let n in a)e.deleteAttribute(n);for(let n in t.attributes)e.setAttribute(t.attributes[n],new be(new Float32Array(0),4,!1))}else _i(r,t,e);for(let a in e.attributes)e.attributes[a].needsUpdate=!0}var Wr=class{constructor(e){this.objects=null,this.useGroups=!0,this.applyWorldTransforms=!0,this.generateMissingAttributes=!0,this.overwriteIndex=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Map,this._geometryMergeSets=new WeakMap,this._mergeOrder=[],this._dummyMesh=null,this.setObjects(e||[])}_getDummyMesh(){if(!this._dummyMesh){let e=new lr,t=new ke;t.setAttribute("position",new be(new Float32Array(9),3)),this._dummyMesh=new _t(t,e)}return this._dummyMesh}_getMeshes(){let e=[];return Es(this.objects,t=>{e.push(t)}),e.sort((t,a)=>t.uuid>a.uuid?1:t.uuid<a.uuid?-1:0),e.length===0&&e.push(this._getDummyMesh()),e}_updateIntermediateGeometries(){let{_intermediateGeometry:e}=this,t=this._getMeshes(),a=new Set(e.keys()),n={attributes:this.attributes,applyWorldTransforms:this.applyWorldTransforms};for(let o=0,i=t.length;o<i;o++){let c=t[o],h=c.uuid;a.delete(h);let d=e.get(h);(!d||!d.isCompatible(c,this.attributes))&&(d&&d.dispose(),d=new Nr,e.set(h,d)),d.updateFrom(c,n)&&this.generateMissingAttributes&&Mi(d,this.attributes)}a.forEach(o=>{e.delete(o)})}setObjects(e){Array.isArray(e)?this.objects=[...e]:this.objects=[e]}generate(e=new ke){let{useGroups:t,overwriteIndex:a,_intermediateGeometry:n,_geometryMergeSets:o}=this,i=this._getMeshes(),c=[],h=[],d=o.get(e)||[];this._updateIntermediateGeometries();let u=!1;i.length!==d.length&&(u=!0);for(let s=0,w=i.length;s<w;s++){let T=i[s],_=n.get(T.uuid);h.push(_);let p=d[s];!p||p.uuid!==_.uuid?(c.push(!1),u=!0):p.version!==_.version?c.push(!1):c.push(!0)}Fs(h,e,{useGroups:t,forceUpdate:u,skipAssigningAttributes:c,overwriteIndex:a}),u&&e.dispose(),o.set(e,h.map(s=>({version:s.version,uuid:s.uuid})));let l=Gr;return u?l=Xa:c.includes(!1)&&(l=Ya),{changeType:l,materials:As(i),geometry:e}}};function ks(r){let e=new Set;for(let t=0,a=r.length;t<a;t++){let n=r[t];for(let o in n){let i=n[o];i&&i.isTexture&&e.add(i)}}return Array.from(e)}function Ds(r){let e=[],t=new Set;for(let n=0,o=r.length;n<o;n++)r[n].traverse(i=>{i.visible&&(i.isRectAreaLight||i.isSpotLight||i.isPointLight||i.isDirectionalLight)&&(e.push(i),i.iesMap&&t.add(i.iesMap))});let a=Array.from(t).sort((n,o)=>n.uuid<o.uuid?1:n.uuid>o.uuid?-1:0);return{lights:e,iesTextures:a}}var Ur=class{get initialized(){return!!this.bvh}constructor(e){this.bvhOptions={},this.attributes=["position","normal","tangent","color","uv","uv2"],this.generateBVH=!0,this.bvh=null,this.geometry=new ke,this.staticGeometryGenerator=new Wr(e),this._bvhWorker=null,this._pendingGenerate=null,this._buildAsync=!1,this._materialUuids=null}setObjects(e){this.staticGeometryGenerator.setObjects(e)}setBVHWorker(e){this._bvhWorker=e}async generateAsync(e=null){if(!this._bvhWorker)throw new Error('PathTracingSceneGenerator: "setBVHWorker" must be called before "generateAsync" can be called.');if(this.bvh instanceof Promise)return this._pendingGenerate||(this._pendingGenerate=new Promise(async()=>(await this.bvh,this._pendingGenerate=null,this.generateAsync(e)))),this._pendingGenerate;{this._buildAsync=!0;let t=this.generate(e);return this._buildAsync=!1,t.bvh=this.bvh=await t.bvh,t}}generate(e=null){let{staticGeometryGenerator:t,geometry:a,attributes:n}=this,o=t.objects;t.attributes=n,o.forEach(s=>{s.traverse(w=>{w.isSkinnedMesh&&w.skeleton&&w.skeleton.update()})});let i=t.generate(a),c=i.materials,h=i.changeType!==Gr||this._materialUuids===null||this._materialUuids.length!==c.length;if(!h){for(let s=0,w=c.length;s<w;s++)if(c[s].uuid!==this._materialUuids[s]){h=!0;break}}let d=ks(c),{lights:u,iesTextures:l}=Ds(o);if(h&&(Ri(a,c,c),this._materialUuids=c.map(s=>s.uuid)),this.generateBVH){if(this.bvh instanceof Promise)throw new Error("PathTracingSceneGenerator: BVH is already building asynchronously.");if(i.changeType===Xa){let s={strategy:2,maxLeafTris:1,indirect:!0,onProgress:e,...this.bvhOptions};this._buildAsync?this.bvh=this._bvhWorker.generate(a,s):this.bvh=new $t(a,s)}else i.changeType===Ya&&this.bvh.refit()}return{bvhChanged:i.changeType!==Gr,bvh:this.bvh,needsMaterialIndexUpdate:h,lights:u,iesTextures:l,geometry:a,materials:c,textures:d,objects:o}}};var Ps=new Jo(-1,1,1,-1,0,1),Ka=class extends ke{constructor(){super(),this.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new St([0,2,0,0,2,0],2))}},Hs=new Ka,Oe=class{constructor(e){this._mesh=new _t(Hs,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ps)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var dt=class extends Ue{set needsUpdate(e){super.needsUpdate=!0,this.dispatchEvent({type:"recompilation"})}constructor(e){super(e);for(let t in this.uniforms)Object.defineProperty(this,t,{get(){return this.uniforms[t].value},set(a){this.uniforms[t].value=a}})}setDefine(e,t=void 0){if(t==null){if(e in this.defines)return delete this.defines[e],this.needsUpdate=!0,!0}else if(this.defines[e]!==t)return this.defines[e]=t,this.needsUpdate=!0,!0;return!1}};var Vr=class extends dt{constructor(e){super({blending:Ge,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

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

				}`}),this.setValues(e)}};function qr(r=1){let e="uint";return r>1&&(e="uvec"+r),`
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
	`}function jr(r=1){let e="uint",t="float",a="",n=".r",o="1u";return r>1&&(e="uvec"+r,t="vec"+r,a=r+"",r===2?(n=".rg",o="uvec2( 1u, 2u )"):r===3?(n=".rgb",o="uvec3( 1u, 2u, 3u )"):(n="",o="uvec4( 1u, 2u, 3u, 4u )")),`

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

`,Hi=`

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

`,Bi=`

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

`;var Qa=class extends dt{constructor(){super({blending:Ge,uniforms:{resolution:{value:new ce}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${$r}
				${Hi}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}},Yr=class{generate(e,t=256){let a=new $e(t,t,{type:pe,format:de,minFilter:ge,magFilter:ge,generateMipmaps:!1}),n=e.getRenderTarget();e.setRenderTarget(a);let o=new Oe(new Qa);return o.material.resolution.set(t,t),o.render(e),e.setRenderTarget(n),o.dispose(),a}};var Xr=class extends qt{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}};var Kr=class{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof Xr?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}};function Qr(r){let e=new Uint16Array(r.length);for(let t=0,a=r.length;t<a;++t)e[t]=Ae.toHalfFloat(r[t]);return e}function zi(r,e,t=0,a=r.length){let n=t,o=t+a-1;for(;n<o;){let i=n+o>>1;r[i]<e?n=i+1:o=i}return n-t}function Bs(r,e,t){return .2126*r+.7152*e+.0722*t}function zs(r,e=Ee){let t=r.clone();t.source=new Wo({...t.image});let{width:a,height:n,data:o}=t.image,i=o;if(t.type!==e){e===Ee?i=new Uint16Array(o.length):i=new Float32Array(o.length);let c;o instanceof Int8Array||o instanceof Int16Array||o instanceof Int32Array?c=2**(8*o.BYTES_PER_ELEMENT-1)-1:c=2**(8*o.BYTES_PER_ELEMENT)-1;for(let h=0,d=o.length;h<d;h++){let u=o[h];t.type===Ee&&(u=Ae.fromHalfFloat(o[h])),t.type!==pe&&t.type!==Ee&&(u/=c),e===Ee&&(i[h]=Ae.toHalfFloat(u))}t.image.data=i,t.type=e}if(t.flipY){let c=i;i=i.slice();for(let h=0;h<n;h++)for(let d=0;d<a;d++){let u=n-h-1,l=4*(h*a+d),s=4*(u*a+d);i[s+0]=c[l+0],i[s+1]=c[l+1],i[s+2]=c[l+2],i[s+3]=c[l+3]}t.flipY=!1,t.image.data=i}return t}var Zr=class{constructor(){let e=new Te(Qr(new Float32Array([0,0,0,0])),1,1);e.type=Ee,e.format=de,e.minFilter=ye,e.magFilter=ye,e.wrapS=Ce,e.wrapT=Ce,e.generateMipmaps=!1,e.needsUpdate=!0;let t=new Te(Qr(new Float32Array([0,1])),1,2);t.type=Ee,t.format=wt,t.minFilter=ye,t.magFilter=ye,t.generateMipmaps=!1,t.needsUpdate=!0;let a=new Te(Qr(new Float32Array([0,0,1,1])),2,2);a.type=Ee,a.format=wt,a.minFilter=ye,a.magFilter=ye,a.generateMipmaps=!1,a.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=a,this.totalSum=0}getPixelWeight(e,t,a){return Bs(e,t,a)}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){let t=zs(e);t.wrapS=Ce,t.wrapT=Le;let{width:a,height:n,data:o}=t.image,i=new Float32Array(a*n),c=new Float32Array(a*n),h=new Float32Array(n),d=new Float32Array(n),u=0,l=0;for(let p=0;p<n;p++){let R=0;for(let M=0;M<a;M++){let P=p*a+M,D=Ae.fromHalfFloat(o[4*P+0]),Y=Ae.fromHalfFloat(o[4*P+1]),K=Ae.fromHalfFloat(o[4*P+2]),ie=this.getPixelWeight(D,Y,K,p,n);R+=ie,u+=ie,i[P]=ie,c[P]=R}if(R!==0)for(let M=p*a,P=p*a+a;M<P;M++)i[M]/=R,c[M]/=R;l+=R,h[p]=R,d[p]=l}if(l!==0)for(let p=0,R=h.length;p<R;p++)h[p]/=l,d[p]/=l;let s=new Uint16Array(n),w=new Uint16Array(a*n);for(let p=0;p<n;p++){let R=(p+1)/n,M=zi(d,R);s[p]=Ae.toHalfFloat((M+.5)/n)}for(let p=0;p<n;p++)for(let R=0;R<a;R++){let M=p*a+R,P=(R+1)/a,D=zi(c,P,p*a,a);w[M]=Ae.toHalfFloat((D+.5)/a)}this.dispose();let{marginalWeights:T,conditionalWeights:_}=this;T.image={width:n,height:1,data:s},T.needsUpdate=!0,_.image={width:a,height:n,data:w},_.needsUpdate=!0,this.totalSum=u,this.map=t,this.cdfMarginal=d,this.cdfConditional=c}};var Za=6,Ls=11,Os=0,Ns=1,Ws=2,Gs=3,Us=4,Ye=new me,We=new me,Li=new ve,Qt=new No,Oi=new me,Je=new me,Vs=new me(0,1,0),Jr=class{constructor(){let e=new Te(new Float32Array(4),1,1);e.format=de,e.type=pe,e.wrapS=Le,e.wrapT=Le,e.generateMipmaps=!1,e.minFilter=ge,e.magFilter=ge,this.tex=e,this.count=0}updateFrom(e,t=[]){let a=this.tex,n=Math.max(e.length*Za,1),o=Math.ceil(Math.sqrt(n));a.image.width!==o&&(a.dispose(),a.image.data=new Float32Array(o*o*4),a.image.width=o,a.image.height=o);let i=a.image.data;for(let h=0,d=e.length;h<d;h++){let u=e[h],l=h*Za*4,s=0;for(let T=0;T<Za*4;T++)i[l+T]=0;u.getWorldPosition(We),i[l+s++]=We.x,i[l+s++]=We.y,i[l+s++]=We.z;let w=Os;if(u.isRectAreaLight&&u.isCircular?w=Ns:u.isSpotLight?w=Ws:u.isDirectionalLight||u.isSunLight?w=Gs:u.isPointLight&&(w=Us),i[l+s++]=w,i[l+s++]=u.color.r,i[l+s++]=u.color.g,i[l+s++]=u.color.b,i[l+s++]=u.intensity,u.getWorldQuaternion(Qt),u.isRectAreaLight)Ye.set(u.width,0,0).applyQuaternion(Qt),i[l+s++]=Ye.x,i[l+s++]=Ye.y,i[l+s++]=Ye.z,s++,We.set(0,u.height,0).applyQuaternion(Qt),i[l+s++]=We.x,i[l+s++]=We.y,i[l+s++]=We.z,i[l+s++]=Ye.cross(We).length()*(u.isCircular?Math.PI/4:1);else if(u.isSpotLight){let T=u.radius||0;Oi.setFromMatrixPosition(u.matrixWorld),Je.setFromMatrixPosition(u.target.matrixWorld),Li.lookAt(Oi,Je,Vs),Qt.setFromRotationMatrix(Li),Ye.set(1,0,0).applyQuaternion(Qt),i[l+s++]=Ye.x,i[l+s++]=Ye.y,i[l+s++]=Ye.z,s++,We.set(0,1,0).applyQuaternion(Qt),i[l+s++]=We.x,i[l+s++]=We.y,i[l+s++]=We.z,i[l+s++]=Math.PI*T*T,i[l+s++]=T,i[l+s++]=u.decay,i[l+s++]=u.distance,i[l+s++]=Math.cos(u.angle),i[l+s++]=Math.cos(u.angle*(1-u.penumbra)),i[l+s++]=u.iesMap?t.indexOf(u.iesMap):-1}else if(u.isPointLight){let T=Ye.setFromMatrixPosition(u.matrixWorld);i[l+s++]=T.x,i[l+s++]=T.y,i[l+s++]=T.z,s++,s+=4,s+=1,i[l+s++]=u.decay,i[l+s++]=u.distance}else if(u.isDirectionalLight){let T=Ye.setFromMatrixPosition(u.matrixWorld),_=We.setFromMatrixPosition(u.target.matrixWorld);Je.subVectors(T,_).normalize(),i[l+s++]=Je.x,i[l+s++]=Je.y,i[l+s++]=Je.z}else u.isSunLight&&(Je.setFromMatrixPosition(u.matrixWorld).normalize(),i[l+s++]=Je.x,i[l+s++]=Je.y,i[l+s++]=Je.z);i[l+Ls]=u.visibleToCameraRays?1:0}this.count=e.length;let c=Kt(i.buffer);return this.hash!==c?(this.hash=c,a.needsUpdate=!0,!0):!1}};function Ni(r,e,t,a,n){if(e>a)throw new Error;let o=r.length/e,i=r.constructor.BYTES_PER_ELEMENT*8,c=1;switch(r.constructor){case Uint8Array:case Uint16Array:case Uint32Array:c=2**i-1;break;case Int8Array:case Int16Array:case Int32Array:c=2**(i-1)-1;break}for(let h=0;h<o;h++){let d=4*h,u=e*h;for(let l=0;l<a;l++)t[n+d+l]=e>=l+1?r[u+l]/c:0}}var ea=class extends Go{constructor(){super(),this._textures=[],this.type=pe,this.format=de,this.internalFormat="RGBA32F"}updateAttribute(e,t){let a=this._textures[e];a.updateFrom(t);let n=a.image,o=this.image;if(n.width!==o.width||n.height!==o.height)throw new Error("FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.");let{width:i,height:c,data:h}=o,u=i*c*4*e,l=t.itemSize;l===3&&(l=4),Ni(a.image.data,l,h,4,u),this.dispose(),this.needsUpdate=!0}setAttributes(e){let t=e[0].count,a=e.length;for(let l=0,s=a;l<s;l++)if(e[l].count!==t)throw new Error("FloatAttributeTextureArray: All attributes must have the same item count.");let n=this._textures;for(;n.length<a;){let l=new Xt;n.push(l)}for(;n.length>a;)n.pop();for(let l=0,s=a;l<s;l++)n[l].updateFrom(e[l]);let i=n[0].image,c=this.image;(i.width!==c.width||i.height!==c.height||i.depth!==a)&&(c.width=i.width,c.height=i.height,c.depth=a,c.data=new Float32Array(c.width*c.height*c.depth*4));let{data:h,width:d,height:u}=c;for(let l=0,s=a;l<s;l++){let w=n[l],_=d*u*4*l,p=e[l].itemSize;p===3&&(p=4),Ni(w.image.data,p,h,4,_)}this.dispose(),this.needsUpdate=!0}};var ta=class extends ea{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,a,n){this.setAttributes([e,t,a,n])}};function Ja(r,e){return r.uuid<e.uuid?1:r.uuid>e.uuid?-1:0}function ra(r){return`${r.source.uuid}:${r.colorSpace}`}function qs(r){let e=new Set,t=[];for(let a=0,n=r.length;a<n;a++){let o=r[a],i=ra(o);e.has(i)||(e.add(i),t.push(o))}return t}function Wi(r){let e=r.map(a=>a.iesMap||null).filter(a=>a),t=new Set(e);return Array.from(t).sort(Ja)}function Gi(r){let e=new Set;for(let a=0,n=r.length;a<n;a++){let o=r[a];for(let i in o){let c=o[i];c&&c.isTexture&&e.add(c)}}let t=Array.from(e);return qs(t).sort(Ja)}function Ui(r){let e=[];return r.traverseVisible(t=>{(t.isRectAreaLight||t.isSpotLight||t.isPointLight||t.isDirectionalLight||t.isSunLight)&&e.push(t)}),e.sort(Ja)}var oa=47,Vi=oa*4,eo=class{constructor(){this._features={}}isUsed(e){return e in this._features}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}},aa=class extends Te{constructor(){super(new Float32Array(4),1,1),this.format=de,this.type=pe,this.wrapS=Le,this.wrapT=Le,this.minFilter=ge,this.magFilter=ge,this.generateMipmaps=!1,this.features=new eo}updateFrom(e,t){function a(T,_,p=-1){if(_ in T&&T[_]){let R=ra(T[_]);return l[R]}else return p}function n(T,_,p){return _ in T?T[_]:p}function o(T,_,p,R){let M=T[_]&&T[_].isTexture?T[_]:null;if(M){M.matrixAutoUpdate&&M.updateMatrix();let P=M.matrix.elements,D=0;p[R+D++]=P[0],p[R+D++]=P[3],p[R+D++]=P[6],D++,p[R+D++]=P[1],p[R+D++]=P[4],p[R+D++]=P[7],D++}return 8}let i=0,c=e.length*oa,h=Math.ceil(Math.sqrt(c))||1,{image:d,features:u}=this,l={};for(let T=0,_=t.length;T<_;T++)l[ra(t[T])]=T;d.width!==h&&(this.dispose(),d.data=new Float32Array(h*h*4),d.width=h,d.height=h);let s=d.data;u.reset();for(let T=0,_=e.length;T<_;T++){let p=e[T];if(p.isFogVolumeMaterial){u.setUsed("FOG");for(let P=0;P<Vi;P++)s[i+P]=0;s[i+0+0]=p.color.r,s[i+0+1]=p.color.g,s[i+0+2]=p.color.b,s[i+8+3]=n(p,"emissiveIntensity",0),s[i+12+0]=p.emissive.r,s[i+12+1]=p.emissive.g,s[i+12+2]=p.emissive.b,s[i+52+1]=p.density,s[i+52+3]=0,s[i+56+2]=4,i+=Vi;continue}s[i++]=p.color.r,s[i++]=p.color.g,s[i++]=p.color.b,s[i++]=a(p,"map"),s[i++]=n(p,"metalness",0),s[i++]=a(p,"metalnessMap"),s[i++]=n(p,"roughness",0),s[i++]=a(p,"roughnessMap"),s[i++]=n(p,"ior",1.5),s[i++]=n(p,"transmission",0),s[i++]=a(p,"transmissionMap"),s[i++]=n(p,"emissiveIntensity",0),"emissive"in p?(s[i++]=p.emissive.r,s[i++]=p.emissive.g,s[i++]=p.emissive.b):(s[i++]=0,s[i++]=0,s[i++]=0),s[i++]=a(p,"emissiveMap"),s[i++]=a(p,"normalMap"),"normalScale"in p?(s[i++]=p.normalScale.x,s[i++]=p.normalScale.y):(s[i++]=1,s[i++]=1),s[i++]=n(p,"clearcoat",0),s[i++]=a(p,"clearcoatMap"),s[i++]=n(p,"clearcoatRoughness",0),s[i++]=a(p,"clearcoatRoughnessMap"),s[i++]=a(p,"clearcoatNormalMap"),"clearcoatNormalScale"in p?(s[i++]=p.clearcoatNormalScale.x,s[i++]=p.clearcoatNormalScale.y):(s[i++]=1,s[i++]=1),i++,s[i++]=n(p,"sheen",0),"sheenColor"in p?(s[i++]=p.sheenColor.r,s[i++]=p.sheenColor.g,s[i++]=p.sheenColor.b):(s[i++]=0,s[i++]=0,s[i++]=0),s[i++]=a(p,"sheenColorMap"),s[i++]=n(p,"sheenRoughness",0),s[i++]=a(p,"sheenRoughnessMap"),s[i++]=a(p,"iridescenceMap"),s[i++]=a(p,"iridescenceThicknessMap"),s[i++]=n(p,"iridescence",0),s[i++]=n(p,"iridescenceIOR",1.3);let R=n(p,"iridescenceThicknessRange",[100,400]);s[i++]=R[0],s[i++]=R[1],"specularColor"in p?(s[i++]=p.specularColor.r,s[i++]=p.specularColor.g,s[i++]=p.specularColor.b):(s[i++]=1,s[i++]=1,s[i++]=1),s[i++]=a(p,"specularColorMap"),s[i++]=n(p,"specularIntensity",1),s[i++]=a(p,"specularIntensityMap");let M=n(p,"thickness",0)===0&&n(p,"attenuationDistance",1/0)===1/0;if(s[i++]=Number(M),i++,"attenuationColor"in p?(s[i++]=p.attenuationColor.r,s[i++]=p.attenuationColor.g,s[i++]=p.attenuationColor.b):(s[i++]=1,s[i++]=1,s[i++]=1),s[i++]=n(p,"attenuationDistance",1/0),s[i++]=a(p,"alphaMap"),s[i++]=p.opacity,s[i++]=p.alphaTest,!M&&p.transmission>0)s[i++]=0;else switch(p.side){case Co:s[i++]=1;break;case ko:s[i++]=-1;break;case Qe:s[i++]=0;break}s[i++]=Number(n(p,"matte",!1)),s[i++]=Number(n(p,"castShadow",!0)),s[i++]=Number(p.vertexColors)|Number(p.flatShading)<<1,s[i++]=Number(p.transparent),i+=o(p,"map",s,i),i+=o(p,"metalnessMap",s,i),i+=o(p,"roughnessMap",s,i),i+=o(p,"transmissionMap",s,i),i+=o(p,"emissiveMap",s,i),i+=o(p,"normalMap",s,i),i+=o(p,"clearcoatMap",s,i),i+=o(p,"clearcoatNormalMap",s,i),i+=o(p,"clearcoatRoughnessMap",s,i),i+=o(p,"sheenColorMap",s,i),i+=o(p,"sheenRoughnessMap",s,i),i+=o(p,"iridescenceMap",s,i),i+=o(p,"iridescenceThicknessMap",s,i),i+=o(p,"specularColorMap",s,i),i+=o(p,"specularIntensityMap",s,i),i+=o(p,"alphaMap",s,i)}let w=Kt(s.buffer);return this.hash!==w?(this.hash=w,this.needsUpdate=!0,!0):!1}};var qi=new Pe;function js(r){return r?`${r.uuid}:${r.version}`:null}function $s(r,e){for(let t in e)t in r&&(r[t]=e[t])}var Dt=class extends Uo{constructor(e,t,a){let n={format:de,type:bt,minFilter:ye,magFilter:ye,wrapS:Ce,wrapT:Ce,generateMipmaps:!1,...a};super(e,t,1,n),$s(this.texture,n),this.texture.setTextures=(...i)=>{this.setTextures(...i)},this.hashes=[null];let o=new Oe(new to);this.fsQuad=o}setTextures(e,t,a=this.width,n=this.height){let o=e.getRenderTarget(),i=e.toneMapping,c=e.getClearAlpha();e.getClearColor(qi);let h=t.length||1;(a!==this.width||n!==this.height||this.depth!==h)&&(this.setSize(a,n,h),this.hashes=new Array(h).fill(null)),e.setClearColor(0,0),e.toneMapping=Po;let d=this.fsQuad,u=this.hashes,l=!1;for(let s=0,w=h;s<w;s++){let T=t[s],_=js(T);T&&(u[s]!==_||T.isWebGLRenderTarget)&&(T.matrixAutoUpdate=!1,T.matrix.identity(),d.material.map=T,e.setRenderTarget(this,s),d.render(e),T.updateMatrix(),T.matrixAutoUpdate=!0,u[s]=_,l=!0)}return d.material.map=null,e.setClearColor(qi,c),e.setRenderTarget(o),e.toneMapping=i,l}dispose(){super.dispose(),this.fsQuad.dispose()}},to=class extends Ue{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}constructor(){super({uniforms:{map:{value:null}},vertexShader:`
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
			`})}};function Ys(r,e=Math.random()){for(let t=r.length-1;t>0;t--){let a=Math.floor(e()*(t+1)),n=r[t];r[t]=r[a],r[a]=n}return r}var ia=class{constructor(e,t,a=Math.random){let n=e**t,o=new Uint16Array(n),i=n;for(let c=0;c<n;c++)o[c]=c;this.samples=new Float32Array(t),this.strataCount=e,this.reset=function(){for(let c=0;c<n;c++)o[c]=c;i=0},this.reshuffle=function(){i=0},this.next=function(){let{samples:c}=this;i>=o.length&&(Ys(o,a),this.reshuffle());let h=o[i++];for(let d=0;d<t;d++)c[d]=(h%e+a())/e,h=Math.floor(h/e);return c}}};var na=class{constructor(e,t,a=Math.random){let n=0;for(let h of t)n+=h;let o=new Float32Array(n),i=[],c=0;for(let h of t){let d=new ia(e,h,a);d.samples=new Float32Array(o.buffer,c,d.samples.length),c+=d.samples.length*4,i.push(d)}this.samples=o,this.strataCount=e,this.next=function(){for(let h of i)h.next();return o},this.reshuffle=function(){for(let h of i)h.reshuffle()},this.reset=function(){for(let h of i)h.reset()}}};var ro=class{constructor(e=0){this.m=2147483648,this.a=1103515245,this.c=12345,this.seed=e}nextInt(){return this.seed=(this.a*this.seed+this.c)%this.m,this.seed}nextFloat(){return this.nextInt()/(this.m-1)}},sa=class extends Te{constructor(e=1,t=1,a=8){super(new Float32Array(1),1,1,de,pe),this.minFilter=ge,this.magFilter=ge,this.strata=a,this.sampler=null,this.generator=new ro,this.stableNoise=!1,this.random=()=>this.stableNoise?this.generator.nextFloat():Math.random(),this.init(e,t,a)}init(e=this.image.height,t=this.image.width,a=this.strata){let{image:n}=this;if(n.width===t&&n.height===e&&this.sampler!==null)return;let o=new Array(e*t).fill(4),i=new na(a,o,this.random);n.width=t,n.height=e,n.data=i.samples,this.sampler=i,this.dispose(),this.next()}next(){this.sampler.next(),this.needsUpdate=!0}reset(){this.sampler.reset(),this.generator.seed=0}};function ji(r,e=Math.random){for(let t=r.length-1;t>0;t--){let a=~~((e()-1e-6)*t),n=r[t];r[t]=r[a],r[a]=n}}function $i(r,e){r.fill(0);for(let t=0;t<e;t++)r[t]=1}var ur=class{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){let{score:e,binaryPattern:t}=this,a=1/0,n=-1;for(let o=0,i=t.length;o<i;o++){if(t[o]!==0)continue;let c=e[o];c<a&&(a=c,n=o)}return n}findCluster(){let{score:e,binaryPattern:t}=this,a=-1/0,n=-1;for(let o=0,i=t.length;o<i;o++){if(t[o]!==1)continue;let c=e[o];c>a&&(a=c,n=o)}return n}setSigma(e){if(e===this.sigma)return;let t=~~(Math.sqrt(20*e**2)+1),a=2*t+1,n=new Float32Array(a*a),o=e*e;for(let i=-t;i<=t;i++)for(let c=-t;c<=t;c++){let h=(t+c)*a+i+t,d=i*i+c*c;n[h]=Math.E**(-d/(2*o))}this.lookupTable=n,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){let{binaryPattern:e,score:t,size:a}=this;t.fill(0);for(let n=0,o=e.length;n<o;n++)if(e[n]===0){let i=~~(n/a),c=n-i*a;this.updateScore(c,i,1),e[n]=1}else e[n]=0}updateScore(e,t,a){let{size:n,score:o,lookupTable:i}=this,c=this.radius,h=2*c+1;for(let d=-c;d<=c;d++)for(let u=-c;u<=c;u++){let l=(c+u)*h+d+c,s=i[l],w=e+d;w=w<0?n+w:w%n;let T=t+u;T=T<0?n+T:T%n;let _=T*n+w;o[_]+=a*s}}addPointIndex(e){this.binaryPattern[e]=1;let t=this.size,a=~~(e/t),n=e-a*t;this.updateScore(n,a,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;let t=this.size,a=~~(e/t),n=e-a*t;this.updateScore(n,a,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}};var la=class{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new ur(1),this.savedSamples=new ur(1)}generate(){let{samples:e,savedSamples:t,sigma:a,majorityPointsRatio:n,size:o}=this;e.resize(o),e.setSigma(a);let i=Math.floor(o*o*n),c=e.binaryPattern;$i(c,i),ji(c,this.random);for(let l=0,s=c.length;l<s;l++)c[l]===1&&e.addPointIndex(l);for(;;){let l=e.findCluster();e.removePointIndex(l);let s=e.findVoid();if(l===s){e.addPointIndex(l);break}e.addPointIndex(s)}let h=new Uint32Array(o*o);t.copy(e);let d;for(d=e.count-1;d>=0;){let l=e.findCluster();e.removePointIndex(l),h[l]=d,d--}let u=o*o;for(d=t.count;d<u/2;){let l=t.findVoid();t.addPointIndex(l),h[l]=d,d++}for(t.invert();d<u;){let l=t.findCluster();t.removePointIndex(l),h[l]=d,d++}return{data:h,maxValue:u}}};function Xs(r){return r>=3?4:r}function Ks(r){switch(r){case 1:return wt;case 2:return Tr;default:return de}}var ca=class extends Te{constructor(e=64,t=1){super(new Float32Array(4),1,1,de,pe),this.minFilter=ge,this.magFilter=ge,this.size=e,this.channels=t,this.update()}update(){let e=this.channels,t=this.size,a=new la;a.channels=e,a.size=t;let n=Xs(e),o=Ks(n);(this.image.width!==t||o!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*n),this.format=o,this.dispose());let i=this.image.data;for(let c=0,h=e;c<h;c++){let d=a.generate(),u=d.data,l=d.maxValue;for(let s=0,w=u.length;s<w;s++){let T=u[s]/l;i[s*n+c]=T}}this.needsUpdate=!0}};var Yi=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

`;var Xi=`

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSum;

	};

`;var Ki=`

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

`;var Qi=`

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

`;var Zi=`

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

`;var Ji=`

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
`;var en=`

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

`;var tn=`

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


`;var rn=`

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

`;var on=`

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

`;var nn=`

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
`;var ao=`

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
`;var sn=`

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

`;var ln=`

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

`;var cn=`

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

`;var un=`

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

`;var fn=`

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

`;var hn=`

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

`;var dn=`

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

`;var pn=`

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

`;var gn=`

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

`;var vn=`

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
`;var xn=`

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

`;var yn=`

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

`;var fa=class extends dt{onBeforeRender(){this.setDefine("FEATURE_DOF",this.physicalCamera.bokehSize===0?0:1),this.setDefine("FEATURE_BACKGROUND_MAP",this.backgroundMap?1:0),this.setDefine("FEATURE_FOG",this.materials.features.isUsed("FOG")?1:0)}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,FEATURE_FOG:1,RANDOM_TYPE:2,CAMERA_TYPE:0,DEBUG_MODE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3,MATERIAL_PIXELS:oa},uniforms:{resolution:{value:new ce},opacity:{value:1},bounces:{value:10},transmissiveBounces:{value:10},filterGlossyFactor:{value:0},physicalCamera:{value:new Kr},cameraWorldMatrix:{value:new ve},invProjectionMatrix:{value:new ve},bvh:{value:new Hr},attributesArray:{value:new ta},materialIndexAttribute:{value:new Yt},materials:{value:new aa},textures:{value:new Dt().texture},lights:{value:new Jr},iesProfiles:{value:new Dt(360,180,{type:Ee,wrapS:Le,wrapT:Le}).texture},environmentIntensity:{value:1},environmentRotation:{value:new ve},envMapInfo:{value:new Zr},backgroundBlur:{value:0},backgroundMap:{value:null},backgroundAlpha:{value:1},backgroundIntensity:{value:1},backgroundRotation:{value:new ve},seed:{value:0},sobolTexture:{value:null},stratifiedTexture:{value:new sa},stratifiedOffsetTexture:{value:new ca(64,1)}},vertexShader:`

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
				${Et.common_functions}
				${Et.bvh_struct_definitions}
				${Et.bvh_ray_functions}

				// uniform structs
				${Yi}
				${Ki}
				${Xi}
				${Qi}
				${Zi}

				// random
				#if RANDOM_TYPE == 2 	// Stratified List

					${sn}

				#elif RANDOM_TYPE == 1 	// Sobol

					${ao}
					${$r}
					${Bi}

					#define rand(v) sobol(v)
					#define rand2(v) sobol2(v)
					#define rand3(v) sobol3(v)
					#define rand4(v) sobol4(v)

				#else 					// PCG

				${ao}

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
				${nn}
				${rn}
				${ua}
				${an}
				${on}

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
				${tn}
				${Ji}
				${en}

				${mn}
				${un}
				${hn}
				${fn}
				${cn}
				${ln}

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

				${xn}
				${pn}
				${yn}
				${dn}
				${gn}
				${vn}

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

			`}),this.setValues(e)}};function*Zs(){let{_renderer:r,_fsQuad:e,_blendQuad:t,_primaryTarget:a,_blendTargets:n,_sobolTarget:o,_subframe:i,alpha:c,material:h}=this,d=new Ze,u=new Ze,l=t.material,[s,w]=n;for(;;){c?(l.opacity=this._opacityFactor/(this.samples+1),h.blending=Ge,h.opacity=1):(h.opacity=this._opacityFactor/(this.samples+1),h.blending=br);let[T,_,p,R]=i,M=a.width,P=a.height;h.resolution.set(M*p,P*R),h.sobolTexture=o.texture,h.stratifiedTexture.init(20,h.bounces+h.transmissiveBounces+5),h.stratifiedTexture.next(),h.seed++;let D=this.tiles.x||1,Y=this.tiles.y||1,K=D*Y,ie=Math.ceil(M*p),W=Math.ceil(P*R),te=Math.floor(T*M),se=Math.floor(_*P),C=Math.ceil(ie/D),re=Math.ceil(W/Y);for(let G=0;G<Y;G++)for(let j=0;j<D;j++){let oe=r.getRenderTarget(),k=r.autoClear,H=r.getScissorTest();r.getScissor(d),r.getViewport(u);let z=j,F=G;if(!this.stableTiles){let Q=this._currentTile%(D*Y);z=Q%D,F=~~(Q/D),this._currentTile=Q+1}let Z=Y-F-1;a.scissor.set(te+z*C,se+Z*re,Math.min(C,ie-z*C),Math.min(re,W-Z*re)),a.viewport.set(te,se,ie,W),r.setRenderTarget(a),r.setScissorTest(!0),r.autoClear=!1,e.render(r),r.setViewport(u),r.setScissor(d),r.setScissorTest(H),r.setRenderTarget(oe),r.autoClear=k,c&&(l.target1=s.texture,l.target2=a.texture,r.setRenderTarget(w),t.render(r),r.setRenderTarget(oe)),this.samples+=1/K,j===D-1&&G===Y-1&&(this.samples=Math.round(this.samples)),yield}[s,w]=[w,s]}}var bn=new Pe,fr=class{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material.removeEventListener("recompilation",this._compileFunction),e.addEventListener("recompilation",this._compileFunction),this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get isCompiling(){return!!this._compilePromise}constructor(e){this.camera=null,this.tiles=new ce(3,3),this.stableNoise=!1,this.stableTiles=!0,this.samples=0,this._subframe=new Ze(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new Oe(new fa),this._blendQuad=new Oe(new Vr),this._task=null,this._currentTile=0,this._compilePromise=null,this._sobolTarget=new Yr().generate(e),this._primaryTarget=new $e(1,1,{format:de,type:pe,magFilter:ge,minFilter:ge}),this._blendTargets=[new $e(1,1,{format:de,type:pe,magFilter:ge,minFilter:ge}),new $e(1,1,{format:de,type:pe,magFilter:ge,minFilter:ge})],this._compileFunction=()=>{let t=this.compileMaterial(this._fsQuad._mesh);t.then(()=>{this._compilePromise===t&&(this._compilePromise=null)}),this._compilePromise=t},this.material.addEventListener("recompilation",this._compileFunction)}compileMaterial(){return this._renderer.compileAsync(this._fsQuad._mesh)}setCamera(e){let{material:t}=this;t.cameraWorldMatrix.copy(e.matrixWorld),t.invProjectionMatrix.copy(e.projectionMatrixInverse),t.physicalCamera.updateFrom(e);let a=0;e.projectionMatrix.elements[15]>0&&(a=1),e.isEquirectCamera&&(a=2),t.setDefine("CAMERA_TYPE",a),this.camera=e}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),!(this._primaryTarget.width===e&&this._primaryTarget.height===t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}getSize(e){e.x=this._primaryTarget.width,e.y=this._primaryTarget.height}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){let{_renderer:e,_primaryTarget:t,_blendTargets:a}=this,n=e.getRenderTarget(),o=e.getClearAlpha();e.getClearColor(bn),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(a[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(a[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(bn,o),e.setRenderTarget(n),this.samples=0,this._task=null,this.material.stratifiedTexture.stableNoise=this.stableNoise,this.stableNoise&&(this.material.seed=0,this.material.stratifiedTexture.reset())}update(){this.material.onBeforeRender(),!this.isCompiling&&(this._task||(this._task=Zs.call(this)),this._task.next())}};var Pt=new ce,wn=new ce,ha=new ti,ma=new Pe,da=class extends Te{constructor(e=512,t=512){super(new Uint16Array(e*t*4),e,t,de,Ee,Ut,Ce,Le,ye,ye),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;let{data:e,width:t,height:a}=this.image;for(let n=0;n<t;n++)for(let o=0;o<a;o++){wn.set(t,a),Pt.set(n/t,o/a),Pt.x-=.5,Pt.y=1-Pt.y,ha.theta=Pt.x*2*Math.PI,ha.phi=Pt.y*Math.PI,ha.radius=1,this.generationCallback(ha,Pt,wn,ma);let c=4*(o*t+n);e[c+0]=Ae.toHalfFloat(ma.r),e[c+1]=Ae.toHalfFloat(ma.g),e[c+2]=Ae.toHalfFloat(ma.b),e[c+3]=Ae.toHalfFloat(1)}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}};var Tn=new me,pa=class extends da{constructor(e=512){super(e,e),this.topColor=new Pe().set(16777215),this.bottomColor=new Pe().set(0),this.exponent=2,this.generationCallback=(t,a,n,o)=>{Tn.setFromSpherical(t);let i=Tn.y*.5+.5;o.lerpColors(this.bottomColor,this.topColor,i**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}};var ga=class extends Ue{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}constructor(e){super({uniforms:{map:{value:null},opacity:{value:1}},vertexShader:`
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
			`}),this.setValues(e)}};var oo=class extends Ue{constructor(){super({uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:`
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

				}`}),this.depthWrite=!1,this.depthTest=!1}},hr=class{constructor(e){this._renderer=e,this._quad=new Oe(new oo)}generate(e,t=null,a=null){if(!e.isCubeTexture)throw new Error("CubeToEquirectMaterial: Source can only be cube textures.");let n=e.images[0],o=this._renderer,i=this._quad;t===null&&(t=4*n.height),a===null&&(a=2*n.height);let c=new $e(t,a,{type:pe,colorSpace:n.colorSpace}),h=n.height,d=Math.log2(h)-2,u=1/h,l=1/(3*Math.max(Math.pow(2,d),112));i.material.defines.CUBEUV_MAX_MIP=`${d}.0`,i.material.defines.CUBEUV_TEXEL_WIDTH=l,i.material.defines.CUBEUV_TEXEL_HEIGHT=u,i.material.uniforms.envMap.value=e,i.material.uniforms.flipEnvMap.value=e.isRenderTargetTexture?1:-1,i.material.needsUpdate=!0;let s=o.getRenderTarget(),w=o.autoClear;o.autoClear=!0,o.setRenderTarget(c),i.render(o),o.setRenderTarget(s),o.autoClear=w;let T=new Uint16Array(t*a*4),_=new Float32Array(t*a*4);o.readRenderTargetPixels(c,0,0,t,a,_),c.dispose();for(let R=0,M=_.length;R<M;R++)T[R]=Ae.toHalfFloat(_[R]);let p=new Te(T,t,a,de,Ee);return p.minFilter=Bo,p.magFilter=ye,p.wrapS=Ce,p.wrapT=Ce,p.mapping=Ut,p.needsUpdate=!0,p}dispose(){this._quad.dispose()}};function Js(r){return r.extensions.get("EXT_float_blend")}var Zt=new ce,va=class{get multipleImportanceSampling(){return!!this._pathTracer.material.defines.FEATURE_MIS}set multipleImportanceSampling(e){this._pathTracer.material.setDefine("FEATURE_MIS",e?1:0)}get transmissiveBounces(){return this._pathTracer.material.transmissiveBounces}set transmissiveBounces(e){this._pathTracer.material.transmissiveBounces=e}get bounces(){return this._pathTracer.material.bounces}set bounces(e){this._pathTracer.material.bounces=e}get filterGlossyFactor(){return this._pathTracer.material.filterGlossyFactor}set filterGlossyFactor(e){this._pathTracer.material.filterGlossyFactor=e}get samples(){return this._pathTracer.samples}get target(){return this._pathTracer.target}get tiles(){return this._pathTracer.tiles}get stableNoise(){return this._pathTracer.stableNoise}set stableNoise(e){this._pathTracer.stableNoise=e}get isCompiling(){return!!this._pathTracer.isCompiling}constructor(e){console.warn('WebGLPathTracer: This class has been deprecated and will be removed in a future release. Use "WebGPUPathTracer" instead.'),this._renderer=e,this._generator=new Ur,this._pathTracer=new fr(e),this._queueReset=!1,this._clock=new ei,this._compilePromise=null,this._lowResPathTracer=new fr(e),this._lowResPathTracer.tiles.set(1,1),this._quad=new Oe(new ga({map:null,transparent:!0,blending:Ge,premultipliedAlpha:e.getContextAttributes().premultipliedAlpha})),this._materials=null,this._previousEnvironment=null,this._previousBackground=null,this._internalBackground=null,this.renderDelay=100,this.minSamples=5,this.fadeDuration=500,this.enablePathTracing=!0,this.pausePathTracing=!1,this.dynamicLowRes=!1,this.lowResScale=.25,this.renderScale=1,this.synchronizeRenderSize=!0,this.rasterizeScene=!0,this.renderToCanvas=!0,this.textureSize=new ce(1024,1024),this.rasterizeSceneCallback=(t,a)=>{this._renderer.render(t,a)},this.renderToCanvasCallback=(t,a,n)=>{let o=a.autoClear;a.autoClear=!1,n.render(a),a.autoClear=o},this.setScene(new sr,new qt)}setBVHWorker(e){this._generator.setBVHWorker(e)}setScene(e,t,a={}){e.updateMatrixWorld(!0),t.updateMatrixWorld();let n=this._generator;if(n.setObjects(e),this._buildAsync)return n.generateAsync(a.onProgress).then(o=>this._updateFromResults(e,t,o));{let o=n.generate();return this._updateFromResults(e,t,o)}}setSceneAsync(...e){this._buildAsync=!0;let t=this.setScene(...e);return this._buildAsync=!1,t}setCamera(e){this.camera=e,this.updateCamera()}updateCamera(){let e=this.camera;e.updateMatrixWorld(),this._pathTracer.setCamera(e),this._lowResPathTracer.setCamera(e),this.reset()}updateMaterials(){let e=this._pathTracer.material,t=this._renderer,a=this._materials,n=this.textureSize,o=Gi(a);e.textures.setTextures(t,o,n.x,n.y),e.materials.updateFrom(a,o),this.reset()}updateLights(){let e=this.scene,t=this._renderer,a=this._pathTracer.material,n=Ui(e),o=Wi(n);a.lights.updateFrom(n,o),a.iesProfiles.setTextures(t,o),this.reset()}updateEnvironment(){let e=this.scene,t=this._pathTracer.material;if(this._internalBackground&&(this._internalBackground.dispose(),this._internalBackground=null),t.backgroundBlur=e.backgroundBlurriness,t.backgroundIntensity=e.backgroundIntensity??1,t.backgroundRotation.makeRotationFromEuler(e.backgroundRotation).invert(),e.background===null)t.backgroundMap=null,t.backgroundAlpha=0;else if(e.background.isColor){this._colorBackground=this._colorBackground||new pa(16);let a=this._colorBackground;a.topColor.equals(e.background)||(a.topColor.set(e.background),a.bottomColor.set(e.background),a.update()),t.backgroundMap=a,t.backgroundAlpha=1}else if(e.background.isCubeTexture){if(e.background!==this._previousBackground){let a=new hr(this._renderer).generate(e.background);this._internalBackground=a,t.backgroundMap=a,t.backgroundAlpha=1}}else t.backgroundMap=e.background,t.backgroundAlpha=1;if(t.environmentIntensity=e.environment!==null?e.environmentIntensity??1:0,t.environmentRotation.makeRotationFromEuler(e.environmentRotation).invert(),this._previousEnvironment!==e.environment&&e.environment!==null)if(e.environment.isCubeTexture){let a=new hr(this._renderer).generate(e.environment);t.envMapInfo.updateFrom(a)}else t.envMapInfo.updateFrom(e.environment);this._previousEnvironment=e.environment,this._previousBackground=e.background,this.reset()}_updateFromResults(e,t,a){let{materials:n,geometry:o,bvh:i,bvhChanged:c,needsMaterialIndexUpdate:h}=a;this._materials=n;let u=this._pathTracer.material;return c&&(u.bvh.updateFrom(i),u.attributesArray.updateFrom(o.attributes.normal,o.attributes.tangent,o.attributes.uv,o.attributes.color)),h&&u.materialIndexAttribute.updateFrom(o.attributes.materialIndex),this._previousScene=e,this.scene=e,this.camera=t,this.updateCamera(),this.updateMaterials(),this.updateEnvironment(),this.updateLights(),a}renderSample(){let e=this._lowResPathTracer,t=this._pathTracer,a=this._renderer,n=this._clock,o=this._quad;this._updateScale(),this._queueReset&&(t.reset(),e.reset(),this._queueReset=!1,o.material.opacity=0,n.start());let i=n.getDelta()*1e3,c=n.getElapsedTime()*1e3;if(!this.pausePathTracing&&this.enablePathTracing&&this.renderDelay<=c&&!this.isCompiling&&t.update(),t.alpha=t.material.backgroundAlpha!==1||!Js(a),e.alpha=t.alpha,this.renderToCanvas){let h=this._renderer,d=this.minSamples;if(c>=this.renderDelay&&this.samples>=this.minSamples&&(this.fadeDuration!==0?o.material.opacity=Math.min(o.material.opacity+i/this.fadeDuration,1):o.material.opacity=1),!this.enablePathTracing||this.samples<d||o.material.opacity<1){if(this.dynamicLowRes&&!this.isCompiling){e.samples<1&&(e.material=t.material,e.update());let u=o.material.opacity;o.material.opacity=1-o.material.opacity,o.material.map=e.target.texture,o.render(h),o.material.opacity=u}(!this.dynamicLowRes&&this.rasterizeScene||this.dynamicLowRes&&this.isCompiling)&&this.rasterizeSceneCallback(this.scene,this.camera)}this.enablePathTracing&&o.material.opacity>0&&(o.material.opacity<1&&(o.material.blending=this.dynamicLowRes?Do:br),o.material.map=t.target.texture,this.renderToCanvasCallback(t.target,h,o),o.material.blending=Ge)}}reset(){this._queueReset=!0,this._pathTracer.samples=0}dispose(){this._quad.dispose(),this._quad.material.dispose(),this._pathTracer.dispose()}_updateScale(){if(this.synchronizeRenderSize){this._renderer.getDrawingBufferSize(Zt);let e=Math.floor(this.renderScale*Zt.x),t=Math.floor(this.renderScale*Zt.y);if(this._pathTracer.getSize(Zt),Zt.x!==e||Zt.y!==t){let a=this.lowResScale;this._pathTracer.setSize(e,t),this._lowResPathTracer.setSize(Math.floor(e*a),Math.floor(t*a))}}}getRenderTime(){return this._clock.getElapsedTime()*1e3}};var xa=class{constructor(e){this.name="WorkerBase",this.running=!1,this.worker=e,this.worker.onerror=t=>{throw t.message?new Error(`${this.name}: Could not create Web Worker with error "${t.message}"`):new Error(`${this.name}: Could not create Web Worker.`)}}runTask(){}generate(...e){if(this.running)throw new Error("GenerateMeshBVHWorker: Already running job.");if(this.worker===null)throw new Error("GenerateMeshBVHWorker: Worker has been disposed.");this.running=!0;let t=this.runTask(this.worker,...e);return t.finally(()=>{this.running=!1}),t}dispose(){this.worker.terminate(),this.worker=null}};var mr=class extends xa{constructor(){let e=new Worker(new URL("./generateMeshBVH.worker.js",import.meta.url),{type:"module"});super(e),this.name="GenerateMeshBVHWorker"}runTask(e,t,a={}){return new Promise((n,o)=>{if(t.getAttribute("position").isInterleavedBufferAttribute||t.index&&t.index.isInterleavedBufferAttribute)throw new Error("GenerateMeshBVHWorker: InterleavedBufferAttribute are not supported for the geometry attributes.");e.onerror=d=>{o(new Error(`GenerateMeshBVHWorker: ${d.message}`))},e.onmessage=d=>{let{data:u}=d;if(u.error)o(new Error(u.error)),e.onmessage=null;else if(u.serialized){let{serialized:l,position:s}=u,w=$t.deserialize(l,t,{setIndex:!1}),T=Object.assign({setBoundingBox:!0},a);if(t.attributes.position.array=s,l.index)if(t.index)t.index.array=l.index;else{let _=new be(l.index,1,!1);t.setIndex(_)}T.setBoundingBox&&(t.boundingBox=w.getBoundingBox(new Vo)),a.onProgress&&a.onProgress(u.progress),n(w),e.onmessage=null}else a.onProgress&&a.onProgress(u.progress)};let i=t.index?t.index.array:null,c=t.attributes.position.array,h=[c];i&&h.push(i),e.postMessage({index:i,position:c,options:{...a,onProgress:null,includedProgressCallback:!!a.onProgress,groups:[...t.groups]}},h.map(d=>d.buffer).filter(d=>typeof SharedArrayBuffer>"u"||!(d instanceof SharedArrayBuffer)))})}};async function Sn(){let r=null;try{let e=await di();if(e){let t=URL.createObjectURL(e),a=new Worker(t);r=Object.assign(Object.create(mr.prototype),{name:"BVH",running:!1,worker:a}),setTimeout(()=>URL.revokeObjectURL(t),3e4)}else r=new mr}catch{r=null}return{async generate(e,t){let a=e.attributes.position,n=e.index;if(r){let o=a.array.slice(),i=n.array.slice(),c;try{let h=r.runTask(r.worker,e,t),d=new Promise((u,l)=>{c=setTimeout(()=>l(new Error("worker timeout")),2e4)});return await Promise.race([h,d])}catch{r.worker.onmessage=null,a.array=o,n.array=i}finally{clearTimeout(c)}}return new $t(e,t)},dispose(){r?.worker?.terminate()}}}var ya=class extends Zo{constructor(e){super(e),this.type=Ee}parse(e){let i=function(W,te){switch(W){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(te||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(te||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(te||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(te||""))}},l=function(W,te,se){te=te||1024;let re=W.pos,G=-1,j=0,oe="",k=String.fromCharCode.apply(null,new Uint16Array(W.subarray(re,re+128)));for(;0>(G=k.indexOf(`
`))&&j<te&&re<W.byteLength;)oe+=k,j+=k.length,re+=128,k=String.fromCharCode.apply(null,new Uint16Array(W.subarray(re,re+128)));return-1<G?(se!==!1&&(W.pos+=j+G+1),oe+k.slice(0,G)):!1},s=function(W){let te=/^#\?(\S+)/,se=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,re=/^\s*FORMAT=(\S+)\s*$/,G=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,j={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},oe,k;for((W.pos>=W.byteLength||!(oe=l(W)))&&i(1,"no header found"),(k=oe.match(te))||i(3,"bad initial token"),j.valid|=1,j.programtype=k[1],j.string+=oe+`
`;oe=l(W),oe!==!1;){if(j.string+=oe+`
`,oe.charAt(0)==="#"){j.comments+=oe+`
`;continue}if((k=oe.match(se))&&(j.gamma=parseFloat(k[1])),(k=oe.match(C))&&(j.exposure=parseFloat(k[1])),(k=oe.match(re))&&(j.valid|=2,j.format=k[1]),(k=oe.match(G))&&(j.valid|=4,j.height=parseInt(k[1],10),j.width=parseInt(k[2],10)),j.valid&2&&j.valid&4)break}return j.valid&2||i(3,"missing format specifier"),j.valid&4||i(3,"missing image size specifier"),j},w=function(W,te,se){let C=te;if(C<8||C>32767||W[0]!==2||W[1]!==2||W[2]&128)return new Uint8Array(W);C!==(W[2]<<8|W[3])&&i(3,"wrong scanline width");let re=new Uint8Array(4*te*se);re.length||i(4,"unable to allocate buffer space");let G=0,j=0,oe=4*C,k=new Uint8Array(4),H=new Uint8Array(oe),z=se;for(;z>0&&j<W.byteLength;){j+4>W.byteLength&&i(1),k[0]=W[j++],k[1]=W[j++],k[2]=W[j++],k[3]=W[j++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=C)&&i(3,"bad rgbe scanline format");let F=0,Z;for(;F<oe&&j<W.byteLength;){Z=W[j++];let ne=Z>128;if(ne&&(Z-=128),(Z===0||F+Z>oe)&&i(3,"bad scanline data"),ne){let X=W[j++];for(let he=0;he<Z;he++)H[F++]=X}else H.set(W.subarray(j,j+Z),F),F+=Z,j+=Z}let Q=C;for(let ne=0;ne<Q;ne++){let X=0;re[G]=H[ne+X],X+=C,re[G+1]=H[ne+X],X+=C,re[G+2]=H[ne+X],X+=C,re[G+3]=H[ne+X],G+=4}z--}return re},T=function(W,te,se,C){let re=W[te+3],G=Math.pow(2,re-128)/255;se[C+0]=W[te+0]*G,se[C+1]=W[te+1]*G,se[C+2]=W[te+2]*G,se[C+3]=1},_=function(W,te,se,C){let re=W[te+3],G=Math.pow(2,re-128)/255;se[C+0]=Ae.toHalfFloat(Math.min(W[te+0]*G,65504)),se[C+1]=Ae.toHalfFloat(Math.min(W[te+1]*G,65504)),se[C+2]=Ae.toHalfFloat(Math.min(W[te+2]*G,65504)),se[C+3]=Ae.toHalfFloat(1)},p=new Uint8Array(e);p.pos=0;let R=s(p),M=R.width,P=R.height,D=w(p.subarray(p.pos),M,P),Y,K,ie;switch(this.type){case pe:ie=D.length/4;let W=new Float32Array(ie*4);for(let se=0;se<ie;se++)T(D,se*4,W,se*4);Y=W,K=pe;break;case Ee:ie=D.length/4;let te=new Uint16Array(ie*4);for(let se=0;se<ie;se++)_(D,se*4,te,se*4);Y=te,K=Ee;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:M,height:P,data:Y,header:R.string,gamma:R.gamma,exposure:R.exposure,type:K,colorSpace:Rr,minFilter:ye,magFilter:ye,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var dr=Vt,ba=class r extends Ko{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,a,n){let o=this,i=new Qo(o.manager);i.setPriority(o.priority),i.setCache(o.cache),i.setPath(o.path),i.setRequestHeader(o.requestHeader),i.setWithCredentials(o.withCredentials),i.load(e,function(c){try{t(o.parse(c))}catch(h){n?n(h):console.error(h),o.manager.itemError(e)}},a,n)}parse(e){let t=this;function a(f,g){if(f.nodeType!==1||(g=_(f,g),g.display==="none"))return;f.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let m=Y(f),b=!1,L=null;switch(f.nodeName){case"path":f.hasAttribute("d")&&(L=n(f));break;case"rect":L=h(f);break;case"polygon":L=d(f);break;case"polyline":L=u(f);break;case"circle":L=l(f);break;case"ellipse":L=s(f);break;case"line":L=w(f);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":b=!0;break;case"use":let I=(f.getAttributeNS("http://www.w3.org/1999/xlink","href")||f.getAttribute("href")||"").substring(1),S=f.viewportElement.getElementById(I);S?a(S,g):console.warn("SVGLoader: 'use node' references non-existent node id: "+I);break;default:}if(L){_n.test(g.fill)&&(g.fill=g.color),_n.test(g.stroke)&&(g.stroke=g.color),g.fill!==void 0&&g.fill!=="none"&&!g.fill.startsWith("url")&&L.color.setStyle(g.fill,dr),W(L,J),oe.push(L);let E=Object.assign({},g);E.strokeWidth=g.strokeWidth*G(J),L.userData={node:f,style:E,transform:J.clone(),gradients:H}}let q=f.childNodes;for(let E=0;E<q.length;E++){let I=q[E];b||I.nodeName!=="symbol"&&a(I,g)}m&&(z.pop(),z.length>0?J.copy(z[z.length-1]):J.identity())}function n(f){let g=new ht,m=new ce,b=new ce,L=new ce,q=!1,E=f.getAttribute("d");if(E===""||E==="none")return null;let I=E.match(/[a-df-z][^a-df-z]*/ig);for(let S=0,A=I.length;S<A;S++){let U=I[S],V=U.charAt(0),ae=U.slice(1).trim();q===!0&&(V!=="M"&&V!=="m"&&V!=="Z"&&V!=="z"&&g.moveTo(L.x,L.y),q=!1);let x;switch(V){case"M":x=R(ae);for(let y=0,$=x.length;y<$;y+=2)m.x=x[y+0],m.y=x[y+1],b.x=m.x,b.y=m.y,y===0?g.moveTo(m.x,m.y):g.lineTo(m.x,m.y),y===0&&L.copy(m);break;case"H":x=R(ae);for(let y=0,$=x.length;y<$;y++)m.x=x[y],b.x=m.x,b.y=m.y,g.lineTo(m.x,m.y);break;case"V":x=R(ae);for(let y=0,$=x.length;y<$;y++)m.y=x[y],b.x=m.x,b.y=m.y,g.lineTo(m.x,m.y);break;case"L":x=R(ae);for(let y=0,$=x.length;y<$;y+=2)m.x=x[y+0],m.y=x[y+1],b.x=m.x,b.y=m.y,g.lineTo(m.x,m.y);break;case"C":x=R(ae);for(let y=0,$=x.length;y<$;y+=6)g.bezierCurveTo(x[y+0],x[y+1],x[y+2],x[y+3],x[y+4],x[y+5]),b.x=x[y+2],b.y=x[y+3],m.x=x[y+4],m.y=x[y+5];break;case"S":x=R(ae);for(let y=0,$=x.length;y<$;y+=4)g.bezierCurveTo(p(m.x,b.x),p(m.y,b.y),x[y+0],x[y+1],x[y+2],x[y+3]),b.x=x[y+0],b.y=x[y+1],m.x=x[y+2],m.y=x[y+3];break;case"Q":x=R(ae);for(let y=0,$=x.length;y<$;y+=4)g.quadraticCurveTo(x[y+0],x[y+1],x[y+2],x[y+3]),b.x=x[y+0],b.y=x[y+1],m.x=x[y+2],m.y=x[y+3];break;case"T":x=R(ae);for(let y=0,$=x.length;y<$;y+=2){let we=p(m.x,b.x),Me=p(m.y,b.y);g.quadraticCurveTo(we,Me,x[y+0],x[y+1]),b.x=we,b.y=Me,m.x=x[y+0],m.y=x[y+1]}break;case"A":x=R(ae,[3,4],7);for(let y=0,$=x.length;y<$;y+=7){if(x[y+5]==m.x&&x[y+6]==m.y)continue;let we=m.clone();m.x=x[y+5],m.y=x[y+6],b.x=m.x,b.y=m.y,i(g,x[y],x[y+1],x[y+2],x[y+3],x[y+4],we,m)}break;case"m":x=R(ae);for(let y=0,$=x.length;y<$;y+=2)m.x+=x[y+0],m.y+=x[y+1],b.x=m.x,b.y=m.y,y===0?g.moveTo(m.x,m.y):g.lineTo(m.x,m.y),y===0&&L.copy(m);break;case"h":x=R(ae);for(let y=0,$=x.length;y<$;y++)m.x+=x[y],b.x=m.x,b.y=m.y,g.lineTo(m.x,m.y);break;case"v":x=R(ae);for(let y=0,$=x.length;y<$;y++)m.y+=x[y],b.x=m.x,b.y=m.y,g.lineTo(m.x,m.y);break;case"l":x=R(ae);for(let y=0,$=x.length;y<$;y+=2)m.x+=x[y+0],m.y+=x[y+1],b.x=m.x,b.y=m.y,g.lineTo(m.x,m.y);break;case"c":x=R(ae);for(let y=0,$=x.length;y<$;y+=6)g.bezierCurveTo(m.x+x[y+0],m.y+x[y+1],m.x+x[y+2],m.y+x[y+3],m.x+x[y+4],m.y+x[y+5]),b.x=m.x+x[y+2],b.y=m.y+x[y+3],m.x+=x[y+4],m.y+=x[y+5];break;case"s":x=R(ae);for(let y=0,$=x.length;y<$;y+=4)g.bezierCurveTo(p(m.x,b.x),p(m.y,b.y),m.x+x[y+0],m.y+x[y+1],m.x+x[y+2],m.y+x[y+3]),b.x=m.x+x[y+0],b.y=m.y+x[y+1],m.x+=x[y+2],m.y+=x[y+3];break;case"q":x=R(ae);for(let y=0,$=x.length;y<$;y+=4)g.quadraticCurveTo(m.x+x[y+0],m.y+x[y+1],m.x+x[y+2],m.y+x[y+3]),b.x=m.x+x[y+0],b.y=m.y+x[y+1],m.x+=x[y+2],m.y+=x[y+3];break;case"t":x=R(ae);for(let y=0,$=x.length;y<$;y+=2){let we=p(m.x,b.x),Me=p(m.y,b.y);g.quadraticCurveTo(we,Me,m.x+x[y+0],m.y+x[y+1]),b.x=we,b.y=Me,m.x=m.x+x[y+0],m.y=m.y+x[y+1]}break;case"a":x=R(ae,[3,4],7);for(let y=0,$=x.length;y<$;y+=7){if(x[y+5]==0&&x[y+6]==0)continue;let we=m.clone();m.x+=x[y+5],m.y+=x[y+6],b.x=m.x,b.y=m.y,i(g,x[y],x[y+1],x[y+2],x[y+3],x[y+4],we,m)}break;case"Z":case"z":g.currentPath.autoClose=!0,g.currentPath.curves.length>0&&(m.copy(L),g.currentPath.currentPoint.copy(m),q=!0);break;default:console.warn(U)}}return g}function o(f){if(!(!f.sheet||!f.sheet.cssRules||!f.sheet.cssRules.length))for(let g=0;g<f.sheet.cssRules.length;g++){let m=f.sheet.cssRules[g];if(m.type!==1)continue;let b=m.selectorText.split(/,/gm).filter(Boolean).map(q=>q.trim()),L={};for(let q=0;q<m.style.length;q++){let E=m.style[q];L[E]=m.style.getPropertyValue(E)}for(let q=0;q<b.length;q++)k.set(b[q],Object.assign(k.get(b[q])||{},L))}}function i(f,g,m,b,L,q,E,I){if(g==0||m==0){f.lineTo(I.x,I.y);return}b=b*Math.PI/180,g=Math.abs(g),m=Math.abs(m);let S=(E.x-I.x)/2,A=(E.y-I.y)/2,U=Math.cos(b)*S+Math.sin(b)*A,V=-Math.sin(b)*S+Math.cos(b)*A,ae=g*g,x=m*m,y=U*U,$=V*V,we=y/ae+$/x;if(we>1){let rt=Math.sqrt(we);g=rt*g,m=rt*m,ae=g*g,x=m*m}let Me=ae*$+x*y,Bt=(ae*x-Me)/Me,ze=Math.sqrt(Math.max(0,Bt));L===q&&(ze=-ze);let xe=ze*g*V/m,Be=-ze*m*U/g,Ve=Math.cos(b)*xe-Math.sin(b)*Be+(E.x+I.x)/2,et=Math.sin(b)*xe+Math.cos(b)*Be+(E.y+I.y)/2,tt=c(1,0,(U-xe)/g,(V-Be)/m),gt=c((U-xe)/g,(V-Be)/m,(-U-xe)/g,(-V-Be)/m)%(Math.PI*2);f.currentPath.absellipse(Ve,et,g,m,tt,tt+gt,q===0,b)}function c(f,g,m,b){let L=f*m+g*b,q=Math.sqrt(f*f+g*g)*Math.sqrt(m*m+b*b),E=Math.acos(Math.max(-1,Math.min(1,L/q)));return f*b-g*m<0&&(E=-E),E}function h(f){let g=D(f.getAttribute("x")||0),m=D(f.getAttribute("y")||0),b=D(f.getAttribute("width")),L=D(f.getAttribute("height")),q=Math.min(D(f.getAttribute("rx")||f.getAttribute("ry")||0),b/2),E=Math.min(D(f.getAttribute("ry")||f.getAttribute("rx")||0),L/2);if(b<=0||L<=0)return null;let I=1-.551915024494,S=new ht;return S.moveTo(g+q,m),S.lineTo(g+b-q,m),(q!==0||E!==0)&&S.bezierCurveTo(g+b-q*I,m,g+b,m+E*I,g+b,m+E),S.lineTo(g+b,m+L-E),(q!==0||E!==0)&&S.bezierCurveTo(g+b,m+L-E*I,g+b-q*I,m+L,g+b-q,m+L),S.lineTo(g+q,m+L),(q!==0||E!==0)&&S.bezierCurveTo(g+q*I,m+L,g,m+L-E*I,g,m+L-E),S.lineTo(g,m+E),(q!==0||E!==0)&&S.bezierCurveTo(g,m+E*I,g+q*I,m,g+q,m),S}function d(f){function g(q,E,I){let S=D(E),A=D(I);L===0?b.moveTo(S,A):b.lineTo(S,A),L++}let m=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,b=new ht,L=0;return f.getAttribute("points").replace(m,g),b.currentPath.autoClose=!0,b}function u(f){function g(q,E,I){let S=D(E),A=D(I);L===0?b.moveTo(S,A):b.lineTo(S,A),L++}let m=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,b=new ht,L=0;return f.getAttribute("points").replace(m,g),b.currentPath.autoClose=!1,b}function l(f){let g=D(f.getAttribute("cx")||0),m=D(f.getAttribute("cy")||0),b=D(f.getAttribute("r")||0);if(b===0)return null;let L=new cr;L.absarc(g,m,b,0,Math.PI*2);let q=new ht;return q.subPaths.push(L),q}function s(f){let g=D(f.getAttribute("cx")||0),m=D(f.getAttribute("cy")||0),b=D(f.getAttribute("rx")||0),L=D(f.getAttribute("ry")||0);if(b===0||L===0)return null;let q=new cr;q.absellipse(g,m,b,L,0,Math.PI*2);let E=new ht;return E.subPaths.push(q),E}function w(f){let g=D(f.getAttribute("x1")||0),m=D(f.getAttribute("y1")||0),b=D(f.getAttribute("x2")||0),L=D(f.getAttribute("y2")||0),q=new ht;return q.moveTo(g,m),q.lineTo(b,L),q.currentPath.autoClose=!1,q}function T(f){let g="http://www.w3.org/1999/xlink",m=f.querySelectorAll("linearGradient, radialGradient"),b=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],L=new Map;for(let E of m){let I=E.getAttribute("id");if(!I)continue;let S={type:E.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},A=E.getAttributeNS(g,"href")||E.getAttribute("href")||"";A.startsWith("#")&&(S.href=A.substring(1));for(let V of b)E.hasAttribute(V)&&(S.attrs[V]=E.getAttribute(V));let U=E.querySelectorAll("stop");if(U.length>0){S.stops=[];for(let V of U){let ae=V.getAttribute("stop-color");!ae&&V.style&&(ae=V.style["stop-color"]),ae||(ae="#000");let x=V.getAttribute("stop-opacity");(x===null||x==="")&&V.style&&(x=V.style["stop-opacity"]),x=x===null||x===""||x===void 0?1:Math.max(0,Math.min(1,parseFloat(x)));let y=V.getAttribute("offset")||"0",$=Math.max(0,Math.min(1,parseFloat(y)/(y.trim().endsWith("%")?100:1)));S.stops.push({offset:$,color:ae,opacity:x})}}L.set(I,S)}function q(E,I){let S=L.get(E);if(!S||I.has(E))return S;if(I.add(E),S.href&&L.has(S.href)){let A=q(S.href,I);if(A){S.stops||(S.stops=A.stops);for(let U in A.attrs)U in S.attrs||(S.attrs[U]=A.attrs[U])}}return S}for(let E of L.keys())q(E,new Set);for(let[E,I]of L){let V=function(ae){return typeof ae!="string"?0:ae.endsWith("%")?parseFloat(ae)/100:D(ae)},S=I.attrs,A=S.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",U={type:I.type,gradientUnits:A,spreadMethod:S.spreadMethod==="reflect"||S.spreadMethod==="repeat"?S.spreadMethod:"pad",gradientTransform:null,stops:(I.stops||[]).slice().sort((ae,x)=>ae.offset-x.offset)};if(S.gradientTransform&&(U.gradientTransform=new Fe,ie(S.gradientTransform,U.gradientTransform)),I.type==="linearGradient")U.x1=S.x1!==void 0?V(S.x1):0,U.y1=S.y1!==void 0?V(S.y1):0,U.x2=S.x2!==void 0?V(S.x2):A==="objectBoundingBox"?1:0,U.y2=S.y2!==void 0?V(S.y2):0;else{let ae=A==="objectBoundingBox"?.5:0,x=A==="objectBoundingBox"?.5:0;U.cx=S.cx!==void 0?V(S.cx):ae,U.cy=S.cy!==void 0?V(S.cy):ae,U.r=S.r!==void 0?V(S.r):x,U.fx=S.fx!==void 0?V(S.fx):U.cx,U.fy=S.fy!==void 0?V(S.fy):U.cy}H[E]=U}}function _(f,g){g=Object.assign({},g);let m={};if(f.hasAttribute("class")){let E=f.getAttribute("class").split(/\s/).filter(Boolean).map(I=>I.trim());for(let I=0;I<E.length;I++)m=Object.assign(m,k.get("."+E[I]))}f.hasAttribute("id")&&(m=Object.assign(m,k.get("#"+f.getAttribute("id"))));function b(E,I,S){S===void 0&&(S=function(U){return U}),f.hasAttribute(E)&&(g[I]=S(f.getAttribute(E))),m[E]&&(g[I]=S(m[E])),f.style&&f.style[E]!==""&&(g[I]=S(f.style[E]))}function L(E){return Math.max(0,Math.min(1,D(E)))}function q(E){return Math.max(0,D(E))}return b("color","color"),b("fill","fill"),b("fill-opacity","fillOpacity",L),b("fill-rule","fillRule"),b("opacity","opacity",L),b("stroke","stroke"),b("stroke-opacity","strokeOpacity",L),b("stroke-width","strokeWidth",q),b("stroke-linejoin","strokeLineJoin"),b("stroke-linecap","strokeLineCap"),b("stroke-miterlimit","strokeMiterLimit",q),b("visibility","visibility"),b("display","display"),g}function p(f,g){return f-(g-f)}function R(f,g,m){if(typeof f!="string")throw new TypeError("Invalid input: "+typeof f);let b={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},L=0,q=1,E=2,I=3,S=L,A=!0,U="",V="",ae=[];function x(Me,Bt,ze){let xe=new SyntaxError('Unexpected character "'+Me+'" at index '+Bt+".");throw xe.partial=ze,xe}function y(){U!==""&&(V===""?ae.push(Number(U)):ae.push(Number(U)*Math.pow(10,Number(V)))),U="",V=""}let $,we=f.length;for(let Me=0;Me<we;Me++){if($=f[Me],Array.isArray(g)&&g.includes(ae.length%m)&&b.FLAGS.test($)){S=q,U=$,y();continue}if(S===L){if(b.WHITESPACE.test($))continue;if(b.DIGIT.test($)||b.SIGN.test($)){S=q,U=$;continue}if(b.POINT.test($)){S=E,U=$;continue}b.COMMA.test($)&&(A&&x($,Me,ae),A=!0)}if(S===q){if(b.DIGIT.test($)){U+=$;continue}if(b.POINT.test($)){U+=$,S=E;continue}if(b.EXP.test($)){S=I;continue}b.SIGN.test($)&&U.length===1&&b.SIGN.test(U[0])&&x($,Me,ae)}if(S===E){if(b.DIGIT.test($)){U+=$;continue}if(b.EXP.test($)){S=I;continue}b.POINT.test($)&&U[U.length-1]==="."&&x($,Me,ae)}if(S===I){if(b.DIGIT.test($)){V+=$;continue}if(b.SIGN.test($)){if(V===""){V+=$;continue}V.length===1&&b.SIGN.test(V)&&x($,Me,ae)}}b.WHITESPACE.test($)?(y(),S=L,A=!1):b.COMMA.test($)?(y(),S=L,A=!0):b.SIGN.test($)?(y(),S=q,U=$):b.POINT.test($)?(y(),S=E,U=$):x($,Me,ae)}return y(),ae}let M=["mm","cm","in","pt","pc","px"],P={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function D(f){let g="px";if(typeof f=="string"||f instanceof String)for(let b=0,L=M.length;b<L;b++){let q=M[b];if(f.endsWith(q)){g=q,f=f.substring(0,f.length-q.length);break}}let m;return g==="px"&&t.defaultUnit!=="px"?m=P.in[t.defaultUnit]/t.defaultDPI:(m=P[g][t.defaultUnit],m<0&&(m=P[g].in*t.defaultDPI)),m*parseFloat(f)}function Y(f){if(!(f.hasAttribute("transform")||f.nodeName==="use"&&(f.hasAttribute("x")||f.hasAttribute("y"))))return null;let g=K(f);return z.length>0&&g.premultiply(z[z.length-1]),J.copy(g),z.push(g),g}function K(f){let g=new Fe;if(f.nodeName==="use"&&(f.hasAttribute("x")||f.hasAttribute("y"))){let m=D(f.getAttribute("x")||0),b=D(f.getAttribute("y")||0);g.makeTranslation(m,b)}return f.hasAttribute("transform")&&ie(f.getAttribute("transform"),g),g}function ie(f,g){let m=F,b=f.split(")");for(let L=b.length-1;L>=0;L--){let q=b[L].trim();if(q==="")continue;let E=q.indexOf("("),I=q.length;if(E>0&&E<I){let S=q.slice(L>0&&q[0]===","?1:0,E).trim(),A=R(q.slice(E+1));switch(m.identity(),S){case"translate":if(A.length>=1){let U=A[0],V=0;A.length>=2&&(V=A[1]),m.makeTranslation(U,V)}break;case"rotate":if(A.length>=1){let U=0,V=0,ae=0;U=A[0]*Math.PI/180,A.length>=3&&(V=A[1],ae=A[2]),Z.makeTranslation(-V,-ae),Q.makeRotation(U),ne.multiplyMatrices(Q,Z),Z.makeTranslation(V,ae),m.multiplyMatrices(Z,ne)}break;case"scale":if(A.length>=1){let U=A[0],V=U;A.length>=2&&(V=A[1]),m.makeScale(U,V)}break;case"skewX":A.length===1&&m.set(1,Math.tan(A[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":A.length===1&&m.set(1,0,0,Math.tan(A[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":A.length===6&&m.set(A[0],A[2],A[4],A[1],A[3],A[5],0,0,1);break}g.premultiply(m)}}return g}function W(f,g){function m(E){he.set(E.x,E.y,1).applyMatrix3(g),E.set(he.x,he.y)}function b(E){let I=E.xRadius,S=E.yRadius,A=Math.cos(E.aRotation),U=Math.sin(E.aRotation),V=new me(I*A,I*U,0),ae=new me(-S*U,S*A,0),x=V.applyMatrix3(g),y=ae.applyMatrix3(g),$=F.set(x.x,y.x,0,x.y,y.y,0,0,0,1),we=Z.copy($).invert(),ze=Q.copy(we).transpose().multiply(we).elements,xe=j(ze[0],ze[1],ze[4]),Be=Math.sqrt(xe.rt1),Ve=Math.sqrt(xe.rt2);if(E.xRadius=1/Be,E.yRadius=1/Ve,E.aRotation=Math.atan2(xe.sn,xe.cs),!((E.aEndAngle-E.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let tt=Z.set(Be,0,0,0,Ve,0,0,0,1),gt=Q.set(xe.cs,xe.sn,0,-xe.sn,xe.cs,0,0,0,1),rt=tt.multiply(gt).multiply($),vt=xt=>{let{x:at,y:tr}=new me(Math.cos(xt),Math.sin(xt),0).applyMatrix3(rt);return Math.atan2(tr,at)};E.aStartAngle=vt(E.aStartAngle),E.aEndAngle=vt(E.aEndAngle),te(g)&&(E.aClockwise=!E.aClockwise)}}function L(E){let I=C(g),S=re(g);E.xRadius*=I,E.yRadius*=S;let A=I>Number.EPSILON?Math.atan2(g.elements[1],g.elements[0]):Math.atan2(-g.elements[3],g.elements[4]);E.aRotation+=A,te(g)&&(E.aStartAngle*=-1,E.aEndAngle*=-1,E.aClockwise=!E.aClockwise)}let q=f.subPaths;for(let E=0,I=q.length;E<I;E++){let A=q[E].curves;for(let U=0;U<A.length;U++){let V=A[U];V.isLineCurve?(m(V.v1),m(V.v2)):V.isCubicBezierCurve?(m(V.v0),m(V.v1),m(V.v2),m(V.v3)):V.isQuadraticBezierCurve?(m(V.v0),m(V.v1),m(V.v2)):V.isEllipseCurve&&(X.set(V.aX,V.aY),m(X),V.aX=X.x,V.aY=X.y,se(g)?b(V):L(V))}}}function te(f){let g=f.elements;return g[0]*g[4]-g[1]*g[3]<0}function se(f){let g=f.elements,m=g[0]*g[3]+g[1]*g[4];if(m===0)return!1;let b=C(f),L=re(f);return Math.abs(m/(b*L))>Number.EPSILON}function C(f){let g=f.elements;return Math.sqrt(g[0]*g[0]+g[1]*g[1])}function re(f){let g=f.elements;return Math.sqrt(g[3]*g[3]+g[4]*g[4])}function G(f){let g=f.elements,m=g[0]*g[4]-g[1]*g[3];return Math.sqrt(Math.abs(m))}function j(f,g,m){let b,L,q,E,I,S=f+m,A=f-m,U=Math.sqrt(A*A+4*g*g);return S>0?(b=.5*(S+U),I=1/b,L=f*I*m-g*I*g):S<0?L=.5*(S-U):(b=.5*U,L=-.5*U),A>0?q=A+U:q=A-U,Math.abs(q)>2*Math.abs(g)?(I=-2*g/q,E=1/Math.sqrt(1+I*I),q=I*E):Math.abs(g)===0?(q=1,E=0):(I=-.5*q/g,q=1/Math.sqrt(1+I*I),E=I*q),A>0&&(I=q,q=-E,E=I),{rt1:b,rt2:L,cs:q,sn:E}}let oe=[],k=new Map,H=Object.create(null),z=[],F=new Fe,Z=new Fe,Q=new Fe,ne=new Fe,X=new ce,he=new me,J=new Fe,le=new DOMParser().parseFromString(e,"image/svg+xml");return T(le),le.querySelectorAll("style").forEach(o),a(le.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:oe,gradients:H,xml:le.documentElement}}static createFillMaterial(e){let t=e.userData.style;if(t.fill===void 0||t.fill==="none")return null;let a=e.color,n=null,o=Rn.exec(t.fill);if(o){let c=e.userData.gradients&&e.userData.gradients[o[1]];n=el(c,e)}let i=new lr({opacity:t.fillOpacity*(t.opacity||1),transparent:!0,side:Qe,depthWrite:!1});return n!==null?i.map=n:i.color=a,i}static createStrokeMaterial(e){let t=e.userData.style;return t.stroke===void 0||t.stroke==="none"?null:(Rn.test(t.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new lr({color:new Pe().setStyle(t.stroke,dr),opacity:t.strokeOpacity*(t.opacity||1),transparent:!0,side:Qe,depthWrite:!1}))}static createShapes(e){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),e.toShapes()}static getStrokeStyle(e,t,a,n,o){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",a=a!==void 0?a:"miter",n=n!==void 0?n:"butt",o=o!==void 0?o:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:a,strokeLineCap:n,strokeMiterLimit:o}}static pointsToStroke(e,t,a,n){let o=[],i=[],c=[];if(r.pointsToStrokeWithBuffers(e,t,a,n,o,i,c)===0)return null;let h=new ke;return h.setAttribute("position",new St(o,3)),h.setAttribute("normal",new St(i,3)),h.setAttribute("uv",new St(c,2)),h}static pointsToStrokeWithBuffers(e,t,a,n,o,i,c,h){let d=new ce,u=new ce,l=new ce,s=new ce,w=new ce,T=new ce,_=new ce,p=new ce,R=new ce,M=new ce,P=new ce,D=new ce,Y=new ce,K=new ce,ie=new ce,W=new ce,te=new ce;a=a!==void 0?a:12,n=n!==void 0?n:.001,h=h!==void 0?h:0,e=E(e),(e.length===1||e.length===2&&e[0].distanceTo(e[1])<n)&&(t.strokeLineCap==="round"||t.strokeLineCap==="square")&&(e=[e[0],new ce(e[0].x+n,e[0].y)]);let C=e.length;if(C<2)return 0;let re=e[0].equals(e[C-1]),G,j=e[0],oe,k=t.strokeWidth/2,H=1/(C-1),z=0,F,Z,Q,ne,X=!1,he=0,J=h*3,le=h*2;fe(e[0],e[1],d).multiplyScalar(k),p.copy(e[0]).sub(d),R.copy(e[0]).add(d),M.copy(p),P.copy(R);for(let I=1;I<C;I++){G=e[I],I===C-1?re?oe=e[1]:oe=void 0:oe=e[I+1];let S=d;if(fe(j,G,S),l.copy(S).multiplyScalar(k),D.copy(G).sub(l),Y.copy(G).add(l),F=z+H,Z=!1,oe!==void 0){fe(G,oe,u),l.copy(u).multiplyScalar(k),K.copy(G).sub(l),ie.copy(G).add(l),Q=!0,l.subVectors(oe,j),S.dot(l)<0&&(Q=!1),I===1&&(X=Q),l.subVectors(oe,G),l.normalize();let A=Math.abs(S.dot(l));if(A>Number.EPSILON){let U=k/A;l.multiplyScalar(-U),s.subVectors(G,j),w.copy(s).setLength(U).add(l),W.copy(w).negate();let V=w.length(),ae=s.length();s.divideScalar(ae),T.subVectors(oe,G);let x=T.length();if(T.divideScalar(x),-s.dot(W)<ae&&T.dot(W)<x&&(Z=!0),te.copy(w).add(G),W.add(G),Z){let y=Q?R:p,$=(te.x-y.x)*(W.y-y.y)-(te.y-y.y)*(W.x-y.x);(Q&&$<0||!Q&&$>0)&&W.copy(y)}switch(ne=!1,Z?Q?(ie.copy(W),Y.copy(W)):(K.copy(W),D.copy(W)):m(),t.strokeLineJoin){case"bevel":b(Q,Z,F);break;case"round":L(Q,Z),Q?g(G,D,K,F,0):g(G,ie,Y,F,1);break;default:let y=k*t.strokeMiterLimit/V;if(y<1)if(t.strokeLineJoin!=="miter-clip"){b(Q,Z,F);break}else L(Q,Z),Q?(T.subVectors(te,D).multiplyScalar(y).add(D),_.subVectors(te,K).multiplyScalar(y).add(K),f(D,F,0),f(T,F,0),f(G,F,.5),f(G,F,.5),f(T,F,0),f(_,F,0),f(G,F,.5),f(_,F,0),f(K,F,0)):(T.subVectors(te,Y).multiplyScalar(y).add(Y),_.subVectors(te,ie).multiplyScalar(y).add(ie),f(Y,F,1),f(G,F,.5),f(T,F,1),f(G,F,.5),f(_,F,1),f(T,F,1),f(G,F,.5),f(ie,F,1),f(_,F,1));else Z?(Q?(f(R,z,1),f(p,z,0),f(te,F,0),f(R,z,1),f(te,F,0),f(W,F,1)):(f(R,z,1),f(p,z,0),f(te,F,1),f(p,z,0),f(W,F,0),f(te,F,1)),Q?K.copy(te):ie.copy(te)):Q?(f(D,F,0),f(te,F,0),f(G,F,.5),f(G,F,.5),f(te,F,0),f(K,F,0)):(f(Y,F,1),f(G,F,.5),f(te,F,1),f(G,F,.5),f(ie,F,1),f(te,F,1)),ne=!0;break}}else m()}else m();!re&&I===C-1&&q(e[0],M,P,Q,!0,z),z=F,j=G,p.copy(K),R.copy(ie)}if(!re)q(G,D,Y,Q,!1,F);else if(Z&&o){let I=te,S=W;X!==Q&&(I=W,S=te),Q?(ne||X)&&(S.toArray(o,0),S.toArray(o,9),ne&&I.toArray(o,3)):(ne||!X)&&(S.toArray(o,3),S.toArray(o,9),ne&&I.toArray(o,0))}if(o){let I=[new ce,new ce,new ce],S=h*3;for(let A=S;A<J;A+=9)I[0].set(o[A],o[A+1]),I[1].set(o[A+3],o[A+4]),I[2].set(o[A+6],o[A+7]),Ar.area(I)<0&&(o[A+3]=I[0].x,o[A+4]=I[0].y)}return he;function fe(I,S,A){return A.subVectors(S,I),A.set(-A.y,A.x).normalize()}function f(I,S,A){o&&(o[J]=I.x,o[J+1]=I.y,o[J+2]=0,i&&(i[J]=0,i[J+1]=0,i[J+2]=1),J+=3,c&&(c[le]=S,c[le+1]=A,le+=2)),he+=3}function g(I,S,A,U,V){d.copy(S).sub(I).normalize(),u.copy(A).sub(I).normalize();let ae=Math.PI,x=d.dot(u);Math.abs(x)<1&&(ae=Math.abs(Math.acos(x))),ae/=a,l.copy(S);for(let y=0,$=a-1;y<$;y++)s.copy(l).rotateAround(I,ae),f(l,U,V),f(s,U,V),f(I,U,.5),l.copy(s);f(l,U,V),f(A,U,V),f(I,U,.5)}function m(){f(R,z,1),f(p,z,0),f(D,F,0),f(R,z,1),f(D,F,0),f(Y,F,1)}function b(I,S,A){S?I?(f(R,z,1),f(p,z,0),f(D,F,0),f(R,z,1),f(D,F,0),f(W,F,1),f(D,A,0),f(K,A,0),f(W,A,.5)):(f(R,z,1),f(p,z,0),f(Y,F,1),f(p,z,0),f(W,F,0),f(Y,F,1),f(Y,A,1),f(W,A,0),f(ie,A,1)):I?(f(D,A,0),f(K,A,0),f(G,A,.5)):(f(Y,A,1),f(G,A,.5),f(ie,A,1))}function L(I,S){S&&(I?(f(R,z,1),f(p,z,0),f(D,F,0),f(R,z,1),f(D,F,0),f(W,F,1),f(D,z,0),f(G,F,.5),f(W,F,1),f(G,F,.5),f(K,z,0),f(W,F,1)):(f(R,z,1),f(p,z,0),f(Y,F,1),f(p,z,0),f(W,F,0),f(Y,F,1),f(Y,z,1),f(W,F,0),f(G,F,.5),f(G,F,.5),f(W,F,0),f(ie,z,1)))}function q(I,S,A,U,V,ae){switch(t.strokeLineCap){case"round":V?g(I,A,S,ae,.5):g(I,S,A,ae,.5);break;case"square":if(V)d.subVectors(S,I),u.set(d.y,-d.x),l.addVectors(d,u).add(I),s.subVectors(u,d).add(I),U?(l.toArray(o,3),s.toArray(o,0),s.toArray(o,9)):(l.toArray(o,3),c[7]===1?s.toArray(o,9):l.toArray(o,9),s.toArray(o,0));else{d.subVectors(A,I),u.set(d.y,-d.x),l.addVectors(d,u).add(I),s.subVectors(u,d).add(I);let x=o.length;U?(l.toArray(o,x-3),s.toArray(o,x-6),s.toArray(o,x-12)):(s.toArray(o,x-6),l.toArray(o,x-3),s.toArray(o,x-12))}break;default:break}}function E(I){let S=!1;for(let U=1,V=I.length-1;U<V;U++)if(I[U].distanceTo(I[U+1])<n){S=!0;break}if(!S)return I;let A=[];A.push(I[0]);for(let U=1,V=I.length-1;U<V;U++)I[U].distanceTo(I[U+1])>=n&&A.push(I[U]);return A.push(I[I.length-1]),A}}},_n=/^\s*currentcolor\s*$/i,Rn=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function el(r,e,t=256){if(!r||!Array.isArray(r.stops)||r.stops.length===0)return null;let a=e.userData.transform,n=r.gradientUnits==="objectBoundingBox",o=null;if(n&&(o=tl(e,a),o===null))return null;function i(l,s,w){w.set(l,s,1),r.gradientTransform&&w.applyMatrix3(r.gradientTransform),n&&w.set(o.minX+w.x*o.width,o.minY+w.y*o.height,1),a&&w.applyMatrix3(a)}let c=document.createElement("canvas"),h;if(r.type==="linearGradient"){c.width=t,c.height=1;let l=c.getContext("2d"),s=l.createLinearGradient(0,0,t,0);Mn(s,r.stops),l.fillStyle=s,l.fillRect(0,0,t,1);let w=new me,T=new me;i(r.x1,r.y1,w),i(r.x2,r.y2,T);let _=T.x-w.x,p=T.y-w.y,R=_*_+p*p||1e-20,M=_/R,P=p/R,D=-(M*w.x+P*w.y);h=new Fe().set(M,P,D,0,0,.5,0,0,1)}else{let{cx:l,cy:s,fx:w,fy:T,r:_}=r;if(_<=0)return null;c.width=t,c.height=t;let p=c.getContext("2d"),R=l-_,M=s-_,P=2*_,D=t/P;p.setTransform(D,0,0,D,-R*D,-M*D);let Y=p.createRadialGradient(w,T,0,l,s,_);Mn(Y,r.stops),p.fillStyle=Y,p.fillRect(R,M,P,P);let K=a?a.clone():new Fe;if(n&&K.multiply(new Fe().set(o.width,0,o.minX,0,o.height,o.minY,0,0,1)),r.gradientTransform&&K.multiply(r.gradientTransform),K.determinant()===0)return null;h=new Fe().set(1/P,0,-R/P,0,1/P,-M/P,0,0,1).multiply(K.invert())}let d=new Ir(c);d.colorSpace=dr,d.flipY=!1,d.matrixAutoUpdate=!1,d.matrix=h;let u=r.spreadMethod==="reflect"?Ho:r.spreadMethod==="repeat"?Ce:Le;return d.wrapS=u,d.wrapT=u,r.type!=="linearGradient"&&(d.generateMipmaps=!1,d.minFilter=ye),d}function tl(r,e){let t=e?e.clone().invert():null,a=new ce,n=new ri;for(let o of r.subPaths)for(let i of o.getPoints())a.copy(i),t&&a.applyMatrix3(t),n.expandByPoint(a);return n.isEmpty()?null:{minX:n.min.x,minY:n.min.y,width:n.max.x-n.min.x,height:n.max.y-n.min.y}}function Mn(r,e){let t=new Pe;for(let a of e){let n=a.color;if(a.opacity<1){t.setStyle(a.color,dr);let o=/rgb\(([^)]+)\)/.exec(t.getStyle(dr));o&&(n=`rgba(${o[1]},${a.opacity})`)}r.addColorStop(Math.max(0,Math.min(1,a.offset)),n)}}var Ta=16,rl=[[2,1],[0,2],[0,1]];function pt(r,e){let t=r.attributes.position,a=r.attributes.normal,n=r.index,o=n?n.count:t.count,i=new Map,c=[],h=[],d=[],u=[],l=[],s=new me,w=new me,T=new me,_=new Fe().getNormalMatrix(e),p=e.determinant()<0,R=[0,0,0],M=[0,0,0],P=new Float32Array(t.count*3),D=new Float32Array(t.count*3);for(let Y=0;Y<t.count;Y++)s.fromBufferAttribute(t,Y).applyMatrix4(e).toArray(P,Y*3),w.fromBufferAttribute(a,Y).applyMatrix3(_).normalize().toArray(D,Y*3);for(let Y=0;Y<o;Y+=3){for(let se=0;se<3;se++)R[se]=n?n.getX(Y+se):Y+se;if(s.fromArray(P,R[0]*3),w.fromArray(P,R[1]*3).sub(s),T.fromArray(P,R[2]*3).sub(s),w.cross(T),w.lengthSq()<1e-14)continue;let K=[Math.abs(w.x),Math.abs(w.y),Math.abs(w.z)],ie=K[1]>=K[0]&&K[1]>=K[2]?1:K[0]>=K[2]?0:2,[W,te]=rl[ie];for(let se=0;se<3;se++){let C=R[se]*3+ie,re=i.get(C);if(re===void 0){re=c.length/3,i.set(C,re);let G=R[se]*3,j=D[G],oe=D[G+1],k=D[G+2];c.push(P[G],P[G+1],P[G+2]),h.push(j,oe,k),d.push(P[G+W]/Ta,P[G+te]/Ta);let H=[0,0,0];H[W]=1;let z=H[0]*j+H[1]*oe+H[2]*k;H[0]-=z*j,H[1]-=z*oe,H[2]-=z*k;let F=Math.hypot(...H);F>1e-4&&(H[0]/=F,H[1]/=F,H[2]/=F);let Z=[oe*H[2]-k*H[1],k*H[0]-j*H[2],j*H[1]-oe*H[0]];u.push(F>1e-4?H[0]:0,F>1e-4?H[1]:0,F>1e-4?H[2]:0,Z[te]<0?-1:1)}M[se]=re}p?l.push(M[0],M[2],M[1]):l.push(M[0],M[1],M[2])}return pr(c,h,d,u,l)}function pr(r,e,t,a,n){let o=new ke;return o.setAttribute("position",new be(new Float32Array(r),3)),o.setAttribute("normal",new be(new Float32Array(e),3)),o.setAttribute("uv",new be(new Float32Array(t),2)),o.setAttribute("tangent",new be(new Float32Array(a),4)),o.setIndex(new be(new Uint32Array(n),1)),o}function An(r){if(r.length===1)return r[0];let e={position:3,normal:3,uv:2,tangent:4},t=r.reduce((h,d)=>h+d.attributes.position.count,0),a=r.reduce((h,d)=>h+d.index.count,0),n={},o=new Uint32Array(a),i=0,c=0;for(let h in e)n[h]=new Float32Array(t*e[h]);for(let h of r){for(let u in e)n[u].set(h.attributes[u].array,i*e[u]);let d=h.index.array;for(let u=0;u<d.length;u++)o[c+u]=d[u]+i;i+=h.attributes.position.count,c+=d.length}return pr(n.position,n.normal,n.uv,n.tangent,o)}var Fn=r=>new me(1,0,0).cross(r);function Cn(r,{lo:e,up:t,only:a=()=>!0}){let n=r.attributes.position,o=r.attributes.normal,i=r.index,c=new me,h=Fn(t),d=[];for(let u=0;u<i.count;u+=3){let l=!0;for(let s=0;s<3&&l;s++){let w=i.getX(u+s);c.fromBufferAttribute(n,w).sub(e),l=Math.abs(c.dot(h))<.02&&o.getX(w)*h.x+o.getY(w)*h.y+o.getZ(w)*h.z>.99&&a(n.getX(w))}l&&d.push(u)}return d}function kn(r,e){let t=r.attributes.position,a=new me,n=new Map,o=new Map,i=u=>{a.fromBufferAttribute(t,u);let l=a.x,s=a.sub(e.lo).dot(e.up),w=`${l.toFixed(3)},${s.toFixed(3)}`;return n.set(w,[l,s]),w};for(let u of Cn(r,e)){let l=[0,1,2].map(s=>i(r.index.getX(u+s)));for(let s=0;s<3;s++){let w=[l[s],l[(s+1)%3]],T=`${w[1]}|${w[0]}`;o.has(T)?o.delete(T):o.set(w.join("|"),w)}}let c=new Map([...o.values()]),h=c.keys().next().value,d=[];for(let u=h;d.length<=c.size&&(d.push(n.get(u)),u=c.get(u),!(u===h||!u)););if(d.length!==c.size)throw new Error("outline of the marked face is not one loop");return no(d.map(([u,l])=>({x:u,y:l})))<0?d.reverse():d}var io=new me(0,-7.86,6.46),Dn=new me(0,.37,12.34),In=Dn.distanceTo(io),Pn=r=>so(r,{lo:io,up:Dn.clone().sub(io).normalize(),left:-126.4,width:33.8,mid:mi.mid,contour:[[-129,0],[129,0],[129,In],[-129,In]]}),no=r=>r.reduce((e,t,a)=>{let n=r[(a+1)%r.length];return e+t.x*n.y-n.x*t.y},0)/2;function wa(r,e){let t=r.length;return r.map((a,n)=>{let o=r[(n+t-1)%t],i=r[(n+1)%t],c=new ce(a.x-o.x,a.y-o.y).normalize(),h=new ce(i.x-a.x,i.y-a.y).normalize(),d=new ce(-c.y-h.y,c.x+h.x),u=d.length();if(u<1e-6)return a.clone();d.divideScalar(u);let l=Math.min(2.5,1/Math.max(.3,d.x*-c.y+d.y*c.x));return new ce(a.x+d.x*e*l,a.y+d.y*e*l)})}var En=r=>{let e=[];for(let t of r)(!e.length||e[e.length-1].distanceTo(t)>.004)&&e.push(t);for(;e.length>3&&e[0].distanceTo(e[e.length-1])<=.004;)e.pop();return e};function so(r,e,t=.1,a=.04){let{lo:n,up:o,left:i,width:c,mid:h,contour:d}=e,u=r.index,l=o,s=Fn(o),w=new Set(Cn(r,e)),T=[];for(let C=0;C<u.count;C+=3)w.has(C)||T.push(u.getX(C),u.getX(C+1),u.getX(C+2));let _=r.clone();_.setIndex(T);let p=c/227,R=C=>new ce(i+C.x*p,h+(15-C.y)*p),M=new ba().parse(hi).paths.flatMap(C=>C.toShapes()),P={P:[],N:[],U:[],T:[],I:[]},D={P:[],N:[],U:[],T:[],I:[]},Y=(C,re,G,j)=>{let oe=new me(re.x,0,0).add(n).addScaledVector(l,re.y).addScaledVector(s,G);return C.P.push(oe.x,oe.y,oe.z),C.N.push(j.x,j.y,j.z),C.U.push(re.x/12,re.y/12),C.T.push(1,0,0,1),C.P.length/3-1},K=(C,re,G,j)=>{let oe=[re,...G].flat(),k=Ar.triangulateShape(re,G),H=oe.map(z=>Y(C,z,j,s));for(let[z,F,Z]of k){let Q=oe[z],ne=oe[F],X=oe[Z];(ne.x-Q.x)*(X.y-Q.y)-(ne.y-Q.y)*(X.x-Q.x)>0?C.I.push(H[z],H[F],H[Z]):C.I.push(H[z],H[Z],H[F])}},ie=(C,re)=>{let G=C.length;for(let j=0;j<G;j++){let oe=(j+1)%G,k=new ce(C[oe].x-C[j].x,C[oe].y-C[j].y).normalize(),H=t,z=2*a,F=Math.hypot(H,z),Z=-k.y*H/F,Q=k.x*H/F,ne=new me(Z,0,0).addScaledVector(l,Q).addScaledVector(s,z/F),X=[Y(D,C[j],0,ne),Y(D,C[oe],0,ne),Y(D,re[oe],-t,ne),Y(D,re[j],-t,ne)];D.I.push(X[0],X[1],X[2],X[0],X[2],X[3])}},W=[];for(let C of M){let{shape:re,holes:G}=C.extractPoints(24),j=En(re.map(R));no(j)<0&&j.reverse();let oe=G.map(F=>{let Z=En(F.map(R));return no(Z)>0&&Z.reverse(),Z}),k=wa(j,-a),H=wa(j,a);W.push(k),ie(k,H);let z=[];for(let F of oe){let Z=wa(F,-a),Q=wa(F,a);ie(Z,Q),z.push(Q),K(P,[...Z].reverse(),[],0)}K(D,H,z,-t)}let te=d.map(C=>new ce(...C));K(P,te,W.map(C=>[...C].reverse()),0);let se=C=>pr(C.P,C.N,C.U,C.T,C.I);return{rest:_,face:se(P),floor:se(D)}}function Hn(){let n=new Ua(1200,26,700,3,2.5),o=n.attributes.position,i=n.attributes.normal,c=[],h=[];for(let d=0;d<o.count;d++){let u=o.getX(d),l=o.getY(d),s=o.getZ(d),w=Math.abs(i.getZ(d))>.7,T=Math.sign(w?i.getZ(d):i.getY(d))||1;c.push(.5+(w?T*700/2-T*(l-26/2):s)/1220,.5+u/1220),w?h.push(0,-T,0,1):h.push(0,0,1,T)}return n.setAttribute("uv",new be(new Float32Array(c),2)),n.setAttribute("tangent",new be(new Float32Array(h),4)),n.index||n.setIndex([...Array(o.count).keys()]),n.translate(0,-26/2,60)}function Bn(r,e){let t=new Map,a=new ve,n=(u,l,s,w,T)=>{l.translate(s,w,T);let _=pt(l,a);t.has(u)?t.get(u).push(_):t.set(u,[_])},o=(u,l,s,w,T,_,p,R=.12)=>n(u,R?new Ua(T,_,p,1,Math.min(R,_*.45)):new Er(T,_,p),l,s+_/2,w),i=(u,l,s,w,T,_,p=28)=>n(u,new qo(T,T,_,p),l,s+_/2,w),c=(u,l,s,w,T,_,p)=>{let R=new jo;R.absarc(0,0,T,0,7);let M=new cr;M.absarc(0,0,_,0,7),R.holes.push(M),n(u,new $o(R,{depth:p,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1,curveSegments:20}).rotateX(Math.PI/2),l,s+p,w)},h=(u,l,s,w=1.5)=>{c(e.steel,u,l,s,w,w*.42,.3),i(e.foam,u,l+.22,s,w*.5,.1)},d=(u,l,s,w,T)=>{let _=s/w;o(e.foam,u,2.05,l,T?2.9:s+1.6,.9,T?s+1.6:3.8,.1);for(let p=0;p<w;p++){let R=(p+.5)*_-s/2;o(p%3===1?e.dull:e.magnet,T?u:u+R,1.85,T?l+R:l,T?1.9:_-.35,.6,T?_-.35:2.8,.14)}};o(e.tray,0,2.7,223.4,284,.5,9.6,0);for(let u of[-1,1])o(e.tray,u*145.2,2.7,122,4.8,.5,196,0);for(let u of[-1,1])o(e.tray,0,2.1,223.4+u*4.5,278,.6,.5,.1),o(e.tray,u*147,2.1,122,.5,.6,190,.1);o(e.tape,0,2.5,19.6,292,.4,13.6,.1),o(e.tape2,-6,2.42,22.9,224,.1,5.2,0),o(e.tape2,31,2.38,16.6,150,.1,4.4,0);for(let u of[-1,1]){o(e.steel,u*127,1.95,223.6,20,.4,5.8,.16),o(e.steel,u*118.6,2.2,223.6,4,.4,3.4,.1),h(u*130.5,1.72,223.6,1.6),c(e.dull,u*123,1.85,223.6,1.25,.7,.2),o(e.dull,u*140.6,2,223.4,5.4,.5,5.2,.15),h(u*140.6,1.8,223.4,1.1),d(u*78,223.4,38,5),d(u*106,223.6,7,1),o(e.foam,u*99,2.1,223.4,3.4,.5,6.6,.1),o(e.dull,u*54.6,2.1,221.7,4.2,.5,2.4,.1),i(e.dull,u*47,2,223.4,3.2,.6),c(e.magnet,u*47,1.85,223.4,3.1,1.9,.25),i(e.foam,u*47,1.95,223.4,1.1,.1);for(let[l,s,w]of[[205,11,2],[174,15,3],[141,10,2],[103,15,3],[70,10,2],[38,9,2]])d(u*145.4,l,s,w,!0);for(let l of[190,157,122,86,54])o(e.foam,u*145.4,2.05,l,3,.6,13+r()*5,.1),o(e.dull,u*145.5,1.95,l+9.6,2.6,.4,2,.1);o(e.steel,u*131,1.95,19.4,24,.45,7.4,.18),o(e.steel,u*120.5,2.15,22,9,.4,3,.12),h(u*134,1.7,19.4,1.9),c(e.dull,u*126,1.85,18.6,1.3,.7,.2),o(e.dull,u*143,2,19.4,4.6,.5,6,.15),o(e.pcb,u*108,2.1,19.6,9,.4,8.6,.08);for(let l=0;l<9;l++)o([e.chip,e.gold,e.steel][r()*3|0],u*108+(r()-.5)*7,1.9,19.6+(r()-.5)*6.6,.6+r()*1.6,.25,.5+r()*1.1,.05)}o(e.pcb,0,2.15,223.2,84,.35,7,.08),o(e.steel,30.5,1.8,223.3,9,.4,5,.16),o(e.chip,-31.5,1.85,223.4,4.6,.35,4.2,.08),o(e.chip,20,1.9,224.4,2.6,.3,2.6,.08),o(e.magnet,-12,1.95,226.3,14,.25,.7,.05),o(e.ribbon,48,2.3,221,22,.12,2.2,0),o(e.ribbon,58,2.35,219.4,2.6,.12,4,0);for(let u of[-1,1])h(u*40,1.85,221.2,.9),c(e.gold,u*37.7,1.95,223.28,1.3,.75,.15);for(let u=0;u<110;u++){let l=(r()-.5)*80,s=220.4+r()*5.6;if(Math.abs(l)<4.6||Math.abs(l-30.5)<5.2||Math.abs(l+31.5)<3||Math.abs(l)>5&&Math.abs(l)<17.4&&s>220.6)continue;let w=r()<.16,T=w?1.4+r()*1.6:.35+r()*.5;o([e.chip,e.tan,e.tan,e.steel,e.chip,e.gold][r()*6|0],l,w?1.8:1.98,s,T,w?.4:.22,w?1.1+r():T*(r()<.5?.55:1.7),.04)}for(let u=0;u<4;u++)for(let l=0;l<84;l++)l%21>1&&o(e.pad,(l-41.5)*2.35,2.33,16.4+u*1.95,.8,.06,.5,0);return o(e.back,0,3.4,118,293,.6,206,0),o(e.back,0,3.45,122,281,.5,212,0),t}function Ht(r){let e=r>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ln(r,e,t){let a=new Float32Array(e*e),n=2*t+1;for(let c=0;c<3;c++)for(let[h,d]of[[1,e],[e,1]]){for(let u=0;u<e;u++){let l=0;for(let s=-t;s<=t;s++)l+=r[u*d+(s+e)%e*h];for(let s=0;s<e;s++)a[u*d+s*h]=l/n,l+=r[u*d+(s+t+1)%e*h]-r[u*d+(s-t+e)%e*h]}r.set(a)}let o=0,i=0;for(let c of r)o+=c;o/=r.length;for(let c of r)i+=(c-o)**2;i=Math.sqrt(i/r.length)||1;for(let c=0;c<r.length;c++)r[c]=(r[c]-o)/i;return r}var Sa=(r,e,t)=>{let a=new Float32Array(r*r);for(let n=0;n<a.length;n++)a[n]=t()-.5;return Ln(a,r,e)};function On(r,e){let t=new Te(r,e,e,de,bt);return t.wrapS=t.wrapT=Ce,t.magFilter=t.minFilter=ye,t.needsUpdate=!0,t}function Nn(r,e,t){let a=new Uint8Array(e*e*4),n=e/t/2;for(let o=0;o<e;o++)for(let i=0;i<e;i++){let c=(r[o*e+(i+1)%e]-r[o*e+(i+e-1)%e])*n,h=(r[(o+1)%e*e+i]-r[(o+e-1)%e*e+i])*n,d=1/Math.hypot(c,h,1),u=(o*e+i)*4;a[u]=(-c*d*.5+.5)*255,a[u+1]=(-h*d*.5+.5)*255,a[u+2]=(d*.5+.5)*255,a[u+3]=255}return On(a,e)}function Wn(r,e){let t=Sa(r,1,Ht(3)),a=Sa(r,2,Ht(5)),n=Sa(r,24,Ht(9)),o=new Float32Array(r*r),i=new Uint8Array(r*r*4);for(let c=0;c<o.length;c++){o[c]=(t[c]*.7+a[c]*.9)*45e-5;let h=Math.max(0,Math.min(255,205+t[c]*12+a[c]*10+n[c]*1.5));i[c*4]=i[c*4+1]=i[c*4+2]=h,i[c*4+3]=255}return{normal:Nn(o,r,e),rough:On(i,r)}}function Gn(r,e){let t=Ht(11),a=62,n=r/a,o=[],i=[],c=[],h=new Float32Array(r*r);for(let l=0;l<a*a;l++)o.push(t()),i.push(t()),c.push(.35+t()*.65);for(let l=0;l<r;l++)for(let s=0;s<r;s++){let w=s/n,T=l/n,_=w|0,p=T|0,R=0;for(let M=-1;M<2;M++)for(let P=-1;P<2;P++){let D=(p+M+a)%a*a+(_+P+a)%a,Y=Math.hypot(_+P+o[D]-w,p+M+i[D]-T);R=Math.max(R,c[D]*Math.max(0,1-Y*Y/1.1))}h[l*r+s]=R}let d=Sa(r,3,Ht(17)),u=Ln(h.slice(),r,1);for(let l=0;l<h.length;l++)h[l]=u[l]*.0085+d[l]*.0022;return Nn(h,r,e)}var zn=null,al=()=>zn??(zn=(async()=>{try{let r=document.createElement("canvas");r.width=1,r.height=2;let e=r.getContext("2d",{willReadFrequently:!0});e.fillStyle="#f00",e.fillRect(0,0,1,1);let t=await createImageBitmap(await new Promise(a=>r.toBlob(a)),{imageOrientation:"flipY",colorSpaceConversion:"none"});return e.clearRect(0,0,1,2),e.drawImage(t,0,0),e.getImageData(0,1,1,1).data[0]>200}catch{return!1}})());async function gr(r,e){let t=new Blob([await Dr(r)],{type:"image/jpeg"}),a;if(await al())a=new Oa(await createImageBitmap(t,{imageOrientation:"flipY",colorSpaceConversion:"none"})),a.flipY=!1;else{let n=new Image,o=URL.createObjectURL(t);n.src=o,await n.decode(),URL.revokeObjectURL(o),a=new Oa(n),a.flipY=!0}return e&&(a.colorSpace=Vt),a.wrapS=a.wrapT=Ce,a.generateMipmaps=!1,a.minFilter=ye,a.needsUpdate=!0,a}function Un(r,{mat:e,slot:t,grain:a,canvasTex:n,put:o,rect:i,paint:c}){let{keys:h,f:d}=r;for(let M of["cover","bottom","deck"])e(M,a(.45,!1));for(let M of["rim","rimD","foot","cap","pad","key","frame"])e(M,a(.25,!1));for(let M=1;M<5;M++)e(`card${M}`,a(.4,!1));e("logo",{roughness:.42}),e("screw",{metalness:1,roughness:.32,color:"#b9ac98"}),e("ring",{color:"#5b5e61",roughness:.4}),e("screen",{color:"#050506",roughness:.09,specularIntensity:.8}),e("glass",{color:"#050506",roughness:.06,specularIntensity:.8}),e("under",{color:"#0a0a0b",roughness:.7});let u={lid_cover:"cover",lid_lower:"cover",lid_edge:"rim",lid_edge_rear:"rim",lid_logo:"logo",lid_glass:"glass",base_deck:"deck",base_notch_l:"deck",base_notch_r:"deck",base_touchpad:"pad",cap_l:"cap",cap_r:"cap"};for(let M of["base_bottom","base_wall_l","base_wall_r","base_release_l","base_release_r"])u[M]="bottom";for(let M of["base_edge","base_edge_rear","base_power","base_foot_rear"])u[M]="rimD";for(let M of["base_foot_l","base_foot_r"])u[M]="foot";for(let M=1;M<5;M++)u[`card_${M}`]=`card${M}`;let l=new Map([[r.screwM,"screw"],[r.slitM,"ring"],[r.frameM,"frame"],[r.keyM,"key"]]),s=M=>u[M.name]||l.get(M.material)||null,w=r.legends,T=(d.x0+d.x1)/2,_=(d.x1-d.x0)/2,p=d.z1-d.z0;for(let M of[0,1]){let P=document.createElement("canvas");P.width=w.width/2,P.height=w.height,P.getContext("2d").drawImage(w,-M*w.width/2,0),e(`legend${M}`,{map:n(P),transparent:!0,roughness:.6,color:"#f4f4f3"})}for(let M of h)for(let P of[0,1]){if(M.x1-M.x0>60)continue;let D=Math.max(M.x0+.6,P?T:-1e9),Y=Math.min(M.x1-.6,P?1e9:T);if(Y-D<.2)continue;let K=d.x0+P*_,ie=C=>(C-K)/_,W=C=>1-(C-d.z0)/p,te=M.z0+.6,se=M.z1-.6;o("base",t[`legend${P}`],i(D,Y,te,se,-.1,[[ie(D),W(te)],[ie(Y),W(te)],[ie(Y),W(se)],[ie(D),W(se)]],1))}o("base",t.under,i(d.x0+4,d.x1-4,d.z0+4,d.z1-4,-2.6,[[0,1],[1,1],[1,0],[0,0]],1));let R=n(r.gaps());return r.prints.forEach((M,P)=>{let D=M.geometry.parameters,Y=M.position.z;e(`print${P}`,{map:n(M.material.map.image),transparent:!0,roughness:.5,color:"#a9aaac"}),o("lid",t[`print${P}`],i(-D.width/2,D.width/2,Y-D.height/2,Y+D.height/2,.2,[[0,0],[1,0],[1,1],[0,1]],-1))}),{slotOf:s,paint(M){let P=Ga[M.top],D=Ga[M.bottom],Y=M.backlight&&ni[M.keyboard].lit,K=(ie,W,te)=>c(t[ie],{color:W},{solid:te});K("cover",P.color,.6),K("rim",P.edge,.74),K("logo",P.logo,.42),K("bottom",D.color,.6),K("rimD",D.edge,.74),K("foot",D.foot||D.edge,.74),K("cap",oi[M.hinge].color,.66),K("pad",ii[M.trackpad].color,.5),K("deck","#d5d5d5",.6),K("key","#a4a4a4",.6),K("frame","#111213",.5),M.cards.forEach((ie,W)=>c(t[`card${W+1}`],jt[ie],{trans:.88,dist:2.8}));for(let ie of[0,1]){let W=t[`legend${ie}`];W.emissive.set("#eaf0ff"),W.emissiveMap=Y?W.map:null,W.emissiveIntensity=Y?.16:0}t.under.emissive.set("#dfe8ff"),t.under.emissiveMap=Y?R:null,t.under.emissiveIntensity=Y?.14:0}}}function Vn(r,{slot:e,mat:t,grain:a,canvasTex:n,put:o,rect:i,size:c,peb:h,solid:d,convert:u,paint:l}){let{P:s,sheets:w,groups:T}=r,_=new ve,p=Rt.graphite.color,R=C=>C.group.visible,[M,P,D]=w;for(let C of["cover","deck","bottom"])t(C,{metalness:1,...a(1)});t("pad",{metalness:1,...a(.5)});for(let C of["bezel","relief","key","numkey","macrokey","modA","modB","cap"])t(C,a(.35,!1));for(let C=1;C<7;C++)t(`card${C}`,a(.4,!1));t("capFace",{normalMap:h}),t("capFloor"),t("logo",{roughness:.1}),t("brk",{roughness:.8}),t("ring",{color:"#c4c6c8",roughness:.4}),t("screen",{color:"#1e1f20",roughness:.42,specularIntensity:.5}),t("lit",{color:"#f4e7c0",roughness:.4}),t("glass",{color:"#ffffff",roughness:.04,transmission:1,ior:1.45,thickness:.3});for(let C of["under","underN","underM"])t(C,{roughness:.6});let Y={lid_cover:"cover",lid_logo:"logo",lid_bezel:"bezel",lid_switch_mic:"bezel",lid_switch_cam:"bezel",lid_switch_mic_mark:"relief",lid_switch_cam_mark:"relief",lid_brk_mic:"brk",lid_brk_cam:"brk",tp_plate:"deck",tp_space_a:"deck",tp_space_b:"deck",one_plate:"deck",tp_pad:"pad",one_pad:"pad",base_power_rim:"ring",mod_a:"modA",mod_b:"modB",shell_cap:"cap",gpu_top:"cap"};for(let C of["base_bottom","base_release_l","base_release_r","base_latch_l","base_latch_r","shell_grille","gpu_grille"])Y[C]="bottom";let K={key:"key",num:"numkey",macro:"macrokey"},ie=C=>{let[re,G,j]=C.name.split("_");return Y[C.name]||j!==void 0&&G!=="frame"&&K[re]||(re==="card"?`card${G}`:C.name==="led_cover"?"glass":C.material===r.litM?"lit":null)};{let C=(T.shell.visible?s.shell_cap:s.gpu_top).geometry,re={lo:new me(0,It.y,It.z),up:new me(0,...It.up),left:It.left,width:It.width,mid:It.mid,only:j=>j<-141},G=so(C,{...re,contour:kn(C,re)});o("base",e.cap,pt(G.rest,_)),o("base",e.capFace,G.face),o("base",e.capFloor,G.floor)}{let C=new ve,re=.9;r.inner.updateMatrixWorld(!0);let G=r.lidIn.matrixWorld.clone().invert();r.inner.traverse(j=>{j.isMesh&&(C.multiplyMatrices(G,j.matrixWorld).premultiply(_.clone().makeTranslation(0,re,0)),o("lid",u(j.material),pt(j.geometry,C)))}),o("lid",u(d),pt(new Er(345,.8,248),new ve().makeTranslation(0,3.4,143)))}let W=[];function te(C,re){let G=C.draw.legends,{f:j}=C,oe=j.x1-j.x0,k=C.legends.geometry,H=C.group.position.x,z=k.attributes.uv,F=k.attributes.position,Z=k.attributes.normal,Q=re===1?1:.56;for(let ne=0;ne<re;ne++){let X=ne*(1-Q),he=S=>{let A=document.createElement("canvas");return A.width=Math.round(G.width*Q),A.height=G.height,A.getContext("2d").drawImage(S,-X*G.width,0),n(A)},J=`legend${W.length}`;t(J,{map:he(G),transparent:!0,roughness:.6});let le=e[J].map;W.push({m:e[J],b:C,white:le,get color(){return this.c??(this.c=he(Cr(G)))}});let fe=[],f=[],g=[],m=[],b=[],L=new Map,q=X+Q;for(let S of C.keys)S.half=re===1||(S.x0+S.x1)/2<(j.x0+j.x1)/2?0:1;let E=C.keys.find(S=>S.x1-S.x0>60),I=S=>C.keys.find(A=>A.x0-.01<=F.getX(S)&&A.x1+.01>=F.getX(S)&&A.z0-.01<=F.getZ(S)&&A.z1+.01>=F.getZ(S));for(let S=0;S<k.index.count;S+=3){let A=[0,1,2].map(V=>k.index.getX(S+V)),U=I(A[0]);if(!(!U||U===E||U.half!==ne))for(let V of A)L.has(V)||(L.set(V,L.size),fe.push(F.getX(V)+H,F.getY(V)+.012,F.getZ(V)),f.push(Z.getX(V),Z.getY(V),Z.getZ(V)),g.push((z.getX(V)-X)/Q,z.getY(V)),m.push(1,0,0,1)),b.push(L.get(V))}if(o("base",e[J],ol(fe,f,g,m,b)),E&&E.half===ne){let S=E.x0+2,A=E.x0+16,U=E.z0+1.5,V=E.z1-1.5,ae=$=>(($-j.x0)/oe-X)/Q,x=$=>1-($-j.z0)/(j.z1-j.z0),y=E.mesh.geometry.boundingBox.max.y;ae(A)<q&&o("base",e[J],i(S+H,A+H,U,V,y+.02,[[ae(S),x(U)],[ae(A),x(U)],[ae(A),x(V)],[ae(S),x(V)]],1))}}}M.legends&&te(M,2),R(P)&&te(P,1);let se=[];for(let[C,re]of[[M,"under"],[P,"underN"],[D,"underM"]])if(R(C)){let{f:G}=C,j=C.group.position.x,oe={},k=(H,z)=>oe[H]??(oe[H]=n(z()));o("base",e[re],i(G.x0+j+4,G.x1+j-4,G.z0+4,G.z1-4,-1.25,[[4,4],[-4,4],[-4,-4],[4,-4]].map(([H,z])=>[(H<0?1:0)+H/(G.x1-G.x0),(z<0?0:1)-z/(G.z1-G.z0)]),1)),se.push({o:e[re],b:C,switches:()=>k("s",C.draw.switches),glow:H=>k(H?"gr":"g",()=>{let z=kr(C.keys,Math.min(c,2048),!0);return H?Cr(z):z}),gaps:H=>k(H?"pr":"p",()=>{let z=fi(C.keys,1024);return H?Cr(z):z})})}return{slotOf:ie,paint(C){let re=si[C.bezel],G=Mt[C.keyboard],j=Rt.silver,oe=C.backlight;l(e.bezel,re,{}),l(e.relief,re,{}),re.clear||e.relief.color.multiplyScalar(C.bezel==="black"?1.5:.85),e.brk.color.set(re.clear?"#2a2c2e":"#121314"),l(e.cover,j,{}),l(e.deck,j,{}),l(e.pad,j,{}),e.pad.roughness=.37,e.pad.color.multiplyScalar(.93),l(e.bottom,j,{}),e.bottom.roughness=.48,e.bottom.color.multiplyScalar(.96);for(let k of["cap","capFace","capFloor"])l(e[k],{color:"#242527"},{solid:k==="capFloor"?.34:.54});e.capFace.normalScale.setScalar(.8),e.logo.color.set("#08090a"),e.logo.specularIntensity=.6,C.cards.forEach((k,H)=>l(e[`card${H+1}`],jt[k],{trans:.88,dist:2.8})),C.modules.forEach((k,H)=>l(e[H?"modB":"modA"],Fr[k].led?Fr.black:Fr[k],{}));for(let[k,H]of[["key",G],["numkey",Mt.black],["macrokey",Mt.clear]])l(e[k],H,{solid:.48,glass:!0,dist:14,rough:.16,trans:.97}),H.clear||e[k].color.set("#141516");for(let k of W){let H=k.b===M?G:Mt.black,z=!!H.rgb;k.m.opacity=H.legends?1:0,k.m.color.set("#eceded"),k.m.emissive.set(z?"#ffffff":"#e4ecff"),k.m.emissiveMap=z&&oe?k.color:null,k.m.emissiveIntensity=oe?z?.5:.12:0}for(let k of se){let H=k.b===M?G:k.b===P?Mt.black:Mt.clear,z=!!H.rgb;k.o.map=H.clear?k.switches():null,k.o.color.set(H.clear?"#d8d8d6":"#0a0a0b"),k.o.emissive.set(z?"#ffffff":"#dfe8ff"),k.o.emissiveMap=oe?H.clear?k.glow(z):k.gaps(z):null,k.o.emissiveIntensity=oe?H.clear?.5:.16:0}e.lit.emissive.set("#f3f5ff"),e.lit.emissiveIntensity=oe?1.6:0}}}var ol=(r,e,t,a,n)=>{let o=new ke;for(let[i,c,h]of[["position",r,3],["normal",e,3],["uv",t,2],["tangent",a,4]])o.setAttribute(i,new be(new Float32Array(c),h));return o.setIndex(new be(new Uint32Array(n),1)),o};var _a=8;function qn(r,e,t,a){let n=r.getContext(),o=e._generator.geometry,i=e._generator.bvh,{position:c,normal:h,tangent:d}=o.attributes,u=o.index.array,l=i._indirectBuffer,s=i._roots[0],w=new Float32Array(s),T=new Uint32Array(s),_=new Uint16Array(s),p=s.byteLength/32,R=[...e._generator.staticGeometryGenerator._getMeshes()],M=new Map,P=0;for(let H of R)M.set(H,P),P+=H.geometry.attributes.position.count;let D=a.map(H=>{let z=H.map(X=>({m:X,o:M.get(X),n:X.geometry.attributes.position.count})),F=Math.min(...z.map(X=>X.o)),Z=Math.max(...z.map(X=>X.o+X.n));if(Z-F!==z.reduce((X,he)=>X+he.n,0))throw new Error("mesh ranges are not contiguous");let Q=new Uint8Array(p),ne=[];for(let X=p-1;X>=0;X--){let he=X*_a;if(_[he*2+15]===65535)for(let J=T[he+6],le=J+_[he*2+14];J<le;J++){let fe=u[l[J]*3];fe>=F&&fe<Z&&(Q[X]=1)}else(Q[X+1]||Q[X+T[he+6]])&&(Q[X]=1);Q[X]&&ne.push(X)}return{parts:z,lo:F,hi:Z,list:Uint32Array.from(ne)}}),Y=new Fe,K=c.array,ie=h.array,W=d.array;function te({parts:H}){for(let{m:z,o:F,n:Z}of H){let Q=z.geometry.attributes,ne=Q.position.array,X=Q.normal.array,he=Q.tangent.array,J=z.matrixWorld.elements,le=Y.getNormalMatrix(z.matrixWorld).elements;for(let fe=0;fe<Z;fe++){let f=fe*3,g=(F+fe)*3,m=ne[f],b=ne[f+1],L=ne[f+2],q=1/(J[3]*m+J[7]*b+J[11]*L+J[15]);K[g]=(J[0]*m+J[4]*b+J[8]*L+J[12])*q,K[g+1]=(J[1]*m+J[5]*b+J[9]*L+J[13])*q,K[g+2]=(J[2]*m+J[6]*b+J[10]*L+J[14])*q,m=X[f],b=X[f+1],L=X[f+2];let E=le[0]*m+le[3]*b+le[6]*L,I=le[1]*m+le[4]*b+le[7]*L,S=le[2]*m+le[5]*b+le[8]*L,A=1/(Math.sqrt(E*E+I*I+S*S)||1);ie[g]=E*A,ie[g+1]=I*A,ie[g+2]=S*A;let U=fe*4,V=(F+fe)*4;m=he[U],b=he[U+1],L=he[U+2],E=J[0]*m+J[4]*b+J[8]*L,I=J[1]*m+J[5]*b+J[9]*L,S=J[2]*m+J[6]*b+J[10]*L,A=1/(Math.sqrt(E*E+I*I+S*S)||1),W[V]=E*A,W[V+1]=I*A,W[V+2]=S*A}}}let se=t.bvh.bvhBounds.image,C=t.bvh.position.image,re=t.attributesArray.image;function G(H,z){let F=se.data,Z=se.width;for(let Q=0;Q<H.length;Q++){let ne=H[Q],X=ne*_a,he=1/0,J=1/0,le=1/0,fe=-1/0,f=-1/0,g=-1/0;if(_[X*2+15]===65535)for(let b=T[X+6],L=b+_[X*2+14];b<L;b++)for(let q=0;q<3;q++){let E=u[l[b]*3+q]*3,I=K[E],S=K[E+1],A=K[E+2];I<he&&(he=I),I>fe&&(fe=I),S<J&&(J=S),S>f&&(f=S),A<le&&(le=A),A>g&&(g=A)}else{let b=X+_a,L=X+T[X+6]*_a;he=Math.min(w[b],w[L]),J=Math.min(w[b+1],w[L+1]),le=Math.min(w[b+2],w[L+2]),fe=Math.max(w[b+3],w[L+3]),f=Math.max(w[b+4],w[L+4]),g=Math.max(w[b+5],w[L+5])}w[X]=he,w[X+1]=J,w[X+2]=le,w[X+3]=fe,w[X+4]=f,w[X+5]=g;let m=ne*8;F[m]=he,F[m+1]=J,F[m+2]=le,F[m+4]=fe,F[m+5]=f,F[m+6]=g,z[ne*2/Z|0]=1}}function j(H,z,F,Z=-1){let Q=r.properties.get(H).__webglTexture,{width:ne,height:X,data:he}=H.image,J=Z<0?n.TEXTURE_2D:n.TEXTURE_2D_ARRAY;if(!Q){H.needsUpdate=!0;return}r.state.bindTexture(J,Q,n.TEXTURE0);let le=((Z<0?0:Z*X)+z)*ne*4;Z<0?n.texSubImage2D(J,0,0,z,ne,F-z,n.RGBA,n.FLOAT,he,le):n.texSubImage3D(J,0,0,z,Z,ne,F-z,1,n.RGBA,n.FLOAT,he,le)}function oe(H){let z=new Uint8Array(se.height),F=r.state.pixelStorei?r.state:n;for(let[Z,Q]of[[n.UNPACK_FLIP_Y_WEBGL,!1],[n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1],[n.UNPACK_ALIGNMENT,4],[n.UNPACK_ROW_LENGTH,0],[n.UNPACK_SKIP_ROWS,0],[n.UNPACK_SKIP_PIXELS,0]])F.pixelStorei(Z,Q);for(let Z of H.map(Q=>D[Q])){te(Z);let{lo:Q,hi:ne}=Z,X=re.data,he=re.width*re.height*4,J=C.data;for(let le=Q;le<ne;le++){let fe=le*3,f=le*4;J[f]=K[fe],J[f+1]=K[fe+1],J[f+2]=K[fe+2],X[f]=ie[fe],X[f+1]=ie[fe+1],X[f+2]=ie[fe+2],X[he+f]=W[f],X[he+f+1]=W[f+1],X[he+f+2]=W[f+2]}j(t.bvh.position,Math.floor(Q/C.width),Math.ceil(ne/C.width));for(let le of[0,1])j(t.attributesArray,Math.floor(Q/re.width),Math.ceil(ne/re.width),le)}for(let Z of H)G(D[Z].list,z);if(H.length>1)for(let Z of H)G(D[Z].list,z);for(let Z=0;Z<z.length;Z++)if(z[Z]){let Q=Z+1;for(;Q<z.length&&(z[Q]||z[Q+1]||z[Q+2]);)Q++;j(t.bvh.bvhBounds,Z,Math.min(Q,z.length)),Z=Q}}function k(){let H=new me,z=new Fe,F=0,Z=(J,le,fe)=>{F=Math.max(F,Math.abs(J[le]-Math.fround(fe.x)),Math.abs(J[le+1]-Math.fround(fe.y)),Math.abs(J[le+2]-Math.fround(fe.z)))};for(let J of R){let le=M.get(J),fe=J.geometry.attributes;z.getNormalMatrix(J.matrixWorld);for(let f=0;f<fe.position.count;f++)Z(K,(le+f)*3,H.fromBufferAttribute(fe.position,f).applyMatrix4(J.matrixWorld)),Z(ie,(le+f)*3,H.fromBufferAttribute(fe.normal,f).applyNormalMatrix(z)),Z(W,(le+f)*4,H.fromBufferAttribute(fe.tangent,f).transformDirection(J.matrixWorld))}let Q=w.slice();i.refit();let ne=0,X=0,he=0;for(let J=0;J<p;J++)for(let le=0;le<6;le++){let fe=Q[J*8+le],f=w[J*8+le];ne=Math.max(ne,Math.abs(fe-f)),(le<3?fe>f:fe<f)&&X++,se.data[J*8+le+(le>2?1:0)]!==fe&&he++}return w.set(Q),{worst:F,slack:ne,outside:X,tex:he}}return{apply:oe,check:k}}var er=2048,il=11,Ra=[0,1,2,3,4,5,11,12,13,14],nl=`
uniform sampler2D mats; uniform uvec4 solid;
ivec2 cell( uint i ) { return ivec2( i & ${er-1}u, i >> ${il}u ); }
bool isSolid( uint m ) { return m < 128u && ( solid[ m >> 5u ] >> ( m & 31u ) & 1u ) == 1u; }
`,jn=(r,e)=>`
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
  ${e}`,sl=`bool _bvhIntersectFirstHit( sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents, vec3 rayOrigin, vec3 rayDirection,
  inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout float dist ) {
  vec3 best; float sign_ = 1.0; ${jn("far = t; best = n; sign_ = sign( det ); barycoord = vec3( 1.0 - u - v, u, v ); faceIndices = tri;","if ( far >= INFINITY ) return false; dist = far; side = sign_; faceNormal = sign_ * normalize( best ); return true;")}
}
/* 0: nothing in the way, 1: something solid, 2: only parts that let light through */
int inTheWay( sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, vec3 rayOrigin, vec3 rayDirection ) {
  int found = 0; ${jn("if ( isSolid( tri.w ) ) return 1; found = 2;","return found;")}
}`,ll=`Material readMaterialInfo( sampler2D tex, uint index ) {
  int y = int( index ); vec4 s0 = texelFetch( mats, ivec2( 0, y ), 0 ), s1 = texelFetch( mats, ivec2( 1, y ), 0 ), s2 = texelFetch( mats, ivec2( 2, y ), 0 ), s3 = texelFetch( mats, ivec2( 3, y ), 0 ), s4 = texelFetch( mats, ivec2( 4, y ), 0 ), s5 = texelFetch( mats, ivec2( 5, y ), 0 ), s6 = texelFetch( mats, ivec2( 6, y ), 0 ), s7 = texelFetch( mats, ivec2( 7, y ), 0 ), s8 = texelFetch( mats, ivec2( 8, y ), 0 ), s9 = texelFetch( mats, ivec2( 9, y ), 0 );
  Material m; m.color = s0.rgb; m.map = int( round( s0.a ) ); m.metalness = s1.r; m.roughness = s1.b; m.roughnessMap = int( round( s1.a ) ); m.ior = s2.r; m.transmission = s2.g; m.emissiveIntensity = s2.a; m.emissive = s3.rgb; m.emissiveMap = int( round( s3.a ) );
  m.normalMap = int( round( s4.r ) ); m.normalScale = s4.gb; m.clearcoat = s4.a; m.clearcoatRoughness = s5.g; m.specularIntensity = s6.r; m.thinFilm = bool( s6.b ); m.attenuationColor = s7.rgb; m.attenuationDistance = s7.a;
  m.opacity = s8.g; m.side = 0.0; m.matte = false; m.castShadow = true; m.fogVolume = false; m.transparent = bool( s9.a ); return m;
}`,cl=`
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
}`,ul=`bool attenuateHit( RenderState state, Ray ray, float rayDist, out vec3 color ) {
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
}`,fl=`vec3 directLightContribution( vec3 worldWo, SurfaceRecord surf, RenderState state, vec3 rayOrigin ) {
  vec3 envColor, envDirection, tint, sampleColor; float envPdf = sampleEquirectProbability( rand2( 7 ), envColor, envDirection ); envDirection = invEnvRotation3x3 * envDirection;
  if ( envPdf <= 0.0 || dot( surf.faceNormal, envDirection ) < 0.0 || ! isDirectionValid( envDirection, surf.normal, surf.faceNormal ) ) return vec3( 0.0 );
  float pdf = bsdfResult( worldWo, envDirection, surf, sampleColor ); if ( ! ( pdf > 0.0 && all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) ) ) ) return vec3( 0.0 );
  Ray envRay; envRay.origin = rayOrigin; envRay.direction = envDirection; if ( attenuateHit( state, envRay, INFINITY, tint ) ) return vec3( 0.0 );
  return tint * environmentIntensity * envColor * state.throughputColor * sampleColor * misHeuristic( envPdf, pdf ) / envPdf;
}`,hl={"float ggxShadowMaskG1(":`float ggxLamdaZ( float z, float roughness ) { float c = max( z * z, 1e-12 ); return 0.5 * sqrt( 1.0 + roughness * roughness * max( 1.0 - c, 0.0 ) / c ) - 0.5; }
float ggxShadowMaskG1( float z, float roughness ) { return 1.0 / ( 1.0 + ggxLamdaZ( z, roughness ) ); }`,"float ggxShadowMaskG2(":"float ggxShadowMaskG2( vec3 wi, vec3 wo, float roughness ) { return 1.0 / ( 1.0 + ggxLamdaZ( wi.z, roughness ) + ggxLamdaZ( wo.z, roughness ) ); }","float ggxDistribution(":"float ggxDistribution( vec3 h, float roughness ) { float a2 = max( EPSILON, roughness * roughness ), k = h.z * h.z * a2 + dot( h.xy, h.xy ); return h.z == 0.0 ? 0.0 : a2 / ( PI * k * k ); }","float ggxPDF(":"float ggxPDF( vec3 wi, vec3 h, float roughness ) { return ggxDistribution( h, roughness ) * ggxShadowMaskG1( wi.z, roughness ) * max( 0.0, dot( wi, h ) ) / wi.z; }"};function $n(r){let e=r.fragmentShader,t=()=>{throw new Error("path tracer shader changed")},a=(i,c)=>{e.includes(i)||t(),e=e.replaceAll(i,()=>c)},n=(i,c)=>{let h=e.indexOf(i);h<0&&t();let d=e.indexOf("{",h),u=0;do e[d]==="{"?u++:e[d]==="}"&&u--,d++;while(u);e=e.slice(0,h)+c+e.slice(d)};a("precision highp sampler2DArray;",`precision highp sampler2DArray;${nl}`),n("bool _bvhIntersectFirstHit(",sl),n("Material readMaterialInfo(",ll),a("uniform float filterGlossyFactor;","uniform float filterGlossyFactor; uniform float paired;");for(let[i,c]of Object.entries(hl))n(i,c);a("float incidentTheta = acos( wo.z );",""),a("ggxShadowMaskG1( incidentTheta, roughness )","ggxShadowMaskG1( wo.z, roughness )"),a("vec3 iridescenceF = evalIridescence( 1.0, surf.iridescenceIor, dot( wi, wh ), surf.iridescenceThickness, f0Color );",""),a("F = mix( F, iridescenceF,  surf.iridescence );",""),a("color *= mix( 1.0, sheenAlbedoScaling( wo, wi, surf ), surf.sheen );",""),a("color += sheenColor( wo, wi, halfVector, surf ) * surf.sheen;",""),a("color = surf.transmission * surf.color;","color = vec3(surf.transmission);"),a("color *= 1.0 - surf.transmission;",""),a("vec2 jitteredUv = vUv + vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );","vec2 jitteredUv = vUv + ( 1.0 - paired ) * vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );"),e=e.replace(/#define SKIP_SURFACE 0\s+#define HIT_SURFACE 1/,""),n("int getSurfaceRecord(",""),n("bool attenuateHit(",cl+ul),n("vec3 directLightContribution(",fl),a("uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;","uint materialIndex = surfaceHit.faceIndices.w;"),n("if ( ! state.firstRay && ! state.transmissiveRay ) {",""),n("vec3 sampleBackground(","vec3 sampleBackground( vec3 direction, vec2 uv ) { return backgroundIntensity * sampleEquirectColor( backgroundMap, normalize( mat3( backgroundRotation ) * direction ) ); }"),a("gl_FragColor.a *= opacity;",`gl_FragColor.rgb=any(isnan(gl_FragColor.rgb))||any(isinf(gl_FragColor.rgb))?vec3(0.):min(gl_FragColor.rgb,vec3(9.));
gl_FragColor.a *= opacity;`),r.fragmentShader=e,Object.assign(r.defines,{FEATURE_FOG:0,FEATURE_DOF:0,FEATURE_BACKGROUND_MAP:1});let o=new Te(new Float32Array(4),1,1,de,pe);Object.assign(r.uniforms,{paired:{value:0},mats:{value:o},solid:{value:new Ze}})}function Yn(r,e){let{index:t,position:a,bvhBounds:n,bvhContents:o}=e.bvh,i=e.attributesArray,c=e.materialIndexAttribute.image.data,h=o.image.data,d=r._generator.bvh._roots[0].byteLength/32,u=(_,p,R=1,M=1)=>{let{data:P,width:D,height:Y}=_.image,K=D*Y,ie=Math.ceil(K/er),W=new p(er*ie*4*R);for(let te=0;te<R;te++)W.set(P.subarray(te*K*4,(te+1)*K*4),te*er*ie*4);return _.dispose(),_.image=M>1?{data:W,width:er,height:ie,depth:R}:{data:W,width:er,height:ie},_.needsUpdate=!0,W},l=u(n,Float32Array);for(let _=0;_<d;_++){let p=h[_*2];l[_*8+3]=p>>>16?-(p&65535):0,l[_*8+7]=h[_*2+1]}let s=u(t,Uint32Array);t.type=st,t.internalFormat="RGBA32UI";for(let _=0;_<s.length;_+=4)s[_+3]=c[s[_]];u(a,Float32Array),u(i,Float32Array,3,i.image.depth);let w=new Uint8Array(d),T=0;for(let _=0;_<d;_++)T=Math.max(T,w[_]),h[_*2]>>>16||(w[_+1]=w[_+h[_*2+1]]=w[_]+1);e.setDefine("BVH_STACK_DEPTH",T+1),lo(r,e)}function lo(r,e){let t=r._materials,a=e.materials.image.data,n=e.defines.MATERIAL_PIXELS*4,o=new Float32Array(Ra.length*t.length*4),i=[0,0,0,0];t.forEach((h,d)=>{Ra.forEach((u,l)=>{for(let s=0;s<4;s++)o[(d*Ra.length+l)*4+s]=a[d*n+u*4+s]}),d<128&&!h.transmission&&!h.transparent&&(i[d>>5]=(i[d>>5]|1<<(d&31))>>>0)});let c=e.uniforms.mats.value;c.image.height!==t.length&&c.dispose(),c.image={data:o,width:Ra.length,height:t.length},c.needsUpdate=!0,e.uniforms.solid.value.set(...i)}var Xn="out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",vr=(r,e,t={})=>new Ue({glslVersion:Mr,uniforms:r,vertexShader:Xn,fragmentShader:e,depthTest:!1,depthWrite:!1,blending:Ge,toneMapped:!1,...t}),ue=r=>({value:r}),Kn=.9,Qn=()=>vr({map:ue(null),exposure:ue(Kn)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D map;uniform float exposure;
void main(){vec3 c=texture(map,vUv).rgb;c=mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));
float p=max(c.r,max(c.g,c.b));if(p>.76){float n=min(p,.94),k=.0576/(1.-n)-.24+.76;c*=k/max(p,1e-4);}
float x=min(c.r,min(c.g,c.b)),off=x>=.04?.04:sqrt(max(x,0.)/6.25)-x;o=vec4((c+off)/exposure,1.);}`);var Zn=()=>new Ue({glslVersion:Mr,side:Qe,toneMapped:!1,blending:Ge,uniforms:{color:ue(new Pe),emissive:ue(new Pe),map:ue(null),emissiveMap:ue(null),flags:ue(new me),cap:ue(32),id:ue(1)},vertexShader:"out vec2 vU;out vec3 vN;out float vD;void main(){vU=uv;vN=mat3(modelMatrix)*normal;vec4 p=modelViewMatrix*vec4(position,1.);vD=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:`precision highp float;layout(location=0) out vec4 a;layout(location=1) out vec4 b;layout(location=2) out vec4 c_;in vec2 vU;in vec3 vN;in float vD;uniform vec3 color,emissive,flags;uniform float cap,id;uniform sampler2D map,emissiveMap;
void main(){vec4 c=vec4(color,1.);if(flags.x>.5)c*=texture(map,vU);if(flags.z<.999&&c.a*flags.z<.5)discard;vec3 e=emissive;if(flags.y>.5)e*=texture(emissiveMap,vU).rgb;a=vec4(c.rgb+.05,cap);b=vec4(normalize(vN)*(gl_FrontFacing?1.:-1.),vD);c_=vec4(e,id);}`}),Jn=()=>new Ue({glslVersion:Mr,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Ge,uniforms:{map:ue(null),inv:ue(new ve),cam:ue(new ve),rot:ue(new Fe)},vertexShader:Xn,fragmentShader:`precision highp float;layout(location=0) out vec4 a;layout(location=1) out vec4 b;layout(location=2) out vec4 c;in vec2 vUv;uniform sampler2D map;uniform mat4 inv,cam;uniform mat3 rot;
void main(){vec4 p=inv*vec4(vUv*2.-1.,1.,1.);vec3 d=normalize(rot*mat3(cam)*(p.xyz/p.w));vec2 q=vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);a=vec4(0.);b=vec4(0.,0.,0.,1e5);c=vec4(textureLod(map,q,0.).rgb,0.);}`}),es=`vec3 sharp(sampler2D t,vec2 uv,vec2 sz){vec2 p=uv*sz,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,o=w2/w12;vec2 a=(c-1.)/sz,b=(c+o)/sz,d=(c+2.)/sz;
vec3 s=textureLod(t,vec2(b.x,a.y),0.).rgb*w12.x*w0.y+textureLod(t,vec2(a.x,b.y),0.).rgb*w0.x*w12.y+textureLod(t,b,0.).rgb*w12.x*w12.y+textureLod(t,vec2(d.x,b.y),0.).rgb*w3.x*w12.y+textureLod(t,vec2(b.x,d.y),0.).rgb*w12.x*w3.y;return s/(w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y);}`,lt=()=>ue(new ve),ts=()=>vr({low:ue(null),la:ue(null),lb:ue(null),lc:ue(null),ga:ue(null),gb:ue(null),gc:ue(null),pb:ue(null),pc:ue(null),hl:ue(null),invP:lt(),cam:lt(),vp:lt(),pvp:lt(),lvp:lt(),motion:ue([0,1,2,3].map(()=>new ve)),rest:ue(0),fresh:ue(1),gloss:ue(99)},`precision highp float;out vec4 oL;in vec2 vUv;
uniform sampler2D low,la,lb,lc,ga,gb,gc,pb,pc,hl;uniform mat4 invP,cam,vp,pvp,lvp,motion[4];uniform float rest,fresh,gloss;
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec2 uvOf(vec4 p){return p.xy/p.w*.5+.5;}
${es}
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
else if(n>0.)oL=vec4(h,n);else if(aw>0.)oL=vec4(min(any_/aw,vec3(4.)),.03);else oL=vec4(vec3(.5),.01);}`),rs=`float share(float still,float hist){if(still<.5)return 0.;float k=2.2*hist*(1.-smoothstep(30.,80.,still));return still/(still+k);}
float held(sampler2D t,ivec2 p){float m=0.;ivec2 S=textureSize(t,0)-1;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)m=max(m,texelFetch(t,clamp(p+ivec2(x,y),ivec2(0),S),0).a);return m;}`,as=()=>vr({hl:ue(null),ga:ue(null),gb:ue(null),gc:ue(null),hc:ue(null),invP:lt(),cam:lt(),vp:lt(),pvp:lt(),motion:ue(null),rest:ue(0),fresh:ue(1),keep:ue(.12)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D hl,ga,gb,gc,hc;uniform mat4 invP,cam,vp,pvp,motion[4];uniform float rest,fresh,keep;
vec2 uvOf(vec4 p){return p.xy/p.w*.5+.5;}
vec3 soft(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));}vec3 hard(vec3 c){return c/max(1.-max(c.r,max(c.g,c.b)),.02);}
${es}
void main(){ivec2 px=ivec2(gl_FragCoord.xy),S=textureSize(ga,0);vec3 now=vec3(0.),lo=vec3(9.),hi=vec3(-9.);float sure=0.,best=1e9;ivec2 near=px;
for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ivec2 t=clamp(px+ivec2(x,y),ivec2(0),S-1);vec4 l=texelFetch(hl,t,0),e=texelFetch(gc,t,0);float d=texelFetch(gb,t,0).w;if(d<best){best=d;near=t;}bool ok=e.a<.5||l.a>.02;vec3 c=soft(l.rgb*texelFetch(ga,t,0).rgb+e.rgb);if(x==0&&y==0){now=c;sure=e.a<.5?1.:clamp(l.a,.02,1.);}if(ok){lo=min(lo,c);hi=max(hi,c);}}
if(hi.r<lo.r){lo=hi=now;}
vec2 at=(vec2(near)+.5)/vec2(S);vec4 v=invP*vec4(at*2.-1.,0.,1.);v.xyz*=-best/v.z;vec4 W=cam*vec4(v.xyz,1.);int g=int(texelFetch(gc,near,0).a+.5)/128;vec4 q=pvp*(best>9e4?W:motion[g]*W);vec2 huv=vUv+uvOf(q)-uvOf(vp*W);
if(fresh>.5||q.w<=0.||any(lessThan(huv,vec2(0.)))||any(greaterThan(huv,vec2(1.)))){o=vec4(hard(now),1.);return;}
vec3 h=rest>.5?soft(texelFetch(hc,px,0).rgb):clamp(soft(max(sharp(hc,huv,vec2(S)),0.)),lo,hi);float speed=length((huv-vUv)*vec2(S));o=vec4(hard(mix(h,now,max(keep,.24*smoothstep(6.,40.,speed))*sure)),1.); /* fast movement: rely on the light history, or grain is drawn out into streaks */}`),os=()=>vr({still:ue(null),hl:ue(null),hc:ue(null),ga:ue(null),gc:ue(null),count:ue(0)},`precision highp float;in vec2 vUv;layout(location=0) out vec4 o;layout(location=1) out vec4 oc;uniform sampler2D still,hl,hc,ga,gc;uniform float count;${rs}
void main(){ivec2 p=ivec2(gl_FragCoord.xy),S=textureSize(hl,0)-1;vec4 h=texelFetch(hl,p,0),e=texelFetch(gc,p,0);vec3 s=textureLod(still,vUv,0.).rgb;oc=vec4(mix(texelFetch(hc,p,0).rgb,s,share(count,held(hl,p))),1.);o=h;if(h.a<=0.)return;
for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)if(abs(texelFetch(gc,clamp(p+ivec2(x,y),ivec2(0),S),0).a-e.a)>.5)return;
o=vec4(mix(h.rgb,min(max(s-e.rgb,0.)/texelFetch(ga,p,0).rgb,vec3(40.)),share(count,h.a)),min(32.,h.a+count));}`),is=()=>vr({hl:ue(null),hc:ue(null),still:ue(null),count:ue(0),exposure:ue(Kn)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D hl,hc,still;uniform float count,exposure;${rs}
vec3 neutral(vec3 c){float x=min(c.r,min(c.g,c.b)),off=x<.08?x-6.25*x*x:.04;c-=off;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float n=1.-.0576/(p+.24-.76);c*=n/p;return mix(vec3(n),c,1./(.15*(p-n)+1.));}
void main(){ivec2 S=textureSize(hc,0),p=clamp(ivec2(vUv*vec2(S)),ivec2(0),S-1);vec3 c=texelFetch(hc,p,0).rgb;if(count>.5)c=mix(c,textureLod(still,vUv,0.).rgb,share(count,held(hl,p)));c=max(neutral(c*exposure),0.);o=vec4(mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)),1.);}`);var dl=50*Math.PI/180,pl=r=>r&&1.25*r**.4,Ma=r=>new Promise(e=>setTimeout(e,r));async function Ah(r,e){let{renderer:t,camera:a,base:n,lidIn:o,P:i,keys:c,f:h}=r,d=r.id!=="13",u=t.getContext();if(!t.capabilities.isWebGL2||!u.getExtension("EXT_color_buffer_float")||!u.getExtension("OES_texture_float_linear"))throw new Error("float targets missing");let l=Math.min(innerWidth,innerHeight)<600,s=l?1024:2048,w=new Oe(null),T=(v,O)=>{let B=t.getRenderTarget(),N=t.autoClear;t.autoClear=!1,t.setRenderTarget(O),w.material=v,w.render(t),t.setRenderTarget(B),t.autoClear=N},_=(v,O,B={})=>new $e(v,O,{type:Ee,minFilter:ye,magFilter:ye,depthBuffer:!1,...B}),p=!1;t.debug.onShaderError=(v,O,B,N)=>{p=!0,console.warn("Realistic shader:",(v.getProgramInfoLog(O)||v.getShaderInfoLog(N)||v.getShaderInfoLog(B)||"").slice(0,400))};let R={},M=v=>R[v]??(R[v]=(async()=>{let[O,B]=await Promise.all([Dr(`desk/${v}.hdr`).then(gl),gr(`desk/${v}.jpg`)]),N=_(B.image.width,B.image.height,{wrapS:Ce}),ee=Qn();return ee.uniforms.map.value=B,T(ee,N),ee.dispose(),B.image.close?.(),B.dispose(),N.texture.mapping=O.mapping=Ut,{env:O,bg:N}})().catch(O=>{throw delete R[v],O})),P=v=>v.light==="night"?"night":"day",D=P(r.state()),Y=D,[K,ie,W,te]=await Promise.all([M(D),gr("desk/oak.jpg",!0),gr("desk/oak_normal.jpg"),gr("desk/oak_rough.jpg")]);await Ma(0);let se=l?512:1024,C=Wn(se,Ta);await Ma(0);let re=Gn(se,12);await Ma(0);let G=v=>{let O=new Ir(v);return O.colorSpace=Vt,O.generateMipmaps=!1,O.minFilter=ye,O},j,oe;if(!d){let v=ui(c,s*2),O=B=>{let N=document.createElement("canvas");return N.width=v.width/2,N.height=v.height,N.getContext("2d").drawImage(v,-B*v.width/2,0),G(N)};j=[O(0),O(1)],oe=G(kr(c,s))}let k={},H=(v,O={})=>k[v]=Object.assign(new Na({side:Qe,...O}),{name:v}),z=(v,O=!0)=>({normalMap:C.normal,normalScale:new ce(v,v),...O?{roughnessMap:C.rough}:{}});if(!d){for(let v of["cover","deck","pad","power","bottom"])H(v,{metalness:1,...z(v==="pad"||v==="power"?.5:1)});for(let v of["bezel","relief","strip","key","key1","key2"])H(v,z(.35,!1));H("stripFace",{normalMap:re}),H("stripFloor");for(let v=1;v<5;v++)H(`card${v}`,z(.4,!1));for(let v of[0,1])H(`legend${v}`,{map:j[v],transparent:!0,roughness:.6});H("logo",{roughness:.1}),H("brk",{roughness:.8}),H("under",{roughness:.6}),H("ring",{color:"#c4c6c8",roughness:.4}),H("screw",{metalness:1,roughness:.32}),H("screen",{color:"#1e1f20",roughness:.42,specularIntensity:.5})}H("desk",{color:"#fff",map:ie,normalMap:W,normalScale:new ce(.7,.7),roughnessMap:te,roughness:1});let F=(v,O,B=0)=>new Na({color:v,roughness:O,metalness:B,side:Qe}),Z={steel:F("#eeece7",.3,1),dull:F("#8b8c8c",.42,1),magnet:F("#f4f3f0",.2,1),tray:F("#8b8d8f",.6),tape:F("#4b4d50",.42),tape2:F("#606368",.3),foam:F("#0c0d0e",.95),pcb:F("#16241c",.45),chip:F("#101112",.4),gold:F("#d0a050",.28,1),tan:F("#a08a6c",.5),ribbon:F("#a8692c",.35),pad:F("#8f8878",.35,.8),back:F("#141516",.7)},Q={base:new Map,lid:new Map,caps:new Map},ne=(v,O,B)=>{let N=Q[v];N.has(O)?N.get(O).push(B):N.set(O,[B])},X=new Map,he={lid_cover:"cover",lid_logo:"logo",lid_bezel:"bezel",lid_switch_mic:"bezel",lid_switch_cam:"bezel",lid_switch_mic_mark:"relief",lid_switch_cam_mark:"relief",lid_brk_mic:"brk",lid_brk_cam:"brk",base_deck:"deck",base_touchpad:"pad",base_power:"power",base_bottom:"bottom",base_release_l:"bottom",base_release_r:"bottom",base_power_ring:"ring",card_1:"card1",card_2:"card2",card_3:"card3",card_4:"card4"},J=v=>(X.has(v)||X.set(v,Object.assign(F("#fff",.5),{color:v.color.clone().multiplyScalar(v===r.rubber?.45:1),roughness:Math.max(.12,v.roughness),metalness:v.metalness,clearcoat:v.clearcoat||0})),X.get(v)),le=(v,O,B,N,ee,Ie,Se)=>{let Ne=Se;return pr([v,ee,B,O,ee,B,O,ee,N,v,ee,N],Array(4).fill([0,Ne,0]).flat(),Ie.flat(),Array(4).fill([1,0,0,1]).flat(),Ne>0?[0,2,1,0,3,2]:[0,1,2,0,2,3])};n.parent.updateMatrixWorld(!0);let fe=d&&(r.id==="12"?Un:Vn)(r,{slot:k,mat:H,grain:z,canvasTex:G,put:ne,rect:le,size:s,peb:re,convert:J,paint:ut,solid:new Xo({color:"#0c0d0e",roughness:.8})}),f=new ve;for(let[v,O]of[["base",n],["lid",o],...r.capsIn?[["caps",r.capsIn]]:[]]){let B=O.matrixWorld.clone().invert(),N=ee=>r.skip.has(ee)||r.groups&&Object.values(r.groups).includes(ee)&&!ee.visible;O.traverse(ee=>{if(!ee.isMesh||ee.name==="lid_panel"||ee.name==="lid_hinge_cap"||ee.name==="shell_cap"||ee.name==="gpu_top")return;for(let Se=ee;Se;Se=Se.parent)if(N(Se))return;f.multiplyMatrices(B,ee.matrixWorld),r.cardIn.some(Se=>Se===ee.parent)&&f.premultiply(new ve().makeTranslation(0,1.05,0));let Ie=d?fe.slotOf(ee):ee.name.startsWith("key_")?(()=>{let Se=ee.name.slice(4);return ci.has(Se)?"key2":li.has(Se)?"key1":"key"})():he[ee.name]||(ee.material===r.screwM?"screw":null);ne(v,Ie?k[Ie]:J(ee.material),pt(ee.geometry,f))})}if(await Ma(0),!d){let v=new ve,O=Pn(i.lid_hinge_cap.geometry);ne("lid",k.strip,pt(O.rest,v)),ne("lid",k.stripFace,O.face),ne("lid",k.stripFloor,O.floor);for(let[B,N]of Bn(Ht(21),Z))for(let ee of N)ne("lid",B,ee)}if(!d){let v=(h.x0+h.x1)/2,O=(h.x1-h.x0)/2,B=h.z1-h.z0;for(let N of c)for(let ee of[0,1]){let Ie=Math.max(N.x0+.5,ee?v:-1e9),Se=Math.min(N.x1-.5,ee?1e9:v);if(Se-Ie<.2)continue;let Ne=h.x0+ee*O,je=yt=>(yt-Ne)/O,Ke=yt=>1-(yt-h.z0)/B,Gt=N.z0+.4,_e=N.z1-.4;ne("base",k[`legend${ee}`],le(Ie,Se,Gt,_e,.055,[[je(Ie),Ke(Gt)],[je(Se),Ke(Gt)],[je(Se),Ke(_e)],[je(Ie),Ke(_e)]],1))}ne("base",k.under,le(h.x0,h.x1,h.z0,h.z1,-1.74,[[0,1],[1,1],[1,0],[0,0]],1))}{let v=r.id==="12"?r.picture:i.lid_display.geometry.boundingBox,O=r.id==="13"?.8:0,B=r.state().fold==="tent"?[[1,1],[0,1],[0,0],[1,0]]:[[0,0],[1,0],[1,1],[0,1]];ne("lid",k.screen,le(v.min.x+O,v.max.x-O,v.min.z+O,v.max.z-O,v.min.y-.05,B,-1))}let g=new sr,m=new Tt,b=new Tt,L=new Tt,q=new Tt,E=new Tt,I=new Tt,S=[g,L,q,I],A=v=>Math.max(0,S.indexOf(v.parent));b.add(q),E.add(I),m.add(L,b,E),g.add(m),b.position.copy(r.lid.position),q.position.copy(o.position),r.caps&&(E.position.copy(r.caps.position),I.position.copy(r.capsIn.position));let U=[],V=(v,O,B)=>{let N=new _t(O,B);v.add(N),U.push(N),N.uuid=A(N)+N.uuid};for(let[v,O]of[["base",L],["lid",q],["caps",I]])for(let[B,N]of Q[v])V(O,An(N),B);V(g,Hn(),k.desk),g.environment=K.env,g.background=K.bg.texture,g.environmentRotation.y=g.backgroundRotation.y=dl;let ae=console.warn;console.warn=(...v)=>/WebGLPathTracer/.test(v[0])||ae(...v);let x=new va(t);console.warn=ae,x.textureSize.set(s,s),x.synchronizeRenderSize=!1,x.renderToCanvas=!1,x.filterGlossyFactor=.6;let y=x._pathTracer,$=x._lowResPathTracer,we=y.material,Me=new Dt;$.material=we,we.textures=Me.texture,$n(we);let Bt=!!u.getExtension("EXT_float_blend");y.alpha=$.alpha=!Bt;let ze=v=>{let O=new $e(4,4,{count:v?3:2,type:Ee,minFilter:ge,magFilter:ge,depthBuffer:v});if(v)O.textures[1].type=pe;else for(let B of O.textures)B.minFilter=B.magFilter=ye;return O},xe=[ze(!0),ze(!0)],Be=[_(4,4),_(4,4)],Ve=[_(4,4),_(4,4)],et=ze(!0),tt=ze(!1),gt=as(),rt=ts(),vt=is(),xt=os(),at=Jn(),tr=new _t(new Yo(2,2),at);tr.frustumCulled=!1;let co=new sr;co.add(tr),at.uniforms.map.value=K.bg.texture;for(let v of[rt,vt,xt])v.uniforms.still&&(v.uniforms.still.value=y.target.texture);let ns=new Pe("#fff"),rr=U.map((v,O)=>{let B=Zn(),N=v.material;return B.uniforms.id.value=A(v)*128+O%127+1,{q:v,o:N,g:B,key:null,changed:!1}}),ss=v=>v.transmission>.5?14.5:v.metalness>.5?14:v.roughness<.3?9:32;function ls(){let v=!1;for(let O of rr){let{o:B,g:N}=O,ee=N.uniforms;B.transmission>.5?ee.color.value.copy(B.attenuationColor).lerp(ns,.25):ee.color.value.copy(B.color),ee.emissive.value.copy(B.emissive).multiplyScalar(B.emissiveIntensity),ee.map.value=B.map,ee.emissiveMap.value=B.emissiveMap,ee.flags.value.set(B.map?1:0,B.emissiveMap?1:0,B.transparent?B.opacity:1);let Ie=[B.color.getHex(),B.transmission,B.attenuationColor.getHex(),B.roughness,B.metalness,B.opacity,!!B.map].join();O.key!==null&&O.key!==Ie&&(O.changed=v=!0),O.key=Ie}return v}let zt=l?200:320,ot=null,Ia=!1,Lt=!1,Ot="move",ar=!0,uo=0,it=l?.3:.45,Xe=null,fo=0,Ea=null,ho=0,mo=[1],ct=0,Aa=null,Fa=null,Ca=null,or=!1,De={refit:0,builds:0,moves:[],passMs:0,compile:0},xr=0,Nt=!1,po=null,go=!1,ir=v=>{v!==po&&(po=v,e(v))};function ka(){let v=ot.view==="underside",O=v?0:r.lidDeg(),B=r.follow&&!v?[...r.root.position.toArray(),...r.root.quaternion.toArray()].join():"";if(O===Aa&&v===Fa&&B===Ca)return!1;if(mo=v!==Fa||B!==Ca?r.caps?[0,1,2]:[0,1]:r.caps?[1,2]:[1],Aa=O,Fa=v,Ca=B,b.rotation.x=-O*Math.PI/180,r.follow)if(v)b.position.copy(r.lidRest),E.rotation.x=0;else return b.position.copy(r.lid.position),E.rotation.copy(r.caps.rotation),m.position.copy(r.root.position),m.quaternion.copy(r.root.quaternion),g.updateMatrixWorld(!0),!0;let N=r.rest(ot);return m.rotation.set(v?0:N.tilt,0,v?Math.PI:0),m.position.set(0,v?N.flipped:N.y,0),g.updateMatrixWorld(!0),!0}let Da=new ce;function vo(){let v=t.domElement,O=v.clientWidth||1,B=v.clientHeight||1,N=l?5e5:17e5,ee=Math.min(devicePixelRatio||1,1.5),Ie=Math.min(ee,Math.sqrt(N/(O*B)));return{w:O,h:B,k:Ie}}let He=new qt,qe={vp:new ve,m:[0,1,2,3].map(()=>new ve),valid:!1},nt={vp:new ve,m:[0,1,2,3].map(()=>new ve)};He.matrixAutoUpdate=He.matrixWorldAutoUpdate=!1;let yr=0,Pa=0,nr=0,xo=(v,O)=>{let B=1,N=0;for(;v>0;)B/=O,N+=B*(v%O),v=Math.floor(v/O);return N};function yo(v,O,B){return He.matrixWorld.copy(a.matrixWorld),He.matrixWorldInverse.copy(a.matrixWorldInverse),He.projectionMatrix.copy(a.projectionMatrix),He.projectionMatrix.elements[8]+=(xo(B,2)-.5)*2/v,He.projectionMatrix.elements[9]+=(xo(B,3)-.5)*2/O,He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He}function bo(v){let O=t.getRenderTarget(),B=t.autoClear;at.uniforms.inv.value.copy(He.projectionMatrixInverse),at.uniforms.cam.value.copy(He.matrixWorld),at.uniforms.rot.value.setFromMatrix4(new ve().makeRotationY(g.backgroundRotation.y).invert());let N=g.background,ee=g.environment,Ie=t.shadowMap.enabled;g.background=g.environment=null;for(let{q:Se,o:Ne,g:je,changed:Ke}of rr)Se.material=je,Se.visible=!(Ne.transparent&&!Ne.opacity),je.uniforms.cap.value=ss(Ne)*(Ke?-1:1);t.setRenderTarget(v),t.autoClear=!1,t.clear(),t.render(co,He),t.render(g,He),t.shadowMap.enabled=Ie;for(let{q:Se,o:Ne}of rr)Se.material=Ne,Se.visible=!0;g.background=N,g.environment=ee,t.setRenderTarget(O),t.autoClear=B}let wo=()=>Ot==="still"?Math.floor(y.samples+.001):0;function Ha(){let v=vt.uniforms;v.hl.value=Be[0].texture,v.hc.value=Ve[0].texture,v.still.value=y.target.texture,v.count.value=wo(),T(vt,null),ho=performance.now()}let To=v=>{Xe=u.fenceSync(u.SYNC_GPU_COMMANDS_COMPLETE,0),u.flush(),fo=performance.now(),Ea=v},cs=()=>{if(!Xe)return!0;if(u.getSyncParameter(Xe,u.SYNC_STATUS)!==u.SIGNALED)return!1;u.deleteSync(Xe),Xe=null;let v=Ea;return Ea=null,v?.(performance.now()-fo),!0},Ba=null,So=()=>{let v=performance.now();Ba.apply(mo),De.refit=performance.now()-v};function _o(){let v=ka();v&&(So(),it=Math.min(it,.38));let{w:O,h:B,k:N}=vo(),ee=Math.round(Math.max(64,O*N*it)),Ie=Math.round(Math.max(48,B*N*it));if(a.updateMatrixWorld(),yr=yr%4096+1,x.bounces=4,x.transmissiveBounces=7,we.uniforms.paired.value=1,$.setSize(ee,Ie),$.setCamera(yo(ee,Ie,yr)),$.reset(),$.update(),$.samples<1)return;t.getDrawingBufferSize(Da);let Se=Da.x,Ne=Da.y;if(xe[0].width!==Se||xe[0].height!==Ne){for(let Re of[...xe,...Be,...Ve,tt])Re.setSize(Se,Ne);qe.valid=!1}let je=Be[0].texture,Ke=Ve[0].texture,Gt=wo();if(Gt&&qe.valid){let Re=xt.uniforms;Re.still.value=y.target.texture,Re.hl.value=je,Re.hc.value=Ke,Re.ga.value=xe[0].textures[0],Re.gc.value=xe[0].textures[2],Re.count.value=Gt,T(xt,tt),[je,Ke]=tt.textures}ls()&&(nr=3),(et.width!==ee||et.height!==Ie)&&et.setSize(ee,Ie),bo(et);let _e=rt.uniforms;_e.lvp.value.multiplyMatrices(He.projectionMatrix,He.matrixWorldInverse),xe.reverse(),yo(Se,Ne,yr),bo(xe[0]);for(let Re of rr)Re.changed=!1;nt.vp.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),nt.m[1].copy(L.matrixWorld),nt.m[2].copy(q.matrixWorld),nt.m[3].copy(I.matrixWorld);for(let Re of[1,2,3])_e.motion.value[Re].copy(nt.m[Re]).invert().premultiply(qe.m[Re]);let yt=qe.valid&&!nr&&nt.vp.elements.every((Re,za)=>Math.abs(Re-qe.vp.elements[za])<1e-9)&&!v;Pa=yt?Pa+1:0,_e.low.value=$.target.texture,[_e.la.value,_e.lb.value,_e.lc.value]=et.textures,[_e.ga.value,_e.gb.value,_e.gc.value]=xe[0].textures,_e.pb.value=xe[1].textures[1],_e.pc.value=xe[1].textures[2],_e.hl.value=je,_e.invP.value.copy(He.projectionMatrixInverse),_e.cam.value.copy(a.matrixWorld),_e.vp.value.copy(nt.vp),_e.pvp.value.copy(qe.vp),_e.rest.value=yt?1:0,_e.fresh.value=qe.valid?0:1,_e.gloss.value=nr?1.5:99,nr&&nr--,Be.reverse(),T(rt,Be[0]);let ft=gt.uniforms;ft.hl.value=Be[0].texture,[ft.ga.value,ft.gb.value,ft.gc.value]=xe[0].textures,ft.hc.value=Ke,ft.motion.value=_e.motion.value;for(let Re of["invP","cam","vp","pvp","rest","fresh"])ft[Re].value=_e[Re].value;ft.keep.value=yt?1/Math.min(24,8+Pa):.14,Ve.reverse(),T(gt,Ve[0]),qe.vp.copy(nt.vp);for(let Re of[1,2,3])qe.m[Re].copy(nt.m[Re]);qe.valid=!0,ar=!1,Ot="move",Ha(),or||(or=!0,De.compile=performance.now()-De.t0,ir("Rendering 0 %")),To(Re=>{De.moves.push([performance.now(),Re]),De.moves.length>400&&De.moves.shift();let za=Math.sqrt(45/Math.max(Re,8));it=Math.min(l?.5:.75,Math.max(l?.22:.28,it*Math.min(1.25,Math.max(.6,za))))})}function us(){let{w:v,h:O,k:B}=vo();Ot="still",x.bounces=4,x.transmissiveBounces=7,we.uniforms.paired.value=0,y.setSize(v*B,O*B),a.updateMatrixWorld(),y.setCamera(a),y.reset(),Nt=!1,xr=performance.now();let N=De.moves.at(-1)?.[1]||200,ee=N/(it*it)*1.4;Ro(ee)}function Ro(v){let O=Math.min(64,Math.max(1,Math.ceil(v/70))),B=Math.ceil(Math.sqrt(O)),N=Math.ceil(O/B);y.tiles.set(B,N)}function fs(){if(!Lt||document.hidden||!cs())return;let v=performance.now();if(p)throw new Error("shader not supported");if(ar)return _o();if(Ot==="move"){if(v-uo<260)return _o();us()}if(Nt)return;let O=Math.floor(y.samples+.001);y.update();let B=Math.floor(y.samples+.001);B>O&&((B<12||performance.now()-ho>160||B>=zt)&&Ha(),ir(B>=zt?"":go&&B<3?"Realistic is slow on this device.":`Rendering ${Math.round(B/zt*100)} %`),B>=zt&&(Nt=!0,De.doneAt=performance.now())),To(()=>{B>O&&(De.passMs=performance.now()-xr,xr=performance.now(),go=De.passMs>4e3,Ro(De.passMs))})}function Mo(){if(clearTimeout(ct),!(!Lt||document.hidden)){try{fs()}catch(v){Lt=!1,r.fail(v);return}!Nt||ar||Xe?ct=setTimeout(Mo,Xe?3:0):ct=0}}let Io=()=>{Lt&&!ct&&(ct=setTimeout(Mo,0))},Eo=()=>{ct=0,xr=performance.now(),Io()};document.addEventListener("visibilitychange",Eo);let Wt=(v=0)=>{ar=!0,Nt=!1,uo=performance.now()-v,or&&ir("Rendering 0 %"),Io()};function ut(v,O,B){v.metalness=0,v.transmission=0,v.ior=1.5,v.thickness=0,v.attenuationDistance=1/0,v.clearcoat=0,v.specularIntensity=1;let N=O.color===Rt.graphite.color;if(v.color.set(O.color),O.metal)v.metalness=1,v.color.set(N?"#2f3032":"#eae9e6"),v.roughness=N?.5:.42;else if(O.clear){let ee=new Pe(O.color);v.color.copy(ee),B.glass&&v.color.set("#fff"),v.transmission=B.trans??.83,v.ior=1.54,v.thickness=1,v.roughness=B.rough??.3,v.attenuationColor.copy(ee),v.attenuationDistance=B.dist??4}else v.roughness=B.solid??.5}function Ao(v){let O=ot;ot=v;let B=r.lidDeg()>2;if(d?fe.paint(v):ms(v),k.ring.emissive.set("#f6f8ff"),k.ring.emissiveIntensity=v.power&&B?.75:0,v.light==="night")for(let N of Object.values(k))N!==k.screen&&N.emissiveMap!==void 0&&N.emissive.getHex()&&(N.emissiveIntensity=pl(N.emissiveIntensity));if(k.screen.emissive.set("#fff"),k.screen.emissiveMap=r.wall,k.screen.emissiveIntensity=v.screen&&B?v.light==="night"?.8:1.05:0,hs(v),O){let N=performance.now();x.updateMaterials(),lo(x,we),De.materials=performance.now()-N,Wt(120)}}function hs(v){let O=P(v);O!==D&&(D=O,M(O).then(({env:B,bg:N})=>{D!==O||Ia||(Y=O,g.environment=B,g.background=at.uniforms.map.value=N.texture,x.updateEnvironment(),qe.valid=!1,Wt(120))}).catch(B=>{Ia||(console.warn("Room not loaded:",B?.message||B),ir("This light could not be loaded."))}))}function ms(v){let O=Wa[v.bezel],B=ai[v.keyboard];ut(k.bezel,O,{}),ut(k.relief,O,{}),O.clear||k.relief.color.multiplyScalar(O.color===Wa.black.color?1.5:.85);for(let N of["strip","stripFace","stripFloor"])ut(k[N],O,{solid:N==="stripFloor"?.38:.46,rough:N==="stripFloor"?.24:.32});k.stripFace.normalScale.setScalar(O.clear?.8:1),k.brk.color.set(O.clear?"#66696b":"#121314");for(let[N,ee]of[["cover","top"],["deck","deck"],["bottom","bottom"]])ut(k[N],Rt[v[ee]],{});for(let N of["pad","power"])ut(k[N],Rt[v.deck],{}),k[N].roughness=v.deck==="silver"?.37:.4,k[N].color.multiplyScalar(.93);k.logo.color.set(v.top==="silver"?"#08090a":"#0a0b0c"),k.logo.specularIntensity=.6,k.screw.color.set(v.bottom==="silver"?"#b9b8b5":"#4c4d50"),v.cards.forEach((N,ee)=>ut(k[`card${ee+1}`],jt[N],{trans:.88,dist:2.8}));for(let[N,ee]of[["key",null],["key1",B.accent],["key2",B.accent2]])ut(k[N],ee?{color:ee}:B,{solid:.48,glass:!0,dist:14,rough:.16,trans:.97}),!B.clear&&!ee&&k[N].color.set("#141516");for(let N of[0,1]){let ee=k[`legend${N}`];ee.opacity=B.legends?1:0,ee.color.set("#eceded"),ee.emissive.set("#e4ecff"),ee.emissiveIntensity=v.backlight?.12:0}k.under.map=B.clear?oe:null,k.under.color.set(B.clear?"#d8d8d6":"#0a0a0b"),k.under.emissive.set("#dfe8ff"),k.under.emissiveIntensity=v.backlight?B.clear?.28:.1:0}Ao(r.state()),Aa=null;let ds=ot.view;ot={...ot,view:"front"},ka(),ot={...ot,view:ds};let Fo=await Sn();x.setBVHWorker(Fo),De.t0=performance.now(),await x.setSceneAsync(g,a),Fo.dispose(),Yn(x,we),De.builds=1,De.bvh=performance.now()-De.t0;let ps=x._generator.generate.bind(x._generator);return x._generator.generate=(...v)=>{let O=x._generator.bvh,B=ps(...v);return B.bvh!==O&&De.builds++,B},Ba=qn(t,x,we,[L,q,...r.caps?[I]:[]].map(v=>U.filter(O=>O.parent===v))),y.update(),y.reset(),ka()&&So(),{check:()=>Ba.check(),dispose(){Ia=!0,document.removeEventListener("visibilitychange",Eo),Xe&&(u.deleteSync(Xe),Xe=null),x.dispose(),$.dispose(),w.dispose(),Me.dispose();for(let N of Object.values(R))N.then(({env:ee,bg:Ie})=>{ee.dispose(),Ie.dispose()},()=>{});for(let N of[...xe,...Be,...Ve,et,tt])N.dispose();for(let N of[rt,gt,vt,xt,at,...rr.map(ee=>ee.g)])N.dispose();tr.geometry.dispose();let v=N=>{(N?.isTexture||N?.isWebGLRenderTarget)&&N.dispose()},O=we.uniforms;for(let{value:N}of Object.values(O))if(N!==r.wall&&(v(N),N&&!N.isTexture&&typeof N=="object"))for(let ee of Object.values(N))v(ee);for(let N of Object.values(x))v(N);let B=new Set([ie,W,te,C.normal,C.rough,re]);for(let N of U){N.geometry.dispose();for(let ee of["map","emissiveMap","normalMap","roughnessMap"])N.material[ee]&&N.material[ee]!==r.wall&&B.add(N.material[ee]);N.material.dispose()}for(let N of B)N.dispose();t.debug.onShaderError=null},apply:Ao,touch:Wt,stats:De,slot:k,scene:g,pt:x,get samples(){return ar||Ot==="move"?0:Math.floor(y.samples+.001)},get ready(){return or},get lit(){return Y},get done(){return Nt},get mode(){return Ot},get scale(){return it},get max(){return zt},set max(v){zt=v},start(){Lt=!0,Wt()},stop(){Lt=!1,clearTimeout(ct),ct=0,ir("")},present(){or&&Ha()},moved(){Wt()},resize(){Wt()}}}function gl(r){let e=new ya().setDataType(pe).parse(r),t=new Te(e.data,e.width,e.height,de,pe);return t.colorSpace=Rr,t.minFilter=t.magFilter=ye,t.flipY=!0,t.needsUpdate=!0,t}export{Ah as createRealistic};
