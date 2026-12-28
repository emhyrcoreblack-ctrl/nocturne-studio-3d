/**
 * NOCTURNE STUDIO 3D — planar mirror helper (Three.js r164).
 * Real-time planar reflection using Three.js Reflector.
 * Keep this renderer-side; it is not part of the CAD geometry kernel.
 */
import { Reflector } from "https://cdn.jsdelivr.net/npm/three@0.164.1/examples/jsm/objects/Reflector.js";

const MAX_RESOLUTION = 2048;

/**
 * @param {object} THREE Three.js namespace.
 * @param {object} options
 * @param {number} options.width Mirror width in scene units.
 * @param {number} options.height Mirror height in scene units.
 * @param {number} [options.resolution] Reflection target resolution.
 * @param {boolean} [options.mobile=false] Use 512px for Android.
 * @param {number} [options.clipBias=0.003] Reflection clipping bias.
 * @param {number} [options.opacity=1] Surface opacity.
 * @returns {THREE.Object3D} Reflector mesh; position and rotate normally.
 */
export function createNocturneMirror(THREE, options = {}) {
  const {
    width = 600,
    height = 900,
    resolution = options.mobile ? 512 : 1024,
    clipBias = 0.003,
    opacity = 1,
    color = 0xffffff,
  } = options;

  if (!THREE?.PlaneGeometry) throw new TypeError("Three.js namespace is required.");
  if (!(width > 0) || !(height > 0)) throw new RangeError("Mirror dimensions must be positive.");

  const size = Math.max(256, Math.min(MAX_RESOLUTION, Math.floor(resolution)));
  const mirror = new Reflector(new THREE.PlaneGeometry(width, height), {
    textureWidth: size,
    textureHeight: size,
    clipBias,
    color,
    multisample: 0,
  });

  mirror.name = "NOCTURNE_PLANAR_MIRROR";
  mirror.userData.nocturneMirror = {
    type: "planar-reflection", width, height, resolution: size,
    metalness: 1, roughness: 0.025,
  };
  if (mirror.material) {
    mirror.material.transparent = opacity < 1;
    mirror.material.opacity = opacity;
    mirror.material.depthWrite = true;
  }
  return mirror;
}

/** Dispose GPU resources when removing a mirror from the scene. */
export function disposeNocturneMirror(mirror) {
  if (!mirror) return;
  mirror.parent?.remove(mirror);
  mirror.geometry?.dispose?.();
  if (Array.isArray(mirror.material)) mirror.material.forEach((m) => m?.dispose?.());
  else mirror.material?.dispose?.();
  mirror.getRenderTarget?.()?.dispose?.();
}

/* Example:
import * as THREE from "three";
import { createNocturneMirror } from "./mirror.js";
const mirror = createNocturneMirror(THREE, { width: 500, height: 800, mobile: true });
mirror.position.set(0, 900, 280);
// PlaneGeometry faces +Z by default; rotate it to face the room/camera.
scene.add(mirror);
*/

/* Notes:
 * Reflector captures the live scene during rendering.
 * Avoid coplanar surfaces and multiple facing mirrors on mobile.
 * A mirror reflects only what is visible to its reflected camera.
 */