'use client';

import { useEffect, useRef } from 'react';
import { useMotionPreference } from '@/hooks/useMotionPreference';
import { useI18n } from '@/i18n/LanguageProvider';

/** Two-layer cursor halo. The native pointer stays visible, including after locale swaps. */
export function CustomCursor() {
  const { finePointer, reducedMotion } = useMotionPreference();
  const { locale } = useI18n();
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const lastPointer = useRef({ x: 0, y: 0, seen: false });

  useEffect(() => {
    if (!locale || !lastPointer.current.seen) return;
    const { x, y } = lastPointer.current;
    if (dot.current) {
      dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      dot.current.style.opacity = '1';
    }
    if (ring.current) {
      ring.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ring.current.style.opacity = '1';
    }
  }, [locale]);

  useEffect(() => {
    if (!finePointer || reducedMotion) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...target };
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      target.x = event.clientX;
      target.y = event.clientY;
      lastPointer.current = { x: target.x, y: target.y, seen: true };
      ringPos.x = target.x;
      ringPos.y = target.y;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
        dot.current.style.opacity = '1';
      }
      if (ring.current) ring.current.style.opacity = '1';

      const eventTarget = event.target;
      const interactive =
        eventTarget instanceof Element
          ? eventTarget.closest('a, button, [data-cursor="interactive"]')
          : null;
      ring.current?.classList.toggle('is-interactive', Boolean(interactive));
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

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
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
