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

/** Soft daylight ribbons: a cheap gradient, no per-pixel noise. */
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
          uOpacity: { value: mobile ? 0.1 : 0.17 },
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

  useFrame(({ clock }) => {
    if (reducedMotion || !group.current) return;
    group.current.rotation.z =
      Math.sin(clock.elapsedTime * 0.011) * 0.004 +
      sceneState.scrollVelocity * 0.012 +
      sceneState.pointerVX * 0.004;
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
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const shaftFragmentShader = /* glsl */ `
  uniform float uOpacity;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    float across = smoothstep(0.0, 0.42, vUv.x) * (1.0 - smoothstep(0.58, 1.0, vUv.x));
    float along = smoothstep(0.0, 0.15, vUv.y) * (1.0 - smoothstep(0.76, 1.0, vUv.y));
    float falloff = 0.72 + 0.28 * (1.0 - vUv.y);
    gl_FragColor = vec4(uColor * falloff, across * along * falloff * uOpacity);
  }
`;
