/** @format */

"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

import { cinematicEase } from "@/lib/motion";

type FadeRevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export default function FadeReveal({
  children,
  delay = 0,
  className = "",
}: FadeRevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : 16,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 1,
        delay,
        ease: cinematicEase,
      }}
    >
      {children}
    </motion.div>
  );
}
