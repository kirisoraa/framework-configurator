import{C as ii,D as ni,O as Cr,P as si,V as Mt,a as St,b as Oa,c as Jo,d as Rt,e as Ir,f as ei,g as _t,h as Ar,t as ti,u as ri,w as Fr,x as ai,y as kr,z as oi}from"./chunk-YX2EJNF2.js";import{a as li,b as ci,c as ui,d as fi,e as hi,f as di,g as qt}from"./chunk-UCA2X7LQ.js";import{$ as La,A as ko,B as Co,C as yr,D as yt,E as pe,F as Ie,G as me,H as bt,I as Po,Ia as _r,J as br,Ja as ir,K as wr,L as Tr,La as Mr,Ma as Oo,Na as nr,Oa as No,Pa as Er,Qa as Wo,R as Ut,Ra as Go,S as Sr,Sa as Uo,T as Rr,V as le,Va as Vo,W as Do,X as de,Xa as qe,Y as Fe,Ya as qo,Za as za,_ as Ho,a as os,aa as ft,ba as Ye,ca as Bo,da as Lo,db as jo,e as _o,ea as xe,eb as $o,f as Mo,fb as Yo,g as Ze,ga as rr,h as Ge,ha as De,hb as Vt,i as xr,ia as ar,j as Eo,k as Io,ka as zo,kb as Xo,la as be,ma as wt,n as Gt,o as ke,oa as Ce,p as Le,q as Ao,qb as Ko,r as ve,rb as Qo,sb as Zo,u as ye,ua as or,ub as ht,va as Tt,wb as Ae,x as Fo,y as xt,ya as Re,z as Ba}from"./chunk-ATTPYM2S.js";function is(a){switch(a){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function ns(a){switch(a){case 1:return bt;case 2:return br;case 3:return me;case 4:return me}}function mi(a){switch(a){case 1:return Po;case 2:return wr;case 3:return Tr;case 4:return Tr}}var Pr=class extends Re{constructor(){super(),this.minFilter=ve,this.magFilter=ve,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,r=e.itemSize,n=e.count;if(t!==null){if(r*n%t!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");e.itemSize=t,e.count=n*r/t}let o=e.itemSize,i=e.count,c=e.normalized,h=e.array.constructor,p=h.BYTES_PER_ELEMENT,u=this._forcedType,l=o;if(u===null)switch(h){case Float32Array:u=pe;break;case Uint8Array:case Uint16Array:case Uint32Array:u=yt;break;case Int8Array:case Int16Array:case Int32Array:u=yr;break}let s,b,R,F,m=is(o);switch(u){case pe:R=1,b=ns(o),c&&p===1?(F=h,m+="8",h===Uint8Array?s=xt:(s=Ba,m+="_SNORM")):(F=Float32Array,m+="32F",s=pe);break;case yr:m+=p*8+"I",R=c?Math.pow(2,h.BYTES_PER_ELEMENT*8-1):1,b=mi(o),p===1?(F=Int8Array,s=Ba):p===2?(F=Int16Array,s=ko):(F=Int32Array,s=yr);break;case yt:m+=p*8+"UI",R=c?Math.pow(2,h.BYTES_PER_ELEMENT*8-1):1,b=mi(o),p===1?(F=Uint8Array,s=xt):p===2?(F=Uint16Array,s=Co):(F=Uint32Array,s=yt);break}l===3&&(b===me||b===Tr)&&(l=4);let _=Math.ceil(Math.sqrt(i))||1,P=l*_*_,q=new F(P),N=e.normalized;e.normalized=!1;for(let te=0;te<i;te++){let ae=l*te;q[ae]=e.getX(te)/R,o>=2&&(q[ae+1]=e.getY(te)/R),o>=3&&(q[ae+2]=e.getZ(te)/R,l===4&&(q[ae+3]=1)),o>=4&&(q[ae+3]=e.getW(te)/R)}e.normalized=N,this.internalFormat=m,this.format=b,this.type=s,this.image.width=_,this.image.height=_,this.image.data=q,this.needsUpdate=!0,this.dispose(),e.itemSize=r,e.count=n}},jt=class extends Pr{constructor(){super(),this._forcedType=yt}};var $t=class extends Pr{constructor(){super(),this._forcedType=pe}};var Dr=class{constructor(){this.index=new jt,this.position=new $t,this.bvhBounds=new Re,this.bvhContents=new Re,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if(cs(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let r=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==r.length)if(t.index)this._cachedIndexAttr=t.index.clone();else{let n=di(hi(t));this._cachedIndexAttr=new be(n,1,!1)}ls(t,r,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:r,bvhContents:n}=this;e&&e.dispose(),t&&t.dispose(),r&&r.dispose(),n&&n.dispose()}};function ls(a,e,t){let r=t.array,n=a.index?a.index.array:null;for(let o=0,i=e.length;o<i;o++){let c=3*o,h=3*e[o];for(let p=0;p<3;p++)r[c+p]=n?n[h+p]:h+p}}function cs(a,e,t){let r=a._roots;if(r.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let n=r[0],o=new Uint16Array(n),i=new Uint32Array(n),c=new Float32Array(n),h=n.byteLength/32,p=2*Math.ceil(Math.sqrt(h/2)),u=new Float32Array(4*p*p),l=Math.ceil(Math.sqrt(h)),s=new Uint32Array(2*l*l);for(let b=0;b<h;b++){let R=b*32/4,F=R*2,m=R;for(let _=0;_<3;_++)u[8*b+0+_]=c[m+0+_],u[8*b+4+_]=c[m+3+_];if(li(F,o)){let _=ui(F,o),P=ci(R,i),q=-65536|_;s[b*2+0]=q,s[b*2+1]=P}else{let _=i[R+6],P=fi(R,i);s[b*2+0]=P,s[b*2+1]=_}}e.image.data=u,e.image.width=p,e.image.height=p,e.format=me,e.type=pe,e.internalFormat="RGBA32F",e.minFilter=ve,e.magFilter=ve,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose(),t.image.data=s,t.image.width=l,t.image.height=l,t.format=wr,t.type=yt,t.internalFormat="RG32UI",t.minFilter=ve,t.magFilter=ve,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose()}var Et={};os(Et,{bvh_distance_functions:()=>pi,bvh_ray_functions:()=>Wa,bvh_struct_definitions:()=>gi,common_functions:()=>Na});var Na=`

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
`;var pi=`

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
`;var Wa=`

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
`;var gi=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var ml=`
	${Na}
	${Wa}
`;function Hr(a,e,t=0){if(a.isInterleavedBufferAttribute){let r=a.itemSize;for(let n=0,o=a.count;n<o;n++){let i=n+t;e.setX(i,a.getX(n)),r>=2&&e.setY(i,a.getY(n)),r>=3&&e.setZ(i,a.getZ(n)),r>=4&&e.setW(i,a.getW(n))}}else{let r=e.array,n=r.constructor,o=r.BYTES_PER_ELEMENT*a.itemSize*t;new n(r.buffer,o,a.array.length).set(a.array)}}function It(a,e=null){let t=a.array.constructor,r=a.normalized,n=a.itemSize,o=e===null?a.count:e;return new be(new t(n*o),n,r)}function dt(a,e){if(!a&&!e)return!0;if(!!a!=!!e)return!1;let t=a.count===e.count,r=a.normalized===e.normalized,n=a.array.constructor===e.array.constructor,o=a.itemSize===e.itemSize;return!(!t||!r||!n||!o)}function us(a){let e=a[0].index!==null,t=new Set(Object.keys(a[0].attributes));if(!a[0].getAttribute("position"))throw new Error("StaticGeometryGenerator: position attribute is required.");for(let r=0;r<a.length;++r){let n=a[r],o=0;if(e!==(n.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let i in n.attributes){if(!t.has(i))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+i+'" attribute exists among all geometries, or in none of them.');o++}if(o!==t.size)throw new Error("StaticGeometryGenerator: All geometries must have the same number of attributes.")}}function fs(a){let e=0;for(let t=0,r=a.length;t<r;t++)e+=a[t].getIndex().count;return e}function hs(a){let e=0;for(let t=0,r=a.length;t<r;t++)e+=a[t].getAttribute("position").count;return e}function ds(a,e,t){a.index&&a.index.count!==e&&a.setIndex(null);let r=a.attributes;for(let n in r)r[n].count!==t&&a.deleteAttribute(n)}function vi(a,e={},t=new Ce){let{useGroups:r=!1,forceUpdate:n=!1,skipAssigningAttributes:o=[],overwriteIndex:i=!0}=e;us(a);let c=a[0].index!==null,h=c?fs(a):-1,p=hs(a);if(ds(t,h,p),r){let l=0;for(let s=0,b=a.length;s<b;s++){let R=a[s],F;c?F=R.getIndex().count:F=R.getAttribute("position").count,t.addGroup(l,F,s),l+=F}}if(c){let l=!1;if(t.index||(t.setIndex(new be(new Uint32Array(h),1,!1)),l=!0),l||i){let s=0,b=0,R=t.getIndex();for(let F=0,m=a.length;F<m;F++){let _=a[F],P=_.getIndex();if(!(!n&&!l&&o[F]))for(let N=0;N<P.count;++N)R.setX(s+N,P.getX(N)+b);s+=P.count,b+=_.getAttribute("position").count}}}let u=Object.keys(a[0].attributes);for(let l=0,s=u.length;l<s;l++){let b=!1,R=u[l];if(!t.getAttribute(R)){let _=a[0].getAttribute(R);t.setAttribute(R,It(_,p)),b=!0}let F=0,m=t.getAttribute(R);for(let _=0,P=a.length;_<P;_++){let q=a[_],N=!n&&!b&&o[_],te=q.getAttribute(R);if(!N)if(R==="color"&&m.itemSize!==te.itemSize)for(let ae=F,ce=te.count;ae<ce;ae++)te.setXYZW(ae,m.getX(ae),m.getY(ae),m.getZ(ae),1);else Hr(te,m,F);F+=te.count}}}function xi(a,e,t){let r=a.index,o=a.attributes.position.count,i=r?r.count:o,c=a.groups;c.length===0&&(c=[{count:i,start:0,materialIndex:0}]);let h=a.getAttribute("materialIndex");if(!h||h.count!==o){let u;t.length<=255?u=new Uint8Array(o):u=new Uint16Array(o),h=new be(u,1,!1),a.deleteAttribute("materialIndex"),a.setAttribute("materialIndex",h)}let p=h.array;for(let u=0;u<c.length;u++){let l=c[u],s=l.start,b=l.count,R=Math.min(b,i-s),F=Array.isArray(e)?e[l.materialIndex]:e,m=t.indexOf(F);for(let _=0;_<R;_++){let P=s+_;r&&(P=r.getX(P)),p[P]=m}}}function yi(a,e){if(!a.index){let t=a.attributes.position.count,r=new Array(t);for(let n=0;n<t;n++)r[n]=n;a.setIndex(r)}if(!a.attributes.normal&&e&&e.includes("normal")&&a.computeVertexNormals(),!a.attributes.uv&&e&&e.includes("uv")){let t=a.attributes.position.count;a.setAttribute("uv",new be(new Float32Array(t*2),2,!1))}if(!a.attributes.uv2&&e&&e.includes("uv2")){let t=a.attributes.position.count;a.setAttribute("uv2",new be(new Float32Array(t*2),2,!1))}if(!a.attributes.tangent&&e&&e.includes("tangent"))if(a.attributes.uv&&a.attributes.normal)a.computeTangents();else{let t=a.attributes.position.count;a.setAttribute("tangent",new be(new Float32Array(t*4),4,!1))}if(!a.attributes.color&&e&&e.includes("color")){let t=a.attributes.position.count,r=new Float32Array(t*4);r.fill(1),a.setAttribute("color",new be(r,4))}}function Yt(a){let e=0;if(a.byteLength!==0){let t=new Uint8Array(a);for(let r=0;r<a.byteLength;r++){let n=t[r];e=(e<<5)-e+n,e|=0}}return e}function bi(a){let e=a.uuid,t=Object.values(a.attributes);a.index&&(t.push(a.index),e+=`index|${a.index.version}`);let r=Object.keys(t).sort();for(let n of r){let o=t[n];e+=`${n}_${o.version}|`}return e}function wi(a){let e=a.skeleton;return e?(e.boneTexture||e.computeBoneTexture(),`${Yt(e.boneTexture.image.data.buffer)}_${e.boneTexture.uuid}`):null}var Br=class{constructor(e=null){this.matrixWorld=new xe,this.geometryHash=null,this.skeletonHash=null,this.primitiveCount=-1,e!==null&&this.updateFrom(e)}updateFrom(e){let t=e.geometry,r=(t.index?t.index.count:t.attributes.position.count)/3;this.matrixWorld.copy(e.matrixWorld),this.geometryHash=bi(t),this.primitiveCount=r,this.skeletonHash=wi(e)}didChange(e){let t=e.geometry,r=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===bi(t)&&this.skeletonHash===wi(e)&&this.primitiveCount===r)}};var At=new de,Ft=new de,kt=new de,Ti=new ft,Lr=new de,Ga=new de,Si=new ft,Ri=new ft,zr=new xe,_i=new xe;function Mi(a,e,t){let r=a.skeleton,n=a.geometry,o=r.bones,i=r.boneInverses;Si.fromBufferAttribute(n.attributes.skinIndex,e),Ri.fromBufferAttribute(n.attributes.skinWeight,e),zr.elements.fill(0);for(let c=0;c<4;c++){let h=Ri.getComponent(c);if(h!==0){let p=Si.getComponent(c);_i.multiplyMatrices(o[p].matrixWorld,i[p]),ms(zr,_i,h)}}return zr.multiply(a.bindMatrix).premultiply(a.bindMatrixInverse),t.transformDirection(zr),t}function Ua(a,e,t,r,n){Lr.set(0,0,0);for(let o=0,i=a.length;o<i;o++){let c=e[o],h=a[o];c!==0&&(Ga.fromBufferAttribute(h,r),t?Lr.addScaledVector(Ga,c):Lr.addScaledVector(Ga.sub(n),c))}n.add(Lr)}function ms(a,e,t){let r=a.elements,n=e.elements;for(let o=0,i=n.length;o<i;o++)r[o]+=n[o]*t}function ps(a){let{index:e,attributes:t}=a;if(e)for(let r=0,n=e.count;r<n;r+=3){let o=e.getX(r),i=e.getX(r+2);e.setX(r,i),e.setX(r+2,o)}else for(let r in t){let n=t[r],o=n.itemSize;for(let i=0,c=n.count;i<c;i+=3)for(let h=0;h<o;h++){let p=n.getComponent(i,h),u=n.getComponent(i+2,h);n.setComponent(i,h,u),n.setComponent(i+2,h,p)}}return a}function Ei(a,e={},t=new Ce){e={applyWorldTransforms:!0,attributes:[],...e};let r=a.geometry,n=e.applyWorldTransforms,o=e.attributes.includes("normal"),i=e.attributes.includes("tangent"),c=r.attributes,h=t.attributes;for(let P in t.attributes)(!e.attributes.includes(P)||!(P in r.attributes))&&t.deleteAttribute(P);!t.index&&r.index&&(t.index=r.index.clone()),h.position||t.setAttribute("position",It(c.position)),o&&!h.normal&&c.normal&&t.setAttribute("normal",It(c.normal)),i&&!h.tangent&&c.tangent&&t.setAttribute("tangent",It(c.tangent)),dt(r.index,t.index),dt(c.position,h.position),o&&dt(c.normal,h.normal),i&&dt(c.tangent,h.tangent);let p=c.position,u=o?c.normal:null,l=i?c.tangent:null,s=r.morphAttributes.position,b=r.morphAttributes.normal,R=r.morphAttributes.tangent,F=r.morphTargetsRelative,m=a.morphTargetInfluences,_=new Fe;_.getNormalMatrix(a.matrixWorld),r.index&&t.index.array.set(r.index.array);for(let P=0,q=c.position.count;P<q;P++)At.fromBufferAttribute(p,P),u&&Ft.fromBufferAttribute(u,P),l&&(Ti.fromBufferAttribute(l,P),kt.fromBufferAttribute(l,P)),m&&(s&&Ua(s,m,F,P,At),b&&Ua(b,m,F,P,Ft),R&&Ua(R,m,F,P,kt)),a.isSkinnedMesh&&(a.applyBoneTransform(P,At),u&&Mi(a,P,Ft),l&&Mi(a,P,kt)),n&&At.applyMatrix4(a.matrixWorld),h.position.setXYZ(P,At.x,At.y,At.z),u&&(n&&Ft.applyNormalMatrix(_),h.normal.setXYZ(P,Ft.x,Ft.y,Ft.z)),l&&(n&&kt.transformDirection(a.matrixWorld),h.tangent.setXYZW(P,kt.x,kt.y,kt.z,Ti.w));for(let P in e.attributes){let q=e.attributes[P];q==="position"||q==="tangent"||q==="normal"||!(q in c)||(h[q]||t.setAttribute(q,It(c[q])),dt(c[q],h[q]),Hr(c[q],h[q]))}return a.matrixWorld.determinant()<0&&ps(t),t}var Or=class extends Ce{constructor(){super(),this.version=0,this.hash=null,this._diff=new Br}isCompatible(e,t){let r=e.geometry;for(let n=0;n<t.length;n++){let o=t[n],i=r.attributes[o],c=this.attributes[o];if(i&&!dt(i,c))return!1}return!0}updateFrom(e,t){let r=this._diff;return r.didChange(e)?(Ei(e,t,this),r.updateFrom(e),this.version++,this.hash=`${this.uuid}_${this.version}`,!0):!1}};var Wr=0,Va=1,qa=2;function gs(a,e){for(let t=0,r=a.length;t<r;t++)a[t].traverseVisible(o=>{o.isMesh&&e(o)})}function vs(a){let e=[];for(let t=0,r=a.length;t<r;t++){let n=a[t];Array.isArray(n.material)?e.push(...n.material):e.push(n.material)}return e}function xs(a,e,t){if(a.length===0){e.setIndex(null);let r=e.attributes;for(let n in r)e.deleteAttribute(n);for(let n in t.attributes)e.setAttribute(t.attributes[n],new be(new Float32Array(0),4,!1))}else vi(a,t,e);for(let r in e.attributes)e.attributes[r].needsUpdate=!0}var Nr=class{constructor(e){this.objects=null,this.useGroups=!0,this.applyWorldTransforms=!0,this.generateMissingAttributes=!0,this.overwriteIndex=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Map,this._geometryMergeSets=new WeakMap,this._mergeOrder=[],this._dummyMesh=null,this.setObjects(e||[])}_getDummyMesh(){if(!this._dummyMesh){let e=new or,t=new Ce;t.setAttribute("position",new be(new Float32Array(9),3)),this._dummyMesh=new Tt(t,e)}return this._dummyMesh}_getMeshes(){let e=[];return gs(this.objects,t=>{e.push(t)}),e.sort((t,r)=>t.uuid>r.uuid?1:t.uuid<r.uuid?-1:0),e.length===0&&e.push(this._getDummyMesh()),e}_updateIntermediateGeometries(){let{_intermediateGeometry:e}=this,t=this._getMeshes(),r=new Set(e.keys()),n={attributes:this.attributes,applyWorldTransforms:this.applyWorldTransforms};for(let o=0,i=t.length;o<i;o++){let c=t[o],h=c.uuid;r.delete(h);let p=e.get(h);(!p||!p.isCompatible(c,this.attributes))&&(p&&p.dispose(),p=new Or,e.set(h,p)),p.updateFrom(c,n)&&this.generateMissingAttributes&&yi(p,this.attributes)}r.forEach(o=>{e.delete(o)})}setObjects(e){Array.isArray(e)?this.objects=[...e]:this.objects=[e]}generate(e=new Ce){let{useGroups:t,overwriteIndex:r,_intermediateGeometry:n,_geometryMergeSets:o}=this,i=this._getMeshes(),c=[],h=[],p=o.get(e)||[];this._updateIntermediateGeometries();let u=!1;i.length!==p.length&&(u=!0);for(let s=0,b=i.length;s<b;s++){let R=i[s],F=n.get(R.uuid);h.push(F);let m=p[s];!m||m.uuid!==F.uuid?(c.push(!1),u=!0):m.version!==F.version?c.push(!1):c.push(!0)}xs(h,e,{useGroups:t,forceUpdate:u,skipAssigningAttributes:c,overwriteIndex:r}),u&&e.dispose(),o.set(e,h.map(s=>({version:s.version,uuid:s.uuid})));let l=Wr;return u?l=qa:c.includes(!1)&&(l=Va),{changeType:l,materials:vs(i),geometry:e}}};function bs(a){let e=new Set;for(let t=0,r=a.length;t<r;t++){let n=a[t];for(let o in n){let i=n[o];i&&i.isTexture&&e.add(i)}}return Array.from(e)}function ws(a){let e=[],t=new Set;for(let n=0,o=a.length;n<o;n++)a[n].traverse(i=>{i.visible&&(i.isRectAreaLight||i.isSpotLight||i.isPointLight||i.isDirectionalLight)&&(e.push(i),i.iesMap&&t.add(i.iesMap))});let r=Array.from(t).sort((n,o)=>n.uuid<o.uuid?1:n.uuid>o.uuid?-1:0);return{lights:e,iesTextures:r}}var Gr=class{get initialized(){return!!this.bvh}constructor(e){this.bvhOptions={},this.attributes=["position","normal","tangent","color","uv","uv2"],this.generateBVH=!0,this.bvh=null,this.geometry=new Ce,this.staticGeometryGenerator=new Nr(e),this._bvhWorker=null,this._pendingGenerate=null,this._buildAsync=!1,this._materialUuids=null}setObjects(e){this.staticGeometryGenerator.setObjects(e)}setBVHWorker(e){this._bvhWorker=e}async generateAsync(e=null){if(!this._bvhWorker)throw new Error('PathTracingSceneGenerator: "setBVHWorker" must be called before "generateAsync" can be called.');if(this.bvh instanceof Promise)return this._pendingGenerate||(this._pendingGenerate=new Promise(async()=>(await this.bvh,this._pendingGenerate=null,this.generateAsync(e)))),this._pendingGenerate;{this._buildAsync=!0;let t=this.generate(e);return this._buildAsync=!1,t.bvh=this.bvh=await t.bvh,t}}generate(e=null){let{staticGeometryGenerator:t,geometry:r,attributes:n}=this,o=t.objects;t.attributes=n,o.forEach(s=>{s.traverse(b=>{b.isSkinnedMesh&&b.skeleton&&b.skeleton.update()})});let i=t.generate(r),c=i.materials,h=i.changeType!==Wr||this._materialUuids===null||this._materialUuids.length!==c.length;if(!h){for(let s=0,b=c.length;s<b;s++)if(c[s].uuid!==this._materialUuids[s]){h=!0;break}}let p=bs(c),{lights:u,iesTextures:l}=ws(o);if(h&&(xi(r,c,c),this._materialUuids=c.map(s=>s.uuid)),this.generateBVH){if(this.bvh instanceof Promise)throw new Error("PathTracingSceneGenerator: BVH is already building asynchronously.");if(i.changeType===qa){let s={strategy:2,maxLeafTris:1,indirect:!0,onProgress:e,...this.bvhOptions};this._buildAsync?this.bvh=this._bvhWorker.generate(r,s):this.bvh=new qt(r,s)}else i.changeType===Va&&this.bvh.refit()}return{bvhChanged:i.changeType!==Wr,bvh:this.bvh,needsMaterialIndexUpdate:h,lights:u,iesTextures:l,geometry:r,materials:c,textures:p,objects:o}}};var Ts=new Xo(-1,1,1,-1,0,1),ja=class extends Ce{constructor(){super(),this.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new wt([0,2,0,0,2,0],2))}},Ss=new ja,ze=class{constructor(e){this._mesh=new Tt(Ss,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ts)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var mt=class extends qe{set needsUpdate(e){super.needsUpdate=!0,this.dispatchEvent({type:"recompilation"})}constructor(e){super(e);for(let t in this.uniforms)Object.defineProperty(this,t,{get(){return this.uniforms[t].value},set(r){this.uniforms[t].value=r}})}setDefine(e,t=void 0){if(t==null){if(e in this.defines)return delete this.defines[e],this.needsUpdate=!0,!0}else if(this.defines[e]!==t)return this.defines[e]=t,this.needsUpdate=!0,!0;return!1}};var Ur=class extends mt{constructor(e){super({blending:Ge,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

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

				}`}),this.setValues(e)}};function Vr(a=1){let e="uint";return a>1&&(e="uvec"+a),`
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
	`}function qr(a=1){let e="uint",t="float",r="",n=".r",o="1u";return a>1&&(e="uvec"+a,t="vec"+a,r=a+"",a===2?(n=".rg",o="uvec2( 1u, 2u )"):a===3?(n=".rgb",o="uvec3( 1u, 2u, 3u )"):(n="",o="uvec4( 1u, 2u, 3u, 4u )")),`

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
	`}var jr=`

	// Utils
	const float SOBOL_FACTOR = 1.0 / 16777216.0;
	const uint SOBOL_MAX_POINTS = 256u * 256u;

	${Vr(1)}
	${Vr(2)}
	${Vr(3)}
	${Vr(4)}

	uint sobolHash( uint x ) {

		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}

`,Ii=`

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

`,Ai=`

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

	${qr(1)}
	${qr(2)}
	${qr(3)}
	${qr(4)}

`;var $a=class extends mt{constructor(){super({blending:Ge,uniforms:{resolution:{value:new le}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${jr}
				${Ii}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}},$r=class{generate(e,t=256){let r=new Ye(t,t,{type:pe,format:me,minFilter:ve,magFilter:ve,generateMipmaps:!1}),n=e.getRenderTarget();e.setRenderTarget(r);let o=new ze(new $a);return o.material.resolution.set(t,t),o.render(e),e.setRenderTarget(n),o.dispose(),r}};var Yr=class extends Vt{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}};var Xr=class{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof Yr?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}};function Kr(a){let e=new Uint16Array(a.length);for(let t=0,r=a.length;t<r;++t)e[t]=Ae.toHalfFloat(a[t]);return e}function Fi(a,e,t=0,r=a.length){let n=t,o=t+r-1;for(;n<o;){let i=n+o>>1;a[i]<e?n=i+1:o=i}return n-t}function Rs(a,e,t){return .2126*a+.7152*e+.0722*t}function _s(a,e=Ie){let t=a.clone();t.source=new Ho({...t.image});let{width:r,height:n,data:o}=t.image,i=o;if(t.type!==e){e===Ie?i=new Uint16Array(o.length):i=new Float32Array(o.length);let c;o instanceof Int8Array||o instanceof Int16Array||o instanceof Int32Array?c=2**(8*o.BYTES_PER_ELEMENT-1)-1:c=2**(8*o.BYTES_PER_ELEMENT)-1;for(let h=0,p=o.length;h<p;h++){let u=o[h];t.type===Ie&&(u=Ae.fromHalfFloat(o[h])),t.type!==pe&&t.type!==Ie&&(u/=c),e===Ie&&(i[h]=Ae.toHalfFloat(u))}t.image.data=i,t.type=e}if(t.flipY){let c=i;i=i.slice();for(let h=0;h<n;h++)for(let p=0;p<r;p++){let u=n-h-1,l=4*(h*r+p),s=4*(u*r+p);i[s+0]=c[l+0],i[s+1]=c[l+1],i[s+2]=c[l+2],i[s+3]=c[l+3]}t.flipY=!1,t.image.data=i}return t}var Qr=class{constructor(){let e=new Re(Kr(new Float32Array([0,0,0,0])),1,1);e.type=Ie,e.format=me,e.minFilter=ye,e.magFilter=ye,e.wrapS=ke,e.wrapT=ke,e.generateMipmaps=!1,e.needsUpdate=!0;let t=new Re(Kr(new Float32Array([0,1])),1,2);t.type=Ie,t.format=bt,t.minFilter=ye,t.magFilter=ye,t.generateMipmaps=!1,t.needsUpdate=!0;let r=new Re(Kr(new Float32Array([0,0,1,1])),2,2);r.type=Ie,r.format=bt,r.minFilter=ye,r.magFilter=ye,r.generateMipmaps=!1,r.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=r,this.totalSum=0}getPixelWeight(e,t,r){return Rs(e,t,r)}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){let t=_s(e);t.wrapS=ke,t.wrapT=Le;let{width:r,height:n,data:o}=t.image,i=new Float32Array(r*n),c=new Float32Array(r*n),h=new Float32Array(n),p=new Float32Array(n),u=0,l=0;for(let m=0;m<n;m++){let _=0;for(let P=0;P<r;P++){let q=m*r+P,N=Ae.fromHalfFloat(o[4*q+0]),te=Ae.fromHalfFloat(o[4*q+1]),ae=Ae.fromHalfFloat(o[4*q+2]),ce=this.getPixelWeight(N,te,ae,m,n);_+=ce,u+=ce,i[q]=ce,c[q]=_}if(_!==0)for(let P=m*r,q=m*r+r;P<q;P++)i[P]/=_,c[P]/=_;l+=_,h[m]=_,p[m]=l}if(l!==0)for(let m=0,_=h.length;m<_;m++)h[m]/=l,p[m]/=l;let s=new Uint16Array(n),b=new Uint16Array(r*n);for(let m=0;m<n;m++){let _=(m+1)/n,P=Fi(p,_);s[m]=Ae.toHalfFloat((P+.5)/n)}for(let m=0;m<n;m++)for(let _=0;_<r;_++){let P=m*r+_,q=(_+1)/r,N=Fi(c,q,m*r,r);b[P]=Ae.toHalfFloat((N+.5)/r)}this.dispose();let{marginalWeights:R,conditionalWeights:F}=this;R.image={width:n,height:1,data:s},R.needsUpdate=!0,F.image={width:r,height:n,data:b},F.needsUpdate=!0,this.totalSum=u,this.map=t,this.cdfMarginal=p,this.cdfConditional=c}};var Ya=6,Ms=11,Es=0,Is=1,As=2,Fs=3,ks=4,Xe=new de,Ne=new de,ki=new xe,Xt=new Do,Ci=new de,Je=new de,Cs=new de(0,1,0),Zr=class{constructor(){let e=new Re(new Float32Array(4),1,1);e.format=me,e.type=pe,e.wrapS=Le,e.wrapT=Le,e.generateMipmaps=!1,e.minFilter=ve,e.magFilter=ve,this.tex=e,this.count=0}updateFrom(e,t=[]){let r=this.tex,n=Math.max(e.length*Ya,1),o=Math.ceil(Math.sqrt(n));r.image.width!==o&&(r.dispose(),r.image.data=new Float32Array(o*o*4),r.image.width=o,r.image.height=o);let i=r.image.data;for(let h=0,p=e.length;h<p;h++){let u=e[h],l=h*Ya*4,s=0;for(let R=0;R<Ya*4;R++)i[l+R]=0;u.getWorldPosition(Ne),i[l+s++]=Ne.x,i[l+s++]=Ne.y,i[l+s++]=Ne.z;let b=Es;if(u.isRectAreaLight&&u.isCircular?b=Is:u.isSpotLight?b=As:u.isDirectionalLight||u.isSunLight?b=Fs:u.isPointLight&&(b=ks),i[l+s++]=b,i[l+s++]=u.color.r,i[l+s++]=u.color.g,i[l+s++]=u.color.b,i[l+s++]=u.intensity,u.getWorldQuaternion(Xt),u.isRectAreaLight)Xe.set(u.width,0,0).applyQuaternion(Xt),i[l+s++]=Xe.x,i[l+s++]=Xe.y,i[l+s++]=Xe.z,s++,Ne.set(0,u.height,0).applyQuaternion(Xt),i[l+s++]=Ne.x,i[l+s++]=Ne.y,i[l+s++]=Ne.z,i[l+s++]=Xe.cross(Ne).length()*(u.isCircular?Math.PI/4:1);else if(u.isSpotLight){let R=u.radius||0;Ci.setFromMatrixPosition(u.matrixWorld),Je.setFromMatrixPosition(u.target.matrixWorld),ki.lookAt(Ci,Je,Cs),Xt.setFromRotationMatrix(ki),Xe.set(1,0,0).applyQuaternion(Xt),i[l+s++]=Xe.x,i[l+s++]=Xe.y,i[l+s++]=Xe.z,s++,Ne.set(0,1,0).applyQuaternion(Xt),i[l+s++]=Ne.x,i[l+s++]=Ne.y,i[l+s++]=Ne.z,i[l+s++]=Math.PI*R*R,i[l+s++]=R,i[l+s++]=u.decay,i[l+s++]=u.distance,i[l+s++]=Math.cos(u.angle),i[l+s++]=Math.cos(u.angle*(1-u.penumbra)),i[l+s++]=u.iesMap?t.indexOf(u.iesMap):-1}else if(u.isPointLight){let R=Xe.setFromMatrixPosition(u.matrixWorld);i[l+s++]=R.x,i[l+s++]=R.y,i[l+s++]=R.z,s++,s+=4,s+=1,i[l+s++]=u.decay,i[l+s++]=u.distance}else if(u.isDirectionalLight){let R=Xe.setFromMatrixPosition(u.matrixWorld),F=Ne.setFromMatrixPosition(u.target.matrixWorld);Je.subVectors(R,F).normalize(),i[l+s++]=Je.x,i[l+s++]=Je.y,i[l+s++]=Je.z}else u.isSunLight&&(Je.setFromMatrixPosition(u.matrixWorld).normalize(),i[l+s++]=Je.x,i[l+s++]=Je.y,i[l+s++]=Je.z);i[l+Ms]=u.visibleToCameraRays?1:0}this.count=e.length;let c=Yt(i.buffer);return this.hash!==c?(this.hash=c,r.needsUpdate=!0,!0):!1}};function Pi(a,e,t,r,n){if(e>r)throw new Error;let o=a.length/e,i=a.constructor.BYTES_PER_ELEMENT*8,c=1;switch(a.constructor){case Uint8Array:case Uint16Array:case Uint32Array:c=2**i-1;break;case Int8Array:case Int16Array:case Int32Array:c=2**(i-1)-1;break}for(let h=0;h<o;h++){let p=4*h,u=e*h;for(let l=0;l<r;l++)t[n+p+l]=e>=l+1?a[u+l]/c:0}}var Jr=class extends Bo{constructor(){super(),this._textures=[],this.type=pe,this.format=me,this.internalFormat="RGBA32F"}updateAttribute(e,t){let r=this._textures[e];r.updateFrom(t);let n=r.image,o=this.image;if(n.width!==o.width||n.height!==o.height)throw new Error("FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.");let{width:i,height:c,data:h}=o,u=i*c*4*e,l=t.itemSize;l===3&&(l=4),Pi(r.image.data,l,h,4,u),this.dispose(),this.needsUpdate=!0}setAttributes(e){let t=e[0].count,r=e.length;for(let l=0,s=r;l<s;l++)if(e[l].count!==t)throw new Error("FloatAttributeTextureArray: All attributes must have the same item count.");let n=this._textures;for(;n.length<r;){let l=new $t;n.push(l)}for(;n.length>r;)n.pop();for(let l=0,s=r;l<s;l++)n[l].updateFrom(e[l]);let i=n[0].image,c=this.image;(i.width!==c.width||i.height!==c.height||i.depth!==r)&&(c.width=i.width,c.height=i.height,c.depth=r,c.data=new Float32Array(c.width*c.height*c.depth*4));let{data:h,width:p,height:u}=c;for(let l=0,s=r;l<s;l++){let b=n[l],F=p*u*4*l,m=e[l].itemSize;m===3&&(m=4),Pi(b.image.data,m,h,4,F)}this.dispose(),this.needsUpdate=!0}};var ea=class extends Jr{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,r,n){this.setAttributes([e,t,r,n])}};function Xa(a,e){return a.uuid<e.uuid?1:a.uuid>e.uuid?-1:0}function ta(a){return`${a.source.uuid}:${a.colorSpace}`}function Ps(a){let e=new Set,t=[];for(let r=0,n=a.length;r<n;r++){let o=a[r],i=ta(o);e.has(i)||(e.add(i),t.push(o))}return t}function Di(a){let e=a.map(r=>r.iesMap||null).filter(r=>r),t=new Set(e);return Array.from(t).sort(Xa)}function Hi(a){let e=new Set;for(let r=0,n=a.length;r<n;r++){let o=a[r];for(let i in o){let c=o[i];c&&c.isTexture&&e.add(c)}}let t=Array.from(e);return Ps(t).sort(Xa)}function Bi(a){let e=[];return a.traverseVisible(t=>{(t.isRectAreaLight||t.isSpotLight||t.isPointLight||t.isDirectionalLight||t.isSunLight)&&e.push(t)}),e.sort(Xa)}var aa=47,Li=aa*4,Ka=class{constructor(){this._features={}}isUsed(e){return e in this._features}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}},ra=class extends Re{constructor(){super(new Float32Array(4),1,1),this.format=me,this.type=pe,this.wrapS=Le,this.wrapT=Le,this.minFilter=ve,this.magFilter=ve,this.generateMipmaps=!1,this.features=new Ka}updateFrom(e,t){function r(R,F,m=-1){if(F in R&&R[F]){let _=ta(R[F]);return l[_]}else return m}function n(R,F,m){return F in R?R[F]:m}function o(R,F,m,_){let P=R[F]&&R[F].isTexture?R[F]:null;if(P){P.matrixAutoUpdate&&P.updateMatrix();let q=P.matrix.elements,N=0;m[_+N++]=q[0],m[_+N++]=q[3],m[_+N++]=q[6],N++,m[_+N++]=q[1],m[_+N++]=q[4],m[_+N++]=q[7],N++}return 8}let i=0,c=e.length*aa,h=Math.ceil(Math.sqrt(c))||1,{image:p,features:u}=this,l={};for(let R=0,F=t.length;R<F;R++)l[ta(t[R])]=R;p.width!==h&&(this.dispose(),p.data=new Float32Array(h*h*4),p.width=h,p.height=h);let s=p.data;u.reset();for(let R=0,F=e.length;R<F;R++){let m=e[R];if(m.isFogVolumeMaterial){u.setUsed("FOG");for(let q=0;q<Li;q++)s[i+q]=0;s[i+0+0]=m.color.r,s[i+0+1]=m.color.g,s[i+0+2]=m.color.b,s[i+8+3]=n(m,"emissiveIntensity",0),s[i+12+0]=m.emissive.r,s[i+12+1]=m.emissive.g,s[i+12+2]=m.emissive.b,s[i+52+1]=m.density,s[i+52+3]=0,s[i+56+2]=4,i+=Li;continue}s[i++]=m.color.r,s[i++]=m.color.g,s[i++]=m.color.b,s[i++]=r(m,"map"),s[i++]=n(m,"metalness",0),s[i++]=r(m,"metalnessMap"),s[i++]=n(m,"roughness",0),s[i++]=r(m,"roughnessMap"),s[i++]=n(m,"ior",1.5),s[i++]=n(m,"transmission",0),s[i++]=r(m,"transmissionMap"),s[i++]=n(m,"emissiveIntensity",0),"emissive"in m?(s[i++]=m.emissive.r,s[i++]=m.emissive.g,s[i++]=m.emissive.b):(s[i++]=0,s[i++]=0,s[i++]=0),s[i++]=r(m,"emissiveMap"),s[i++]=r(m,"normalMap"),"normalScale"in m?(s[i++]=m.normalScale.x,s[i++]=m.normalScale.y):(s[i++]=1,s[i++]=1),s[i++]=n(m,"clearcoat",0),s[i++]=r(m,"clearcoatMap"),s[i++]=n(m,"clearcoatRoughness",0),s[i++]=r(m,"clearcoatRoughnessMap"),s[i++]=r(m,"clearcoatNormalMap"),"clearcoatNormalScale"in m?(s[i++]=m.clearcoatNormalScale.x,s[i++]=m.clearcoatNormalScale.y):(s[i++]=1,s[i++]=1),i++,s[i++]=n(m,"sheen",0),"sheenColor"in m?(s[i++]=m.sheenColor.r,s[i++]=m.sheenColor.g,s[i++]=m.sheenColor.b):(s[i++]=0,s[i++]=0,s[i++]=0),s[i++]=r(m,"sheenColorMap"),s[i++]=n(m,"sheenRoughness",0),s[i++]=r(m,"sheenRoughnessMap"),s[i++]=r(m,"iridescenceMap"),s[i++]=r(m,"iridescenceThicknessMap"),s[i++]=n(m,"iridescence",0),s[i++]=n(m,"iridescenceIOR",1.3);let _=n(m,"iridescenceThicknessRange",[100,400]);s[i++]=_[0],s[i++]=_[1],"specularColor"in m?(s[i++]=m.specularColor.r,s[i++]=m.specularColor.g,s[i++]=m.specularColor.b):(s[i++]=1,s[i++]=1,s[i++]=1),s[i++]=r(m,"specularColorMap"),s[i++]=n(m,"specularIntensity",1),s[i++]=r(m,"specularIntensityMap");let P=n(m,"thickness",0)===0&&n(m,"attenuationDistance",1/0)===1/0;if(s[i++]=Number(P),i++,"attenuationColor"in m?(s[i++]=m.attenuationColor.r,s[i++]=m.attenuationColor.g,s[i++]=m.attenuationColor.b):(s[i++]=1,s[i++]=1,s[i++]=1),s[i++]=n(m,"attenuationDistance",1/0),s[i++]=r(m,"alphaMap"),s[i++]=m.opacity,s[i++]=m.alphaTest,!P&&m.transmission>0)s[i++]=0;else switch(m.side){case _o:s[i++]=1;break;case Mo:s[i++]=-1;break;case Ze:s[i++]=0;break}s[i++]=Number(n(m,"matte",!1)),s[i++]=Number(n(m,"castShadow",!0)),s[i++]=Number(m.vertexColors)|Number(m.flatShading)<<1,s[i++]=Number(m.transparent),i+=o(m,"map",s,i),i+=o(m,"metalnessMap",s,i),i+=o(m,"roughnessMap",s,i),i+=o(m,"transmissionMap",s,i),i+=o(m,"emissiveMap",s,i),i+=o(m,"normalMap",s,i),i+=o(m,"clearcoatMap",s,i),i+=o(m,"clearcoatNormalMap",s,i),i+=o(m,"clearcoatRoughnessMap",s,i),i+=o(m,"sheenColorMap",s,i),i+=o(m,"sheenRoughnessMap",s,i),i+=o(m,"iridescenceMap",s,i),i+=o(m,"iridescenceThicknessMap",s,i),i+=o(m,"specularColorMap",s,i),i+=o(m,"specularIntensityMap",s,i),i+=o(m,"alphaMap",s,i)}let b=Yt(s.buffer);return this.hash!==b?(this.hash=b,this.needsUpdate=!0,!0):!1}};var zi=new De;function Ds(a){return a?`${a.uuid}:${a.version}`:null}function Hs(a,e){for(let t in e)t in a&&(a[t]=e[t])}var Ct=class extends Lo{constructor(e,t,r){let n={format:me,type:xt,minFilter:ye,magFilter:ye,wrapS:ke,wrapT:ke,generateMipmaps:!1,...r};super(e,t,1,n),Hs(this.texture,n),this.texture.setTextures=(...i)=>{this.setTextures(...i)},this.hashes=[null];let o=new ze(new Qa);this.fsQuad=o}setTextures(e,t,r=this.width,n=this.height){let o=e.getRenderTarget(),i=e.toneMapping,c=e.getClearAlpha();e.getClearColor(zi);let h=t.length||1;(r!==this.width||n!==this.height||this.depth!==h)&&(this.setSize(r,n,h),this.hashes=new Array(h).fill(null)),e.setClearColor(0,0),e.toneMapping=Io;let p=this.fsQuad,u=this.hashes,l=!1;for(let s=0,b=h;s<b;s++){let R=t[s],F=Ds(R);R&&(u[s]!==F||R.isWebGLRenderTarget)&&(R.matrixAutoUpdate=!1,R.matrix.identity(),p.material.map=R,e.setRenderTarget(this,s),p.render(e),R.updateMatrix(),R.matrixAutoUpdate=!0,u[s]=F,l=!0)}return p.material.map=null,e.setClearColor(zi,c),e.setRenderTarget(o),e.toneMapping=i,l}dispose(){super.dispose(),this.fsQuad.dispose()}},Qa=class extends qe{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}constructor(){super({uniforms:{map:{value:null}},vertexShader:`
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
			`})}};function Bs(a,e=Math.random()){for(let t=a.length-1;t>0;t--){let r=Math.floor(e()*(t+1)),n=a[t];a[t]=a[r],a[r]=n}return a}var oa=class{constructor(e,t,r=Math.random){let n=e**t,o=new Uint16Array(n),i=n;for(let c=0;c<n;c++)o[c]=c;this.samples=new Float32Array(t),this.strataCount=e,this.reset=function(){for(let c=0;c<n;c++)o[c]=c;i=0},this.reshuffle=function(){i=0},this.next=function(){let{samples:c}=this;i>=o.length&&(Bs(o,r),this.reshuffle());let h=o[i++];for(let p=0;p<t;p++)c[p]=(h%e+r())/e,h=Math.floor(h/e);return c}}};var ia=class{constructor(e,t,r=Math.random){let n=0;for(let h of t)n+=h;let o=new Float32Array(n),i=[],c=0;for(let h of t){let p=new oa(e,h,r);p.samples=new Float32Array(o.buffer,c,p.samples.length),c+=p.samples.length*4,i.push(p)}this.samples=o,this.strataCount=e,this.next=function(){for(let h of i)h.next();return o},this.reshuffle=function(){for(let h of i)h.reshuffle()},this.reset=function(){for(let h of i)h.reset()}}};var Za=class{constructor(e=0){this.m=2147483648,this.a=1103515245,this.c=12345,this.seed=e}nextInt(){return this.seed=(this.a*this.seed+this.c)%this.m,this.seed}nextFloat(){return this.nextInt()/(this.m-1)}},na=class extends Re{constructor(e=1,t=1,r=8){super(new Float32Array(1),1,1,me,pe),this.minFilter=ve,this.magFilter=ve,this.strata=r,this.sampler=null,this.generator=new Za,this.stableNoise=!1,this.random=()=>this.stableNoise?this.generator.nextFloat():Math.random(),this.init(e,t,r)}init(e=this.image.height,t=this.image.width,r=this.strata){let{image:n}=this;if(n.width===t&&n.height===e&&this.sampler!==null)return;let o=new Array(e*t).fill(4),i=new ia(r,o,this.random);n.width=t,n.height=e,n.data=i.samples,this.sampler=i,this.dispose(),this.next()}next(){this.sampler.next(),this.needsUpdate=!0}reset(){this.sampler.reset(),this.generator.seed=0}};function Oi(a,e=Math.random){for(let t=a.length-1;t>0;t--){let r=~~((e()-1e-6)*t),n=a[t];a[t]=a[r],a[r]=n}}function Ni(a,e){a.fill(0);for(let t=0;t<e;t++)a[t]=1}var sr=class{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){let{score:e,binaryPattern:t}=this,r=1/0,n=-1;for(let o=0,i=t.length;o<i;o++){if(t[o]!==0)continue;let c=e[o];c<r&&(r=c,n=o)}return n}findCluster(){let{score:e,binaryPattern:t}=this,r=-1/0,n=-1;for(let o=0,i=t.length;o<i;o++){if(t[o]!==1)continue;let c=e[o];c>r&&(r=c,n=o)}return n}setSigma(e){if(e===this.sigma)return;let t=~~(Math.sqrt(20*e**2)+1),r=2*t+1,n=new Float32Array(r*r),o=e*e;for(let i=-t;i<=t;i++)for(let c=-t;c<=t;c++){let h=(t+c)*r+i+t,p=i*i+c*c;n[h]=Math.E**(-p/(2*o))}this.lookupTable=n,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){let{binaryPattern:e,score:t,size:r}=this;t.fill(0);for(let n=0,o=e.length;n<o;n++)if(e[n]===0){let i=~~(n/r),c=n-i*r;this.updateScore(c,i,1),e[n]=1}else e[n]=0}updateScore(e,t,r){let{size:n,score:o,lookupTable:i}=this,c=this.radius,h=2*c+1;for(let p=-c;p<=c;p++)for(let u=-c;u<=c;u++){let l=(c+u)*h+p+c,s=i[l],b=e+p;b=b<0?n+b:b%n;let R=t+u;R=R<0?n+R:R%n;let F=R*n+b;o[F]+=r*s}}addPointIndex(e){this.binaryPattern[e]=1;let t=this.size,r=~~(e/t),n=e-r*t;this.updateScore(n,r,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;let t=this.size,r=~~(e/t),n=e-r*t;this.updateScore(n,r,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}};var sa=class{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new sr(1),this.savedSamples=new sr(1)}generate(){let{samples:e,savedSamples:t,sigma:r,majorityPointsRatio:n,size:o}=this;e.resize(o),e.setSigma(r);let i=Math.floor(o*o*n),c=e.binaryPattern;Ni(c,i),Oi(c,this.random);for(let l=0,s=c.length;l<s;l++)c[l]===1&&e.addPointIndex(l);for(;;){let l=e.findCluster();e.removePointIndex(l);let s=e.findVoid();if(l===s){e.addPointIndex(l);break}e.addPointIndex(s)}let h=new Uint32Array(o*o);t.copy(e);let p;for(p=e.count-1;p>=0;){let l=e.findCluster();e.removePointIndex(l),h[l]=p,p--}let u=o*o;for(p=t.count;p<u/2;){let l=t.findVoid();t.addPointIndex(l),h[l]=p,p++}for(t.invert();p<u;){let l=t.findCluster();t.removePointIndex(l),h[l]=p,p++}return{data:h,maxValue:u}}};function Ls(a){return a>=3?4:a}function zs(a){switch(a){case 1:return bt;case 2:return br;default:return me}}var la=class extends Re{constructor(e=64,t=1){super(new Float32Array(4),1,1,me,pe),this.minFilter=ve,this.magFilter=ve,this.size=e,this.channels=t,this.update()}update(){let e=this.channels,t=this.size,r=new sa;r.channels=e,r.size=t;let n=Ls(e),o=zs(n);(this.image.width!==t||o!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*n),this.format=o,this.dispose());let i=this.image.data;for(let c=0,h=e;c<h;c++){let p=r.generate(),u=p.data,l=p.maxValue;for(let s=0,b=u.length;s<b;s++){let R=u[s]/l;i[s*n+c]=R}}this.needsUpdate=!0}};var Wi=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

