'use client';

import { useEffect, useMemo } from 'react';
import { createSoftRectangleTexture } from './textures';

/** A faint rectangular haze where a screen might be. No interface, no code. */
export function Monitor() {
  const silhouette = useMemo(() => createSoftRectangleTexture(), []);
  useEffect(() => () => silhouette.dispose(), [silhouette]);

  return (
    <group position={[-0.8, 0, -1.95]}>
      <mesh position={[0, 1.42, 0]}>
        <planeGeometry args={[2.1, 1.2]} />
        <meshBasicMaterial
          map={silhouette}
          color="#A88A60"
          transparent
          opacity={0.05}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
