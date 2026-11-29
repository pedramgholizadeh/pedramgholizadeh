'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '@/lib/sceneState';
import { damp } from '@/lib/utils';
import type { SectionId } from '@/types';

type Shot = { position: [number, number, number]; lookAt: [number, number, number] };

/**
 * One vantage point per section, always looking down into the same wet surface.
 * Movement stays small: the water reacts to input, the camera only settles.
 */
const desktopShots: Record<SectionId, Shot> = {
  hero: { position: [0, 6.4, 5.6], lookAt: [0, 0, 0] },
  about: { position: [-0.18, 6.25, 5.45], lookAt: [0.12, 0, 0.05] },
  experience: { position: [0.16, 6.5, 5.35], lookAt: [-0.08, 0, -0.1] },
  businesses: { position: [-0.12, 6.3, 5.6], lookAt: [0.14, 0, 0.02] },
  collaborations: { position: [0.14, 6.45, 5.45], lookAt: [-0.12, 0, -0.05] },
  github: { position: [-0.06, 6.55, 5.3], lookAt: [0.08, 0, -0.08] },
  contact: { position: [0.04, 6.35, 5.75], lookAt: [-0.04, 0, 0.06] },
};

const mobileShots: Record<SectionId, Shot> = {
  hero: { position: [0, 6.8, 5.2], lookAt: [0, 0, 0] },
  about: { position: [-0.08, 6.65, 5.1], lookAt: [0.06, 0, 0.02] },
  experience: { position: [0.08, 6.9, 5], lookAt: [-0.05, 0, -0.04] },
  businesses: { position: [-0.06, 6.7, 5.25], lookAt: [0.07, 0, 0.01] },
  collaborations: { position: [0.07, 6.85, 5.1], lookAt: [-0.06, 0, -0.03] },
  github: { position: [-0.03, 6.95, 4.95], lookAt: [0.04, 0, -0.04] },
  contact: { position: [0.02, 6.75, 5.35], lookAt: [-0.02, 0, 0.03] },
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
    const parallaxX = finePointer && sceneState.engaged ? sceneState.pointerX * 0.06 : 0;
    const parallaxY = finePointer && sceneState.engaged ? sceneState.pointerY * 0.035 : 0;
    const driftX = Math.sin(state.clock.elapsedTime * 0.09) * 0.015;
    const driftY = Math.cos(state.clock.elapsedTime * 0.07) * 0.01;

    desired.current.set(
      shot.position[0] + parallaxX + driftX,
      shot.position[1] + parallaxY + driftY,
      shot.position[2],
    );
    desiredLook.current.set(
      shot.lookAt[0] + parallaxX * 0.28 + sceneState.pointerVX * 0.008,
      shot.lookAt[1] + parallaxY * 0.22,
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
