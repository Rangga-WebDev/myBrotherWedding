/** @format */

"use client";

import { useRef, type RefObject } from "react";

import {
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

type ParallaxOptions = {
  /** Travel distance in pixels across the element's full scroll pass. */
  distance?: number;
  /** Reverses the travel direction. */
  invert?: boolean;
  /** Smooths the value so motion feels weighted rather than mechanical. */
  smooth?: boolean;
};

/**
 * Scroll-linked parallax driven entirely by MotionValues, so scrolling never
 * triggers React re-renders.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>({
  distance = 80,
  invert = false,
  smooth = true,
}: ParallaxOptions = {}): {
  ref: RefObject<T | null>;
  y: MotionValue<number> | number;
  progress: MotionValue<number>;
} {
  const ref = useRef<T>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const travel = invert ? distance : -distance;

  const raw = useTransform(scrollYProgress, [0, 1], [-travel, travel]);

  const smoothed = useSpring(raw, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  return {
    ref,
    y: reduceMotion ? 0 : smooth ? smoothed : raw,
    progress: scrollYProgress,
  };
}
