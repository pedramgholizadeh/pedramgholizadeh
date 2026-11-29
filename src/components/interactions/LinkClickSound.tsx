'use client';

import { useEffect, useRef } from 'react';

/**
 * A short, synthesised click for anchor navigation. No audio file is loaded;
 * the Web Audio context is created on the first real user click.
 */
export function LinkClickSound() {
  const contextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const play = () => {
      try {
        const AudioContextClass =
          window.AudioContext ??
          (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioContextClass) return;

        const context = contextRef.current ?? new AudioContextClass();
        contextRef.current = context;
        if (context.state === 'suspended') void context.resume();

        const now = context.currentTime;
        const oscillator = context.createOscillator();
        const gain = context.createGain();

        oscillator.type = 'triangle';
        oscillator.frequency.setValueAtTime(920, now);
        oscillator.frequency.exponentialRampToValueAtTime(240, now + 0.045);
        gain.gain.setValueAtTime(0.055, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(now);
        oscillator.stop(now + 0.075);
      } catch {
        // Audio is decorative; a blocked context must never block navigation.
      }
    };

    const onClick = (event: MouseEvent) => {
      if (event.button !== 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (!target.closest('a[href]')) return;
      play();
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
