'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

/**
 * Pure-CSS atmosphere shown while WebGL loads or when it is unavailable.
 * A single right-side opening, drifting haze and a blurred lamp silhouette —
 * no four-pane grid and no literal icon geometry.
 */
export function SceneFallback({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    element.style.setProperty('--fallback-wind', '0.08');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let velocity = 0;
    let lastY = window.scrollY;
    let lastTime = performance.now();
    let frame = 0;

    const onScroll = () => {
      const now = performance.now();
      const elapsed = now - lastTime;
      if (elapsed > 0) {
        velocity = Math.min(1, Math.abs(window.scrollY - lastY) / (elapsed / 1000) / 1800);
      }
      lastY = window.scrollY;
      lastTime = now;
    };

    const tick = () => {
      velocity *= 0.94;
      element.style.setProperty('--fallback-wind', (0.08 + velocity * 0.92).toFixed(3));
      frame = window.requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={root}
      className={cn('scene-root fixed inset-0 z-0 overflow-hidden bg-[#050607]', className)}
      aria-hidden="true"
    >
      <div className="fallback-smoke fallback-smoke-a" />
      <div className="fallback-smoke fallback-smoke-b" />

      <div className="fallback-window">
        <div className="fallback-glass" />
        <div className="fallback-fog" />
        <div className="fallback-curtain" />
        <div className="fallback-window-frame" />
      </div>

      <div className="fallback-lamp">
        <span className="fallback-lamp-shade" />
        <span className="fallback-lamp-stem" />
        <span className="fallback-lamp-base" />
      </div>

      <div className="atmosphere-layer">
        <div className="atmosphere-haze" />
        <div className="atmosphere-ray atmosphere-ray-a" />
        <div className="atmosphere-ray atmosphere-ray-b" />
        <div className="atmosphere-ray atmosphere-ray-c" />
        <div className="atmosphere-vignette" />
      </div>

      <div className="scene-scrim" />
    </div>
  );
}
