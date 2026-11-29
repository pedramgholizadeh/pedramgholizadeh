'use client';

import * as THREE from 'three';

/** Deterministic noise keeps the atmosphere stable between renders. */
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
  return texture;
}

/** Foggy exterior: muted daylight, blurred silhouettes, no scenery details. */
export function createExteriorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;
  const random = seededRandom(97);

  ctx.fillStyle = '#101215';
  ctx.fillRect(0, 0, 1024, 768);

  const daylight = ctx.createRadialGradient(560, 250, 20, 560, 300, 660);
  daylight.addColorStop(0, 'rgba(185,182,171,0.44)');
  daylight.addColorStop(0.28, 'rgba(150,151,149,0.26)');
  daylight.addColorStop(0.62, 'rgba(68,70,74,0.13)');
  daylight.addColorStop(1, 'rgba(7,8,9,0)');
  ctx.fillStyle = daylight;
  ctx.fillRect(0, 0, 1024, 768);

  ctx.filter = 'blur(38px)';
  for (let i = 0; i < 15; i += 1) {
    const x = random() * 1100 - 40;
    const width = 60 + random() * 180;
    const height = 120 + random() * 380;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(68,70,74,0.24)' : 'rgba(16,18,21,0.3)';
    ctx.fillRect(x, 768 - height, width, height);
  }

  for (let i = 0; i < 9; i += 1) {
    const y = 120 + random() * 560;
    const haze = ctx.createLinearGradient(0, y - 90, 0, y + 90);
    haze.addColorStop(0, 'rgba(185,182,171,0)');
    haze.addColorStop(0.5, `rgba(185,182,171,${0.02 + random() * 0.045})`);
    haze.addColorStop(1, 'rgba(185,182,171,0)');
    ctx.fillStyle = haze;
    ctx.fillRect(0, y - 90, 1024, 180);
  }
  ctx.filter = 'none';

  return textureFrom(canvas);
}

/** Layered smoky transparency. Dark, uneven, and never white. */
export function createFogTexture(seed = 7): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const random = seededRandom(seed);

  ctx.clearRect(0, 0, 512, 512);
  ctx.filter = 'blur(28px)';

  for (let i = 0; i < 26; i += 1) {
    const x = random() * 512;
    const y = random() * 512;
    const radius = 70 + random() * 170;
    const alpha = 0.035 + random() * 0.06;
    const warm = i % 6 === 0;
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, warm ? `rgba(181,154,114,${alpha})` : `rgba(119,118,114,${alpha * 0.72})`);
    gradient.addColorStop(0.56, `rgba(68,70,74,${alpha * 0.28})`);
    gradient.addColorStop(1, 'rgba(7,8,9,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);
  }

  ctx.filter = 'none';
  for (let i = 0; i < 10; i += 1) {
    const x = random() * 512;
    const y = random() * 512;
    const radius = 50 + random() * 130;
    const voidGradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    voidGradient.addColorStop(0, 'rgba(7,8,9,0.34)');
    voidGradient.addColorStop(1, 'rgba(7,8,9,0)');
    ctx.fillStyle = voidGradient;
    ctx.fillRect(0, 0, 512, 512);
  }

  const texture = textureFrom(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/** Soft amber scattering used for rays and hidden lamp spill. */
export function createGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, 256, 256);
  const glow = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  glow.addColorStop(0, 'rgba(185,182,171,0.26)');
  glow.addColorStop(0.24, 'rgba(181,154,114,0.12)');
  glow.addColorStop(0.62, 'rgba(68,70,74,0.03)');
  glow.addColorStop(1, 'rgba(7,8,9,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 256, 256);

  return textureFrom(canvas);
}

/** Sheer fabric: vertical folds, uneven transparency, soft woven grain. */
export function createCurtainTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  const random = seededRandom(211);

  ctx.clearRect(0, 0, 512, 1024);
  ctx.filter = 'blur(9px)';

  for (let x = 0; x < 512; x += 13) {
    const fold = Math.sin(x * 0.075) * 0.5 + 0.5;
    const alpha = 0.028 + fold * 0.065 + random() * 0.012;
    const stripe = ctx.createLinearGradient(x, 0, x + 13, 0);
    stripe.addColorStop(0, `rgba(218,217,213,${alpha * 0.35})`);
    stripe.addColorStop(0.45, `rgba(218,217,213,${alpha})`);
    stripe.addColorStop(1, `rgba(185,182,171,${alpha * 0.28})`);
    ctx.fillStyle = stripe;
    ctx.fillRect(x, 0, 14, 1024);
  }

  for (let i = 0; i < 26; i += 1) {
    const y = random() * 1024;
    const veil = ctx.createLinearGradient(0, y - 70, 0, y + 70);
    veil.addColorStop(0, 'rgba(218,217,213,0)');
    veil.addColorStop(0.5, `rgba(218,217,213,${0.012 + random() * 0.025})`);
    veil.addColorStop(1, 'rgba(218,217,213,0)');
    ctx.fillStyle = veil;
    ctx.fillRect(0, y - 70, 512, 140);
  }
  ctx.filter = 'none';

  return textureFrom(canvas);
}

/** A faint reflection baked into the glass, never a separate pane. */
export function createGlassReflectionTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, 512, 512);
  ctx.filter = 'blur(22px)';
  const diagonal = ctx.createLinearGradient(80, 0, 380, 512);
  diagonal.addColorStop(0, 'rgba(218,217,213,0)');
  diagonal.addColorStop(0.42, 'rgba(218,217,213,0.055)');
  diagonal.addColorStop(0.52, 'rgba(218,217,213,0.02)');
  diagonal.addColorStop(1, 'rgba(218,217,213,0)');
  ctx.fillStyle = diagonal;
  ctx.fillRect(0, 0, 512, 512);
  ctx.filter = 'none';

  return textureFrom(canvas);
}

/** Blurred rectangle: a suggestion of a surface, not an illustrated object. */
export function createSoftRectangleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, 256, 160);
  ctx.filter = 'blur(24px)';
  const wash = ctx.createLinearGradient(0, 0, 256, 160);
  wash.addColorStop(0, 'rgba(160,155,145,0.55)');
  wash.addColorStop(0.52, 'rgba(119,113,106,0.3)');
  wash.addColorStop(1, 'rgba(74,74,72,0.12)');
  ctx.fillStyle = wash;
  ctx.beginPath();
  ctx.roundRect(26, 22, 204, 116, 28);
  ctx.fill();
  ctx.filter = 'none';

  return textureFrom(canvas);
}
