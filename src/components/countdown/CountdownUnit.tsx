/** @format */

"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { cinematicEase } from "@/lib/motion";

type CountdownUnitProps = {
  value: number;
  label: string;
  minimumDigits?: number;
};

export default function CountdownUnit({
  value,
  label,
  minimumDigits = 2,
}: CountdownUnitProps) {
  const reduceMotion = useReducedMotion();

  const formattedValue = String(value).padStart(minimumDigits, "0");

  return (
    <div className="relative">
      {/* Number */}

      <div
        className="
          relative
          overflow-hidden
          border-b
          border-[#B9985A]/25
          pb-5
          md:pb-8
        "
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formattedValue}
            className="
              font-display
              block
              text-[clamp(4.75rem,21vw,8.5rem)]
              font-light
              leading-[0.72]
              tracking-[-0.075em]
              text-[#F8F3EA]
              [font-variant-numeric:tabular-nums]
              md:text-[clamp(6rem,11vw,12rem)]
            "
            initial={
              reduceMotion
                ? {
                    opacity: 0,
                  }
                : {
                    y: "75%",
                    opacity: 0,
                  }
            }
            animate={{
              y: 0,
              opacity: 1,
            }}
            exit={
              reduceMotion
                ? {
                    opacity: 0,
                  }
                : {
                    position: "absolute",
                    inset: 0,
                    y: "-75%",
                    opacity: 0,
                  }
            }
            transition={{
              duration: 0.65,
              ease: cinematicEase,
            }}
          >
            {formattedValue}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Label */}

      <div className="flex items-center justify-between pt-4">
        <p className="text-[8px] uppercase tracking-[0.4em] text-[#968A7F] md:text-[9px]">
          {label}
        </p>

        <span className="size-1 rounded-full bg-[#B9985A]/60" />
      </div>
    </div>
  );
}
