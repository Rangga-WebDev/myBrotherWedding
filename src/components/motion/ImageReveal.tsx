/** @format */

"use client";

import type { ReactNode } from "react";

import { motion, useReducedMotion } from "motion/react";

type ImageRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  curtainColor?: string;
};

const cinematicEase = [0.22, 1, 0.36, 1] as const;

export default function ImageReveal({
  children,
  className = "",
  delay = 0,
  curtainColor = "#F2ECE1",
}: ImageRevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`
        relative
        w-full
        overflow-hidden
        ${className}
      `}
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 1.1,
        delay,
        ease: cinematicEase,
      }}
    >
      {/* IMAGE / CONTENT */}
      {children}

      {/* REVEAL CURTAIN */}
      {!reduceMotion && (
        <motion.div
          className="
            pointer-events-none
            absolute
            inset-0
            z-30
            origin-top
          "
          style={{
            backgroundColor: curtainColor,
          }}
          initial={{
            scaleY: 1,
          }}
          whileInView={{
            scaleY: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 1.35,
            delay: delay + 0.1,
            ease: cinematicEase,
          }}
        />
      )}
    </motion.div>
  );
}
