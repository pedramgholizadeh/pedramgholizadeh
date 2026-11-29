'use client';

import { useEffect } from 'react';
import { sceneState } from '@/lib/sceneState';
import { clamp } from '@/lib/utils';

/**
 * Writes pointer and scroll energy into the shared scene state with passive
 * listeners. Mouse, pen and touch drags all generate a small airflow impulse;
 * nothing here updates React state.
 */
export function useSceneInput(pointerEnabled: boolean, scrollEnabled = true): void {
  useEffect(() => {
    if (!pointerEnabled) {
      sceneState.pointerX = 0;
      sceneState.pointerY = 0;
      sceneState.pointerVX = 0;
      sceneState.pointerVY = 0;
      sceneState.lastPointerTime = 0;
    }

    const onPointerMove = (event: PointerEvent) => {
      if (!pointerEnabled) return;
      if (
        event.pointerType !== 'mouse' &&
        event.pointerType !== 'pen' &&
        event.pointerType !== 'touch'
      ) {
        return;
      }

      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -((event.clientY / window.innerHeight) * 2 - 1);
      const now = performance.now();

      if (sceneState.lastPointerTime > 0) {
        const elapsed = Math.max(now - sceneState.lastPointerTime, 8);
        const vx = ((x - sceneState.pointerX) / (elapsed / 1000)) * 0.04;
        const vy = ((y - sceneState.pointerY) / (elapsed / 1000)) * 0.04;
        sceneState.pointerVX = clamp(sceneState.pointerVX * 0.55 + vx, -1.4, 1.4);
        sceneState.pointerVY = clamp(sceneState.pointerVY * 0.55 + vy, -1.4, 1.4);
      }

      sceneState.pointerX = x;
      sceneState.pointerY = y;
      sceneState.lastPointerX = event.clientX;
      sceneState.lastPointerY = event.clientY;
      sceneState.lastPointerTime = now;
      sceneState.engaged = true;
    };

    const resetPointerVelocity = () => {
      sceneState.lastPointerTime = 0;
    };

    const onScroll = () => {
      if (!scrollEnabled) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const now = performance.now();
      const elapsed = sceneState.lastScrollTime ? now - sceneState.lastScrollTime : 0;

      if (elapsed > 0) {
        const pixelsPerSecond = Math.abs(y - sceneState.lastScrollY) / (elapsed / 1000);
        sceneState.scrollVelocity = Math.min(1, pixelsPerSecond / 1800);
      }

      sceneState.lastScrollY = y;
      sceneState.lastScrollTime = now;
      sceneState.progress = max > 0 ? y / max : 0;
      sceneState.engaged = true;
    };

    const onVisibility = () => {
      sceneState.active = !document.hidden;
    };

    onScroll();
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', resetPointerVelocity, { passive: true });
    window.addEventListener('pointerup', resetPointerVelocity, { passive: true });
    window.addEventListener('pointercancel', resetPointerVelocity, { passive: true });
    if (scrollEnabled) window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', resetPointerVelocity);
      window.removeEventListener('pointerup', resetPointerVelocity);
      window.removeEventListener('pointercancel', resetPointerVelocity);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [pointerEnabled, scrollEnabled]);
}
