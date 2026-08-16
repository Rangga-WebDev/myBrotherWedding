/** @format */

"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Hairline gold progress rule pinned to the top of the viewport. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-60 h-px origin-left bg-[#B9985A]/70"
      style={{ scaleX }}
    />
  );
}
