/** @format */

"use client";

import { motion } from "motion/react";

import { cinematicEase } from "@/lib/motion";
import FlowerBloom from "@/components/botanical/FlowerBloom";

type WeddingMonogramProps = {
  groomInitial: string;
  brideInitial: string;
};

export default function WeddingMonogram({
  groomInitial,
  brideInitial,
}: WeddingMonogramProps) {
  return (
    <motion.div
      aria-label={`${groomInitial} dan ${brideInitial}`}
      role="img"
      className="
        relative
        flex
        size-28
        items-center
        justify-center
        rounded-full
        border
        border-[#B9985A]/40

        md:size-36
      "
      initial={{
        opacity: 0,
        scale: 0.8,
        rotate: -8,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        rotate: 0,
      }}
      viewport={{
        once: true,
        amount: 0.5,
      }}
      transition={{
        duration: 1.3,
        ease: cinematicEase,
      }}
    >
      {/* inner circle */}

      <div
        className="
          absolute
          inset-2
          rounded-full
          border
          border-[#B9985A]/15
        "
      />

      <FlowerBloom
        className="pointer-events-none absolute inset-0 size-full opacity-25"
        color="#B9985A"
        petals={10}
        strokeWidth={0.6}
        delay={0.5}
        duration={2.4}
      />

      {/* initials */}

      <div className="relative flex items-center">
        <span
          className="
            font-display
            text-5xl
            font-light
            leading-none
            text-[#F8F3EA]

            md:text-6xl
          "
        >
          {groomInitial}
        </span>

        <span
          className="
            font-display
            -mx-1
            translate-y-1

            text-3xl
            font-light
            italic
            text-[#B9985A]

            md:text-4xl
          "
        >
          &
        </span>

        <span
          className="
            font-display
            text-5xl
            font-light
            leading-none
            text-[#F8F3EA]

            md:text-6xl
          "
        >
          {brideInitial}
        </span>
      </div>
    </motion.div>
  );
}
