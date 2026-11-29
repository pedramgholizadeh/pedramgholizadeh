import type { SectionId } from '@/types';

/**
 * Mutable state shared between DOM listeners and the R3F render loop.
 * Deliberately NOT React state: pointer and scroll updates must never
 * re-render the scene.
 */
export const sceneState = {
  /** 0 → 1 across the whole document. */
  progress: 0,
  /** Recent scroll speed, 0 → 1. Decays in the render loop. */
  scrollVelocity: 0,
  lastScrollY: 0,
  lastScrollTime: 0,
  /** Normalised pointer position, -1 → 1. */
  pointerX: 0,
  pointerY: 0,
  /** Recent pointer air current, -1 → 1. Decays in the render loop. */
  pointerVX: 0,
  pointerVY: 0,
  /** Last raw pointer position in pixels, for velocity calculation. */
  lastPointerX: 0,
  lastPointerY: 0,
  lastPointerTime: 0,
  /** Damped ambient wind level driving curtain and smoke. */
  wind: 0.08,
  /** Current narrative chapter. */
  chapter: 'hero' as SectionId,
  /** True when the canvas is on screen and the tab is visible. */
  active: true,
  /** True once the user has interacted, used to ease in the camera. */
  engaged: false,
};
