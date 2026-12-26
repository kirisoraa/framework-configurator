// A glossy screen in Studio and Night: the laptop is drawn once more as seen in the glass, and the glass shows that picture where it would otherwise reflect only the room.
import * as THREE from 'three';

const GAIN = 2.4; // the tone curve takes the first few percent of light away, which is all that glass reflects. This gives it back.
/** parent: group the glass is fixed to. point, normal: the plane of the glass in that group. hide: what lies on the glass itself. */
export function mirror(parent, point, normal, hide) {
  const target = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, samples: 4 }), eye = new THREE.PerspectiveCamera(), map = { value: target.texture }, glazed = [], matrix = { value: new THREE.Matrix4() }, on = { value: 0 };
  const p = new THREE.Vector3(), n = new THREE.Vector3(), c = new THREE.Vector3(), flip = new THREE.Matrix4(), plane = new THREE.Plane(), clip = new THREE.Vector4(), q = new THREE.Vector4(), size = new THREE.Vector2(); eye.matrixAutoUpdate = false;
  return {
    /** Makes a physical material show the picture as its reflection, with the strength its own surface gives it. */
    glaze(m) {
      m.onBeforeCompile = s => {
        Object.assign(s.uniforms, { mirrorMap: map, mirrorMatrix: matrix, mirrorOn: on });
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 mirrorMatrix;varying vec4 vMirror;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMirror=mirrorMatrix*modelMatrix*vec4(position,1.);');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D mirrorMap;uniform float mirrorOn;varying vec4 vMirror;').replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>\nif(mirrorOn>.5){vec4 seen=texture2D(mirrorMap,vMirror.xy/vMirror.w);radiance=radiance*(1.-seen.a)+seen.rgb*${GAIN.toFixed(1)};}`).replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directSpecular=vec3(0.);'); // the lamps are points; only the softboxes have a shape worth reflecting
      }; m.customProgramCacheKey = () => 'mirror'; m.envMapIntensity = GAIN; glazed.push(m); return m;
    },
    /** The room as the glass reflects it, with sharp edges. */
    room(texture) { for (const m of glazed) { m.envMap = texture; m.needsUpdate = true; } },
    /** Draws the picture for the current camera. */
    update(renderer, scene, camera) {
      parent.updateWorldMatrix(true, false); camera.updateMatrixWorld(); p.copy(point).applyMatrix4(parent.matrixWorld); n.copy(normal).transformDirection(parent.matrixWorld); c.setFromMatrixPosition(camera.matrixWorld);
      plane.setFromNormalAndCoplanarPoint(n, p); on.value = plane.distanceToPoint(c) > 1 ? 1 : 0; if (!on.value) return;
      renderer.getDrawingBufferSize(size).multiplyScalar(.6).floor(); if (target.width !== size.x || target.height !== size.y) target.setSize(size.x, size.y);
      const { x, y, z } = n, d = plane.constant; flip.set(1 - 2 * x * x, -2 * x * y, -2 * x * z, -2 * x * d, -2 * x * y, 1 - 2 * y * y, -2 * y * z, -2 * y * d, -2 * x * z, -2 * y * z, 1 - 2 * z * z, -2 * z * d, 0, 0, 0, 1);
      // a mirrored camera would turn every triangle inside out, so its picture is flipped sideways as well
      eye.matrixWorld.multiplyMatrices(flip, camera.matrixWorld).multiply(new THREE.Matrix4().makeScale(-1, 1, 1)); eye.matrix.copy(eye.matrixWorld); eye.matrixWorldInverse.copy(eye.matrixWorld).invert(); eye.matrixWorldAutoUpdate = false;
      eye.projectionMatrix.copy(camera.projectionMatrix); eye.projectionMatrix.elements[8] *= -1; matrix.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(eye.projectionMatrix).multiply(eye.matrixWorldInverse);
      // nothing behind the glass may be drawn: move the near plane onto it
      plane.applyMatrix4(eye.matrixWorldInverse); clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant); const e = eye.projectionMatrix.elements; q.set((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); clip.multiplyScalar(2 / clip.dot(q)); e[2] = clip.x; e[6] = clip.y; e[10] = clip.z + 1 - .003; e[14] = clip.w; eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
      const bg = scene.background, alpha = renderer.getClearAlpha(), was = hide.map(o => o.visible); scene.background = null; renderer.setClearAlpha(0); for (const o of hide) o.visible = false;
      renderer.setRenderTarget(target); renderer.clear(); renderer.render(scene, eye); renderer.setRenderTarget(null); hide.forEach((o, i) => o.visible = was[i]); renderer.setClearAlpha(alpha); scene.background = bg;
    },
  };
}
