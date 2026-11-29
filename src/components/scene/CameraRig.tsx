'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '@/lib/sceneState';
import { damp } from '@/lib/utils';
import type { SectionId } from '@/types';

type Shot = { position: [number, number, number]; lookAt: [number, number, number] };

/**
 * One physical vantage point per section, all looking into the same right-side
 * window. Movement is deliberately small so the room never jumps or becomes a
 * separate background per section.
 */
const desktopShots: Record<SectionId, Shot> = {
  hero: { position: [0, 1.65, 6.2], lookAt: [1.95, 2.55, -4.8] },
  about: { position: [-0.12, 1.52, 5.85], lookAt: [1.85, 2.45, -4.8] },
  experience: { position: [-0.3, 1.7, 5.5], lookAt: [1.75, 2.6, -4.8] },
  businesses: { position: [0.22, 1.58, 5.65], lookAt: [2.05, 2.4, -4.8] },
  collaborations: { position: [-0.18, 1.62, 6], lookAt: [1.8, 2.5, -4.8] },
  experiments: { position: [0.12, 1.5, 5.4], lookAt: [1.95, 2.3, -4.8] },
  github: { position: [0, 1.72, 5.9], lookAt: [1.9, 2.5, -4.8] },
  contact: { position: [0, 1.68, 6.5], lookAt: [1.95, 2.55, -4.8] },
};

const mobileShots: Record<SectionId, Shot> = {
  hero: { position: [0, 1.68, 6.3], lookAt: [0.72, 2.5, -4.8] },
  about: { position: [-0.06, 1.56, 6.05], lookAt: [0.66, 2.45, -4.8] },
  experience: { position: [-0.12, 1.72, 5.85], lookAt: [0.62, 2.58, -4.8] },
  businesses: { position: [0.08, 1.6, 5.95], lookAt: [0.78, 2.42, -4.8] },
  collaborations: { position: [-0.08, 1.64, 6.15], lookAt: [0.68, 2.5, -4.8] },
  experiments: { position: [0.06, 1.55, 5.8], lookAt: [0.74, 2.36, -4.8] },
  github: { position: [0, 1.74, 6.05], lookAt: [0.7, 2.5, -4.8] },
  contact: { position: [0, 1.7, 6.55], lookAt: [0.72, 2.55, -4.8] },
};

interface CameraRigProps {
  reducedMotion: boolean;
  finePointer: boolean;
  mobile: boolean;
}

export function CameraRig({ reducedMotion, finePointer, mobile }: CameraRigProps) {
  const { camera } = useThree();
  const shots = mobile ? mobileShots : desktopShots;
  const position = useRef(new THREE.Vector3(...shots.hero.position));
  const lookAt = useRef(new THREE.Vector3(...shots.hero.lookAt));
  const desired = useRef(new THREE.Vector3());
  const desiredLook = useRef(new THREE.Vector3());

  useFrame((state, delta) => {
    const shot = shots[sceneState.chapter] ?? shots.hero;

    if (reducedMotion) {
      camera.position.set(...shot.position);
      camera.lookAt(...shot.lookAt);
      return;
    }

    const dt = Math.min(delta, 0.05);
    const parallaxX = finePointer && sceneState.engaged ? sceneState.pointerX * 0.075 : 0;
    const parallaxY = finePointer && sceneState.engaged ? sceneState.pointerY * 0.045 : 0;
    const driftX = Math.sin(state.clock.elapsedTime * 0.1) * 0.018;
    const driftY = Math.cos(state.clock.elapsedTime * 0.08) * 0.012;

    desired.current.set(
      shot.position[0] + parallaxX + driftX,
      shot.position[1] + parallaxY + driftY,
      shot.position[2],
    );
    desiredLook.current.set(
      shot.lookAt[0] + parallaxX * 0.3 + sceneState.pointerVX * 0.01,
      shot.lookAt[1] + parallaxY * 0.26,
      shot.lookAt[2],
    );

    position.current.x = damp(position.current.x, desired.current.x, 1.4, dt);
    position.current.y = damp(position.current.y, desired.current.y, 1.4, dt);
    position.current.z = damp(position.current.z, desired.current.z, 1, dt);
    lookAt.current.x = damp(lookAt.current.x, desiredLook.current.x, 1.7, dt);
    lookAt.current.y = damp(lookAt.current.y, desiredLook.current.y, 1.7, dt);
    lookAt.current.z = damp(lookAt.current.z, desiredLook.current.z, 1.7, dt);

    camera.position.copy(position.current);
    camera.lookAt(lookAt.current);
  });

  return null;
}
