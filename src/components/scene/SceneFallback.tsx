'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

/**
 * Pure-CSS shallow water shown while WebGL loads or when it is unavailable.
 * The stone photograph sits below a moving surface and slides with the page.
 */
export function SceneFallback({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    element.style.setProperty('--fallback-wind', '0.08');
    element.style.setProperty('--fallback-pointer-x', '0');
    element.style.setProperty('--fallback-pointer-y', '0.3');
    element.style.setProperty('--fallback-scroll', '0');
    element.style.setProperty('--fallback-stone-shift', '0%');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let velocity = 0;
    let scrollTarget = 0;
    let stoneShift = 0;
    let lastY = window.scrollY;
    let lastTime = performance.now();
    let frame = 0;

    const onPointerMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -((event.clientY / window.innerHeight) * 2 - 1);
      element.style.setProperty('--fallback-pointer-x', x.toFixed(3));
      element.style.setProperty('--fallback-pointer-y', y.toFixed(3));
      velocity = Math.min(1, velocity + 0.09);
    };

    const onScroll = () => {
      const now = performance.now();
      const elapsed = now - lastTime;
      if (elapsed > 0) {
        velocity = Math.min(1, Math.abs(window.scrollY - lastY) / (elapsed / 1000) / 1800);
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollTarget = max > 0 ? window.scrollY / max : 0;
      lastY = window.scrollY;
      lastTime = now;
    };

    const tick = () => {
      velocity *= 0.94;
      stoneShift += (scrollTarget - stoneShift) * 0.055;
      element.style.setProperty('--fallback-wind', (0.08 + velocity * 0.92).toFixed(3));
      element.style.setProperty('--fallback-scroll', velocity.toFixed(3));
      element.style.setProperty('--fallback-stone-shift', `${(stoneShift * 5.5).toFixed(2)}%`);
      frame = window.requestAnimationFrame(tick);
    };

    onScroll();
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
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
      <div className="fallback-stone" />
      <div className="fallback-water" />
      <div className="fallback-ripple fallback-ripple-a" />
      <div className="fallback-ripple fallback-ripple-b" />

      <div className="atmosphere-layer">
        <div className="atmosphere-haze" />
        <div className="atmosphere-vignette" />
      </div>

      <div className="scene-scrim" />
    </div>
  );
}
