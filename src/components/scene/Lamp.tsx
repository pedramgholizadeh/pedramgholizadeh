'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

interface LampProps {
  position: [number, number, number];
  scale: number;
  glow: THREE.Texture;
  reducedMotion: boolean;
}

/**
 * A traditional floor lamp: weighted base, slender stem and flared warm shade.
 * It stays low in the mix — a recognisable silhouette dissolved by fog.
 */
export function Lamp({ position, scale, glow, reducedMotion }: LampProps) {
  const materials = useMemo(
    () => ({
      metal: new THREE.MeshStandardMaterial({
        color: '#1B1B1C',
        roughness: 0.72,
        metalness: 0.32,
      }),
      shade: new THREE.MeshStandardMaterial({
        color: '#C6A04A',
        emissive: new THREE.Color('#C6A04A'),
        emissiveIntensity: 0.32,
        roughness: 0.92,
        metalness: 0,
        transparent: true,
        opacity: 0.5,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      inner: new THREE.MeshBasicMaterial({
        color: '#E0BE74',
        transparent: true,
        opacity: 0.09,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    }),
    [],
  );

  useEffect(
    () => () => {
      materials.metal.dispose();
      materials.shade.dispose();
      materials.inner.dispose();
    },
    [materials],
  );

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.04, 0]} material={materials.metal}>
        <cylinderGeometry args={[0.4, 0.47, 0.08, 24]} />
      </mesh>
      <mesh position={[0, 1.5, 0]} material={materials.metal}>
        <cylinderGeometry args={[0.022, 0.026, 2.9, 12]} />
      </mesh>
      <mesh position={[0, 3.03, 0]} material={materials.shade}>
        <cylinderGeometry args={[0.32, 0.62, 0.7, 24, 1, true]} />
      </mesh>
      <mesh position={[0, 3.01, 0]} material={materials.inner}>
        <cylinderGeometry args={[0.26, 0.52, 0.62, 24, 1, true]} />
      </mesh>
      <mesh position={[0, 3.41, 0]} material={materials.metal}>
        <sphereGeometry args={[0.045, 12, 8]} />
      </mesh>

      <sprite position={[0, 3.02, 0.08]} scale={[2.7, 2.7, 1]}>
        <spriteMaterial
          map={glow}
          color="#C6A04A"
          transparent
          opacity={reducedMotion ? 0.075 : 0.1}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </sprite>
      <sprite position={[0, 2.94, 0.2]} scale={[5.1, 5.1, 1]}>
        <spriteMaterial
          map={glow}
          color={WARM_LIGHT}
          transparent
          opacity={0.045}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </sprite>
      <pointLight position={[0, 2.92, 0.12]} intensity={0.36} distance={4.1} color="#C6A04A" />
    </group>
  );
}

const WARM_LIGHT = '#C6A04A';
