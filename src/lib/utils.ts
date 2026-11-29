export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}

export function lerp(from: number, to: number, amount: number): number {
  return from + (to - from) * amount;
}

/** Frame-rate independent damping, safe for use inside useFrame. */
export function damp(current: number, target: number, smoothing: number, delta: number): number {
  return lerp(current, target, 1 - Math.exp(-smoothing * delta));
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function scrollToSection(id: string, smooth = true): void {
  const element = document.getElementById(id);
  if (!element) return;
  element.scrollIntoView({
    behavior: smooth ? 'smooth' : 'auto',
    block: 'start',
  });
}
