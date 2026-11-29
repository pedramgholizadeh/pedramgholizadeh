'use client';

import { useEffect, useMemo } from 'react';
import { createSoftRectangleTexture } from './textures';

/** A horizontal shadow that only suggests a workspace surface. */
export function Desk() {
  const shadow = useMemo(() => createSoftRectangleTexture(), []);
  useEffect(() => () => shadow.dispose(), [shadow]);

  return (
    <group>
      <mesh position={[0, 0.76, -1.55]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[5.4, 1.9]} />
        <meshBasicMaterial
          map={shadow}
          color="#77716A"
          transparent
          opacity={0.028}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 0.42, -2]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[4.6, 1.2]} />
        <meshBasicMaterial map={shadow} color="#050607" transparent opacity={0.04} depthWrite={false} />
      </mesh>
    </group>
  );
}
