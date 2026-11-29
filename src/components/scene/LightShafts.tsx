'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '@/lib/sceneState';

interface LightShaftsProps {
  width: number;
  mobile: boolean;
  reducedMotion: boolean;
}

/**
 * Soft, irregular daylight volumes. Each shaft is a tapered ribbon that starts
 * at the window and dissolves into the room; no hard cones or laser edges.
 */
export function LightShafts({ width, mobile, reducedMotion }: LightShaftsProps) {
  const group = useRef<THREE.Group>(null);
  const offsets = useMemo(() => {
    if (mobile) return [-width * 0.24, width * 0.14, width * 0.4];
    return [-width * 0.34, -width * 0.12, width * 0.12, width * 0.34];
  }, [width]);

  const geometry = useMemo(() => createShaftGeometry(offsets), [offsets]);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uWind: { value: 0.08 },
          uScroll: { value: 0 },
          uOpacity: { value: mobile ? 0.09 : 0.15 },
          uColor: { value: new THREE.Color('#B9A27D') },
        },
        vertexShader: shaftVertexShader,
        fragmentShader: shaftFragmentShader,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    [mobile],
  );

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    material.uniforms.uTime.value = clock.elapsedTime;
    material.uniforms.uWind.value = sceneState.wind;
    material.uniforms.uScroll.value +=
      (Math.min(sceneState.scrollVelocity, 1) - material.uniforms.uScroll.value) *
      Math.min(1, dt * 3);
    if (group.current) {
      group.current.rotation.z =
        Math.sin(clock.elapsedTime * 0.011) * 0.004 +
        sceneState.scrollVelocity * 0.012 +
        sceneState.pointerVX * 0.004;
    }
  });

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  return (
    <group ref={group}>
      <mesh geometry={geometry} material={material} frustumCulled={false} />
    </group>
  );
}

function createShaftGeometry(offsets: number[]): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  offsets.forEach((offset, index) => {
    const startY = 4.9 - index * 0.16;
    const endY = -1.8 - (index % 2) * 0.5;
    const halfWidth = 0.34 + (index % 3) * 0.12;
    const drift = 1.85 + (index % 2) * 0.85;

    const corners: Array<[number, number, number]> = [
      [offset - halfWidth, startY, -4.72],
      [offset + halfWidth, startY, -4.72],
      [offset - drift - halfWidth * 1.7, endY, 0.9],
      [offset - drift + halfWidth * 1.7, endY, 0.9],
    ];

    corners.forEach(([x, y, z]) => positions.push(x, y, z));
    uvs.push(0, 0, 1, 0, 0, 1, 1, 1);

    const base = index * 4;
    indices.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
  });

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const shaftVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uWind;
  varying vec2 vUv;
  varying float vSeed;

  void main() {
    vUv = uv;
    vec3 p = position;
    vSeed = sin(position.x * 1.7 + position.y * 0.31) * 0.5 + 0.5;
    float sway = sin(uTime * 0.13 + position.x * 0.42 + uv.y * 2.1) * (0.035 + uWind * 0.055);
    p.x += sway * (0.25 + uv.y);
    p.y += sin(uTime * 0.09 + position.x) * 0.018 * uv.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const shaftFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uWind;
  uniform float uScroll;
  uniform float uOpacity;
  uniform vec3 uColor;
  varying vec2 vUv;
  varying float vSeed;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amplitude * noise(p);
      p *= 2.03;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 p = vec2(vUv.x * 3.6 + vSeed * 4.0, vUv.y * 2.4 - uTime * 0.028);
    float n = fbm(p + fbm(p * 0.6) * 0.65);
    float across = smoothstep(0.0, 0.42, vUv.x) * (1.0 - smoothstep(0.58, 1.0, vUv.x));
    float along = smoothstep(0.0, 0.15, vUv.y) * (1.0 - smoothstep(0.76, 1.0, vUv.y));
    float shimmer = 0.68 + n * 0.34;
    float energy = (0.78 + uWind * 0.32 + uScroll * 0.18) * uOpacity;
    gl_FragColor = vec4(uColor * shimmer, across * along * shimmer * energy);
  }
`;
