/** @format */

"use client";

import type { CSSProperties } from "react";

import { useReducedMotion } from "motion/react";

import { botanicalPalette } from "@/lib/motion";

type PetalFieldProps = {
  className?: string;
  color?: string;
  /** Caps the petal count so decorative scenes stay lightweight. */
  count?: number;
  /** Mobile scenes should use fewer decorative elements. */
  compact?: boolean;
};

type PetalConfig = {
  left: string;
  top: string;
  size: number;
  opacity: number;
  drift: number;
  sway: number;
  spin: number;
  delay: number;
  duration: number;
};

/* Deterministic layout keeps server and client markup identical. */
const PETALS: PetalConfig[] = [
  {
    left: "8%",
    top: "12%",
    size: 16,
    opacity: 0.5,
    drift: 90,
    sway: 18,
    spin: 22,
    delay: 0,
    duration: 17,
  },
  {
    left: "22%",
    top: "68%",
    size: 11,
    opacity: 0.32,
    drift: 70,
    sway: -14,
    spin: -18,
    delay: 2.4,
    duration: 21,
  },
  {
    left: "35%",
    top: "26%",
    size: 9,
    opacity: 0.26,
    drift: 60,
    sway: 12,
    spin: 16,
    delay: 4.1,
    duration: 24,
  },
  {
    left: "48%",
    top: "82%",
    size: 14,
    opacity: 0.42,
    drift: 85,
    sway: -20,
    spin: -24,
    delay: 1.2,
    duration: 19,
  },
  {
    left: "61%",
    top: "18%",
    size: 10,
    opacity: 0.3,
    drift: 65,
    sway: 16,
    spin: 20,
    delay: 3.3,
    duration: 23,
  },
  {
    left: "74%",
    top: "58%",
    size: 17,
    opacity: 0.48,
    drift: 95,
    sway: -16,
    spin: -20,
    delay: 0.7,
    duration: 18,
  },
  {
    left: "86%",
    top: "34%",
    size: 12,
    opacity: 0.34,
    drift: 75,
    sway: 14,
    spin: 18,
    delay: 5.0,
    duration: 22,
  },
  {
    left: "93%",
    top: "76%",
    size: 9,
    opacity: 0.24,
    drift: 55,
    sway: -12,
    spin: -15,
    delay: 2.9,
    duration: 26,
  },
  {
    left: "15%",
    top: "44%",
    size: 13,
    opacity: 0.36,
    drift: 80,
    sway: 15,
    spin: 19,
    delay: 6.2,
    duration: 20,
  },
  {
    left: "55%",
    top: "48%",
    size: 8,
    opacity: 0.22,
    drift: 50,
    sway: -10,
    spin: -14,
    delay: 3.8,
    duration: 27,
  },
  {
    left: "68%",
    top: "88%",
    size: 15,
    opacity: 0.4,
    drift: 88,
    sway: 17,
    spin: 21,
    delay: 1.8,
    duration: 19,
  },
  {
    left: "40%",
    top: "6%",
    size: 10,
    opacity: 0.28,
    drift: 68,
    sway: -13,
    spin: -17,
    delay: 4.6,
    duration: 25,
  },
];

const PETAL_PATH =
  "M12 2C6 8 3 14 3 18C3 21 6 23 9 22C15 20 21 12 21 4C18 2 15 1 12 2Z";

/** Slow drifting petals used sparingly to add atmospheric depth. */
export default function PetalField({
  className = "",
  color = botanicalPalette.rose,
  count = 8,
  compact = false,
}: PetalFieldProps) {
  const reduceMotion = useReducedMotion();

  const petals = PETALS.slice(0, Math.min(count, compact ? 5 : 12));

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {petals.map((petal) => (
        <svg
          key={`${petal.left}-${petal.top}`}
          aria-hidden="true"
          focusable="false"
          role="presentation"
          viewBox="0 0 24 24"
          fill="none"
          className={`absolute ${reduceMotion ? "" : "petal-drift"}`}
          style={
            {
              left: petal.left,
              top: petal.top,
              width: petal.size,
              height: petal.size,
              opacity: petal.opacity,
              animationDuration: `${petal.duration}s`,
              animationDelay: `${petal.delay}s`,
              "--petal-x": `${petal.sway}px`,
              "--petal-y": `${petal.drift}px`,
              "--petal-r": `${petal.spin}deg`,
            } as CSSProperties
          }
        >
          <path d={PETAL_PATH} fill={color} fillOpacity="0.55" />
        </svg>
      ))}
    </div>
  );
}
