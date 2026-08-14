/** @format */

"use client";

import { motion } from "motion/react";

import { cinematicEase } from "@/lib/motion";

type LocationButtonProps = {
  href: string;
};

export default function LocationButton({ href }: LocationButtonProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open venue location in Google Maps"
      className="
        group
        inline-flex
        items-center
        gap-5
        outline-none
        focus-visible:ring-1
        focus-visible:ring-[#B9985A]
        focus-visible:ring-offset-4
        focus-visible:ring-offset-[#120F0E]
      "
      initial={{
        opacity: 0,
        y: 15,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 1,
        delay: 0.4,
        ease: cinematicEase,
      }}
    >
      <span
        className="
          relative
          overflow-hidden
          pb-2

          text-[9px]
          uppercase
          tracking-[0.4em]
          text-[#F8F3EA]
        "
      >
        Explore Location
        <span
          className="
            absolute
            bottom-0
            left-0

            h-px
            w-full

            origin-left
            bg-[#B9985A]

            transition-transform
            duration-500

            group-hover:scale-x-0
          "
        />
      </span>

      <span
        className="
          flex
          size-12
          items-center
          justify-center

          rounded-full
          border
          border-[#B9985A]/50

          text-lg
          text-[#B9985A]

          transition-all
          duration-500

          group-hover:rotate-45
          group-hover:border-[#B9985A]
          group-hover:bg-[#B9985A]
          group-hover:text-[#120F0E]
        "
      >
        ↗
      </span>
    </motion.a>
  );
}
