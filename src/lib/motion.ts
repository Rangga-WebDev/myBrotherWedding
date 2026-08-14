/** @format */

/**
 * Shared motion design tokens so easing and timing stay consistent across the
 * whole experience instead of being redefined per component.
 */

/** Primary cinematic easing curve used everywhere. */
export const cinematicEase = [0.22, 1, 0.36, 1] as const;

/** Timing scale (seconds) mapped to the kind of motion being performed. */
export const duration = {
  micro: 0.4,
  ui: 0.9,
  text: 1.2,
  photo: 1.6,
  cinematic: 2.1,
} as const;

/** Standard viewport config for scroll-reveal animations. */
export const revealViewport = { once: true, amount: 0.2 } as const;
