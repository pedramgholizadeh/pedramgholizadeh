'use client';

import { useEffect, useRef } from 'react';
import { useMotionPreference } from '@/hooks/useMotionPreference';

/** Two-layer cursor with damping. Desktop fine pointers only. */
export function CustomCursor() {
  const { finePointer, reducedMotion } = useMotionPreference();
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!finePointer || reducedMotion) return;

    document.body.classList.add('cursor-none');
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...target };
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
        dot.current.style.opacity = '1';
      }
      if (ring.current) ring.current.style.opacity = '1';

      const interactive = (event.target as HTMLElement | null)?.closest(
        'a, button, [data-cursor="interactive"]',
      );
      ring.current?.classList.toggle('is-interactive', Boolean(interactive));
    };

    const onLeave = () => {
      if (dot.current) dot.current.style.opacity = '0';
      if (ring.current) ring.current.style.opacity = '0';
    };

    const tick = () => {
      ringPos.x += (target.x - ringPos.x) * 0.16;
      ringPos.y += (target.y - ringPos.y) * 0.16;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      document.body.classList.remove('cursor-none');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [finePointer, reducedMotion]);

  if (!finePointer || reducedMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70]" aria-hidden="true">
      <div
        ref={ring}
        className="absolute -ml-5 -mt-5 h-10 w-10 rounded-full border border-gold/55 opacity-0 transition-[width,height,border-color,opacity] duration-300 [&.is-interactive]:-ml-7 [&.is-interactive]:-mt-7 [&.is-interactive]:h-14 [&.is-interactive]:w-14 [&.is-interactive]:border-gold"
      />
      <div
        ref={dot}
        className="absolute -ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-gold opacity-0"
      />
    </div>
  );
}
