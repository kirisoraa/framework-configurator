// Random numbers for the still image: a Sobol sequence, scrambled for every pixel (Owen's method with the hash of Laine and Karras).
// The library shifts one short sequence by one value per pixel from a 64 pixel tile, which leaves a repeating pattern of grain that fades slowly.
import * as THREE from 'three';
const DIMS = 20, DEPTH = 24; // values per bounce, and bounces including the ones through clear plastic
const reverse = x => { x = (x >>> 1 & 0x55555555) | (x & 0x55555555) << 1; x = (x >>> 2 & 0x33333333) | (x & 0x33333333) << 2; x = (x >>> 4 & 0x0f0f0f0f) | (x & 0x0f0f0f0f) << 4; x = (x >>> 8 & 0x00ff00ff) | (x & 0x00ff00ff) << 8; return (x >>> 16 | x << 16) >>> 0; };
const scramble = (x, seed) => { x ^= Math.imul(x, 0x3d20adea); x = x + seed | 0; x = Math.imul(x, seed >>> 16 | 1); x ^= Math.imul(x, 0x05526c56); x ^= Math.imul(x, 0x53a22864); return x >>> 0; };
const mix = x => { x = Math.imul(x ^ x >>> 16, 0x45d9f3b); x = Math.imul(x ^ x >>> 16, 0x45d9f3b); return (x ^ x >>> 16) >>> 0; };
// direction numbers of the first four dimensions (Joe and Kuo)
const DIRS = [null, [1, 0, [1]], [2, 1, [1, 3]], [3, 1, [1, 3, 1]]].map(d => { const v = new Uint32Array(32); if (!d) { for (let i = 0; i < 32; i++) v[i] = 1 << 31 - i; return v; } const [s, a, m] = d; for (let i = 0; i < 32; i++) { if (i < s) { v[i] = m[i] << 31 - i; continue; } let x = v[i - s] ^ v[i - s] >>> s; for (let k = 1; k < s; k++) if (a >>> s - 1 - k & 1) x ^= v[i - k]; v[i] = x; } return v; });
const point = (i, d) => { let x = 0; for (let k = 0; i; k++, i >>>= 1) if (i & 1) x ^= DIRS[d][k]; return x >>> 0; };

/** One texel for each use of randomness on a path. All pixels read the same point and scramble it in their own way. */
export function sequence() {
  const data = new Uint32Array(DIMS * DEPTH * 4), t = new THREE.DataTexture(data, DIMS, DEPTH, THREE.RGBAIntegerFormat, THREE.UnsignedIntType); t.internalFormat = 'RGBA32UI'; t.minFilter = t.magFilter = THREE.NearestFilter; let n = 0;
  const next = () => { const r = reverse(n++); for (let k = 0; k < DIMS * DEPTH; k++) { const i = reverse(scramble(r, mix(k + 1))); for (let d = 0; d < 4; d++) data[k * 4 + d] = reverse(point(i, d)); } t.needsUpdate = true; }; // every use walks through the sequence in its own order
  next(); n = 0; return { texture: t, next, restart() { n = 0; } };
}
export const RAND = /* glsl */`
uniform highp usampler2D sobol; uint pixelKey = 0u;
uint mixed( uint x ) { x = ( x ^ ( x >> 16u ) ) * 0x45d9f3bu; x = ( x ^ ( x >> 16u ) ) * 0x45d9f3bu; return x ^ ( x >> 16u ); }
vec4 owen( int v ) {
  uvec4 x = texelFetch( sobol, ivec2( v, int( sobolBounceIndex ) ), 0 ); uint k = mixed( pixelKey + uint( v ) * 0x9e3779b9u + sobolBounceIndex * 0x85ebca6bu ); uvec4 s = k * uvec4( 1u, 0x2c1b3c6du, 0x297a2d39u, 0x5bd1e995u ) + uvec4( 0u, 0x6a09e667u, 0xbb67ae85u, 0x3c6ef372u ); s ^= s >> 15u;
  x ^= x * 0x3d20adeau; x += s; x *= ( s >> 16u ) | 1u; x ^= x * 0x05526c56u; x ^= x * 0x53a22864u;
  x = ( ( x >> 1u ) & 0x55555555u ) | ( ( x & 0x55555555u ) << 1u ); x = ( ( x >> 2u ) & 0x33333333u ) | ( ( x & 0x33333333u ) << 2u ); x = ( ( x >> 4u ) & 0x0f0f0f0fu ) | ( ( x & 0x0f0f0f0fu ) << 4u ); x = ( ( x >> 8u ) & 0x00ff00ffu ) | ( ( x & 0x00ff00ffu ) << 8u ); x = ( x >> 16u ) | ( x << 16u );
  return vec4( x >> 8u ) * exp2( - 24.0 );
}
vec4 rand4( int v ) { if ( paired < 0.5 ) return owen( v ); return fract( texelFetch( stratifiedTexture, ivec2( v, sobolBounceIndex ), 0 ) + pixelSeed.r ); }`;
