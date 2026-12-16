/**
 * Whether scroll and entrance animations should run.
 *
 * Visitors who ask their system for reduced motion get a static page.
 * Adding `?motion` to the URL forces animations on, which is handy for
 * previewing them on a machine that has animations turned off.
 */
export function motionAllowed(): boolean {
  if (typeof window === 'undefined') return false;
  if (motionForced()) return true;
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function motionForced(): boolean {
  return typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('motion');
}

/** Clamp a number between min and max. */
export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));
