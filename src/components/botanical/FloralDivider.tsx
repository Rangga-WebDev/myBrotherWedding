/** @format */

"use client";

import type { ReactNode } from "react";

import { motion, useReducedMotion } from "motion/react";

import { botanicalPalette, cinematicEase, decorViewport } from "@/lib/motion";

import FlowerBloom from "@/components/botanical/FlowerBloom";

type FloralDividerProps = {
  className?: string;
  color?: string;
  /** Optional glyph rendered beside the bloom, typically an ampersand. */
  children?: ReactNode;
};

/** Hairline rules that draw outward from a blooming centre. */
export default function FloralDivider({
  className = "",
  color = botanicalPalette.gold,
  children,
}: FloralDividerProps) {
  const reduceMotion = useReducedMotion();

  const rule = {
    initial: reduceMotion ? { scaleX: 1 } : { scaleX: 0 },
    whileInView: { scaleX: 1 },
  };

  return (
    <div
      className={`flex w-full items-center justify-center gap-5 md:gap-8 ${className}`}
    >
      <motion.span
        aria-hidden="true"
        className="h-px flex-1 origin-right"
        style={{ backgroundColor: color, opacity: 0.35 }}
        initial={rule.initial}
        whileInView={rule.whileInView}
        viewport={decorViewport}
        transition={{
          duration: reduceMotion ? 0 : 1.3,
          ease: cinematicEase,
        }}
      />

      <div className="flex shrink-0 items-center gap-3 md:gap-4">
        {children}

        <FlowerBloom
          className="size-9 md:size-12"
          color={color}
          petals={6}
          delay={0.3}
        />
      </div>

      <motion.span
        aria-hidden="true"
        className="h-px flex-1 origin-left"
        style={{ backgroundColor: color, opacity: 0.35 }}
        initial={rule.initial}
        whileInView={rule.whileInView}
        viewport={decorViewport}
        transition={{
          duration: reduceMotion ? 0 : 1.3,
          ease: cinematicEase,
        }}
      />
    </div>
  );
}
