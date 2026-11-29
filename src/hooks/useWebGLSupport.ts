'use client';

import { useEffect, useState } from 'react';

/** Detects usable WebGL without leaking a throwaway context. */
export function useWebGLSupport(): boolean | null {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const context = (canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;
      const ok = Boolean(context);
      const lose = context?.getExtension('WEBGL_lose_context');
      lose?.loseContext();
      setSupported(ok);
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}