`;var Gi=`

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSum;

	};

`;var Ui=`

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

`;var Vi=`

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

`;var qi=`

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

`;var ji=`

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
`;var $i=`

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

`;var Yi=`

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


`;var Xi=`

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

`;var Ki=`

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

`;var Qi=`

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

`;var Zi=`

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

`;var ca=`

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
`;var Ja=`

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
`;var Ji=`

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

`;var en=`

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

`;var tn=`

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

`;var rn=`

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

`;var an=`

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

`;var on=`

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

`;var nn=`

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

`;var sn=`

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

`;var ln=`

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

`;var cn=`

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

`;var un=`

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
`;var fn=`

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

`;var hn=`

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

`;var ua=class extends mt{onBeforeRender(){this.setDefine("FEATURE_DOF",this.physicalCamera.bokehSize===0?0:1),this.setDefine("FEATURE_BACKGROUND_MAP",this.backgroundMap?1:0),this.setDefine("FEATURE_FOG",this.materials.features.isUsed("FOG")?1:0)}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,FEATURE_FOG:1,RANDOM_TYPE:2,CAMERA_TYPE:0,DEBUG_MODE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3,MATERIAL_PIXELS:aa},uniforms:{resolution:{value:new le},opacity:{value:1},bounces:{value:10},transmissiveBounces:{value:10},filterGlossyFactor:{value:0},physicalCamera:{value:new Xr},cameraWorldMatrix:{value:new xe},invProjectionMatrix:{value:new xe},bvh:{value:new Dr},attributesArray:{value:new ea},materialIndexAttribute:{value:new jt},materials:{value:new ra},textures:{value:new Ct().texture},lights:{value:new Zr},iesProfiles:{value:new Ct(360,180,{type:Ie,wrapS:Le,wrapT:Le}).texture},environmentIntensity:{value:1},environmentRotation:{value:new xe},envMapInfo:{value:new Qr},backgroundBlur:{value:0},backgroundMap:{value:null},backgroundAlpha:{value:1},backgroundIntensity:{value:1},backgroundRotation:{value:new xe},seed:{value:0},sobolTexture:{value:null},stratifiedTexture:{value:new na},stratifiedOffsetTexture:{value:new la(64,1)}},vertexShader:`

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
				${Wi}
				${Ui}
				${Gi}
				${Vi}
				${qi}

				// random
				#if RANDOM_TYPE == 2 	// Stratified List

					${Ji}

				#elif RANDOM_TYPE == 1 	// Sobol

					${Ja}
					${jr}
					${Ai}

					#define rand(v) sobol(v)
					#define rand2(v) sobol2(v)
					#define rand3(v) sobol3(v)
					#define rand4(v) sobol4(v)

				#else 					// PCG

				${Ja}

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
				${Zi}
				${Xi}
				${ca}
				${Ki}
				${Qi}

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
				${Yi}
				${ji}
				${$i}

				${nn}
				${rn}
				${on}
				${an}
				${tn}
				${en}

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

				${fn}
				${ln}
				${hn}
				${sn}
				${cn}
				${un}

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

			`}),this.setValues(e)}};function*Ns(){let{_renderer:a,_fsQuad:e,_blendQuad:t,_primaryTarget:r,_blendTargets:n,_sobolTarget:o,_subframe:i,alpha:c,material:h}=this,p=new ft,u=new ft,l=t.material,[s,b]=n;for(;;){c?(l.opacity=this._opacityFactor/(this.samples+1),h.blending=Ge,h.opacity=1):(h.opacity=this._opacityFactor/(this.samples+1),h.blending=xr);let[R,F,m,_]=i,P=r.width,q=r.height;h.resolution.set(P*m,q*_),h.sobolTexture=o.texture,h.stratifiedTexture.init(20,h.bounces+h.transmissiveBounces+5),h.stratifiedTexture.next(),h.seed++;let N=this.tiles.x||1,te=this.tiles.y||1,ae=N*te,ce=Math.ceil(P*m),j=Math.ceil(q*_),oe=Math.floor(R*P),se=Math.floor(F*q),A=Math.ceil(ce/N),ee=Math.ceil(j/te);for(let W=0;W<te;W++)for(let V=0;V<N;V++){let re=a.getRenderTarget(),k=a.autoClear,H=a.getScissorTest();a.getScissor(p),a.getViewport(u);let z=V,I=W;if(!this.stableTiles){let X=this._currentTile%(N*te);z=X%N,I=~~(X/N),this._currentTile=X+1}let K=te-I-1;r.scissor.set(oe+z*A,se+K*ee,Math.min(A,ce-z*A),Math.min(ee,j-K*ee)),r.viewport.set(oe,se,ce,j),a.setRenderTarget(r),a.setScissorTest(!0),a.autoClear=!1,e.render(a),a.setViewport(u),a.setScissor(p),a.setScissorTest(H),a.setRenderTarget(re),a.autoClear=k,c&&(l.target1=s.texture,l.target2=r.texture,a.setRenderTarget(b),t.render(a),a.setRenderTarget(re)),this.samples+=1/ae,V===N-1&&W===te-1&&(this.samples=Math.round(this.samples)),yield}[s,b]=[b,s]}}var dn=new De,lr=class{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material.removeEventListener("recompilation",this._compileFunction),e.addEventListener("recompilation",this._compileFunction),this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get isCompiling(){return!!this._compilePromise}constructor(e){this.camera=null,this.tiles=new le(3,3),this.stableNoise=!1,this.stableTiles=!0,this.samples=0,this._subframe=new ft(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new ze(new ua),this._blendQuad=new ze(new Ur),this._task=null,this._currentTile=0,this._compilePromise=null,this._sobolTarget=new $r().generate(e),this._primaryTarget=new Ye(1,1,{format:me,type:pe,magFilter:ve,minFilter:ve}),this._blendTargets=[new Ye(1,1,{format:me,type:pe,magFilter:ve,minFilter:ve}),new Ye(1,1,{format:me,type:pe,magFilter:ve,minFilter:ve})],this._compileFunction=()=>{let t=this.compileMaterial(this._fsQuad._mesh);t.then(()=>{this._compilePromise===t&&(this._compilePromise=null)}),this._compilePromise=t},this.material.addEventListener("recompilation",this._compileFunction)}compileMaterial(){return this._renderer.compileAsync(this._fsQuad._mesh)}setCamera(e){let{material:t}=this;t.cameraWorldMatrix.copy(e.matrixWorld),t.invProjectionMatrix.copy(e.projectionMatrixInverse),t.physicalCamera.updateFrom(e);let r=0;e.projectionMatrix.elements[15]>0&&(r=1),e.isEquirectCamera&&(r=2),t.setDefine("CAMERA_TYPE",r),this.camera=e}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),!(this._primaryTarget.width===e&&this._primaryTarget.height===t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}getSize(e){e.x=this._primaryTarget.width,e.y=this._primaryTarget.height}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){let{_renderer:e,_primaryTarget:t,_blendTargets:r}=this,n=e.getRenderTarget(),o=e.getClearAlpha();e.getClearColor(dn),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(r[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(r[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(dn,o),e.setRenderTarget(n),this.samples=0,this._task=null,this.material.stratifiedTexture.stableNoise=this.stableNoise,this.stableNoise&&(this.material.seed=0,this.material.stratifiedTexture.reset())}update(){this.material.onBeforeRender(),!this.isCompiling&&(this._task||(this._task=Ns.call(this)),this._task.next())}};var Pt=new le,mn=new le,fa=new Qo,ha=new De,da=class extends Re{constructor(e=512,t=512){super(new Uint16Array(e*t*4),e,t,me,Ie,Gt,ke,Le,ye,ye),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;let{data:e,width:t,height:r}=this.image;for(let n=0;n<t;n++)for(let o=0;o<r;o++){mn.set(t,r),Pt.set(n/t,o/r),Pt.x-=.5,Pt.y=1-Pt.y,fa.theta=Pt.x*2*Math.PI,fa.phi=Pt.y*Math.PI,fa.radius=1,this.generationCallback(fa,Pt,mn,ha);let c=4*(o*t+n);e[c+0]=Ae.toHalfFloat(ha.r),e[c+1]=Ae.toHalfFloat(ha.g),e[c+2]=Ae.toHalfFloat(ha.b),e[c+3]=Ae.toHalfFloat(1)}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}};var pn=new de,ma=class extends da{constructor(e=512){super(e,e),this.topColor=new De().set(16777215),this.bottomColor=new De().set(0),this.exponent=2,this.generationCallback=(t,r,n,o)=>{pn.setFromSpherical(t);let i=pn.y*.5+.5;o.lerpColors(this.bottomColor,this.topColor,i**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}};var pa=class extends qe{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}constructor(e){super({uniforms:{map:{value:null},opacity:{value:1}},vertexShader:`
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
			`}),this.setValues(e)}};var eo=class extends qe{constructor(){super({uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:`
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

				${ca}

				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					rayDirection.x *= flipEnvMap;
					gl_FragColor = textureCube( envMap, rayDirection );

				}`}),this.depthWrite=!1,this.depthTest=!1}},cr=class{constructor(e){this._renderer=e,this._quad=new ze(new eo)}generate(e,t=null,r=null){if(!e.isCubeTexture)throw new Error("CubeToEquirectMaterial: Source can only be cube textures.");let n=e.images[0],o=this._renderer,i=this._quad;t===null&&(t=4*n.height),r===null&&(r=2*n.height);let c=new Ye(t,r,{type:pe,colorSpace:n.colorSpace}),h=n.height,p=Math.log2(h)-2,u=1/h,l=1/(3*Math.max(Math.pow(2,p),112));i.material.defines.CUBEUV_MAX_MIP=`${p}.0`,i.material.defines.CUBEUV_TEXEL_WIDTH=l,i.material.defines.CUBEUV_TEXEL_HEIGHT=u,i.material.uniforms.envMap.value=e,i.material.uniforms.flipEnvMap.value=e.isRenderTargetTexture?1:-1,i.material.needsUpdate=!0;let s=o.getRenderTarget(),b=o.autoClear;o.autoClear=!0,o.setRenderTarget(c),i.render(o),o.setRenderTarget(s),o.autoClear=b;let R=new Uint16Array(t*r*4),F=new Float32Array(t*r*4);o.readRenderTargetPixels(c,0,0,t,r,F),c.dispose();for(let _=0,P=F.length;_<P;_++)R[_]=Ae.toHalfFloat(F[_]);let m=new Re(R,t,r,me,Ie);return m.minFilter=Fo,m.magFilter=ye,m.wrapS=ke,m.wrapT=ke,m.mapping=Gt,m.needsUpdate=!0,m}dispose(){this._quad.dispose()}};function Ws(a){return a.extensions.get("EXT_float_blend")}var Kt=new le,ga=class{get multipleImportanceSampling(){return!!this._pathTracer.material.defines.FEATURE_MIS}set multipleImportanceSampling(e){this._pathTracer.material.setDefine("FEATURE_MIS",e?1:0)}get transmissiveBounces(){return this._pathTracer.material.transmissiveBounces}set transmissiveBounces(e){this._pathTracer.material.transmissiveBounces=e}get bounces(){return this._pathTracer.material.bounces}set bounces(e){this._pathTracer.material.bounces=e}get filterGlossyFactor(){return this._pathTracer.material.filterGlossyFactor}set filterGlossyFactor(e){this._pathTracer.material.filterGlossyFactor=e}get samples(){return this._pathTracer.samples}get target(){return this._pathTracer.target}get tiles(){return this._pathTracer.tiles}get stableNoise(){return this._pathTracer.stableNoise}set stableNoise(e){this._pathTracer.stableNoise=e}get isCompiling(){return!!this._pathTracer.isCompiling}constructor(e){console.warn('WebGLPathTracer: This class has been deprecated and will be removed in a future release. Use "WebGPUPathTracer" instead.'),this._renderer=e,this._generator=new Gr,this._pathTracer=new lr(e),this._queueReset=!1,this._clock=new Ko,this._compilePromise=null,this._lowResPathTracer=new lr(e),this._lowResPathTracer.tiles.set(1,1),this._quad=new ze(new pa({map:null,transparent:!0,blending:Ge,premultipliedAlpha:e.getContextAttributes().premultipliedAlpha})),this._materials=null,this._previousEnvironment=null,this._previousBackground=null,this._internalBackground=null,this.renderDelay=100,this.minSamples=5,this.fadeDuration=500,this.enablePathTracing=!0,this.pausePathTracing=!1,this.dynamicLowRes=!1,this.lowResScale=.25,this.renderScale=1,this.synchronizeRenderSize=!0,this.rasterizeScene=!0,this.renderToCanvas=!0,this.textureSize=new le(1024,1024),this.rasterizeSceneCallback=(t,r)=>{this._renderer.render(t,r)},this.renderToCanvasCallback=(t,r,n)=>{let o=r.autoClear;r.autoClear=!1,n.render(r),r.autoClear=o},this.setScene(new ar,new Vt)}setBVHWorker(e){this._generator.setBVHWorker(e)}setScene(e,t,r={}){e.updateMatrixWorld(!0),t.updateMatrixWorld();let n=this._generator;if(n.setObjects(e),this._buildAsync)return n.generateAsync(r.onProgress).then(o=>this._updateFromResults(e,t,o));{let o=n.generate();return this._updateFromResults(e,t,o)}}setSceneAsync(...e){this._buildAsync=!0;let t=this.setScene(...e);return this._buildAsync=!1,t}setCamera(e){this.camera=e,this.updateCamera()}updateCamera(){let e=this.camera;e.updateMatrixWorld(),this._pathTracer.setCamera(e),this._lowResPathTracer.setCamera(e),this.reset()}updateMaterials(){let e=this._pathTracer.material,t=this._renderer,r=this._materials,n=this.textureSize,o=Hi(r);e.textures.setTextures(t,o,n.x,n.y),e.materials.updateFrom(r,o),this.reset()}updateLights(){let e=this.scene,t=this._renderer,r=this._pathTracer.material,n=Bi(e),o=Di(n);r.lights.updateFrom(n,o),r.iesProfiles.setTextures(t,o),this.reset()}updateEnvironment(){let e=this.scene,t=this._pathTracer.material;if(this._internalBackground&&(this._internalBackground.dispose(),this._internalBackground=null),t.backgroundBlur=e.backgroundBlurriness,t.backgroundIntensity=e.backgroundIntensity??1,t.backgroundRotation.makeRotationFromEuler(e.backgroundRotation).invert(),e.background===null)t.backgroundMap=null,t.backgroundAlpha=0;else if(e.background.isColor){this._colorBackground=this._colorBackground||new ma(16);let r=this._colorBackground;r.topColor.equals(e.background)||(r.topColor.set(e.background),r.bottomColor.set(e.background),r.update()),t.backgroundMap=r,t.backgroundAlpha=1}else if(e.background.isCubeTexture){if(e.background!==this._previousBackground){let r=new cr(this._renderer).generate(e.background);this._internalBackground=r,t.backgroundMap=r,t.backgroundAlpha=1}}else t.backgroundMap=e.background,t.backgroundAlpha=1;if(t.environmentIntensity=e.environment!==null?e.environmentIntensity??1:0,t.environmentRotation.makeRotationFromEuler(e.environmentRotation).invert(),this._previousEnvironment!==e.environment&&e.environment!==null)if(e.environment.isCubeTexture){let r=new cr(this._renderer).generate(e.environment);t.envMapInfo.updateFrom(r)}else t.envMapInfo.updateFrom(e.environment);this._previousEnvironment=e.environment,this._previousBackground=e.background,this.reset()}_updateFromResults(e,t,r){let{materials:n,geometry:o,bvh:i,bvhChanged:c,needsMaterialIndexUpdate:h}=r;this._materials=n;let u=this._pathTracer.material;return c&&(u.bvh.updateFrom(i),u.attributesArray.updateFrom(o.attributes.normal,o.attributes.tangent,o.attributes.uv,o.attributes.color)),h&&u.materialIndexAttribute.updateFrom(o.attributes.materialIndex),this._previousScene=e,this.scene=e,this.camera=t,this.updateCamera(),this.updateMaterials(),this.updateEnvironment(),this.updateLights(),r}renderSample(){let e=this._lowResPathTracer,t=this._pathTracer,r=this._renderer,n=this._clock,o=this._quad;this._updateScale(),this._queueReset&&(t.reset(),e.reset(),this._queueReset=!1,o.material.opacity=0,n.start());let i=n.getDelta()*1e3,c=n.getElapsedTime()*1e3;if(!this.pausePathTracing&&this.enablePathTracing&&this.renderDelay<=c&&!this.isCompiling&&t.update(),t.alpha=t.material.backgroundAlpha!==1||!Ws(r),e.alpha=t.alpha,this.renderToCanvas){let h=this._renderer,p=this.minSamples;if(c>=this.renderDelay&&this.samples>=this.minSamples&&(this.fadeDuration!==0?o.material.opacity=Math.min(o.material.opacity+i/this.fadeDuration,1):o.material.opacity=1),!this.enablePathTracing||this.samples<p||o.material.opacity<1){if(this.dynamicLowRes&&!this.isCompiling){e.samples<1&&(e.material=t.material,e.update());let u=o.material.opacity;o.material.opacity=1-o.material.opacity,o.material.map=e.target.texture,o.render(h),o.material.opacity=u}(!this.dynamicLowRes&&this.rasterizeScene||this.dynamicLowRes&&this.isCompiling)&&this.rasterizeSceneCallback(this.scene,this.camera)}this.enablePathTracing&&o.material.opacity>0&&(o.material.opacity<1&&(o.material.blending=this.dynamicLowRes?Eo:xr),o.material.map=t.target.texture,this.renderToCanvasCallback(t.target,h,o),o.material.blending=Ge)}}reset(){this._queueReset=!0,this._pathTracer.samples=0}dispose(){this._quad.dispose(),this._quad.material.dispose(),this._pathTracer.dispose()}_updateScale(){if(this.synchronizeRenderSize){this._renderer.getDrawingBufferSize(Kt);let e=Math.floor(this.renderScale*Kt.x),t=Math.floor(this.renderScale*Kt.y);if(this._pathTracer.getSize(Kt),Kt.x!==e||Kt.y!==t){let r=this.lowResScale;this._pathTracer.setSize(e,t),this._lowResPathTracer.setSize(Math.floor(e*r),Math.floor(t*r))}}}getRenderTime(){return this._clock.getElapsedTime()*1e3}};var va=class{constructor(e){this.name="WorkerBase",this.running=!1,this.worker=e,this.worker.onerror=t=>{throw t.message?new Error(`${this.name}: Could not create Web Worker with error "${t.message}"`):new Error(`${this.name}: Could not create Web Worker.`)}}runTask(){}generate(...e){if(this.running)throw new Error("GenerateMeshBVHWorker: Already running job.");if(this.worker===null)throw new Error("GenerateMeshBVHWorker: Worker has been disposed.");this.running=!0;let t=this.runTask(this.worker,...e);return t.finally(()=>{this.running=!1}),t}dispose(){this.worker.terminate(),this.worker=null}};var ur=class extends va{constructor(){let e=new Worker(new URL("./generateMeshBVH.worker.js",import.meta.url),{type:"module"});super(e),this.name="GenerateMeshBVHWorker"}runTask(e,t,r={}){return new Promise((n,o)=>{if(t.getAttribute("position").isInterleavedBufferAttribute||t.index&&t.index.isInterleavedBufferAttribute)throw new Error("GenerateMeshBVHWorker: InterleavedBufferAttribute are not supported for the geometry attributes.");e.onerror=p=>{o(new Error(`GenerateMeshBVHWorker: ${p.message}`))},e.onmessage=p=>{let{data:u}=p;if(u.error)o(new Error(u.error)),e.onmessage=null;else if(u.serialized){let{serialized:l,position:s}=u,b=qt.deserialize(l,t,{setIndex:!1}),R=Object.assign({setBoundingBox:!0},r);if(t.attributes.position.array=s,l.index)if(t.index)t.index.array=l.index;else{let F=new be(l.index,1,!1);t.setIndex(F)}R.setBoundingBox&&(t.boundingBox=b.getBoundingBox(new zo)),r.onProgress&&r.onProgress(u.progress),n(b),e.onmessage=null}else r.onProgress&&r.onProgress(u.progress)};let i=t.index?t.index.array:null,c=t.attributes.position.array,h=[c];i&&h.push(i),e.postMessage({index:i,position:c,options:{...r,onProgress:null,includedProgressCallback:!!r.onProgress,groups:[...t.groups]}},h.map(p=>p.buffer).filter(p=>typeof SharedArrayBuffer>"u"||!(p instanceof SharedArrayBuffer)))})}};async function gn(){let a=null;try{let e=await si();if(e){let t=URL.createObjectURL(e),r=new Worker(t);a=Object.assign(Object.create(ur.prototype),{name:"BVH",running:!1,worker:r}),setTimeout(()=>URL.revokeObjectURL(t),3e4)}else a=new ur}catch{a=null}return{async generate(e,t){let r=e.attributes.position,n=e.index;if(a){let o=r.array.slice(),i=n.array.slice(),c;try{let h=a.runTask(a.worker,e,t),p=new Promise((u,l)=>{c=setTimeout(()=>l(new Error("worker timeout")),2e4)});return await Promise.race([h,p])}catch{a.worker.onmessage=null,r.array=o,n.array=i}finally{clearTimeout(c)}}return new qt(e,t)},dispose(){a?.worker?.terminate()}}}var xa=class extends Yo{constructor(e){super(e),this.type=Ie}parse(e){let i=function(j,oe){switch(j){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(oe||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(oe||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(oe||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(oe||""))}},l=function(j,oe,se){oe=oe||1024;let ee=j.pos,W=-1,V=0,re="",k=String.fromCharCode.apply(null,new Uint16Array(j.subarray(ee,ee+128)));for(;0>(W=k.indexOf(`
