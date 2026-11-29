'use client';

import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useMotionPreference } from '@/hooks/useMotionPreference';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';
import { useSceneInput } from '@/hooks/useSceneInput';
import { SceneFallback } from './SceneFallback';
import { CameraRig } from './CameraRig';
import { SmokeVeil } from './SmokeVeil';
import { WetGround } from './WetGround';
import { SceneDynamics } from './SceneDynamics';

export default function WorkspaceCanvas() {
  const webgl = useWebGLSupport();
  const { reducedMotion, finePointer } = useMotionPreference();
  const [mobile, setMobile] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [degraded, setDegraded] = useState(false);
  const onDegrade = useCallback(() => setDegraded(true), []);

  useSceneInput(finePointer && !reducedMotion, !reducedMotion);

  useEffect(() => {
    const sizeQuery = window.matchMedia('(max-width: 767px)');
    const updateSize = () => setMobile(sizeQuery.matches);
    updateSize();
    sizeQuery.addEventListener('change', updateSize);

    const updateVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', updateVisibility);

    return () => {
      sizeQuery.removeEventListener('change', updateSize);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  if (webgl !== true || degraded) return <SceneFallback />;

  return (
    <div className="scene-root fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        className="scene-canvas"
        // Reduced motion renders a single static frame; hidden tabs stop rendering.
        frameloop={reducedMotion || !tabVisible ? 'demand' : 'always'}
        dpr={1}
        shadows={false}
        camera={{ position: [0, 6.4, 5.6], fov: 48, near: 0.1, far: 60 }}
        gl={{ antialias: false, powerPreference: 'high-performance', alpha: false }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 0.86;
        }}
      >
        <color attach="background" args={['#050607']} />
        <fog attach="fog" args={['#050607', 16, 34]} />
        <Suspense fallback={null}>
          <SceneDynamics reducedMotion={reducedMotion} />
          <FrameBudget mobile={mobile} onDegrade={onDegrade} />
          <CameraRig reducedMotion={reducedMotion} finePointer={finePointer} mobile={mobile} />
          <WetGround mobile={mobile} reducedMotion={reducedMotion} />
          <SmokeVeil reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>

      <div className="atmosphere-layer" aria-hidden="true">
        <div className="atmosphere-haze" />
        <div className="atmosphere-vignette" />
      </div>

      {/* Left and centre stay quiet so typography always wins. */}
      <div className="scene-scrim" />
    </div>
  );
}

/** Swaps to the CSS atmosphere if the GPU cannot keep a usable frame pace. */
function FrameBudget({
  mobile,
  onDegrade,
}: {
  mobile: boolean;
  onDegrade: () => void;
}) {
  const frames = useRef(0);
  const slow = useRef(0);

  useFrame((_, delta) => {
    frames.current += 1;
    if (frames.current < 90) return;
    if (delta > 1 / 30) slow.current += 1;
    else slow.current = Math.max(0, slow.current - 2);

    if (slow.current > (mobile ? 45 : 80)) onDegrade();
  });

  return null;
}
