/** @format */

"use client";

import { motion, useReducedMotion } from "motion/react";

import { botanicalPalette, cinematicEase, decorViewport } from "@/lib/motion";

type FlowerBloomProps = {
  className?: string;
  color?: string;
  /** Number of petals arranged radially. */
  petals?: number;
  strokeWidth?: number;
  delay?: number;
  duration?: number;
  /** Renders a filled bloom instead of line art. */
  filled?: boolean;
};

const PETAL = "M50 50C41 37 41 23 50 10C59 23 59 37 50 50";

/** A flower that opens from a bud as it enters the viewport. */
export default function FlowerBloom({
  className = "",
  color = botanicalPalette.gold,
  petals = 8,
  strokeWidth = 1,
  delay = 0,
  duration = 2,
  filled = false,
}: FlowerBloomProps) {
  const reduceMotion = useReducedMotion();

  const angles = Array.from(
    { length: petals },
    (_, index) => (360 / petals) * index,
  );

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      role="presentation"
      viewBox="0 0 100 100"
      fill="none"
      className={`pointer-events-none ${className}`}
    >
      <motion.g
        initial={
          reduceMotion
            ? { opacity: 1, scale: 1, rotate: 0 }
            : { opacity: 0, scale: 0.4, rotate: -12 }
        }
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={decorViewport}
        transition={{
          duration: reduceMotion ? 0 : duration,
          delay: reduceMotion ? 0 : delay,
          ease: cinematicEase,
        }}
        style={{ transformOrigin: "50px 50px" }}
      >
        {angles.map((angle, index) => (
          <motion.path
            key={angle}
            d={PETAL}
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            fill={filled ? color : "none"}
            fillOpacity={filled ? 0.08 : 0}
            initial={
              reduceMotion
                ? { scale: 1, opacity: 1 }
                : { scale: 0.35, opacity: 0 }
            }
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={decorViewport}
            transition={{
              duration: reduceMotion ? 0 : duration * 0.7,
              delay: reduceMotion ? 0 : delay + index * 0.08,
              ease: cinematicEase,
            }}
            style={{
              transformOrigin: "50px 50px",
              rotate: `${angle}deg`,
            }}
          />
        ))}

        <motion.circle
          cx="50"
          cy="50"
          r="3"
          stroke={color}
          strokeWidth={strokeWidth}
          fill={color}
          fillOpacity={0.15}
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={decorViewport}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : delay + duration * 0.5,
          }}
        />
      </motion.g>
    </svg>
  );
}
