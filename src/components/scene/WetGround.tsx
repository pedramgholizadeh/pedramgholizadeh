'use client';

import { useEffect, useMemo, useState } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '@/lib/sceneState';

interface WetGroundProps {
  mobile: boolean;
  reducedMotion: boolean;
}

/**
 * The stone photograph sits under a shallow moving surface. Pointer motion
 * sends ripples through the water; scroll slides the photograph and adds a
 * small sideways drift, so the stones move with the page.
 */
export function WetGround({ mobile, reducedMotion }: WetGroundProps) {
  const texture = useLoader(THREE.TextureLoader, '/images/stone-background.jpg');
  const [baked, setBaked] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.anisotropy = 8;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.needsUpdate = true;
  }, [texture]);

  // Stamp the finish name into the stone itself, so the water distortion and
  // scroll movement carry it along with the surface instead of floating above.
  useEffect(() => {
    const image = texture.image as HTMLImageElement | undefined;
    if (!image) return;

    const width = 2048;
    const height = Math.round((image.height / image.width) * width);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(image, 0, 0, width, height);
    ctx.save();
    ctx.translate(width * 0.65, height * 0.38);
    ctx.rotate(-0.14);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.filter = 'blur(3px)';
    ctx.font = `600 ${Math.round(width * 0.034)}px Arial, Helvetica, sans-serif`;
    ctx.fillStyle = 'rgba(236, 232, 220, 0.3)';
    ctx.fillText('Pebble Tec & Pebble Sheen', 0, 0);
    ctx.restore();

    const next = new THREE.CanvasTexture(canvas);
    next.colorSpace = THREE.SRGBColorSpace;
    next.anisotropy = 8;
    next.minFilter = THREE.LinearMipmapLinearFilter;
    next.magFilter = THREE.LinearFilter;
    next.needsUpdate = true;
    setBaked(next);

    return () => next.dispose();
  }, [texture]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: texture },
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0.3) },
          uPointerVel: { value: new THREE.Vector2(0, 0) },
          uScroll: { value: 0 },
          uProgress: { value: 0 },
        },
        vertexShader: waterVertexShader,
        fragmentShader: waterFragmentShader,
        toneMapped: false,
      }),
    [texture],
  );

  useEffect(() => () => material.dispose(), [material]);

  useEffect(() => {
    material.uniforms.uMap.value = baked ?? texture;
    material.needsUpdate = true;
  }, [baked, material, texture]);

  useFrame(({ clock }, delta) => {
    const time = clock.elapsedTime;
    const uniforms = material.uniforms;

    if (reducedMotion) {
      uniforms.uTime.value = 0;
      uniforms.uPointer.value.set(0, 0.3);
      uniforms.uPointerVel.value.set(0, 0);
      uniforms.uScroll.value = 0;
      uniforms.uProgress.value = 0;
      return;
    }

    uniforms.uTime.value = time;
    (uniforms.uPointer.value as THREE.Vector2).set(sceneState.pointerX, sceneState.pointerY);

    const now = performance.now();
    const pointerActive = sceneState.lastPointerTime > 0 && now - sceneState.lastPointerTime < 120;
    const scrollActive = sceneState.lastScrollTime > 0 && now - sceneState.lastScrollTime < 160;
    const pointerTargetX = pointerActive ? sceneState.pointerVX : 0;
    const pointerTargetY = pointerActive ? sceneState.pointerVY : 0;
    const scrollTarget = scrollActive ? Math.min(sceneState.scrollVelocity, 1) : 0;

    const pointerVelocity = uniforms.uPointerVel.value as THREE.Vector2;
    const pointerEase = Math.min(1, delta * 7);
    pointerVelocity.x += (pointerTargetX - pointerVelocity.x) * pointerEase;
    pointerVelocity.y += (pointerTargetY - pointerVelocity.y) * pointerEase;
    uniforms.uScroll.value +=
      (scrollTarget - uniforms.uScroll.value) * Math.min(1, delta * 6);
    uniforms.uProgress.value +=
      (sceneState.progress - uniforms.uProgress.value) * Math.min(1, delta * 5);
  });

  return (
    <mesh
      rotation-x={-Math.PI / 2}
      position={[0, -0.02, 0]}
      material={material}
      frustumCulled={false}
    >
      <planeGeometry args={[mobile ? 28 : 26, mobile ? 21.1 : 19.6]} />
    </mesh>
  );
}

const waterVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const waterFragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec2 uPointerVel;
  uniform float uScroll;
  uniform float uProgress;
  varying vec2 vUv;

  void main() {
    float time = uTime;
    float speed = min(length(uPointerVel), 1.6);
    vec2 pointer = (uPointer + 1.0) * 0.5;

    // Crop a small margin so the photograph can travel without showing an edge.
    vec2 uv = (vUv - 0.5) * 0.86 + 0.5;
    uv.y += uProgress * 0.085 + uScroll * 0.02;
    uv.x += (uProgress - 0.5) * 0.026;

    // Slow surface movement.
    uv += vec2(
      sin(uv.y * 25.0 + time * 0.46),
      cos(uv.x * 19.0 - time * 0.38)
    ) * 0.0017;

    // Pointer ripple, strongest where the cursor is.
    vec2 delta = uv - pointer;
    delta.x *= 1.33;
    float distanceToPointer = length(delta);
    vec2 direction = delta / max(distanceToPointer, 0.001);
    float ring = sin(distanceToPointer * 54.0 - time * 4.2) *
                 exp(-distanceToPointer * 7.0) *
                 (0.35 + speed * 1.15);
    uv += direction * ring * 0.0062;

    vec3 stone = texture2D(uMap, clamp(uv, 0.002, 0.998)).rgb;

    // Grade the photograph into the site palette without hiding the stones.
    float luma = dot(stone, vec3(0.299, 0.587, 0.114));
    stone = mix(vec3(luma), stone, 0.72);
    stone *= vec3(0.76, 0.79, 0.79);
    stone += vec3(0.004, 0.007, 0.01);

    // Water caustics drifting over the aggregate.
    float causticA = sin(uv.x * 38.0 + time * 0.55) *
                     sin(uv.y * 31.0 - time * 0.47);
    float causticB = sin((uv.x + uv.y) * 47.0 - time * 0.32);
    stone += vec3(0.16, 0.17, 0.15) *
             (0.5 + 0.5 * causticA) *
             (0.5 + 0.5 * causticB) * 0.15;

    // A thin wet sheen and a glint that follows the pointer ripple.
    float sheen = pow(0.5 + 0.5 * sin((uv.x * 1.3 + uv.y) * 31.0 + time * 1.15), 7.0);
    stone += vec3(0.21, 0.22, 0.2) * sheen * 0.055;
    stone += vec3(0.2, 0.21, 0.18) * ring * 0.1;

    float depth = smoothstep(0.05, 0.7, distance(vUv, vec2(0.58, 0.48)));
    stone *= 1.0 - depth * 0.28;

    gl_FragColor = vec4(stone, 1.0);
  }
`;
