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

/**
 * Exposed aggregate under shallow water: small pebbles, dark grout, and the
 * finish names barely legible through the surface.
 */
export function createPebbleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  const random = seededRandom(4107);

  ctx.fillStyle = '#0b0d0f';
  ctx.fillRect(0, 0, 1024, 1024);

  const depth = ctx.createRadialGradient(560, 420, 40, 512, 512, 760);
  depth.addColorStop(0, 'rgba(46, 50, 52, 0.62)');
  depth.addColorStop(0.5, 'rgba(20, 23, 25, 0.5)');
  depth.addColorStop(1, 'rgba(6, 7, 8, 0.9)');
  ctx.fillStyle = depth;
  ctx.fillRect(0, 0, 1024, 1024);

  const pebbles = 1900;
  for (let i = 0; i < pebbles; i += 1) {
    const x = random() * 1024;
    const y = random() * 1024;
    const radius = 1.4 + random() * 6.2;
    const warm = random() > 0.72;
    const lightness = 0.06 + random() * 0.13;
    const color = warm
      ? `rgba(181, 154, 114, ${lightness})`
      : `rgba(196, 197, 192, ${lightness * 0.82})`;

    ctx.beginPath();
    ctx.ellipse(x, y, radius * (0.75 + random() * 0.6), radius * (0.55 + random() * 0.5), random() * Math.PI, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  ctx.save();
  ctx.filter = 'blur(11px)';
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = '#d8d4c8';
  ctx.font = '600 58px Arial, Helvetica, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Pebble Tec & Pebble Sheen', 512, 486);
  ctx.globalAlpha = 0.09;
  ctx.font = '500 30px Arial, Helvetica, sans-serif';
  ctx.fillText('Pebble Tec & Pebble Sheen', 512, 566);
  ctx.restore();

  ctx.save();
  ctx.filter = 'blur(26px)';
  const veil = ctx.createLinearGradient(0, 0, 1024, 1024);
  veil.addColorStop(0, 'rgba(185, 162, 125, 0.1)');
  veil.addColorStop(0.45, 'rgba(7, 8, 9, 0.12)');
  veil.addColorStop(1, 'rgba(52, 55, 58, 0.16)');
  ctx.fillStyle = veil;
  ctx.fillRect(0, 0, 1024, 1024);
  ctx.restore();

  return textureFrom(canvas);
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
