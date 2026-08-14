/** @format */

"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

import { cinematicEase } from "@/lib/motion";

type RevealTextProps = {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
};

export default function RevealText({
  children,
  delay = 0,
  duration = 1.15,
  className = "",
}: RevealTextProps) {
  const reduceMotion = useReducedMotion();

  return (
    <span
      className={`
        block
        overflow-hidden
        pb-[0.12em]
        ${className}
      `}
    >
      <motion.span
        className="block"
        initial={reduceMotion ? { opacity: 0 } : { y: "115%" }}
        animate={reduceMotion ? { opacity: 1 } : { y: "0%" }}
        transition={{
          duration: reduceMotion ? 0.6 : duration,
          delay,
          ease: cinematicEase,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}
