'use client';

import { useEffect, useMemo } from 'react';
import { createSoftRectangleTexture } from './textures';

/** Two near-invisible planes: a laptop only in the loosest sense. */
export function Laptop() {
  const silhouette = useMemo(() => createSoftRectangleTexture(), []);
  useEffect(() => () => silhouette.dispose(), [silhouette]);

  return (
    <group position={[1.45, 0.84, -1.42]}>
      <mesh position={[0, 0.04, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1, 0.7]} />
        <meshBasicMaterial
          map={silhouette}
          color="#77716A"
          transparent
          opacity={0.018}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 0.28, -0.3]} rotation-x={-0.12} rotation-y={-0.24}>
        <planeGeometry args={[0.9, 0.5]} />
        <meshBasicMaterial
          map={silhouette}
          color="#A88A60"
          transparent
          opacity={0.03}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
