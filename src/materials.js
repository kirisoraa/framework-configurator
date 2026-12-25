// Materials shared by the laptops. Each laptop gets its own set, because the shaders know its dimensions in mm.
import * as THREE from 'three';
import { METAL } from './options.js';
export const std = (color, roughness, metalness = 0, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...o });
export const relief = c => { const k = new THREE.Color(c), l = k.getHSL({}).l; return '#' + (l < .2 ? k.lerp(new THREE.Color('#fff'), .035) : k.multiplyScalar(.85)).getHexString(); };
/** rim: glsl for the glow at the edge of translucent bezels, 0 to 1. notch: glsl condition for metal in the shade. strip: shader parts of the surface with the sunk mark. */
export function materials({ id, rim, notch, strip }) {
  // The softboxes are close to the product, so reflections shift across a flat panel (vW term). Grain fades before it can alias.
  const amb = { value: 1 }, markMap = { value: null }, markOn = { value: 1 }, cache = new Map();
  const grain = (m, freq, amount, edge = false, hinge = false) => {
    m.onBeforeCompile = s => {
      s.uniforms.amb = amb; if (hinge) Object.assign(s.uniforms, { markMap, markOn });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;varying vec3 vW;' + (hinge ? strip.vertexPars : '')).replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;vW=(modelMatrix*vec4(position,1.)).xyz;' + (hinge ? strip.vertex : ''));
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vO;varying vec3 vW;uniform float amb;
float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
${hinge ? strip.pars : ''}`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{vec3 q=vO*${freq.toFixed(2)};float fw=length(fwidth(q));float k=${amount.toFixed(3)}*(1.-smoothstep(.45,1.3,fw));
if(k>0.){vec3 g=vec3(n3(q),n3(q+17.3),n3(q+41.7))-.5;normal=normalize(normal+g*k);roughnessFactor=clamp(roughnessFactor+g.x*k*1.2,.05,1.);}}
normal=normalize(normal+(viewMatrix*vec4((vW-vec3(0.,60.,90.))*vec3(.0011,.0004,.0019),0.)).xyz);
${hinge ? strip.normal : ''}`)
        .replace('#include <clearcoat_normal_fragment_begin>', `#include <clearcoat_normal_fragment_begin>
${hinge ? '#ifdef USE_CLEARCOAT\nclearcoatNormal=normal;\n#endif' : ''}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
${m.metalness === 1 && notch ? `if(${notch})diffuseColor.rgb*=.5;` : ''}`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
${edge ? `float e=${rim};totalEmissiveRadiance+=pow(diffuseColor.rgb,vec3(1.25))*e*.6*amb;` : ''}`);
    }; m.customProgramCacheKey = () => `grain${id}_${freq}_${amount}_${edge}_${m.metalness === 1}_${hinge}`; return m;
  };
  function finish(o, kind) {
    const key = kind + o.color + !!o.clear + !!o.metal; if (cache.has(key)) return cache.get(key);
    let m;
    if (o.metal) { const dark = o.color === METAL.graphite.color; m = grain(std(o.color, dark ? .46 : .4, 1), 16, dark ? .13 : .11); }
    else if (o.clear) m = grain(new THREE.MeshPhysicalMaterial({ color: o.color, transmission: kind === 'key' ? .9 : .83, clearcoat: kind === 'key' ? 0 : 1, clearcoatRoughness: kind === 'strip' ? .2 : .06, roughness: kind === 'key' ? .12 : .19, ior: 1.32, thickness: kind === 'key' ? .4 : .8, specularIntensity: .9 }), 12, .04, kind === 'bezel', kind === 'strip');
    else m = grain(std(o.color, kind === 'key' ? .5 : kind === 'strip' ? .46 : .52), 14, kind === 'key' ? .06 : kind === 'strip' ? .03 : .09, false, kind === 'strip');
    cache.set(key, m); return m;
  }
  return { grain, finish, amb, markMap, markOn };
}
