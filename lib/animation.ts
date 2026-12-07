/** Small math helpers shared by the scroll- and time-driven animations. */

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Cubic ease-in-out. */
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Quadratic ease-in-out. */
export const easeQuad = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/** Progress of p through the [a, b] window, clamped to 0–1. */
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a), 0, 1);

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