`))&&V<oe&&ee<j.byteLength;)re+=k,V+=k.length,ee+=128,k=String.fromCharCode.apply(null,new Uint16Array(j.subarray(ee,ee+128)));return-1<W?(se!==!1&&(j.pos+=V+W+1),re+k.slice(0,W)):!1},s=function(j){let oe=/^#\?(\S+)/,se=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,A=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,ee=/^\s*FORMAT=(\S+)\s*$/,W=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,V={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},re,k;for((j.pos>=j.byteLength||!(re=l(j)))&&i(1,"no header found"),(k=re.match(oe))||i(3,"bad initial token"),V.valid|=1,V.programtype=k[1],V.string+=re+`
`;re=l(j),re!==!1;){if(V.string+=re+`
`,re.charAt(0)==="#"){V.comments+=re+`
`;continue}if((k=re.match(se))&&(V.gamma=parseFloat(k[1])),(k=re.match(A))&&(V.exposure=parseFloat(k[1])),(k=re.match(ee))&&(V.valid|=2,V.format=k[1]),(k=re.match(W))&&(V.valid|=4,V.height=parseInt(k[1],10),V.width=parseInt(k[2],10)),V.valid&2&&V.valid&4)break}return V.valid&2||i(3,"missing format specifier"),V.valid&4||i(3,"missing image size specifier"),V},b=function(j,oe,se){let A=oe;if(A<8||A>32767||j[0]!==2||j[1]!==2||j[2]&128)return new Uint8Array(j);A!==(j[2]<<8|j[3])&&i(3,"wrong scanline width");let ee=new Uint8Array(4*oe*se);ee.length||i(4,"unable to allocate buffer space");let W=0,V=0,re=4*A,k=new Uint8Array(4),H=new Uint8Array(re),z=se;for(;z>0&&V<j.byteLength;){V+4>j.byteLength&&i(1),k[0]=j[V++],k[1]=j[V++],k[2]=j[V++],k[3]=j[V++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=A)&&i(3,"bad rgbe scanline format");let I=0,K;for(;I<re&&V<j.byteLength;){K=j[V++];let ie=K>128;if(ie&&(K-=128),(K===0||I+K>re)&&i(3,"bad scanline data"),ie){let Y=j[V++];for(let he=0;he<K;he++)H[I++]=Y}else H.set(j.subarray(V,V+K),I),I+=K,V+=K}let X=A;for(let ie=0;ie<X;ie++){let Y=0;ee[W]=H[ie+Y],Y+=A,ee[W+1]=H[ie+Y],Y+=A,ee[W+2]=H[ie+Y],Y+=A,ee[W+3]=H[ie+Y],W+=4}z--}return ee},R=function(j,oe,se,A){let ee=j[oe+3],W=Math.pow(2,ee-128)/255;se[A+0]=j[oe+0]*W,se[A+1]=j[oe+1]*W,se[A+2]=j[oe+2]*W,se[A+3]=1},F=function(j,oe,se,A){let ee=j[oe+3],W=Math.pow(2,ee-128)/255;se[A+0]=Ae.toHalfFloat(Math.min(j[oe+0]*W,65504)),se[A+1]=Ae.toHalfFloat(Math.min(j[oe+1]*W,65504)),se[A+2]=Ae.toHalfFloat(Math.min(j[oe+2]*W,65504)),se[A+3]=Ae.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let _=s(m),P=_.width,q=_.height,N=b(m.subarray(m.pos),P,q),te,ae,ce;switch(this.type){case pe:ce=N.length/4;let j=new Float32Array(ce*4);for(let se=0;se<ce;se++)R(N,se*4,j,se*4);te=j,ae=pe;break;case Ie:ce=N.length/4;let oe=new Uint16Array(ce*4);for(let se=0;se<ce;se++)F(N,se*4,oe,se*4);te=oe,ae=Ie;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:P,height:q,data:te,header:_.string,gamma:_.gamma,exposure:_.exposure,type:ae,colorSpace:Sr,minFilter:ye,magFilter:ye,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var fr=Ut,ya=class a extends jo{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,r,n){let o=this,i=new $o(o.manager);i.setPriority(o.priority),i.setCache(o.cache),i.setPath(o.path),i.setRequestHeader(o.requestHeader),i.setWithCredentials(o.withCredentials),i.load(e,function(c){try{t(o.parse(c))}catch(h){n?n(h):console.error(h),o.manager.itemError(e)}},r,n)}parse(e){let t=this;function r(f,g){if(f.nodeType!==1||(g=F(f,g),g.display==="none"))return;f.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let d=te(f),x=!1,L=null;switch(f.nodeName){case"path":f.hasAttribute("d")&&(L=n(f));break;case"rect":L=h(f);break;case"polygon":L=p(f);break;case"polyline":L=u(f);break;case"circle":L=l(f);break;case"ellipse":L=s(f);break;case"line":L=b(f);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":x=!0;break;case"use":let M=(f.getAttributeNS("http://www.w3.org/1999/xlink","href")||f.getAttribute("href")||"").substring(1),T=f.viewportElement.getElementById(M);T?r(T,g):console.warn("SVGLoader: 'use node' references non-existent node id: "+M);break;default:}if(L){vn.test(g.fill)&&(g.fill=g.color),vn.test(g.stroke)&&(g.stroke=g.color),g.fill!==void 0&&g.fill!=="none"&&!g.fill.startsWith("url")&&L.color.setStyle(g.fill,fr),j(L,Q),re.push(L);let E=Object.assign({},g);E.strokeWidth=g.strokeWidth*W(Q),L.userData={node:f,style:E,transform:Q.clone(),gradients:H}}let U=f.childNodes;for(let E=0;E<U.length;E++){let M=U[E];x||M.nodeName!=="symbol"&&r(M,g)}d&&(z.pop(),z.length>0?Q.copy(z[z.length-1]):Q.identity())}function n(f){let g=new ht,d=new le,x=new le,L=new le,U=!1,E=f.getAttribute("d");if(E===""||E==="none")return null;let M=E.match(/[a-df-z][^a-df-z]*/ig);for(let T=0,S=M.length;T<S;T++){let C=M[T],D=C.charAt(0),Z=C.slice(1).trim();U===!0&&(D!=="M"&&D!=="m"&&D!=="Z"&&D!=="z"&&g.moveTo(L.x,L.y),U=!1);let w;switch(D){case"M":w=_(Z);for(let y=0,$=w.length;y<$;y+=2)d.x=w[y+0],d.y=w[y+1],x.x=d.x,x.y=d.y,y===0?g.moveTo(d.x,d.y):g.lineTo(d.x,d.y),y===0&&L.copy(d);break;case"H":w=_(Z);for(let y=0,$=w.length;y<$;y++)d.x=w[y],x.x=d.x,x.y=d.y,g.lineTo(d.x,d.y);break;case"V":w=_(Z);for(let y=0,$=w.length;y<$;y++)d.y=w[y],x.x=d.x,x.y=d.y,g.lineTo(d.x,d.y);break;case"L":w=_(Z);for(let y=0,$=w.length;y<$;y+=2)d.x=w[y+0],d.y=w[y+1],x.x=d.x,x.y=d.y,g.lineTo(d.x,d.y);break;case"C":w=_(Z);for(let y=0,$=w.length;y<$;y+=6)g.bezierCurveTo(w[y+0],w[y+1],w[y+2],w[y+3],w[y+4],w[y+5]),x.x=w[y+2],x.y=w[y+3],d.x=w[y+4],d.y=w[y+5];break;case"S":w=_(Z);for(let y=0,$=w.length;y<$;y+=4)g.bezierCurveTo(m(d.x,x.x),m(d.y,x.y),w[y+0],w[y+1],w[y+2],w[y+3]),x.x=w[y+0],x.y=w[y+1],d.x=w[y+2],d.y=w[y+3];break;case"Q":w=_(Z);for(let y=0,$=w.length;y<$;y+=4)g.quadraticCurveTo(w[y+0],w[y+1],w[y+2],w[y+3]),x.x=w[y+0],x.y=w[y+1],d.x=w[y+2],d.y=w[y+3];break;case"T":w=_(Z);for(let y=0,$=w.length;y<$;y+=2){let Ee=m(d.x,x.x),ge=m(d.y,x.y);g.quadraticCurveTo(Ee,ge,w[y+0],w[y+1]),x.x=Ee,x.y=ge,d.x=w[y+0],d.y=w[y+1]}break;case"A":w=_(Z,[3,4],7);for(let y=0,$=w.length;y<$;y+=7){if(w[y+5]==d.x&&w[y+6]==d.y)continue;let Ee=d.clone();d.x=w[y+5],d.y=w[y+6],x.x=d.x,x.y=d.y,i(g,w[y],w[y+1],w[y+2],w[y+3],w[y+4],Ee,d)}break;case"m":w=_(Z);for(let y=0,$=w.length;y<$;y+=2)d.x+=w[y+0],d.y+=w[y+1],x.x=d.x,x.y=d.y,y===0?g.moveTo(d.x,d.y):g.lineTo(d.x,d.y),y===0&&L.copy(d);break;case"h":w=_(Z);for(let y=0,$=w.length;y<$;y++)d.x+=w[y],x.x=d.x,x.y=d.y,g.lineTo(d.x,d.y);break;case"v":w=_(Z);for(let y=0,$=w.length;y<$;y++)d.y+=w[y],x.x=d.x,x.y=d.y,g.lineTo(d.x,d.y);break;case"l":w=_(Z);for(let y=0,$=w.length;y<$;y+=2)d.x+=w[y+0],d.y+=w[y+1],x.x=d.x,x.y=d.y,g.lineTo(d.x,d.y);break;case"c":w=_(Z);for(let y=0,$=w.length;y<$;y+=6)g.bezierCurveTo(d.x+w[y+0],d.y+w[y+1],d.x+w[y+2],d.y+w[y+3],d.x+w[y+4],d.y+w[y+5]),x.x=d.x+w[y+2],x.y=d.y+w[y+3],d.x+=w[y+4],d.y+=w[y+5];break;case"s":w=_(Z);for(let y=0,$=w.length;y<$;y+=4)g.bezierCurveTo(m(d.x,x.x),m(d.y,x.y),d.x+w[y+0],d.y+w[y+1],d.x+w[y+2],d.y+w[y+3]),x.x=d.x+w[y+0],x.y=d.y+w[y+1],d.x+=w[y+2],d.y+=w[y+3];break;case"q":w=_(Z);for(let y=0,$=w.length;y<$;y+=4)g.quadraticCurveTo(d.x+w[y+0],d.y+w[y+1],d.x+w[y+2],d.y+w[y+3]),x.x=d.x+w[y+0],x.y=d.y+w[y+1],d.x+=w[y+2],d.y+=w[y+3];break;case"t":w=_(Z);for(let y=0,$=w.length;y<$;y+=2){let Ee=m(d.x,x.x),ge=m(d.y,x.y);g.quadraticCurveTo(Ee,ge,d.x+w[y+0],d.y+w[y+1]),x.x=Ee,x.y=ge,d.x=d.x+w[y+0],d.y=d.y+w[y+1]}break;case"a":w=_(Z,[3,4],7);for(let y=0,$=w.length;y<$;y+=7){if(w[y+5]==0&&w[y+6]==0)continue;let Ee=d.clone();d.x+=w[y+5],d.y+=w[y+6],x.x=d.x,x.y=d.y,i(g,w[y],w[y+1],w[y+2],w[y+3],w[y+4],Ee,d)}break;case"Z":case"z":g.currentPath.autoClose=!0,g.currentPath.curves.length>0&&(d.copy(L),g.currentPath.currentPoint.copy(d),U=!0);break;default:console.warn(C)}}return g}function o(f){if(!(!f.sheet||!f.sheet.cssRules||!f.sheet.cssRules.length))for(let g=0;g<f.sheet.cssRules.length;g++){let d=f.sheet.cssRules[g];if(d.type!==1)continue;let x=d.selectorText.split(/,/gm).filter(Boolean).map(U=>U.trim()),L={};for(let U=0;U<d.style.length;U++){let E=d.style[U];L[E]=d.style.getPropertyValue(E)}for(let U=0;U<x.length;U++)k.set(x[U],Object.assign(k.get(x[U])||{},L))}}function i(f,g,d,x,L,U,E,M){if(g==0||d==0){f.lineTo(M.x,M.y);return}x=x*Math.PI/180,g=Math.abs(g),d=Math.abs(d);let T=(E.x-M.x)/2,S=(E.y-M.y)/2,C=Math.cos(x)*T+Math.sin(x)*S,D=-Math.sin(x)*T+Math.cos(x)*S,Z=g*g,w=d*d,y=C*C,$=D*D,Ee=y/Z+$/w;if(Ee>1){let Ve=Math.sqrt(Ee);g=Ve*g,d=Ve*d,Z=g*g,w=d*d}let ge=Z*$+w*y,Ue=(Z*w-ge)/ge,He=Math.sqrt(Math.max(0,Ue));L===U&&(He=-He);let _e=He*g*D/d,We=-He*d*C/g,it=Math.cos(x)*_e-Math.sin(x)*We+(E.x+M.x)/2,pt=Math.sin(x)*_e+Math.cos(x)*We+(E.y+M.y)/2,et=c(1,0,(C-_e)/g,(D-We)/d),nt=c((C-_e)/g,(D-We)/d,(-C-_e)/g,(-D-We)/d)%(Math.PI*2);f.currentPath.absellipse(it,pt,g,d,et,et+nt,U===0,x)}function c(f,g,d,x){let L=f*d+g*x,U=Math.sqrt(f*f+g*g)*Math.sqrt(d*d+x*x),E=Math.acos(Math.max(-1,Math.min(1,L/U)));return f*x-g*d<0&&(E=-E),E}function h(f){let g=N(f.getAttribute("x")||0),d=N(f.getAttribute("y")||0),x=N(f.getAttribute("width")),L=N(f.getAttribute("height")),U=Math.min(N(f.getAttribute("rx")||f.getAttribute("ry")||0),x/2),E=Math.min(N(f.getAttribute("ry")||f.getAttribute("rx")||0),L/2);if(x<=0||L<=0)return null;let M=1-.551915024494,T=new ht;return T.moveTo(g+U,d),T.lineTo(g+x-U,d),(U!==0||E!==0)&&T.bezierCurveTo(g+x-U*M,d,g+x,d+E*M,g+x,d+E),T.lineTo(g+x,d+L-E),(U!==0||E!==0)&&T.bezierCurveTo(g+x,d+L-E*M,g+x-U*M,d+L,g+x-U,d+L),T.lineTo(g+U,d+L),(U!==0||E!==0)&&T.bezierCurveTo(g+U*M,d+L,g,d+L-E*M,g,d+L-E),T.lineTo(g,d+E),(U!==0||E!==0)&&T.bezierCurveTo(g,d+E*M,g+U*M,d,g+U,d),T}function p(f){function g(U,E,M){let T=N(E),S=N(M);L===0?x.moveTo(T,S):x.lineTo(T,S),L++}let d=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,x=new ht,L=0;return f.getAttribute("points").replace(d,g),x.currentPath.autoClose=!0,x}function u(f){function g(U,E,M){let T=N(E),S=N(M);L===0?x.moveTo(T,S):x.lineTo(T,S),L++}let d=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,x=new ht,L=0;return f.getAttribute("points").replace(d,g),x.currentPath.autoClose=!1,x}function l(f){let g=N(f.getAttribute("cx")||0),d=N(f.getAttribute("cy")||0),x=N(f.getAttribute("r")||0);if(x===0)return null;let L=new nr;L.absarc(g,d,x,0,Math.PI*2);let U=new ht;return U.subPaths.push(L),U}function s(f){let g=N(f.getAttribute("cx")||0),d=N(f.getAttribute("cy")||0),x=N(f.getAttribute("rx")||0),L=N(f.getAttribute("ry")||0);if(x===0||L===0)return null;let U=new nr;U.absellipse(g,d,x,L,0,Math.PI*2);let E=new ht;return E.subPaths.push(U),E}function b(f){let g=N(f.getAttribute("x1")||0),d=N(f.getAttribute("y1")||0),x=N(f.getAttribute("x2")||0),L=N(f.getAttribute("y2")||0),U=new ht;return U.moveTo(g,d),U.lineTo(x,L),U.currentPath.autoClose=!1,U}function R(f){let g="http://www.w3.org/1999/xlink",d=f.querySelectorAll("linearGradient, radialGradient"),x=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],L=new Map;for(let E of d){let M=E.getAttribute("id");if(!M)continue;let T={type:E.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},S=E.getAttributeNS(g,"href")||E.getAttribute("href")||"";S.startsWith("#")&&(T.href=S.substring(1));for(let D of x)E.hasAttribute(D)&&(T.attrs[D]=E.getAttribute(D));let C=E.querySelectorAll("stop");if(C.length>0){T.stops=[];for(let D of C){let Z=D.getAttribute("stop-color");!Z&&D.style&&(Z=D.style["stop-color"]),Z||(Z="#000");let w=D.getAttribute("stop-opacity");(w===null||w==="")&&D.style&&(w=D.style["stop-opacity"]),w=w===null||w===""||w===void 0?1:Math.max(0,Math.min(1,parseFloat(w)));let y=D.getAttribute("offset")||"0",$=Math.max(0,Math.min(1,parseFloat(y)/(y.trim().endsWith("%")?100:1)));T.stops.push({offset:$,color:Z,opacity:w})}}L.set(M,T)}function U(E,M){let T=L.get(E);if(!T||M.has(E))return T;if(M.add(E),T.href&&L.has(T.href)){let S=U(T.href,M);if(S){T.stops||(T.stops=S.stops);for(let C in S.attrs)C in T.attrs||(T.attrs[C]=S.attrs[C])}}return T}for(let E of L.keys())U(E,new Set);for(let[E,M]of L){let D=function(Z){return typeof Z!="string"?0:Z.endsWith("%")?parseFloat(Z)/100:N(Z)},T=M.attrs,S=T.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",C={type:M.type,gradientUnits:S,spreadMethod:T.spreadMethod==="reflect"||T.spreadMethod==="repeat"?T.spreadMethod:"pad",gradientTransform:null,stops:(M.stops||[]).slice().sort((Z,w)=>Z.offset-w.offset)};if(T.gradientTransform&&(C.gradientTransform=new Fe,ce(T.gradientTransform,C.gradientTransform)),M.type==="linearGradient")C.x1=T.x1!==void 0?D(T.x1):0,C.y1=T.y1!==void 0?D(T.y1):0,C.x2=T.x2!==void 0?D(T.x2):S==="objectBoundingBox"?1:0,C.y2=T.y2!==void 0?D(T.y2):0;else{let Z=S==="objectBoundingBox"?.5:0,w=S==="objectBoundingBox"?.5:0;C.cx=T.cx!==void 0?D(T.cx):Z,C.cy=T.cy!==void 0?D(T.cy):Z,C.r=T.r!==void 0?D(T.r):w,C.fx=T.fx!==void 0?D(T.fx):C.cx,C.fy=T.fy!==void 0?D(T.fy):C.cy}H[E]=C}}function F(f,g){g=Object.assign({},g);let d={};if(f.hasAttribute("class")){let E=f.getAttribute("class").split(/\s/).filter(Boolean).map(M=>M.trim());for(let M=0;M<E.length;M++)d=Object.assign(d,k.get("."+E[M]))}f.hasAttribute("id")&&(d=Object.assign(d,k.get("#"+f.getAttribute("id"))));function x(E,M,T){T===void 0&&(T=function(C){return C}),f.hasAttribute(E)&&(g[M]=T(f.getAttribute(E))),d[E]&&(g[M]=T(d[E])),f.style&&f.style[E]!==""&&(g[M]=T(f.style[E]))}function L(E){return Math.max(0,Math.min(1,N(E)))}function U(E){return Math.max(0,N(E))}return x("color","color"),x("fill","fill"),x("fill-opacity","fillOpacity",L),x("fill-rule","fillRule"),x("opacity","opacity",L),x("stroke","stroke"),x("stroke-opacity","strokeOpacity",L),x("stroke-width","strokeWidth",U),x("stroke-linejoin","strokeLineJoin"),x("stroke-linecap","strokeLineCap"),x("stroke-miterlimit","strokeMiterLimit",U),x("visibility","visibility"),x("display","display"),g}function m(f,g){return f-(g-f)}function _(f,g,d){if(typeof f!="string")throw new TypeError("Invalid input: "+typeof f);let x={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},L=0,U=1,E=2,M=3,T=L,S=!0,C="",D="",Z=[];function w(ge,Ue,He){let _e=new SyntaxError('Unexpected character "'+ge+'" at index '+Ue+".");throw _e.partial=He,_e}function y(){C!==""&&(D===""?Z.push(Number(C)):Z.push(Number(C)*Math.pow(10,Number(D)))),C="",D=""}let $,Ee=f.length;for(let ge=0;ge<Ee;ge++){if($=f[ge],Array.isArray(g)&&g.includes(Z.length%d)&&x.FLAGS.test($)){T=U,C=$,y();continue}if(T===L){if(x.WHITESPACE.test($))continue;if(x.DIGIT.test($)||x.SIGN.test($)){T=U,C=$;continue}if(x.POINT.test($)){T=E,C=$;continue}x.COMMA.test($)&&(S&&w($,ge,Z),S=!0)}if(T===U){if(x.DIGIT.test($)){C+=$;continue}if(x.POINT.test($)){C+=$,T=E;continue}if(x.EXP.test($)){T=M;continue}x.SIGN.test($)&&C.length===1&&x.SIGN.test(C[0])&&w($,ge,Z)}if(T===E){if(x.DIGIT.test($)){C+=$;continue}if(x.EXP.test($)){T=M;continue}x.POINT.test($)&&C[C.length-1]==="."&&w($,ge,Z)}if(T===M){if(x.DIGIT.test($)){D+=$;continue}if(x.SIGN.test($)){if(D===""){D+=$;continue}D.length===1&&x.SIGN.test(D)&&w($,ge,Z)}}x.WHITESPACE.test($)?(y(),T=L,S=!1):x.COMMA.test($)?(y(),T=L,S=!0):x.SIGN.test($)?(y(),T=U,C=$):x.POINT.test($)?(y(),T=E,C=$):w($,ge,Z)}return y(),Z}let P=["mm","cm","in","pt","pc","px"],q={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function N(f){let g="px";if(typeof f=="string"||f instanceof String)for(let x=0,L=P.length;x<L;x++){let U=P[x];if(f.endsWith(U)){g=U,f=f.substring(0,f.length-U.length);break}}let d;return g==="px"&&t.defaultUnit!=="px"?d=q.in[t.defaultUnit]/t.defaultDPI:(d=q[g][t.defaultUnit],d<0&&(d=q[g].in*t.defaultDPI)),d*parseFloat(f)}function te(f){if(!(f.hasAttribute("transform")||f.nodeName==="use"&&(f.hasAttribute("x")||f.hasAttribute("y"))))return null;let g=ae(f);return z.length>0&&g.premultiply(z[z.length-1]),Q.copy(g),z.push(g),g}function ae(f){let g=new Fe;if(f.nodeName==="use"&&(f.hasAttribute("x")||f.hasAttribute("y"))){let d=N(f.getAttribute("x")||0),x=N(f.getAttribute("y")||0);g.makeTranslation(d,x)}return f.hasAttribute("transform")&&ce(f.getAttribute("transform"),g),g}function ce(f,g){let d=I,x=f.split(")");for(let L=x.length-1;L>=0;L--){let U=x[L].trim();if(U==="")continue;let E=U.indexOf("("),M=U.length;if(E>0&&E<M){let T=U.slice(L>0&&U[0]===","?1:0,E).trim(),S=_(U.slice(E+1));switch(d.identity(),T){case"translate":if(S.length>=1){let C=S[0],D=0;S.length>=2&&(D=S[1]),d.makeTranslation(C,D)}break;case"rotate":if(S.length>=1){let C=0,D=0,Z=0;C=S[0]*Math.PI/180,S.length>=3&&(D=S[1],Z=S[2]),K.makeTranslation(-D,-Z),X.makeRotation(C),ie.multiplyMatrices(X,K),K.makeTranslation(D,Z),d.multiplyMatrices(K,ie)}break;case"scale":if(S.length>=1){let C=S[0],D=C;S.length>=2&&(D=S[1]),d.makeScale(C,D)}break;case"skewX":S.length===1&&d.set(1,Math.tan(S[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":S.length===1&&d.set(1,0,0,Math.tan(S[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":S.length===6&&d.set(S[0],S[2],S[4],S[1],S[3],S[5],0,0,1);break}g.premultiply(d)}}return g}function j(f,g){function d(E){he.set(E.x,E.y,1).applyMatrix3(g),E.set(he.x,he.y)}function x(E){let M=E.xRadius,T=E.yRadius,S=Math.cos(E.aRotation),C=Math.sin(E.aRotation),D=new de(M*S,M*C,0),Z=new de(-T*C,T*S,0),w=D.applyMatrix3(g),y=Z.applyMatrix3(g),$=I.set(w.x,y.x,0,w.y,y.y,0,0,0,1),Ee=K.copy($).invert(),He=X.copy(Ee).transpose().multiply(Ee).elements,_e=V(He[0],He[1],He[4]),We=Math.sqrt(_e.rt1),it=Math.sqrt(_e.rt2);if(E.xRadius=1/We,E.yRadius=1/it,E.aRotation=Math.atan2(_e.sn,_e.cs),!((E.aEndAngle-E.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let et=K.set(We,0,0,0,it,0,0,0,1),nt=X.set(_e.cs,_e.sn,0,-_e.sn,_e.cs,0,0,0,1),Ve=et.multiply(nt).multiply($),Ht=Qt=>{let{x:_a,y:gt}=new de(Math.cos(Qt),Math.sin(Qt),0).applyMatrix3(Ve);return Math.atan2(gt,_a)};E.aStartAngle=Ht(E.aStartAngle),E.aEndAngle=Ht(E.aEndAngle),oe(g)&&(E.aClockwise=!E.aClockwise)}}function L(E){let M=A(g),T=ee(g);E.xRadius*=M,E.yRadius*=T;let S=M>Number.EPSILON?Math.atan2(g.elements[1],g.elements[0]):Math.atan2(-g.elements[3],g.elements[4]);E.aRotation+=S,oe(g)&&(E.aStartAngle*=-1,E.aEndAngle*=-1,E.aClockwise=!E.aClockwise)}let U=f.subPaths;for(let E=0,M=U.length;E<M;E++){let S=U[E].curves;for(let C=0;C<S.length;C++){let D=S[C];D.isLineCurve?(d(D.v1),d(D.v2)):D.isCubicBezierCurve?(d(D.v0),d(D.v1),d(D.v2),d(D.v3)):D.isQuadraticBezierCurve?(d(D.v0),d(D.v1),d(D.v2)):D.isEllipseCurve&&(Y.set(D.aX,D.aY),d(Y),D.aX=Y.x,D.aY=Y.y,se(g)?x(D):L(D))}}}function oe(f){let g=f.elements;return g[0]*g[4]-g[1]*g[3]<0}function se(f){let g=f.elements,d=g[0]*g[3]+g[1]*g[4];if(d===0)return!1;let x=A(f),L=ee(f);return Math.abs(d/(x*L))>Number.EPSILON}function A(f){let g=f.elements;return Math.sqrt(g[0]*g[0]+g[1]*g[1])}function ee(f){let g=f.elements;return Math.sqrt(g[3]*g[3]+g[4]*g[4])}function W(f){let g=f.elements,d=g[0]*g[4]-g[1]*g[3];return Math.sqrt(Math.abs(d))}function V(f,g,d){let x,L,U,E,M,T=f+d,S=f-d,C=Math.sqrt(S*S+4*g*g);return T>0?(x=.5*(T+C),M=1/x,L=f*M*d-g*M*g):T<0?L=.5*(T-C):(x=.5*C,L=-.5*C),S>0?U=S+C:U=S-C,Math.abs(U)>2*Math.abs(g)?(M=-2*g/U,E=1/Math.sqrt(1+M*M),U=M*E):Math.abs(g)===0?(U=1,E=0):(M=-.5*U/g,U=1/Math.sqrt(1+M*M),E=M*U),S>0&&(M=U,U=-E,E=M),{rt1:x,rt2:L,cs:U,sn:E}}let re=[],k=new Map,H=Object.create(null),z=[],I=new Fe,K=new Fe,X=new Fe,ie=new Fe,Y=new le,he=new de,Q=new Fe,ne=new DOMParser().parseFromString(e,"image/svg+xml");return R(ne),ne.querySelectorAll("style").forEach(o),r(ne.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:re,gradients:H,xml:ne.documentElement}}static createFillMaterial(e){let t=e.userData.style;if(t.fill===void 0||t.fill==="none")return null;let r=e.color,n=null,o=xn.exec(t.fill);if(o){let c=e.userData.gradients&&e.userData.gradients[o[1]];n=Gs(c,e)}let i=new or({opacity:t.fillOpacity*(t.opacity||1),transparent:!0,side:Ze,depthWrite:!1});return n!==null?i.map=n:i.color=r,i}static createStrokeMaterial(e){let t=e.userData.style;return t.stroke===void 0||t.stroke==="none"?null:(xn.test(t.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new or({color:new De().setStyle(t.stroke,fr),opacity:t.strokeOpacity*(t.opacity||1),transparent:!0,side:Ze,depthWrite:!1}))}static createShapes(e){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),e.toShapes()}static getStrokeStyle(e,t,r,n,o){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",r=r!==void 0?r:"miter",n=n!==void 0?n:"butt",o=o!==void 0?o:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:r,strokeLineCap:n,strokeMiterLimit:o}}static pointsToStroke(e,t,r,n){let o=[],i=[],c=[];if(a.pointsToStrokeWithBuffers(e,t,r,n,o,i,c)===0)return null;let h=new Ce;return h.setAttribute("position",new wt(o,3)),h.setAttribute("normal",new wt(i,3)),h.setAttribute("uv",new wt(c,2)),h}static pointsToStrokeWithBuffers(e,t,r,n,o,i,c,h){let p=new le,u=new le,l=new le,s=new le,b=new le,R=new le,F=new le,m=new le,_=new le,P=new le,q=new le,N=new le,te=new le,ae=new le,ce=new le,j=new le,oe=new le;r=r!==void 0?r:12,n=n!==void 0?n:.001,h=h!==void 0?h:0,e=E(e),(e.length===1||e.length===2&&e[0].distanceTo(e[1])<n)&&(t.strokeLineCap==="round"||t.strokeLineCap==="square")&&(e=[e[0],new le(e[0].x+n,e[0].y)]);let A=e.length;if(A<2)return 0;let ee=e[0].equals(e[A-1]),W,V=e[0],re,k=t.strokeWidth/2,H=1/(A-1),z=0,I,K,X,ie,Y=!1,he=0,Q=h*3,ne=h*2;fe(e[0],e[1],p).multiplyScalar(k),m.copy(e[0]).sub(p),_.copy(e[0]).add(p),P.copy(m),q.copy(_);for(let M=1;M<A;M++){W=e[M],M===A-1?ee?re=e[1]:re=void 0:re=e[M+1];let T=p;if(fe(V,W,T),l.copy(T).multiplyScalar(k),N.copy(W).sub(l),te.copy(W).add(l),I=z+H,K=!1,re!==void 0){fe(W,re,u),l.copy(u).multiplyScalar(k),ae.copy(W).sub(l),ce.copy(W).add(l),X=!0,l.subVectors(re,V),T.dot(l)<0&&(X=!1),M===1&&(Y=X),l.subVectors(re,W),l.normalize();let S=Math.abs(T.dot(l));if(S>Number.EPSILON){let C=k/S;l.multiplyScalar(-C),s.subVectors(W,V),b.copy(s).setLength(C).add(l),j.copy(b).negate();let D=b.length(),Z=s.length();s.divideScalar(Z),R.subVectors(re,W);let w=R.length();if(R.divideScalar(w),-s.dot(j)<Z&&R.dot(j)<w&&(K=!0),oe.copy(b).add(W),j.add(W),K){let y=X?_:m,$=(oe.x-y.x)*(j.y-y.y)-(oe.y-y.y)*(j.x-y.x);(X&&$<0||!X&&$>0)&&j.copy(y)}switch(ie=!1,K?X?(ce.copy(j),te.copy(j)):(ae.copy(j),N.copy(j)):d(),t.strokeLineJoin){case"bevel":x(X,K,I);break;case"round":L(X,K),X?g(W,N,ae,I,0):g(W,ce,te,I,1);break;default:let y=k*t.strokeMiterLimit/D;if(y<1)if(t.strokeLineJoin!=="miter-clip"){x(X,K,I);break}else L(X,K),X?(R.subVectors(oe,N).multiplyScalar(y).add(N),F.subVectors(oe,ae).multiplyScalar(y).add(ae),f(N,I,0),f(R,I,0),f(W,I,.5),f(W,I,.5),f(R,I,0),f(F,I,0),f(W,I,.5),f(F,I,0),f(ae,I,0)):(R.subVectors(oe,te).multiplyScalar(y).add(te),F.subVectors(oe,ce).multiplyScalar(y).add(ce),f(te,I,1),f(W,I,.5),f(R,I,1),f(W,I,.5),f(F,I,1),f(R,I,1),f(W,I,.5),f(ce,I,1),f(F,I,1));else K?(X?(f(_,z,1),f(m,z,0),f(oe,I,0),f(_,z,1),f(oe,I,0),f(j,I,1)):(f(_,z,1),f(m,z,0),f(oe,I,1),f(m,z,0),f(j,I,0),f(oe,I,1)),X?ae.copy(oe):ce.copy(oe)):X?(f(N,I,0),f(oe,I,0),f(W,I,.5),f(W,I,.5),f(oe,I,0),f(ae,I,0)):(f(te,I,1),f(W,I,.5),f(oe,I,1),f(W,I,.5),f(ce,I,1),f(oe,I,1)),ie=!0;break}}else d()}else d();!ee&&M===A-1&&U(e[0],P,q,X,!0,z),z=I,V=W,m.copy(ae),_.copy(ce)}if(!ee)U(W,N,te,X,!1,I);else if(K&&o){let M=oe,T=j;Y!==X&&(M=j,T=oe),X?(ie||Y)&&(T.toArray(o,0),T.toArray(o,9),ie&&M.toArray(o,3)):(ie||!Y)&&(T.toArray(o,3),T.toArray(o,9),ie&&M.toArray(o,0))}if(o){let M=[new le,new le,new le],T=h*3;for(let S=T;S<Q;S+=9)M[0].set(o[S],o[S+1]),M[1].set(o[S+3],o[S+4]),M[2].set(o[S+6],o[S+7]),Er.area(M)<0&&(o[S+3]=M[0].x,o[S+4]=M[0].y)}return he;function fe(M,T,S){return S.subVectors(T,M),S.set(-S.y,S.x).normalize()}function f(M,T,S){o&&(o[Q]=M.x,o[Q+1]=M.y,o[Q+2]=0,i&&(i[Q]=0,i[Q+1]=0,i[Q+2]=1),Q+=3,c&&(c[ne]=T,c[ne+1]=S,ne+=2)),he+=3}function g(M,T,S,C,D){p.copy(T).sub(M).normalize(),u.copy(S).sub(M).normalize();let Z=Math.PI,w=p.dot(u);Math.abs(w)<1&&(Z=Math.abs(Math.acos(w))),Z/=r,l.copy(T);for(let y=0,$=r-1;y<$;y++)s.copy(l).rotateAround(M,Z),f(l,C,D),f(s,C,D),f(M,C,.5),l.copy(s);f(l,C,D),f(S,C,D),f(M,C,.5)}function d(){f(_,z,1),f(m,z,0),f(N,I,0),f(_,z,1),f(N,I,0),f(te,I,1)}function x(M,T,S){T?M?(f(_,z,1),f(m,z,0),f(N,I,0),f(_,z,1),f(N,I,0),f(j,I,1),f(N,S,0),f(ae,S,0),f(j,S,.5)):(f(_,z,1),f(m,z,0),f(te,I,1),f(m,z,0),f(j,I,0),f(te,I,1),f(te,S,1),f(j,S,0),f(ce,S,1)):M?(f(N,S,0),f(ae,S,0),f(W,S,.5)):(f(te,S,1),f(W,S,.5),f(ce,S,1))}function L(M,T){T&&(M?(f(_,z,1),f(m,z,0),f(N,I,0),f(_,z,1),f(N,I,0),f(j,I,1),f(N,z,0),f(W,I,.5),f(j,I,1),f(W,I,.5),f(ae,z,0),f(j,I,1)):(f(_,z,1),f(m,z,0),f(te,I,1),f(m,z,0),f(j,I,0),f(te,I,1),f(te,z,1),f(j,I,0),f(W,I,.5),f(W,I,.5),f(j,I,0),f(ce,z,1)))}function U(M,T,S,C,D,Z){switch(t.strokeLineCap){case"round":D?g(M,S,T,Z,.5):g(M,T,S,Z,.5);break;case"square":if(D)p.subVectors(T,M),u.set(p.y,-p.x),l.addVectors(p,u).add(M),s.subVectors(u,p).add(M),C?(l.toArray(o,3),s.toArray(o,0),s.toArray(o,9)):(l.toArray(o,3),c[7]===1?s.toArray(o,9):l.toArray(o,9),s.toArray(o,0));else{p.subVectors(S,M),u.set(p.y,-p.x),l.addVectors(p,u).add(M),s.subVectors(u,p).add(M);let w=o.length;C?(l.toArray(o,w-3),s.toArray(o,w-6),s.toArray(o,w-12)):(s.toArray(o,w-6),l.toArray(o,w-3),s.toArray(o,w-12))}break;default:break}}function E(M){let T=!1;for(let C=1,D=M.length-1;C<D;C++)if(M[C].distanceTo(M[C+1])<n){T=!0;break}if(!T)return M;let S=[];S.push(M[0]);for(let C=1,D=M.length-1;C<D;C++)M[C].distanceTo(M[C+1])>=n&&S.push(M[C]);return S.push(M[M.length-1]),S}}},vn=/^\s*currentcolor\s*$/i,xn=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function Gs(a,e,t=256){if(!a||!Array.isArray(a.stops)||a.stops.length===0)return null;let r=e.userData.transform,n=a.gradientUnits==="objectBoundingBox",o=null;if(n&&(o=Us(e,r),o===null))return null;function i(l,s,b){b.set(l,s,1),a.gradientTransform&&b.applyMatrix3(a.gradientTransform),n&&b.set(o.minX+b.x*o.width,o.minY+b.y*o.height,1),r&&b.applyMatrix3(r)}let c=document.createElement("canvas"),h;if(a.type==="linearGradient"){c.width=t,c.height=1;let l=c.getContext("2d"),s=l.createLinearGradient(0,0,t,0);yn(s,a.stops),l.fillStyle=s,l.fillRect(0,0,t,1);let b=new de,R=new de;i(a.x1,a.y1,b),i(a.x2,a.y2,R);let F=R.x-b.x,m=R.y-b.y,_=F*F+m*m||1e-20,P=F/_,q=m/_,N=-(P*b.x+q*b.y);h=new Fe().set(P,q,N,0,0,.5,0,0,1)}else{let{cx:l,cy:s,fx:b,fy:R,r:F}=a;if(F<=0)return null;c.width=t,c.height=t;let m=c.getContext("2d"),_=l-F,P=s-F,q=2*F,N=t/q;m.setTransform(N,0,0,N,-_*N,-P*N);let te=m.createRadialGradient(b,R,0,l,s,F);yn(te,a.stops),m.fillStyle=te,m.fillRect(_,P,q,q);let ae=r?r.clone():new Fe;if(n&&ae.multiply(new Fe().set(o.width,0,o.minX,0,o.height,o.minY,0,0,1)),a.gradientTransform&&ae.multiply(a.gradientTransform),ae.determinant()===0)return null;h=new Fe().set(1/q,0,-_/q,0,1/q,-P/q,0,0,1).multiply(ae.invert())}let p=new _r(c);p.colorSpace=fr,p.flipY=!1,p.matrixAutoUpdate=!1,p.matrix=h;let u=a.spreadMethod==="reflect"?Ao:a.spreadMethod==="repeat"?ke:Le;return p.wrapS=u,p.wrapT=u,a.type!=="linearGradient"&&(p.generateMipmaps=!1,p.minFilter=ye),p}function Us(a,e){let t=e?e.clone().invert():null,r=new le,n=new Zo;for(let o of a.subPaths)for(let i of o.getPoints())r.copy(i),t&&r.applyMatrix3(t),n.expandByPoint(r);return n.isEmpty()?null:{minX:n.min.x,minY:n.min.y,width:n.max.x-n.min.x,height:n.max.y-n.min.y}}function yn(a,e){let t=new De;for(let r of e){let n=r.color;if(r.opacity<1){t.setStyle(r.color,fr);let o=/rgb\(([^)]+)\)/.exec(t.getStyle(fr));o&&(n=`rgba(${o[1]},${r.opacity})`)}a.addColorStop(Math.max(0,Math.min(1,r.offset)),n)}}var wa=16,Vs=[[2,1],[0,2],[0,1]];function at(a,e){let t=a.attributes.position,r=a.attributes.normal,n=a.index,o=n?n.count:t.count,i=new Map,c=[],h=[],p=[],u=[],l=[],s=new de,b=new de,R=new de,F=new Fe().getNormalMatrix(e),m=e.determinant()<0,_=[0,0,0],P=[0,0,0],q=new Float32Array(t.count*3),N=new Float32Array(t.count*3);for(let te=0;te<t.count;te++)s.fromBufferAttribute(t,te).applyMatrix4(e).toArray(q,te*3),b.fromBufferAttribute(r,te).applyMatrix3(F).normalize().toArray(N,te*3);for(let te=0;te<o;te+=3){for(let se=0;se<3;se++)_[se]=n?n.getX(te+se):te+se;if(s.fromArray(q,_[0]*3),b.fromArray(q,_[1]*3).sub(s),R.fromArray(q,_[2]*3).sub(s),b.cross(R),b.lengthSq()<1e-14)continue;let ae=[Math.abs(b.x),Math.abs(b.y),Math.abs(b.z)],ce=ae[1]>=ae[0]&&ae[1]>=ae[2]?1:ae[0]>=ae[2]?0:2,[j,oe]=Vs[ce];for(let se=0;se<3;se++){let A=_[se]*3+ce,ee=i.get(A);if(ee===void 0){ee=c.length/3,i.set(A,ee);let W=_[se]*3,V=N[W],re=N[W+1],k=N[W+2];c.push(q[W],q[W+1],q[W+2]),h.push(V,re,k),p.push(q[W+j]/wa,q[W+oe]/wa);let H=[0,0,0];H[j]=1;let z=H[0]*V+H[1]*re+H[2]*k;H[0]-=z*V,H[1]-=z*re,H[2]-=z*k;let I=Math.hypot(...H);I>1e-4&&(H[0]/=I,H[1]/=I,H[2]/=I);let K=[re*H[2]-k*H[1],k*H[0]-V*H[2],V*H[1]-re*H[0]];u.push(I>1e-4?H[0]:0,I>1e-4?H[1]:0,I>1e-4?H[2]:0,K[oe]<0?-1:1)}P[se]=ee}m?l.push(P[0],P[2],P[1]):l.push(P[0],P[1],P[2])}return dr(c,h,p,u,l)}function dr(a,e,t,r,n){let o=new Ce;return o.setAttribute("position",new be(new Float32Array(a),3)),o.setAttribute("normal",new be(new Float32Array(e),3)),o.setAttribute("uv",new be(new Float32Array(t),2)),o.setAttribute("tangent",new be(new Float32Array(r),4)),o.setIndex(new be(new Uint32Array(n),1)),o}function Tn(a){if(a.length===1)return a[0];let e={position:3,normal:3,uv:2,tangent:4},t=a.reduce((h,p)=>h+p.attributes.position.count,0),r=a.reduce((h,p)=>h+p.index.count,0),n={},o=new Uint32Array(r),i=0,c=0;for(let h in e)n[h]=new Float32Array(t*e[h]);for(let h of a){for(let u in e)n[u].set(h.attributes[u].array,i*e[u]);let p=h.index.array;for(let u=0;u<p.length;u++)o[c+u]=p[u]+i;i+=h.attributes.position.count,c+=p.length}return dr(n.position,n.normal,n.uv,n.tangent,o)}var Sn=a=>new de(1,0,0).cross(a);function Rn(a,{lo:e,up:t,only:r=()=>!0}){let n=a.attributes.position,o=a.attributes.normal,i=a.index,c=new de,h=Sn(t),p=[];for(let u=0;u<i.count;u+=3){let l=!0;for(let s=0;s<3&&l;s++){let b=i.getX(u+s);c.fromBufferAttribute(n,b).sub(e),l=Math.abs(c.dot(h))<.02&&o.getX(b)*h.x+o.getY(b)*h.y+o.getZ(b)*h.z>.99&&r(n.getX(b))}l&&p.push(u)}return p}function _n(a,e){let t=a.attributes.position,r=new de,n=new Map,o=new Map,i=u=>{r.fromBufferAttribute(t,u);let l=r.x,s=r.sub(e.lo).dot(e.up),b=`${l.toFixed(3)},${s.toFixed(3)}`;return n.set(b,[l,s]),b};for(let u of Rn(a,e)){let l=[0,1,2].map(s=>i(a.index.getX(u+s)));for(let s=0;s<3;s++){let b=[l[s],l[(s+1)%3]],R=`${b[1]}|${b[0]}`;o.has(R)?o.delete(R):o.set(b.join("|"),b)}}let c=new Map([...o.values()]),h=c.keys().next().value,p=[];for(let u=h;p.length<=c.size&&(p.push(n.get(u)),u=c.get(u),!(u===h||!u)););if(p.length!==c.size)throw new Error("outline of the marked face is not one loop");return ro(p.map(([u,l])=>({x:u,y:l})))<0?p.reverse():p}var to=new de(0,-7.86,6.46),Mn=new de(0,.37,12.34),bn=Mn.distanceTo(to),En=a=>ao(a,{lo:to,up:Mn.clone().sub(to).normalize(),left:-126.4,width:33.8,mid:ni.mid,contour:[[-129,0],[129,0],[129,bn],[-129,bn]]}),ro=a=>a.reduce((e,t,r)=>{let n=a[(r+1)%a.length];return e+t.x*n.y-n.x*t.y},0)/2;function ba(a,e){let t=a.length;return a.map((r,n)=>{let o=a[(n+t-1)%t],i=a[(n+1)%t],c=new le(r.x-o.x,r.y-o.y).normalize(),h=new le(i.x-r.x,i.y-r.y).normalize(),p=new le(-c.y-h.y,c.x+h.x),u=p.length();if(u<1e-6)return r.clone();p.divideScalar(u);let l=Math.min(2.5,1/Math.max(.3,p.x*-c.y+p.y*c.x));return new le(r.x+p.x*e*l,r.y+p.y*e*l)})}var wn=a=>{let e=[];for(let t of a)(!e.length||e[e.length-1].distanceTo(t)>.004)&&e.push(t);for(;e.length>3&&e[0].distanceTo(e[e.length-1])<=.004;)e.pop();return e};function ao(a,e,t=.1,r=.04){let{lo:n,up:o,left:i,width:c,mid:h,contour:p}=e,u=a.index,l=o,s=Sn(o),b=new Set(Rn(a,e)),R=[];for(let A=0;A<u.count;A+=3)b.has(A)||R.push(u.getX(A),u.getX(A+1),u.getX(A+2));let F=a.clone();F.setIndex(R);let m=c/227,_=A=>new le(i+A.x*m,h+(15-A.y)*m),P=new ya().parse(ii).paths.flatMap(A=>A.toShapes()),q={P:[],N:[],U:[],T:[],I:[]},N={P:[],N:[],U:[],T:[],I:[]},te=(A,ee,W,V)=>{let re=new de(ee.x,0,0).add(n).addScaledVector(l,ee.y).addScaledVector(s,W);return A.P.push(re.x,re.y,re.z),A.N.push(V.x,V.y,V.z),A.U.push(ee.x/12,ee.y/12),A.T.push(1,0,0,1),A.P.length/3-1},ae=(A,ee,W,V)=>{let re=[ee,...W].flat(),k=Er.triangulateShape(ee,W),H=re.map(z=>te(A,z,V,s));for(let[z,I,K]of k){let X=re[z],ie=re[I],Y=re[K];(ie.x-X.x)*(Y.y-X.y)-(ie.y-X.y)*(Y.x-X.x)>0?A.I.push(H[z],H[I],H[K]):A.I.push(H[z],H[K],H[I])}},ce=(A,ee)=>{let W=A.length;for(let V=0;V<W;V++){let re=(V+1)%W,k=new le(A[re].x-A[V].x,A[re].y-A[V].y).normalize(),H=t,z=2*r,I=Math.hypot(H,z),K=-k.y*H/I,X=k.x*H/I,ie=new de(K,0,0).addScaledVector(l,X).addScaledVector(s,z/I),Y=[te(N,A[V],0,ie),te(N,A[re],0,ie),te(N,ee[re],-t,ie),te(N,ee[V],-t,ie)];N.I.push(Y[0],Y[1],Y[2],Y[0],Y[2],Y[3])}},j=[];for(let A of P){let{shape:ee,holes:W}=A.extractPoints(24),V=wn(ee.map(_));ro(V)<0&&V.reverse();let re=W.map(I=>{let K=wn(I.map(_));return ro(K)>0&&K.reverse(),K}),k=ba(V,-r),H=ba(V,r);j.push(k),ce(k,H);let z=[];for(let I of re){let K=ba(I,-r),X=ba(I,r);ce(K,X),z.push(X),ae(q,[...K].reverse(),[],0)}ae(N,H,z,-t)}let oe=p.map(A=>new le(...A));ae(q,oe,j.map(A=>[...A].reverse()),0);let se=A=>dr(A.P,A.N,A.U,A.T,A.I);return{rest:F,face:se(q),floor:se(N)}}function In(a,e){let t=[],r=(n,o,i=0,c=0,h=0,p=0)=>t.push([at(n,new xe().makeRotationY(p).setPosition(i,c,h)),o]);{let h=new St(1200,26,700,3,2.5),p=h.attributes.position,u=h.attributes.normal,l=[],s=[];for(let b=0;b<p.count;b++){let R=p.getX(b),F=p.getY(b),m=p.getZ(b),_=Math.abs(u.getZ(b))>.7,P=Math.sign(_?u.getZ(b):u.getY(b))||1;l.push(.5+(_?P*700/2-P*(F-26/2):m)/1220,.5+R/1220),_?s.push(0,-P,0,1):s.push(0,0,1,P)}h.setAttribute("uv",new be(new Float32Array(l),2)),h.setAttribute("tangent",new be(new Float32Array(s),4)),h.index||h.setIndex([...Array(p.count).keys()]),h.translate(0,-26/2,60),t.push([h,a])}{let n=e("#dcd8cf",.28),o=-292,i=-96,c=[[0,0],[33,0],[36,1.2],[38.6,5],[40.5,14],[41,40],[41,90],[40.6,92.4],[39.4,93.4],[38.2,92.6],[37.8,90],[37.6,60],[37.2,14],[34,7],[0,6]].map(p=>new le(...p));r(new Go(c,72),n,o,0,i);let h=new Oo([[38,78],[52,79],[64,70],[67,52],[61,33],[49,22],[38,19]].map(([p,u])=>new de(p,u,0)));r(new Vo(h,40,5,14).scale(1,1,1.25),n,o,0,i,3.6),r(new Mr(37.4,37.4,.4,64),e("#1b0d06",.06),o,80,i)}{let c=(s,b,R,F,m)=>{let _=Math.cos(-.2),P=Math.sin(-.2);r(s,b,300+R*_+m*P,F,10-R*P+m*_,-.2)},h=e("#34424a",.62),p=e("#e9e3d4",.85);c(new St(148,2.2,210,2,.9),h,0,1.1,0),c(new ir(143,9.6,204),p,1,7,0),c(new St(148,2.2,210,2,.9),h,0,12.9,0),c(new St(4,11.8,210,2,1.6),h,-72,7,0),c(new St(6,14.6,211,1,.5),e("#1c2327",.8),58,7,0);let u=(s,b,R,F,m,_,P)=>r(new Mr(R,F,b-s,P).rotateX(Math.PI/2).translate(0,0,(s+b)/2),_,300+m[0],14+3.6,10+m[1],.55),l=[-28,-8];u(-70,78,3.7,3.7,l,e("#c99a2e",.4),6),u(78,94,.9,3.7,l,e("#d9b88a",.7),18),u(94,98,.2,.9,l,e("#2a2b2d",.4),12),u(-80,-70,3.8,3.8,l,e("#b9bbbd",.3,1),24),u(-90,-80,3.6,3.6,l,e("#c97f79",.8),24)}return t}function An(a,e){let t=new Map,r=new xe,n=(u,l,s,b,R)=>{l.translate(s,b,R);let F=at(l,r);t.has(u)?t.get(u).push(F):t.set(u,[F])},o=(u,l,s,b,R,F,m,_=.12)=>n(u,_?new St(R,F,m,1,Math.min(_,F*.45)):new ir(R,F,m),l,s+F/2,b),i=(u,l,s,b,R,F,m=28)=>n(u,new Mr(R,R,F,m),l,s+F/2,b),c=(u,l,s,b,R,F,m)=>{let _=new No;_.absarc(0,0,R,0,7);let P=new nr;P.absarc(0,0,F,0,7),_.holes.push(P),n(u,new Wo(_,{depth:m,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1,curveSegments:20}).rotateX(Math.PI/2),l,s+m,b)},h=(u,l,s,b=1.5)=>{c(e.steel,u,l,s,b,b*.42,.3),i(e.foam,u,l+.22,s,b*.5,.1)},p=(u,l,s,b,R)=>{let F=s/b;o(e.foam,u,2.05,l,R?2.9:s+1.6,.9,R?s+1.6:3.8,.1);for(let m=0;m<b;m++){let _=(m+.5)*F-s/2;o(m%3===1?e.dull:e.magnet,R?u:u+_,1.85,R?l+_:l,R?1.9:F-.35,.6,R?F-.35:2.8,.14)}};o(e.tray,0,2.7,223.4,284,.5,9.6,0);for(let u of[-1,1])o(e.tray,u*145.2,2.7,122,4.8,.5,196,0);for(let u of[-1,1])o(e.tray,0,2.1,223.4+u*4.5,278,.6,.5,.1),o(e.tray,u*147,2.1,122,.5,.6,190,.1);o(e.tape,0,2.5,19.6,292,.4,13.6,.1),o(e.tape2,-6,2.42,22.9,224,.1,5.2,0),o(e.tape2,31,2.38,16.6,150,.1,4.4,0);for(let u of[-1,1]){o(e.steel,u*127,1.95,223.6,20,.4,5.8,.16),o(e.steel,u*118.6,2.2,223.6,4,.4,3.4,.1),h(u*130.5,1.72,223.6,1.6),c(e.dull,u*123,1.85,223.6,1.25,.7,.2),o(e.dull,u*140.6,2,223.4,5.4,.5,5.2,.15),h(u*140.6,1.8,223.4,1.1),p(u*78,223.4,38,5),p(u*106,223.6,7,1),o(e.foam,u*99,2.1,223.4,3.4,.5,6.6,.1),o(e.dull,u*54.6,2.1,221.7,4.2,.5,2.4,.1),i(e.dull,u*47,2,223.4,3.2,.6),c(e.magnet,u*47,1.85,223.4,3.1,1.9,.25),i(e.foam,u*47,1.95,223.4,1.1,.1);for(let[l,s,b]of[[205,11,2],[174,15,3],[141,10,2],[103,15,3],[70,10,2],[38,9,2]])p(u*145.4,l,s,b,!0);for(let l of[190,157,122,86,54])o(e.foam,u*145.4,2.05,l,3,.6,13+a()*5,.1),o(e.dull,u*145.5,1.95,l+9.6,2.6,.4,2,.1);o(e.steel,u*131,1.95,19.4,24,.45,7.4,.18),o(e.steel,u*120.5,2.15,22,9,.4,3,.12),h(u*134,1.7,19.4,1.9),c(e.dull,u*126,1.85,18.6,1.3,.7,.2),o(e.dull,u*143,2,19.4,4.6,.5,6,.15),o(e.pcb,u*108,2.1,19.6,9,.4,8.6,.08);for(let l=0;l<9;l++)o([e.chip,e.gold,e.steel][a()*3|0],u*108+(a()-.5)*7,1.9,19.6+(a()-.5)*6.6,.6+a()*1.6,.25,.5+a()*1.1,.05)}o(e.pcb,0,2.15,223.2,84,.35,7,.08),o(e.steel,30.5,1.8,223.3,9,.4,5,.16),o(e.chip,-31.5,1.85,223.4,4.6,.35,4.2,.08),o(e.chip,20,1.9,224.4,2.6,.3,2.6,.08),o(e.magnet,-12,1.95,226.3,14,.25,.7,.05),o(e.ribbon,48,2.3,221,22,.12,2.2,0),o(e.ribbon,58,2.35,219.4,2.6,.12,4,0);for(let u of[-1,1])h(u*40,1.85,221.2,.9),c(e.gold,u*37.7,1.95,223.28,1.3,.75,.15);for(let u=0;u<110;u++){let l=(a()-.5)*80,s=220.4+a()*5.6;if(Math.abs(l)<4.6||Math.abs(l-30.5)<5.2||Math.abs(l+31.5)<3||Math.abs(l)>5&&Math.abs(l)<17.4&&s>220.6)continue;let b=a()<.16,R=b?1.4+a()*1.6:.35+a()*.5;o([e.chip,e.tan,e.tan,e.steel,e.chip,e.gold][a()*6|0],l,b?1.8:1.98,s,R,b?.4:.22,b?1.1+a():R*(a()<.5?.55:1.7),.04)}for(let u=0;u<4;u++)for(let l=0;l<84;l++)l%21>1&&o(e.pad,(l-41.5)*2.35,2.33,16.4+u*1.95,.8,.06,.5,0);return o(e.back,0,3.4,118,293,.6,206,0),o(e.back,0,3.45,122,281,.5,212,0),t}function Dt(a){let e=a>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function kn(a,e,t){let r=new Float32Array(e*e),n=2*t+1;for(let c=0;c<3;c++)for(let[h,p]of[[1,e],[e,1]]){for(let u=0;u<e;u++){let l=0;for(let s=-t;s<=t;s++)l+=a[u*p+(s+e)%e*h];for(let s=0;s<e;s++)r[u*p+s*h]=l/n,l+=a[u*p+(s+t+1)%e*h]-a[u*p+(s-t+e)%e*h]}a.set(r)}let o=0,i=0;for(let c of a)o+=c;o/=a.length;for(let c of a)i+=(c-o)**2;i=Math.sqrt(i/a.length)||1;for(let c=0;c<a.length;c++)a[c]=(a[c]-o)/i;return a}var Ta=(a,e,t)=>{let r=new Float32Array(a*a);for(let n=0;n<r.length;n++)r[n]=t()-.5;return kn(r,a,e)};function Cn(a,e){let t=new Re(a,e,e,me,xt);return t.wrapS=t.wrapT=ke,t.magFilter=t.minFilter=ye,t.needsUpdate=!0,t}function Pn(a,e,t){let r=new Uint8Array(e*e*4),n=e/t/2;for(let o=0;o<e;o++)for(let i=0;i<e;i++){let c=(a[o*e+(i+1)%e]-a[o*e+(i+e-1)%e])*n,h=(a[(o+1)%e*e+i]-a[(o+e-1)%e*e+i])*n,p=1/Math.hypot(c,h,1),u=(o*e+i)*4;r[u]=(-c*p*.5+.5)*255,r[u+1]=(-h*p*.5+.5)*255,r[u+2]=(p*.5+.5)*255,r[u+3]=255}return Cn(r,e)}function Dn(a,e){let t=Ta(a,1,Dt(3)),r=Ta(a,2,Dt(5)),n=Ta(a,24,Dt(9)),o=new Float32Array(a*a),i=new Uint8Array(a*a*4);for(let c=0;c<o.length;c++){o[c]=(t[c]*.7+r[c]*.9)*45e-5;let h=Math.max(0,Math.min(255,205+t[c]*12+r[c]*10+n[c]*1.5));i[c*4]=i[c*4+1]=i[c*4+2]=h,i[c*4+3]=255}return{normal:Pn(o,a,e),rough:Cn(i,a)}}function Hn(a,e){let t=Dt(11),r=62,n=a/r,o=[],i=[],c=[],h=new Float32Array(a*a);for(let l=0;l<r*r;l++)o.push(t()),i.push(t()),c.push(.35+t()*.65);for(let l=0;l<a;l++)for(let s=0;s<a;s++){let b=s/n,R=l/n,F=b|0,m=R|0,_=0;for(let P=-1;P<2;P++)for(let q=-1;q<2;q++){let N=(m+P+r)%r*r+(F+q+r)%r,te=Math.hypot(F+q+o[N]-b,m+P+i[N]-R);_=Math.max(_,c[N]*Math.max(0,1-te*te/1.1))}h[l*a+s]=_}let p=Ta(a,3,Dt(17)),u=kn(h.slice(),a,1);for(let l=0;l<h.length;l++)h[l]=u[l]*.0085+p[l]*.0022;return Pn(h,a,e)}var Fn=null,qs=()=>Fn??(Fn=(async()=>{try{let a=document.createElement("canvas");a.width=1,a.height=2;let e=a.getContext("2d",{willReadFrequently:!0});e.fillStyle="#f00",e.fillRect(0,0,1,1);let t=await createImageBitmap(await new Promise(r=>a.toBlob(r)),{imageOrientation:"flipY",colorSpaceConversion:"none"});return e.clearRect(0,0,1,2),e.drawImage(t,0,0),e.getImageData(0,1,1,1).data[0]>200}catch{return!1}})());async function mr(a,e){let t=new Blob([await Cr(a)],{type:"image/jpeg"}),r;if(await qs())r=new La(await createImageBitmap(t,{imageOrientation:"flipY",colorSpaceConversion:"none"})),r.flipY=!1;else{let n=new Image,o=URL.createObjectURL(t);n.src=o,await n.decode(),URL.revokeObjectURL(o),r=new La(n),r.flipY=!0}return e&&(r.colorSpace=Ut),r.wrapS=r.wrapT=ke,r.generateMipmaps=!1,r.minFilter=ye,r.needsUpdate=!0,r}function Bn(a,{slot:e,mat:t,grain:r,canvasTex:n,put:o,rect:i,size:c,peb:h,solid:p,convert:u,paint:l}){let{P:s,sheets:b,groups:R}=a,F=new xe,m=Rt.graphite.color,_=A=>A.group.visible,[P,q,N]=b;for(let A of["cover","deck","bottom"])t(A,{metalness:1,...r(1)});t("pad",{metalness:1,...r(.5)});for(let A of["bezel","relief","key","numkey","macrokey","modA","modB","cap"])t(A,r(.35,!1));for(let A=1;A<7;A++)t(`card${A}`,r(.4,!1));t("capFace",{normalMap:h}),t("capFloor"),t("logo",{roughness:.1}),t("brk",{roughness:.8}),t("ring",{color:"#c4c6c8",roughness:.4}),t("screen",{color:"#1e1f20",roughness:.42,specularIntensity:.5}),t("lit",{color:"#f4e7c0",roughness:.4}),t("glass",{color:"#ffffff",roughness:.04,transmission:1,ior:1.45,thickness:.3});for(let A of["under","underN","underM"])t(A,{roughness:.6});let te={lid_cover:"cover",lid_logo:"logo",lid_bezel:"bezel",lid_switch_mic:"bezel",lid_switch_cam:"bezel",lid_switch_mic_mark:"relief",lid_switch_cam_mark:"relief",lid_brk_mic:"brk",lid_brk_cam:"brk",tp_plate:"deck",tp_space_a:"deck",tp_space_b:"deck",one_plate:"deck",tp_pad:"pad",one_pad:"pad",base_power_rim:"ring",mod_a:"modA",mod_b:"modB",shell_cap:"cap",gpu_top:"cap"};for(let A of["base_bottom","base_release_l","base_release_r","base_latch_l","base_latch_r","shell_grille","gpu_grille"])te[A]="bottom";let ae={key:"key",num:"numkey",macro:"macrokey"},ce=A=>{let[ee,W,V]=A.name.split("_");return te[A.name]||V!==void 0&&W!=="frame"&&ae[ee]||(ee==="card"?`card${W}`:A.name==="led_cover"?"glass":A.material===a.litM?"lit":null)};{let A=(R.shell.visible?s.shell_cap:s.gpu_top).geometry,ee={lo:new de(0,Mt.y,Mt.z),up:new de(0,...Mt.up),left:Mt.left,width:Mt.width,mid:Mt.mid,only:V=>V<-141},W=ao(A,{...ee,contour:_n(A,ee)});o("base",e.cap,at(W.rest,F)),o("base",e.capFace,W.face),o("base",e.capFloor,W.floor)}{let A=new xe,ee=.9;a.inner.updateMatrixWorld(!0);let W=a.lidIn.matrixWorld.clone().invert();a.inner.traverse(V=>{V.isMesh&&(A.multiplyMatrices(W,V.matrixWorld).premultiply(F.clone().makeTranslation(0,ee,0)),o("lid",u(V.material),at(V.geometry,A)))}),o("lid",u(p),at(new ir(345,.8,248),new xe().makeTranslation(0,3.4,143)))}let j=[];function oe(A,ee){let W=A.draw.legends,{f:V}=A,re=V.x1-V.x0,k=A.legends.geometry,H=A.group.position.x,z=k.attributes.uv,I=k.attributes.position,K=k.attributes.normal,X=ee===1?1:.56;for(let ie=0;ie<ee;ie++){let Y=ie*(1-X),he=T=>{let S=document.createElement("canvas");return S.width=Math.round(W.width*X),S.height=W.height,S.getContext("2d").drawImage(T,-Y*W.width,0),n(S)},Q=`legend${j.length}`;t(Q,{map:he(W),transparent:!0,roughness:.6});let ne=e[Q].map;j.push({m:e[Q],b:A,white:ne,get color(){return this.c??(this.c=he(Fr(W)))}});let fe=[],f=[],g=[],d=[],x=[],L=new Map,U=Y+X;for(let T of A.keys)T.half=ee===1||(T.x0+T.x1)/2<(V.x0+V.x1)/2?0:1;let E=A.keys.find(T=>T.x1-T.x0>60),M=T=>A.keys.find(S=>S.x0-.01<=I.getX(T)&&S.x1+.01>=I.getX(T)&&S.z0-.01<=I.getZ(T)&&S.z1+.01>=I.getZ(T));for(let T=0;T<k.index.count;T+=3){let S=[0,1,2].map(D=>k.index.getX(T+D)),C=M(S[0]);if(!(!C||C===E||C.half!==ie))for(let D of S)L.has(D)||(L.set(D,L.size),fe.push(I.getX(D)+H,I.getY(D)+.012,I.getZ(D)),f.push(K.getX(D),K.getY(D),K.getZ(D)),g.push((z.getX(D)-Y)/X,z.getY(D)),d.push(1,0,0,1)),x.push(L.get(D))}if(o("base",e[Q],js(fe,f,g,d,x)),E&&E.half===ie){let T=E.x0+2,S=E.x0+16,C=E.z0+1.5,D=E.z1-1.5,Z=$=>(($-V.x0)/re-Y)/X,w=$=>1-($-V.z0)/(V.z1-V.z0),y=E.mesh.geometry.boundingBox.max.y;Z(S)<U&&o("base",e[Q],i(T+H,S+H,C,D,y+.02,[[Z(T),w(C)],[Z(S),w(C)],[Z(S),w(D)],[Z(T),w(D)]],1))}}}P.legends&&oe(P,2),_(q)&&oe(q,1);let se=[];for(let[A,ee]of[[P,"under"],[q,"underN"],[N,"underM"]])if(_(A)){let{f:W}=A,V=A.group.position.x,re={},k=(H,z)=>re[H]??(re[H]=n(z()));o("base",e[ee],i(W.x0+V+4,W.x1+V-4,W.z0+4,W.z1-4,-1.25,[[4,4],[-4,4],[-4,-4],[4,-4]].map(([H,z])=>[(H<0?1:0)+H/(W.x1-W.x0),(z<0?0:1)-z/(W.z1-W.z0)]),1)),se.push({o:e[ee],b:A,switches:()=>k("s",A.draw.switches),glow:H=>k(H?"gr":"g",()=>{let z=kr(A.keys,Math.min(c,2048),!0);return H?Fr(z):z}),gaps:H=>k(H?"pr":"p",()=>{let z=oi(A.keys,1024);return H?Fr(z):z})})}return{slotOf:ce,paint(A){let ee=ei[A.bezel],W=_t[A.keyboard],V=Rt.silver,re=A.backlight;l(e.bezel,ee,{}),l(e.relief,ee,{}),ee.clear||e.relief.color.multiplyScalar(A.bezel==="black"?1.5:.85),e.brk.color.set(ee.clear?"#2a2c2e":"#121314"),l(e.cover,V,{}),l(e.deck,V,{}),l(e.pad,V,{}),e.pad.roughness=.37,e.pad.color.multiplyScalar(.93),l(e.bottom,V,{}),e.bottom.roughness=.48,e.bottom.color.multiplyScalar(.96);for(let k of["cap","capFace","capFloor"])l(e[k],{color:"#242527"},{solid:k==="capFloor"?.34:.54});e.capFace.normalScale.setScalar(.8),e.logo.color.set("#08090a"),e.logo.specularIntensity=.6,A.cards.forEach((k,H)=>l(e[`card${H+1}`],Ir[k],{trans:.88,dist:2.8})),A.modules.forEach((k,H)=>l(e[H?"modB":"modA"],Ar[k].led?Ar.black:Ar[k],{}));for(let[k,H]of[["key",W],["numkey",_t.black],["macrokey",_t.clear]])l(e[k],H,{solid:.48,glass:!0,dist:14,rough:.16,trans:.97}),H.clear||e[k].color.set("#141516");for(let k of j){let H=k.b===P?W:_t.black,z=!!H.rgb;k.m.opacity=H.legends?1:0,k.m.color.set("#eceded"),k.m.emissive.set(z?"#ffffff":"#e4ecff"),k.m.emissiveMap=z&&re?k.color:null,k.m.emissiveIntensity=re?z?.5:.12:0}for(let k of se){let H=k.b===P?W:k.b===q?_t.black:_t.clear,z=!!H.rgb;k.o.map=H.clear?k.switches():null,k.o.color.set(H.clear?"#d8d8d6":"#0a0a0b"),k.o.emissive.set(z?"#ffffff":"#dfe8ff"),k.o.emissiveMap=re?H.clear?k.glow(z):k.gaps(z):null,k.o.emissiveIntensity=re?H.clear?.5:.16:0}e.lit.emissive.set("#f3f5ff"),e.lit.emissiveIntensity=re?1.6:0}}}var js=(a,e,t,r,n)=>{let o=new Ce;for(let[i,c,h]of[["position",a,3],["normal",e,3],["uv",t,2],["tangent",r,4]])o.setAttribute(i,new be(new Float32Array(c),h));return o.setIndex(new be(new Uint32Array(n),1)),o};var Sa=8;function Ln(a,e,t,r){let n=a.getContext(),o=e._generator.geometry,i=e._generator.bvh,{position:c,normal:h,tangent:p}=o.attributes,u=o.index.array,l=i._indirectBuffer,s=i._roots[0],b=new Float32Array(s),R=new Uint32Array(s),F=new Uint16Array(s),m=s.byteLength/32,_=[...e._generator.staticGeometryGenerator._getMeshes()],P=new Map,q=0;for(let H of _)P.set(H,q),q+=H.geometry.attributes.position.count;let N=r.map(H=>{let z=H.map(Y=>({m:Y,o:P.get(Y),n:Y.geometry.attributes.position.count})),I=Math.min(...z.map(Y=>Y.o)),K=Math.max(...z.map(Y=>Y.o+Y.n));if(K-I!==z.reduce((Y,he)=>Y+he.n,0))throw new Error("mesh ranges are not contiguous");let X=new Uint8Array(m),ie=[];for(let Y=m-1;Y>=0;Y--){let he=Y*Sa;if(F[he*2+15]===65535)for(let Q=R[he+6],ne=Q+F[he*2+14];Q<ne;Q++){let fe=u[l[Q]*3];fe>=I&&fe<K&&(X[Y]=1)}else(X[Y+1]||X[Y+R[he+6]])&&(X[Y]=1);X[Y]&&ie.push(Y)}return{parts:z,lo:I,hi:K,list:Uint32Array.from(ie)}}),te=new Fe,ae=c.array,ce=h.array,j=p.array;function oe({parts:H}){for(let{m:z,o:I,n:K}of H){let X=z.geometry.attributes,ie=X.position.array,Y=X.normal.array,he=X.tangent.array,Q=z.matrixWorld.elements,ne=te.getNormalMatrix(z.matrixWorld).elements;for(let fe=0;fe<K;fe++){let f=fe*3,g=(I+fe)*3,d=ie[f],x=ie[f+1],L=ie[f+2],U=1/(Q[3]*d+Q[7]*x+Q[11]*L+Q[15]);ae[g]=(Q[0]*d+Q[4]*x+Q[8]*L+Q[12])*U,ae[g+1]=(Q[1]*d+Q[5]*x+Q[9]*L+Q[13])*U,ae[g+2]=(Q[2]*d+Q[6]*x+Q[10]*L+Q[14])*U,d=Y[f],x=Y[f+1],L=Y[f+2];let E=ne[0]*d+ne[3]*x+ne[6]*L,M=ne[1]*d+ne[4]*x+ne[7]*L,T=ne[2]*d+ne[5]*x+ne[8]*L,S=1/(Math.sqrt(E*E+M*M+T*T)||1);ce[g]=E*S,ce[g+1]=M*S,ce[g+2]=T*S;let C=fe*4,D=(I+fe)*4;d=he[C],x=he[C+1],L=he[C+2],E=Q[0]*d+Q[4]*x+Q[8]*L,M=Q[1]*d+Q[5]*x+Q[9]*L,T=Q[2]*d+Q[6]*x+Q[10]*L,S=1/(Math.sqrt(E*E+M*M+T*T)||1),j[D]=E*S,j[D+1]=M*S,j[D+2]=T*S}}}let se=t.bvh.bvhBounds.image,A=t.bvh.position.image,ee=t.attributesArray.image;function W(H,z){let I=se.data,K=se.width;for(let X=0;X<H.length;X++){let ie=H[X],Y=ie*Sa,he=1/0,Q=1/0,ne=1/0,fe=-1/0,f=-1/0,g=-1/0;if(F[Y*2+15]===65535)for(let x=R[Y+6],L=x+F[Y*2+14];x<L;x++)for(let U=0;U<3;U++){let E=u[l[x]*3+U]*3,M=ae[E],T=ae[E+1],S=ae[E+2];M<he&&(he=M),M>fe&&(fe=M),T<Q&&(Q=T),T>f&&(f=T),S<ne&&(ne=S),S>g&&(g=S)}else{let x=Y+Sa,L=Y+R[Y+6]*Sa;he=Math.min(b[x],b[L]),Q=Math.min(b[x+1],b[L+1]),ne=Math.min(b[x+2],b[L+2]),fe=Math.max(b[x+3],b[L+3]),f=Math.max(b[x+4],b[L+4]),g=Math.max(b[x+5],b[L+5])}b[Y]=he,b[Y+1]=Q,b[Y+2]=ne,b[Y+3]=fe,b[Y+4]=f,b[Y+5]=g;let d=ie*8;I[d]=he,I[d+1]=Q,I[d+2]=ne,I[d+4]=fe,I[d+5]=f,I[d+6]=g,z[ie*2/K|0]=1}}function V(H,z,I,K=-1){let X=a.properties.get(H).__webglTexture,{width:ie,height:Y,data:he}=H.image,Q=K<0?n.TEXTURE_2D:n.TEXTURE_2D_ARRAY;if(!X){H.needsUpdate=!0;return}a.state.bindTexture(Q,X,n.TEXTURE0);let ne=((K<0?0:K*Y)+z)*ie*4;K<0?n.texSubImage2D(Q,0,0,z,ie,I-z,n.RGBA,n.FLOAT,he,ne):n.texSubImage3D(Q,0,0,z,K,ie,I-z,1,n.RGBA,n.FLOAT,he,ne)}function re(H){let z=new Uint8Array(se.height),I=a.state.pixelStorei?a.state:n;for(let[K,X]of[[n.UNPACK_FLIP_Y_WEBGL,!1],[n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1],[n.UNPACK_ALIGNMENT,4],[n.UNPACK_ROW_LENGTH,0],[n.UNPACK_SKIP_ROWS,0],[n.UNPACK_SKIP_PIXELS,0]])I.pixelStorei(K,X);for(let K of H.map(X=>N[X])){oe(K);let{lo:X,hi:ie}=K,Y=ee.data,he=ee.width*ee.height*4,Q=A.data;for(let ne=X;ne<ie;ne++){let fe=ne*3,f=ne*4;Q[f]=ae[fe],Q[f+1]=ae[fe+1],Q[f+2]=ae[fe+2],Y[f]=ce[fe],Y[f+1]=ce[fe+1],Y[f+2]=ce[fe+2],Y[he+f]=j[f],Y[he+f+1]=j[f+1],Y[he+f+2]=j[f+2]}V(t.bvh.position,Math.floor(X/A.width),Math.ceil(ie/A.width));for(let ne of[0,1])V(t.attributesArray,Math.floor(X/ee.width),Math.ceil(ie/ee.width),ne)}for(let K of H)W(N[K].list,z);if(H.length>1)for(let K of H)W(N[K].list,z);for(let K=0;K<z.length;K++)if(z[K]){let X=K+1;for(;X<z.length&&(z[X]||z[X+1]||z[X+2]);)X++;V(t.bvh.bvhBounds,K,Math.min(X,z.length)),K=X}}function k(){let H=new de,z=new Fe,I=0,K=(Q,ne,fe)=>{I=Math.max(I,Math.abs(Q[ne]-Math.fround(fe.x)),Math.abs(Q[ne+1]-Math.fround(fe.y)),Math.abs(Q[ne+2]-Math.fround(fe.z)))};for(let Q of _){let ne=P.get(Q),fe=Q.geometry.attributes;z.getNormalMatrix(Q.matrixWorld);for(let f=0;f<fe.position.count;f++)K(ae,(ne+f)*3,H.fromBufferAttribute(fe.position,f).applyMatrix4(Q.matrixWorld)),K(ce,(ne+f)*3,H.fromBufferAttribute(fe.normal,f).applyNormalMatrix(z)),K(j,(ne+f)*4,H.fromBufferAttribute(fe.tangent,f).transformDirection(Q.matrixWorld))}let X=b.slice();i.refit();let ie=0,Y=0,he=0;for(let Q=0;Q<m;Q++)for(let ne=0;ne<6;ne++){let fe=X[Q*8+ne],f=b[Q*8+ne];ie=Math.max(ie,Math.abs(fe-f)),(ne<3?fe>f:fe<f)&&Y++,se.data[Q*8+ne+(ne>2?1:0)]!==fe&&he++}return b.set(X),{worst:I,slack:ie,outside:Y,tex:he}}return{apply:re,check:k}}var zn="out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",pr=(a,e,t={})=>new qe({glslVersion:Rr,uniforms:a,vertexShader:zn,fragmentShader:e,depthTest:!1,depthWrite:!1,blending:Ge,toneMapped:!1,...t}),ue=a=>({value:a}),On=.9,Nn=()=>pr({map:ue(null),exposure:ue(On)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D map;uniform float exposure;
void main(){vec3 c=texture(map,vUv).rgb;c=mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));
float p=max(c.r,max(c.g,c.b));if(p>.76){float n=min(p,.94),k=.0576/(1.-n)-.24+.76;c*=k/max(p,1e-4);}
float x=min(c.r,min(c.g,c.b)),off=x>=.04?.04:sqrt(max(x,0.)/6.25)-x;o=vec4((c+off)/exposure,1.);}`);var Wn=()=>new qe({glslVersion:Rr,side:Ze,toneMapped:!1,blending:Ge,uniforms:{color:ue(new De),emissive:ue(new De),map:ue(null),emissiveMap:ue(null),flags:ue(new de),cap:ue(32),id:ue(1)},vertexShader:"out vec2 vU;out vec3 vN;out float vD;void main(){vU=uv;vN=mat3(modelMatrix)*normal;vec4 p=modelViewMatrix*vec4(position,1.);vD=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:`precision highp float;layout(location=0) out vec4 a;layout(location=1) out vec4 b;layout(location=2) out vec4 c_;in vec2 vU;in vec3 vN;in float vD;uniform vec3 color,emissive,flags;uniform float cap,id;uniform sampler2D map,emissiveMap;
void main(){vec4 c=vec4(color,1.);if(flags.x>.5)c*=texture(map,vU);if(flags.z<.999&&c.a*flags.z<.5)discard;vec3 e=emissive;if(flags.y>.5)e*=texture(emissiveMap,vU).rgb;a=vec4(c.rgb+.05,cap);b=vec4(normalize(vN)*(gl_FrontFacing?1.:-1.),vD);c_=vec4(e,id);}`}),Gn=()=>new qe({glslVersion:Rr,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Ge,uniforms:{map:ue(null),inv:ue(new xe),cam:ue(new xe),rot:ue(new Fe)},vertexShader:zn,fragmentShader:`precision highp float;layout(location=0) out vec4 a;layout(location=1) out vec4 b;layout(location=2) out vec4 c;in vec2 vUv;uniform sampler2D map;uniform mat4 inv,cam;uniform mat3 rot;
void main(){vec4 p=inv*vec4(vUv*2.-1.,1.,1.);vec3 d=normalize(rot*mat3(cam)*(p.xyz/p.w));vec2 q=vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);a=vec4(0.);b=vec4(0.,0.,0.,1e5);c=vec4(textureLod(map,q,0.).rgb,0.);}`}),Un=`vec3 sharp(sampler2D t,vec2 uv,vec2 sz){vec2 p=uv*sz,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,o=w2/w12;vec2 a=(c-1.)/sz,b=(c+o)/sz,d=(c+2.)/sz;
vec3 s=textureLod(t,vec2(b.x,a.y),0.).rgb*w12.x*w0.y+textureLod(t,vec2(a.x,b.y),0.).rgb*w0.x*w12.y+textureLod(t,b,0.).rgb*w12.x*w12.y+textureLod(t,vec2(d.x,b.y),0.).rgb*w3.x*w12.y+textureLod(t,vec2(b.x,d.y),0.).rgb*w12.x*w3.y;return s/(w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y);}`,ot=()=>ue(new xe),Vn=()=>pr({low:ue(null),la:ue(null),lb:ue(null),lc:ue(null),ga:ue(null),gb:ue(null),gc:ue(null),pb:ue(null),pc:ue(null),hl:ue(null),invP:ot(),cam:ot(),vp:ot(),pvp:ot(),lvp:ot(),motion:ue([0,1,2].map(()=>new xe)),rest:ue(0),fresh:ue(1),gloss:ue(99)},`precision highp float;out vec4 oL;in vec2 vUv;
uniform sampler2D low,la,lb,lc,ga,gb,gc,pb,pc,hl;uniform mat4 invP,cam,vp,pvp,lvp,motion[3];uniform float rest,fresh,gloss;
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec2 uvOf(vec4 p){return p.xy/p.w*.5+.5;}
${Un}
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
else if(n>0.)oL=vec4(h,n);else if(aw>0.)oL=vec4(min(any_/aw,vec3(4.)),.03);else oL=vec4(vec3(.5),.01);}`),qn=`float share(float still,float hist){if(still<.5)return 0.;float k=2.2*hist*(1.-smoothstep(30.,80.,still));return still/(still+k);}
float held(sampler2D t,ivec2 p){float m=0.;ivec2 S=textureSize(t,0)-1;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)m=max(m,texelFetch(t,clamp(p+ivec2(x,y),ivec2(0),S),0).a);return m;}`,jn=()=>pr({hl:ue(null),ga:ue(null),gb:ue(null),gc:ue(null),hc:ue(null),invP:ot(),cam:ot(),vp:ot(),pvp:ot(),motion:ue(null),rest:ue(0),fresh:ue(1),keep:ue(.12)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D hl,ga,gb,gc,hc;uniform mat4 invP,cam,vp,pvp,motion[3];uniform float rest,fresh,keep;
vec2 uvOf(vec4 p){return p.xy/p.w*.5+.5;}
vec3 soft(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));}vec3 hard(vec3 c){return c/max(1.-max(c.r,max(c.g,c.b)),.02);}
${Un}
void main(){ivec2 px=ivec2(gl_FragCoord.xy),S=textureSize(ga,0);vec3 now=vec3(0.),lo=vec3(9.),hi=vec3(-9.);float sure=0.,best=1e9;ivec2 near=px;
for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ivec2 t=clamp(px+ivec2(x,y),ivec2(0),S-1);vec4 l=texelFetch(hl,t,0),e=texelFetch(gc,t,0);float d=texelFetch(gb,t,0).w;if(d<best){best=d;near=t;}bool ok=e.a<.5||l.a>.02;vec3 c=soft(l.rgb*texelFetch(ga,t,0).rgb+e.rgb);if(x==0&&y==0){now=c;sure=e.a<.5?1.:clamp(l.a,.02,1.);}if(ok){lo=min(lo,c);hi=max(hi,c);}}
if(hi.r<lo.r){lo=hi=now;}
vec2 at=(vec2(near)+.5)/vec2(S);vec4 v=invP*vec4(at*2.-1.,0.,1.);v.xyz*=-best/v.z;vec4 W=cam*vec4(v.xyz,1.);int g=int(texelFetch(gc,near,0).a+.5)/128;vec4 q=pvp*(best>9e4?W:motion[g]*W);vec2 huv=vUv+uvOf(q)-uvOf(vp*W);
if(fresh>.5||q.w<=0.||any(lessThan(huv,vec2(0.)))||any(greaterThan(huv,vec2(1.)))){o=vec4(hard(now),1.);return;}
vec3 h=rest>.5?soft(texelFetch(hc,px,0).rgb):clamp(soft(max(sharp(hc,huv,vec2(S)),0.)),lo,hi);float speed=length((huv-vUv)*vec2(S));o=vec4(hard(mix(h,now,max(keep,.24*smoothstep(6.,40.,speed))*sure)),1.); /* fast movement: rely on the light history, or grain is drawn out into streaks */}`),$n=()=>pr({still:ue(null),hl:ue(null),hc:ue(null),ga:ue(null),gc:ue(null),count:ue(0)},`precision highp float;in vec2 vUv;layout(location=0) out vec4 o;layout(location=1) out vec4 oc;uniform sampler2D still,hl,hc,ga,gc;uniform float count;${qn}
void main(){ivec2 p=ivec2(gl_FragCoord.xy),S=textureSize(hl,0)-1;vec4 h=texelFetch(hl,p,0),e=texelFetch(gc,p,0);vec3 s=textureLod(still,vUv,0.).rgb;oc=vec4(mix(texelFetch(hc,p,0).rgb,s,share(count,held(hl,p))),1.);o=h;if(h.a<=0.)return;
for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)if(abs(texelFetch(gc,clamp(p+ivec2(x,y),ivec2(0),S),0).a-e.a)>.5)return;
o=vec4(mix(h.rgb,min(max(s-e.rgb,0.)/texelFetch(ga,p,0).rgb,vec3(40.)),share(count,h.a)),min(32.,h.a+count));}`),Yn=()=>pr({hl:ue(null),hc:ue(null),still:ue(null),count:ue(0),exposure:ue(On)},`precision highp float;in vec2 vUv;out vec4 o;uniform sampler2D hl,hc,still;uniform float count,exposure;${qn}
vec3 neutral(vec3 c){float x=min(c.r,min(c.g,c.b)),off=x<.08?x-6.25*x*x:.04;c-=off;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float n=1.-.0576/(p+.24-.76);c*=n/p;return mix(vec3(n),c,1./(.15*(p-n)+1.));}
void main(){ivec2 S=textureSize(hc,0),p=clamp(ivec2(vUv*vec2(S)),ivec2(0),S-1);vec3 c=texelFetch(hc,p,0).rgb;if(count>.5)c=mix(c,textureLod(still,vUv,0.).rgb,share(count,held(hl,p)));c=max(neutral(c*exposure),0.);o=vec4(mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)),1.);}`);var Ys=50*Math.PI/180,Xs=a=>a&&1.25*a**.4,Ra=a=>new Promise(e=>setTimeout(e,a));async function oh(a,e){let{renderer:t,camera:r,base:n,lidIn:o,P:i,keys:c,f:h}=a,p=a.id==="16",u=t.getContext();if(!t.capabilities.isWebGL2||!u.getExtension("EXT_color_buffer_float")||!u.getExtension("OES_texture_float_linear"))throw new Error("float targets missing");let l=Math.min(innerWidth,innerHeight)<600,s=l?1024:2048,b=new ze(null),R=(v,B)=>{let O=t.getRenderTarget(),G=t.autoClear;t.autoClear=!1,t.setRenderTarget(B),b.material=v,b.render(t),t.setRenderTarget(O),t.autoClear=G},F=(v,B,O={})=>new Ye(v,B,{type:Ie,minFilter:ye,magFilter:ye,depthBuffer:!1,...O}),m=!1;t.debug.onShaderError=(v,B,O,G)=>{m=!0,console.warn("Realistic shader:",(v.getProgramInfoLog(B)||v.getShaderInfoLog(G)||v.getShaderInfoLog(O)||"").slice(0,400))};let _={},P=v=>_[v]??(_[v]=(async()=>{let[B,O]=await Promise.all([Cr(`desk/${v}.hdr`).then(Ks),mr(`desk/${v}.jpg`)]),G=F(O.image.width,O.image.height,{wrapS:ke}),J=Nn();return J.uniforms.map.value=O,R(J,G),J.dispose(),O.image.close?.(),O.dispose(),G.texture.mapping=B.mapping=Gt,{env:B,bg:G}})().catch(B=>{throw delete _[v],B})),q=v=>v.light==="night"?"night":"day",N=q(a.state()),te=N,[ae,ce,j,oe]=await Promise.all([P(N),mr("desk/oak.jpg",!0),mr("desk/oak_normal.jpg"),mr("desk/oak_rough.jpg")]);await Ra(0);let se=l?512:1024,A=Dn(se,wa);await Ra(0);let ee=Hn(se,12);await Ra(0);let W=v=>{let B=new _r(v);return B.colorSpace=Ut,B.generateMipmaps=!1,B.minFilter=ye,B},V,re;if(!p){let v=ai(c,s*2),B=O=>{let G=document.createElement("canvas");return G.width=v.width/2,G.height=v.height,G.getContext("2d").drawImage(v,-O*v.width/2,0),W(G)};V=[B(0),B(1)],re=W(kr(c,s))}let k={},H=(v,B={})=>k[v]=Object.assign(new za({side:Ze,...B}),{name:v}),z=(v,B=!0)=>({normalMap:A.normal,normalScale:new le(v,v),...B?{roughnessMap:A.rough}:{}});if(!p){for(let v of["cover","deck","pad","power","bottom"])H(v,{metalness:1,...z(v==="pad"||v==="power"?.5:1)});for(let v of["bezel","relief","strip","key","key1","key2"])H(v,z(.35,!1));H("stripFace",{normalMap:ee}),H("stripFloor");for(let v=1;v<5;v++)H(`card${v}`,z(.4,!1));for(let v of[0,1])H(`legend${v}`,{map:V[v],transparent:!0,roughness:.6});H("logo",{roughness:.1}),H("brk",{roughness:.8}),H("under",{roughness:.6}),H("ring",{color:"#c4c6c8",roughness:.4}),H("screw",{metalness:1,roughness:.32}),H("screen",{color:"#1e1f20",roughness:.42,specularIntensity:.5})}H("desk",{color:"#fff",map:ce,normalMap:j,normalScale:new le(.7,.7),roughnessMap:oe,roughness:1});let I=(v,B,O=0)=>new za({color:v,roughness:B,metalness:O,side:Ze}),K={steel:I("#eeece7",.3,1),dull:I("#8b8c8c",.42,1),magnet:I("#f4f3f0",.2,1),tray:I("#8b8d8f",.6),tape:I("#4b4d50",.42),tape2:I("#606368",.3),foam:I("#0c0d0e",.95),pcb:I("#16241c",.45),chip:I("#101112",.4),gold:I("#d0a050",.28,1),tan:I("#a08a6c",.5),ribbon:I("#a8692c",.35),pad:I("#8f8878",.35,.8),back:I("#141516",.7)},X={base:new Map,lid:new Map},ie=(v,B,O)=>{let G=X[v];G.has(B)?G.get(B).push(O):G.set(B,[O])},Y=new Map,he={lid_cover:"cover",lid_logo:"logo",lid_bezel:"bezel",lid_switch_mic:"bezel",lid_switch_cam:"bezel",lid_switch_mic_mark:"relief",lid_switch_cam_mark:"relief",lid_brk_mic:"brk",lid_brk_cam:"brk",base_deck:"deck",base_touchpad:"pad",base_power:"power",base_bottom:"bottom",base_release_l:"bottom",base_release_r:"bottom",base_power_ring:"ring",card_1:"card1",card_2:"card2",card_3:"card3",card_4:"card4"},Q=v=>(Y.has(v)||Y.set(v,Object.assign(I("#fff",.5),{color:v.color.clone().multiplyScalar(v===a.rubber?.45:1),roughness:Math.max(.12,v.roughness),metalness:v.metalness,clearcoat:v.clearcoat||0})),Y.get(v)),ne=(v,B,O,G,J,Me,we)=>{let Oe=we;return dr([v,J,O,B,J,O,B,J,G,v,J,G],Array(4).fill([0,Oe,0]).flat(),Me.flat(),Array(4).fill([1,0,0,1]).flat(),Oe>0?[0,2,1,0,3,2]:[0,1,2,0,2,3])};n.parent.updateMatrixWorld(!0);let fe=p&&Bn(a,{slot:k,mat:H,grain:z,canvasTex:W,put:ie,rect:ne,size:s,peb:ee,convert:Q,paint:ct,solid:new qo({color:"#0c0d0e",roughness:.8})}),f=new xe;for(let[v,B]of[["base",n],["lid",o]]){let O=B.matrixWorld.clone().invert(),G=J=>a.skip.has(J)||p&&Object.values(a.groups).includes(J)&&!J.visible;B.traverse(J=>{if(!J.isMesh||J.name==="lid_panel"||J.name==="lid_hinge_cap"||J.name==="shell_cap"||J.name==="gpu_top")return;for(let we=J;we;we=we.parent)if(G(we))return;f.multiplyMatrices(O,J.matrixWorld),a.cardIn.some(we=>we===J.parent)&&f.premultiply(new xe().makeTranslation(0,1.05,0));let Me=p?fe.slotOf(J):J.name.startsWith("key_")?(()=>{let we=J.name.slice(4);return ri.has(we)?"key2":ti.has(we)?"key1":"key"})():he[J.name]||(J.material===a.screwM?"screw":null);ie(v,Me?k[Me]:Q(J.material),at(J.geometry,f))})}if(await Ra(0),!p){let v=new xe,B=En(i.lid_hinge_cap.geometry);ie("lid",k.strip,at(B.rest,v)),ie("lid",k.stripFace,B.face),ie("lid",k.stripFloor,B.floor);for(let[O,G]of An(Dt(21),K))for(let J of G)ie("lid",O,J)}if(!p){let v=(h.x0+h.x1)/2,B=(h.x1-h.x0)/2,O=h.z1-h.z0;for(let G of c)for(let J of[0,1]){let Me=Math.max(G.x0+.5,J?v:-1e9),we=Math.min(G.x1-.5,J?1e9:v);if(we-Me<.2)continue;let Oe=h.x0+J*B,$e=vt=>(vt-Oe)/B,Qe=vt=>1-(vt-h.z0)/O,Wt=G.z0+.4,Te=G.z1-.4;ie("base",k[`legend${J}`],ne(Me,we,Wt,Te,.055,[[$e(Me),Qe(Wt)],[$e(we),Qe(Wt)],[$e(we),Qe(Te)],[$e(Me),Qe(Te)]],1))}ie("base",k.under,ne(h.x0,h.x1,h.z0,h.z1,-1.74,[[0,1],[1,1],[1,0],[0,0]],1))}{let v=i.lid_display.geometry.boundingBox,B=p?0:.8;ie("lid",k.screen,ne(v.min.x+B,v.max.x-B,v.min.z+B,v.max.z-B,v.min.y-.05,[[0,0],[1,0],[1,1],[0,1]],-1))}let g=new ar,d=new rr,x=new rr,L=new rr,U=new rr;x.add(U),d.add(L,x),g.add(d),x.position.copy(a.lid.position),U.position.copy(o.position);let E=[],M=(v,B,O)=>{let G=new Tt(B,O);v.add(G),E.push(G),G.uuid=(v===U?"2":v===L?"1":"0")+G.uuid};for(let[v,B]of[["base",L],["lid",U]])for(let[O,G]of X[v])M(B,Tn(G),O);for(let[v,B]of In(k.desk,I))M(g,v,B);g.environment=ae.env,g.background=ae.bg.texture,g.environmentRotation.y=g.backgroundRotation.y=Ys;let T=console.warn;console.warn=(...v)=>/WebGLPathTracer/.test(v[0])||T(...v);let S=new ga(t);console.warn=T,S.textureSize.set(s,s),S.synchronizeRenderSize=!1,S.renderToCanvas=!1,S.filterGlossyFactor=.6;let C=S._pathTracer,D=S._lowResPathTracer,Z=C.material,w=new Ct;D.material=Z,Z.textures=w.texture;let y=(v,B)=>{if(!Z.fragmentShader.includes(v))throw new Error("path tracer shader changed");Z.fragmentShader=Z.fragmentShader.replaceAll(v,B)};y("color = surf.transmission * surf.color;","color = vec3(surf.transmission);"),y("color *= mix( vec3( 1.0 ), albedo.rgb, transmissionFactor );",""),y("color *= 1.0 - surf.transmission;",""),Z.uniforms.paired={value:0},y("uniform float filterGlossyFactor;","uniform float filterGlossyFactor; uniform float paired;"),y("vec2 jitteredUv = vUv + vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );","vec2 jitteredUv = vUv + ( 1.0 - paired ) * vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );"),y("albedo.a < rand( 3 )","albedo.a < ( paired > 0.5 ? 0.5 : rand( 3 ) )"),y("albedo.a < rand( 10 )","albedo.a < ( paired > 0.5 ? 0.5 : rand( 10 ) )"),Z.fragmentShader=Z.fragmentShader.replace("gl_FragColor.a *= opacity;",`gl_FragColor.rgb=any(isnan(gl_FragColor.rgb))||any(isinf(gl_FragColor.rgb))?vec3(0.):min(gl_FragColor.rgb,vec3(9.));
gl_FragColor.a *= opacity;`);let $=!!u.getExtension("EXT_float_blend");C.alpha=D.alpha=!$;let Ee=v=>{let B=new Ye(4,4,{count:v?3:2,type:Ie,minFilter:ve,magFilter:ve,depthBuffer:v});if(v)B.textures[1].type=pe;else for(let O of B.textures)O.minFilter=O.magFilter=ye;return B},ge=[Ee(!0),Ee(!0)],Ue=[F(4,4),F(4,4)],He=[F(4,4),F(4,4)],_e=Ee(!0),We=Ee(!1),it=jn(),pt=Vn(),et=Yn(),nt=$n(),Ve=Gn(),Ht=new Tt(new Uo(2,2),Ve);Ht.frustumCulled=!1;let Qt=new ar;Qt.add(Ht),Ve.uniforms.map.value=ae.bg.texture;for(let v of[pt,et,nt])v.uniforms.still&&(v.uniforms.still.value=C.target.texture);let _a=new De("#fff"),gt=E.map((v,B)=>{let O=Wn(),G=v.material;return O.uniforms.id.value=(v.parent===U?2:v.parent===L?1:0)*128+B%127+1,{q:v,o:G,g:O,key:null,changed:!1}}),Xn=v=>v.transmission>.5?14.5:v.metalness>.5?14:v.roughness<.3?9:32;function Kn(){let v=!1;for(let B of gt){let{o:O,g:G}=B,J=G.uniforms;O.transmission>.5?J.color.value.copy(O.attenuationColor).lerp(_a,.25):J.color.value.copy(O.color),J.emissive.value.copy(O.emissive).multiplyScalar(O.emissiveIntensity),J.map.value=O.map,J.emissiveMap.value=O.emissiveMap,J.flags.value.set(O.map?1:0,O.emissiveMap?1:0,O.transparent?O.opacity:1);let Me=[O.color.getHex(),O.transmission,O.attenuationColor.getHex(),O.roughness,O.metalness,O.opacity,!!O.map].join();B.key!==null&&B.key!==Me&&(B.changed=v=!0),B.key=Me}return v}let Bt=l?200:320,tt=null,Ma=!1,Lt=!1,zt="move",Zt=!0,oo=0,rt=l?.3:.45,Ke=null,io=0,Ea=null,no=0,so=[1],st=0,Ia=null,Aa=null,Jt=!1,Pe={refit:0,builds:0,moves:[],passMs:0,compile:0},gr=0,Ot=!1,lo=null,co=!1,er=v=>{v!==lo&&(lo=v,e(v))};function Fa(){let v=tt.view==="underside",B=v?0:a.lidDeg();if(B===Ia&&v===Aa)return!1;so=v!==Aa?[0,1]:[1],Ia=B,Aa=v,x.rotation.x=-B*Math.PI/180;let O=a.rest(tt);return d.rotation.set(v?0:O.tilt,0,v?Math.PI:0),d.position.set(0,v?O.flipped:O.y,0),g.updateMatrixWorld(!0),!0}let ka=new le;function uo(){let v=t.domElement,B=v.clientWidth||1,O=v.clientHeight||1,G=l?5e5:17e5,J=Math.min(devicePixelRatio||1,1.5),Me=Math.min(J,Math.sqrt(G/(B*O)));return{w:B,h:O,k:Me}}let Be=new Vt,je={vp:new xe,m:[0,1,2].map(()=>new xe),valid:!1},lt={vp:new xe,m:[0,1,2].map(()=>new xe)};Be.matrixAutoUpdate=Be.matrixWorldAutoUpdate=!1;let vr=0,Ca=0,tr=0,fo=(v,B)=>{let O=1,G=0;for(;v>0;)O/=B,G+=O*(v%B),v=Math.floor(v/B);return G};function ho(v,B,O){return Be.matrixWorld.copy(r.matrixWorld),Be.matrixWorldInverse.copy(r.matrixWorldInverse),Be.projectionMatrix.copy(r.projectionMatrix),Be.projectionMatrix.elements[8]+=(fo(O,2)-.5)*2/v,Be.projectionMatrix.elements[9]+=(fo(O,3)-.5)*2/B,Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be}function mo(v){let B=t.getRenderTarget(),O=t.autoClear;Ve.uniforms.inv.value.copy(Be.projectionMatrixInverse),Ve.uniforms.cam.value.copy(Be.matrixWorld),Ve.uniforms.rot.value.setFromMatrix4(new xe().makeRotationY(g.backgroundRotation.y).invert());let G=g.background,J=g.environment,Me=t.shadowMap.enabled;g.background=g.environment=null;for(let{q:we,o:Oe,g:$e,changed:Qe}of gt)we.material=$e,we.visible=!(Oe.transparent&&!Oe.opacity),$e.uniforms.cap.value=Xn(Oe)*(Qe?-1:1);t.setRenderTarget(v),t.autoClear=!1,t.clear(),t.render(Qt,Be),t.render(g,Be),t.shadowMap.enabled=Me;for(let{q:we,o:Oe}of gt)we.material=Oe,we.visible=!0;g.background=G,g.environment=J,t.setRenderTarget(B),t.autoClear=O}let po=()=>zt==="still"?Math.floor(C.samples+.001):0;function Pa(){let v=et.uniforms;v.hl.value=Ue[0].texture,v.hc.value=He[0].texture,v.still.value=C.target.texture,v.count.value=po(),R(et,null),no=performance.now()}let go=v=>{Ke=u.fenceSync(u.SYNC_GPU_COMMANDS_COMPLETE,0),u.flush(),io=performance.now(),Ea=v},Qn=()=>{if(!Ke)return!0;if(u.getSyncParameter(Ke,u.SYNC_STATUS)!==u.SIGNALED)return!1;u.deleteSync(Ke),Ke=null;let v=Ea;return Ea=null,v?.(performance.now()-io),!0},Da=null,vo=()=>{let v=performance.now();Da.apply(so),Pe.refit=performance.now()-v};function xo(){let v=Fa();v&&(vo(),rt=Math.min(rt,.38));let{w:B,h:O,k:G}=uo(),J=Math.round(Math.max(64,B*G*rt)),Me=Math.round(Math.max(48,O*G*rt));if(r.updateMatrixWorld(),vr=vr%4096+1,S.bounces=4,S.transmissiveBounces=7,Z.uniforms.paired.value=1,D.setSize(J,Me),D.setCamera(ho(J,Me,vr)),D.reset(),D.update(),D.samples<1)return;t.getDrawingBufferSize(ka);let we=ka.x,Oe=ka.y;if(ge[0].width!==we||ge[0].height!==Oe){for(let Se of[...ge,...Ue,...He,We])Se.setSize(we,Oe);je.valid=!1}let $e=Ue[0].texture,Qe=He[0].texture,Wt=po();if(Wt&&je.valid){let Se=nt.uniforms;Se.still.value=C.target.texture,Se.hl.value=$e,Se.hc.value=Qe,Se.ga.value=ge[0].textures[0],Se.gc.value=ge[0].textures[2],Se.count.value=Wt,R(nt,We),[$e,Qe]=We.textures}Kn()&&(tr=3),(_e.width!==J||_e.height!==Me)&&_e.setSize(J,Me),mo(_e);let Te=pt.uniforms;Te.lvp.value.multiplyMatrices(Be.projectionMatrix,Be.matrixWorldInverse),ge.reverse(),ho(we,Oe,vr),mo(ge[0]);for(let Se of gt)Se.changed=!1;lt.vp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),lt.m[1].copy(L.matrixWorld),lt.m[2].copy(U.matrixWorld);for(let Se of[1,2])Te.motion.value[Se].copy(lt.m[Se]).invert().premultiply(je.m[Se]);let vt=je.valid&&!tr&&lt.vp.elements.every((Se,Ha)=>Math.abs(Se-je.vp.elements[Ha])<1e-9)&&!v;Ca=vt?Ca+1:0,Te.low.value=D.target.texture,[Te.la.value,Te.lb.value,Te.lc.value]=_e.textures,[Te.ga.value,Te.gb.value,Te.gc.value]=ge[0].textures,Te.pb.value=ge[1].textures[1],Te.pc.value=ge[1].textures[2],Te.hl.value=$e,Te.invP.value.copy(Be.projectionMatrixInverse),Te.cam.value.copy(r.matrixWorld),Te.vp.value.copy(lt.vp),Te.pvp.value.copy(je.vp),Te.rest.value=vt?1:0,Te.fresh.value=je.valid?0:1,Te.gloss.value=tr?1.5:99,tr&&tr--,Ue.reverse(),R(pt,Ue[0]);let ut=it.uniforms;ut.hl.value=Ue[0].texture,[ut.ga.value,ut.gb.value,ut.gc.value]=ge[0].textures,ut.hc.value=Qe,ut.motion.value=Te.motion.value;for(let Se of["invP","cam","vp","pvp","rest","fresh"])ut[Se].value=Te[Se].value;ut.keep.value=vt?1/Math.min(24,8+Ca):.14,He.reverse(),R(it,He[0]),je.vp.copy(lt.vp);for(let Se of[1,2])je.m[Se].copy(lt.m[Se]);je.valid=!0,Zt=!1,zt="move",Pa(),Jt||(Jt=!0,Pe.compile=performance.now()-Pe.t0,er("Rendering 0 %")),go(Se=>{Pe.moves.push([performance.now(),Se]),Pe.moves.length>400&&Pe.moves.shift();let Ha=Math.sqrt((v?80:95)/Math.max(Se,8));rt=Math.min(l?.5:.75,Math.max(l?.22:.28,rt*Math.min(1.25,Math.max(.6,Ha))))})}function Zn(){let{w:v,h:B,k:O}=uo();zt="still",S.bounces=4,S.transmissiveBounces=7,Z.uniforms.paired.value=0,C.setSize(v*O,B*O),r.updateMatrixWorld(),C.setCamera(r),C.reset(),Ot=!1,gr=performance.now();let G=Pe.moves.at(-1)?.[1]||200,J=G/(rt*rt)*1.4;yo(J)}function yo(v){let B=Math.min(64,Math.max(1,Math.ceil(v/70))),O=Math.ceil(Math.sqrt(B)),G=Math.ceil(B/O);C.tiles.set(O,G)}function Jn(){if(!Lt||document.hidden||!Qn())return;let v=performance.now();if(m)throw new Error("shader not supported");if(Zt)return xo();if(zt==="move"){if(v-oo<260)return xo();Zn()}if(Ot)return;let B=Math.floor(C.samples+.001);C.update();let O=Math.floor(C.samples+.001);O>B&&((O<12||performance.now()-no>160||O>=Bt)&&Pa(),er(O>=Bt?"":co&&O<3?"Realistic is slow on this device.":`Rendering ${Math.round(O/Bt*100)} %`),O>=Bt&&(Ot=!0,Pe.doneAt=performance.now())),go(()=>{O>B&&(Pe.passMs=performance.now()-gr,gr=performance.now(),co=Pe.passMs>4e3,yo(Pe.passMs))})}function bo(){if(clearTimeout(st),!(!Lt||document.hidden)){try{Jn()}catch(v){Lt=!1,a.fail(v);return}!Ot||Zt||Ke?st=setTimeout(bo,Ke?3:0):st=0}}let wo=()=>{Lt&&!st&&(st=setTimeout(bo,0))},To=()=>{st=0,gr=performance.now(),wo()};document.addEventListener("visibilitychange",To);let Nt=(v=0)=>{Zt=!0,Ot=!1,oo=performance.now()-v,Jt&&er("Rendering 0 %"),wo()};function ct(v,B,O){v.metalness=0,v.transmission=0,v.ior=1.5,v.thickness=0,v.attenuationDistance=1/0,v.clearcoat=0,v.specularIntensity=1;let G=B.color===Rt.graphite.color;if(v.color.set(B.color),B.metal)v.metalness=1,v.color.set(G?"#2f3032":"#eae9e6"),v.roughness=G?.5:.42;else if(B.clear){let J=new De(B.color);v.color.copy(J),O.glass&&v.color.set("#fff"),v.transmission=O.trans??.83,v.ior=1.54,v.thickness=1,v.roughness=O.rough??.3,v.attenuationColor.copy(J),v.attenuationDistance=O.dist??4}else v.roughness=O.solid??.5}function So(v){let B=tt;tt=v;let O=a.lidDeg()>2;if(p?fe.paint(v):ts(v),k.ring.emissive.set("#f6f8ff"),k.ring.emissiveIntensity=v.power&&O?.75:0,v.light==="night")for(let G of Object.values(k))G!==k.screen&&G.emissiveMap!==void 0&&G.emissive.getHex()&&(G.emissiveIntensity=Xs(G.emissiveIntensity));if(k.screen.emissive.set("#fff"),k.screen.emissiveMap=a.wall,k.screen.emissiveIntensity=v.screen&&O?v.light==="night"?.8:1.05:0,es(v),B){let G=performance.now();S.updateMaterials(),Pe.materials=performance.now()-G,Nt(120)}}function es(v){let B=q(v);B!==N&&(N=B,P(B).then(({env:O,bg:G})=>{N!==B||Ma||(te=B,g.environment=O,g.background=Ve.uniforms.map.value=G.texture,S.updateEnvironment(),je.valid=!1,Nt(120))}).catch(O=>{Ma||(console.warn("Room not loaded:",O?.message||O),er("This light could not be loaded."))}))}function ts(v){let B=Oa[v.bezel],O=Jo[v.keyboard];ct(k.bezel,B,{}),ct(k.relief,B,{}),B.clear||k.relief.color.multiplyScalar(B.color===Oa.black.color?1.5:.85);for(let G of["strip","stripFace","stripFloor"])ct(k[G],B,{solid:G==="stripFloor"?.38:.46,rough:G==="stripFloor"?.24:.32});k.stripFace.normalScale.setScalar(B.clear?.8:1),k.brk.color.set(B.clear?"#66696b":"#121314");for(let[G,J]of[["cover","top"],["deck","deck"],["bottom","bottom"]])ct(k[G],Rt[v[J]],{});for(let G of["pad","power"])ct(k[G],Rt[v.deck],{}),k[G].roughness=v.deck==="silver"?.37:.4,k[G].color.multiplyScalar(.93);k.logo.color.set(v.top==="silver"?"#08090a":"#0a0b0c"),k.logo.specularIntensity=.6,k.screw.color.set(v.bottom==="silver"?"#b9b8b5":"#4c4d50"),v.cards.forEach((G,J)=>ct(k[`card${J+1}`],Ir[G],{trans:.88,dist:2.8}));for(let[G,J]of[["key",null],["key1",O.accent],["key2",O.accent2]])ct(k[G],J?{color:J}:O,{solid:.48,glass:!0,dist:14,rough:.16,trans:.97}),!O.clear&&!J&&k[G].color.set("#141516");for(let G of[0,1]){let J=k[`legend${G}`];J.opacity=O.legends?1:0,J.color.set("#eceded"),J.emissive.set("#e4ecff"),J.emissiveIntensity=v.backlight?.12:0}k.under.map=O.clear?re:null,k.under.color.set(O.clear?"#d8d8d6":"#0a0a0b"),k.under.emissive.set("#dfe8ff"),k.under.emissiveIntensity=v.backlight?O.clear?.28:.1:0}So(a.state()),Ia=null;let rs=tt.view;tt={...tt,view:"front"},Fa(),tt={...tt,view:rs};let Ro=await gn();S.setBVHWorker(Ro),Pe.t0=performance.now(),await S.setSceneAsync(g,r),Ro.dispose(),Pe.builds=1,Pe.bvh=performance.now()-Pe.t0;let as=S._generator.generate.bind(S._generator);return S._generator.generate=(...v)=>{let B=S._generator.bvh,O=as(...v);return O.bvh!==B&&Pe.builds++,O},Da=Ln(t,S,Z,[L,U].map(v=>E.filter(B=>B.parent===v))),C.update(),C.reset(),Fa()&&vo(),{check:()=>Da.check(),dispose(){Ma=!0,document.removeEventListener("visibilitychange",To),Ke&&(u.deleteSync(Ke),Ke=null),S.dispose(),D.dispose(),b.dispose(),w.dispose();for(let G of Object.values(_))G.then(({env:J,bg:Me})=>{J.dispose(),Me.dispose()},()=>{});for(let G of[...ge,...Ue,...He,_e,We])G.dispose();for(let G of[pt,it,et,nt,Ve,...gt.map(J=>J.g)])G.dispose();Ht.geometry.dispose();let v=G=>{(G?.isTexture||G?.isWebGLRenderTarget)&&G.dispose()},B=Z.uniforms;for(let{value:G}of Object.values(B))if(G!==a.wall&&(v(G),G&&!G.isTexture&&typeof G=="object"))for(let J of Object.values(G))v(J);for(let G of Object.values(S))v(G);let O=new Set([ce,j,oe,A.normal,A.rough,ee]);for(let G of E){G.geometry.dispose();for(let J of["map","emissiveMap","normalMap","roughnessMap"])G.material[J]&&G.material[J]!==a.wall&&O.add(G.material[J]);G.material.dispose()}for(let G of O)G.dispose();t.debug.onShaderError=null},apply:So,touch:Nt,stats:Pe,slot:k,scene:g,pt:S,get samples(){return Zt||zt==="move"?0:Math.floor(C.samples+.001)},get ready(){return Jt},get lit(){return te},get done(){return Ot},get mode(){return zt},get scale(){return rt},get max(){return Bt},set max(v){Bt=v},start(){Lt=!0,Nt()},stop(){Lt=!1,clearTimeout(st),st=0,er("")},present(){Jt&&Pa()},moved(){Nt()},resize(){Nt()}}}function Ks(a){let e=new xa().setDataType(pe).parse(a),t=new Re(e.data,e.width,e.height,me,pe);return t.colorSpace=Sr,t.minFilter=t.magFilter=ye,t.flipY=!0,t.needsUpdate=!0,t}export{oh as createRealistic};
