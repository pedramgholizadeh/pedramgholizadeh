'use client';

import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { useMotionPreference } from '@/hooks/useMotionPreference';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';
import { useSceneInput } from '@/hooks/useSceneInput';
import { SceneFallback } from './SceneFallback';
import { CameraRig } from './CameraRig';
import { Room } from './Room';
import { SceneDynamics } from './SceneDynamics';

export default function WorkspaceCanvas() {
  const webgl = useWebGLSupport();
  const { reducedMotion, finePointer } = useMotionPreference();
  const [mobile, setMobile] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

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

  if (webgl !== true) return <SceneFallback />;

  return (
    <div className="scene-root fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        className="scene-canvas"
        // Reduced motion renders a single static frame; hidden tabs stop rendering.
        frameloop={reducedMotion || !tabVisible ? 'demand' : 'always'}
        dpr={mobile ? 1 : [1, 1.5]}
        shadows={false}
        camera={{ position: [0, 1.65, 6.2], fov: 45, near: 0.1, far: 60 }}
        gl={{ antialias: !mobile, powerPreference: 'high-performance', alpha: false }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 0.72;
        }}
      >
        <color attach="background" args={['#050607']} />
        <fog attach="fog" args={['#050607', 10, 28]} />
        <Suspense fallback={null}>
          <SceneDynamics reducedMotion={reducedMotion} />
          <CameraRig reducedMotion={reducedMotion} finePointer={finePointer} mobile={mobile} />
          <Room mobile={mobile} reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>

      <div className="atmosphere-layer" aria-hidden="true">
        <div className="atmosphere-haze" />
        <div className="atmosphere-ray atmosphere-ray-a" />
        <div className="atmosphere-ray atmosphere-ray-b" />
        <div className="atmosphere-ray atmosphere-ray-c" />
        <div className="atmosphere-vignette" />
      </div>

      {/* Left and centre stay quiet so typography always wins. */}
      <div className="scene-scrim" />
    </div>
  );
}
