/** @format */

"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";

type SceneTransitionProps = {
  /** Colour of the section this bridge belongs to. */
  color: string;
  /** Height of the bridge in pixels. */
  height?: number;
  variant?: "sweep" | "sweepReverse";
  className?: string;
};

/* Shallow asymmetric sweeps read as art direction rather than a stock wave. */
const SHAPES = {
  sweep: "M0 121C420 34 900 4 1440 44L1440 121L0 121Z",
  sweepReverse: "M0 44C540 4 1020 34 1440 121L1440 121L0 121Z",
};

/**
 * Organic colour bridge rendered at the bottom of a section, carrying the next
 * section's colour upward so scenes meet on a curve instead of a hard cut.
 * Bottom-anchored so a parent `overflow-hidden` never clips it.
 */
export default function SceneTransition({
  color,
  height = 110,
  variant = "sweep",
  className = "",
}: SceneTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scaleY = useTransform(scrollYProgress, [0, 0.5, 1], [0.7, 1, 1.35]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 w-full overflow-hidden ${className}`}
      style={{ height }}
    >
      <motion.svg
        viewBox="0 0 1440 121"
        preserveAspectRatio="none"
        className="h-full w-full"
        style={{
          scaleY: reduceMotion ? 1 : scaleY,
          transformOrigin: "bottom",
        }}
      >
        <path d={SHAPES[variant]} fill={color} />
      </motion.svg>
    </div>
  );
}
