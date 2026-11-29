'use client';

import { useFrame } from '@react-three/fiber';
import { sceneState } from '@/lib/sceneState';
import { damp } from '@/lib/utils';

/**
 * Single owner of the scene's damped energy. Scroll speed and pointer speed are
 * impulses: they spike on interaction, then settle back to a calm ambient wind.
 */
export function SceneDynamics({ reducedMotion }: { reducedMotion: boolean }) {
  useFrame((_, delta) => {
    if (reducedMotion) {
      sceneState.scrollVelocity = 0;
      sceneState.pointerVX = 0;
      sceneState.pointerVY = 0;
      sceneState.wind = 0.08;
      return;
    }

    const dt = Math.min(delta, 0.05);
    sceneState.scrollVelocity = damp(sceneState.scrollVelocity, 0, 2.1, dt);
    sceneState.pointerVX = damp(sceneState.pointerVX, 0, 3.2, dt);
    sceneState.pointerVY = damp(sceneState.pointerVY, 0, 3.2, dt);

    const scrollWind = Math.min(sceneState.scrollVelocity, 1) * 0.68;
    const pointerWind = Math.min(
      1,
      Math.hypot(sceneState.pointerVX, sceneState.pointerVY) * 0.35,
    );
    const ambient = 0.08 + sceneState.progress * 0.06;
    sceneState.wind = damp(sceneState.wind, ambient + scrollWind + pointerWind, 1.6, dt);
  });

  return null;
}
