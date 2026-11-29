'use client';

import { useEffect, useState } from 'react';

/**
 * Live reduced-motion preference. The media query listener matters: a one-time
 * snapshot at page load would ignore users who change the OS setting mid-session.
 */
export function useMotionPreference(): { reducedMotion: boolean; finePointer: boolean } {
  const [preferences, setPreferences] = useState({
    reducedMotion: false,
    finePointer: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    const update = () => {
      setPreferences({
        reducedMotion: motionQuery.matches,
        finePointer: pointerQuery.matches,
      });
    };

    update();
    motionQuery.addEventListener('change', update);
    pointerQuery.addEventListener('change', update);
    return () => {
      motionQuery.removeEventListener('change', update);
      pointerQuery.removeEventListener('change', update);
    };
  }, []);

  return preferences;
}
