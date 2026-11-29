'use client';

import * as THREE from 'three';

/** Deterministic noise keeps the water and smoke stable between renders. */
function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function textureFrom(canvas: HTMLCanvasElement) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/** Soft, repeatable smoke field used to distort the rendered frame. */
export function createSmokeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const random = seededRandom(1919);

  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, 512, 512);
  ctx.filter = 'blur(34px)';

  for (let i = 0; i < 42; i += 1) {
    const x = random() * 512;
    const y = random() * 512;
    const radius = 48 + random() * 150;
    const alpha = 0.08 + random() * 0.2;
    const plume = ctx.createRadialGradient(x, y, 0, x, y, radius);
    plume.addColorStop(0, `rgba(230, 228, 220, ${alpha})`);
    plume.addColorStop(0.5, `rgba(150, 150, 146, ${alpha * 0.44})`);
    plume.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = plume;
    ctx.fillRect(0, 0, 512, 512);
  }

  ctx.filter = 'none';
  return textureFrom(canvas);
}
