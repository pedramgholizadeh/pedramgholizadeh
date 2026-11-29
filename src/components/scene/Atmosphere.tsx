'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '@/lib/sceneState';
import { createFogTexture, createGlowTexture } from './textures';

interface AtmosphereProps {
  width: number;
  height: number;
  mobile: boolean;
  reducedMotion: boolean;
}

interface FogLayerConfig {
  z: number;
  y: number;
  scale: number;
  opacity: number;
  speed: number;
  seed: number;
  tint?: string;
  additive?: boolean;
}

/**
 * Smoke is baked once into small canvas textures, then only texture offsets and
 * mesh transforms change per frame. No per-pixel fbm, no full-screen shader loop:
 * the atmosphere stays soft while the frame budget stays cheap.
 */
const fogLayers: FogLayerConfig[] = [
  { z: -3.5, y: 2.7, scale: 1.0, opacity: 0.78, speed: 0.007, seed: 7 },
  { z: -2.2, y: 1.9, scale: 1.12, opacity: 0.64, speed: 0.009, seed: 19 },
  { z: -1.6, y: 2.3, scale: 0.72, opacity: 0.52, speed: 0.013, seed: 57, tint: '#B9A27D', additive: true },
  { z: -0.9, y: 1.1, scale: 1.24, opacity: 0.5, speed: 0.006, seed: 31 },
  { z: -0.2, y: 0.7, scale: 0.86, opacity: 0.44, speed: 0.015, seed: 71, tint: '#9A9C9E', additive: true },
  { z: 0.5, y: 0.35, scale: 1.36, opacity: 0.36, speed: 0.008, seed: 43 },
];

export function VolumetricFog({ width, height, mobile, reducedMotion }: AtmosphereProps) {
  const group = useRef<THREE.Group>(null);
  const activeLayers = useMemo(() => (mobile ? fogLayers.slice(0, 3) : fogLayers), [mobile]);
  const size = useMemo<[number, number]>(() => [width * 1.85, height * 1.15], [width, height]);

  const layers = useMemo(
    () =>
      activeLayers.map((layer) => {
        const texture = createFogTexture(layer.seed);
        const material = new THREE.MeshBasicMaterial({
          map: texture,
          color: layer.tint ?? '#FFFFFF',
          transparent: true,
          opacity: layer.opacity * (mobile ? 0.8 : 1),
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: layer.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
          toneMapped: false,
        });
        return { texture, material };
      }),
    [activeLayers, mobile],
  );

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const wind = sceneState.wind;

    layers.forEach(({ texture }, index) => {
      const layer = activeLayers[index];
      texture.offset.x = (texture.offset.x + dt * layer.speed * (1 + wind * 2.4)) % 1;
      texture.offset.y =
        (texture.offset.y +
          dt * layer.speed * 0.35 * (1 + Math.max(sceneState.scrollVelocity, 0) * 1.5)) %
        1;
    });

    if (group.current) {
      group.current.children.forEach((child, index) => {
        child.position.x = sceneState.pointerVX * 0.07;
        child.position.y = activeLayers[index].y + sceneState.pointerVY * 0.04;
      });
    }
  });

  useEffect(
    () => () => {
      layers.forEach(({ texture, material }) => {
        texture.dispose();
        material.dispose();
      });
    },
    [layers],
  );

  return (
    <group ref={group}>
      {activeLayers.map((layer, index) => (
        <mesh
          key={layer.seed}
          position={[0, layer.y, layer.z]}
          material={layers[index].material}
          frustumCulled={false}
        >
          <planeGeometry args={[size[0] * layer.scale, size[1] * layer.scale]} />
        </mesh>
      ))}
    </group>
  );
}

/** A few soft motes, drawn in one call; no per-particle shader work. */
export function AirParticles({ width, height, mobile, reducedMotion }: AtmosphereProps) {
  const group = useRef<THREE.Points>(null);
  const texture = useMemo(() => createGlowTexture(), []);
  const geometry = useMemo(
    () => createParticleGeometry(mobile ? 30 : 64, width, height),
    [mobile, width, height],
  );
  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        map: texture,
        size: 0.115,
        sizeAttenuation: true,
        transparent: true,
        opacity: mobile ? 0.16 : 0.24,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true,
        toneMapped: false,
      }),
    [mobile, texture],
  );

  useFrame(({ clock }) => {
    if (reducedMotion || !group.current) return;
    group.current.position.x =
      Math.sin(clock.elapsedTime * 0.05) * 0.1 + sceneState.pointerVX * 0.06;
    group.current.position.y = Math.cos(clock.elapsedTime * 0.04) * 0.07;
  });

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
      texture.dispose();
    },
    [geometry, material, texture],
  );

  return <points ref={group} geometry={geometry} material={material} frustumCulled={false} />;
}

function createParticleGeometry(count: number, width: number, height: number): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  let state = 9137;
  const random = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const ash = new THREE.Color('#77736D');
  const amber = new THREE.Color('#C6A04A');

  for (let index = 0; index < count; index += 1) {
    positions[index * 3] = (random() - 0.42) * width;
    positions[index * 3 + 1] = -1.6 + random() * (height + 1.2);
    positions[index * 3 + 2] = -4.5 + random() * 5.2;
    const color = random() > 0.76 ? amber : ash;
    colors[index * 3] = color.r;
    colors[index * 3 + 1] = color.g;
    colors[index * 3 + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geometry;
}
