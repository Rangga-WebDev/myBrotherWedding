/** @format */

"use client";

import { motion, useReducedMotion } from "motion/react";

import { cinematicEase } from "@/lib/motion";

type EventScheduleItemProps = {
  index: string;
  eyebrow: string;
  title: string;
  date: string;
  time: string;
  description: string;
  venue: string;
  align?: "left" | "right";
};

export default function EventScheduleItem({
  index,
  eyebrow,
  title,
  date,
  time,
  description,
  venue,
  align = "left",
}: EventScheduleItemProps) {
  const reduceMotion = useReducedMotion();

  const isRight = align === "right";

  return (
    <article
      className="
        relative
        grid
        gap-10
        border-t
        border-[#8F7650]/25
        py-16
        md:grid-cols-12
        md:gap-6
        md:py-24
      "
    >
      {/* Number */}

      <motion.div
        className={`
          md:col-span-2
          ${isRight ? "md:col-start-11 md:text-right" : ""}
        `}
        initial={{
          opacity: 0,
        }}
        whileInView={{
          opacity: 1,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 1,
        }}
      >
        <p className="text-[8px] uppercase tracking-[0.45em] text-[#8F7650]">
          {index}
        </p>
      </motion.div>

      {/* Main Title */}

      <motion.div
        className={`
          md:col-span-5
          ${
            isRight
              ? "md:col-start-7 md:row-start-1 md:text-right"
              : "md:col-start-3"
          }
        `}
        initial={{
          opacity: 0,
          x: reduceMotion ? 0 : isRight ? 35 : -35,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
        }}
        viewport={{
          once: true,
          amount: 0.2,
        }}
        transition={{
          duration: 1.15,
          ease: cinematicEase,
        }}
      >
        <p className="mb-5 text-[8px] uppercase tracking-[0.48em] text-[#5A202A] md:text-[9px]">
          {eyebrow}
        </p>

        <h3
          className="
            font-display
            text-[clamp(4.5rem,18vw,7.75rem)]
            font-light
            leading-[0.78]
            tracking-[-0.06em]
            text-[#201B18]

            md:text-[clamp(5.5rem,7vw,9rem)]
          "
        >
          {title}
        </h3>
      </motion.div>

      {/* Information */}

      <motion.div
        className={`
          md:col-span-4
          ${
            isRight
              ? "md:col-start-2 md:row-start-1"
              : "md:col-start-9 md:row-start-1"
          }
        `}
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 25,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.3,
        }}
        transition={{
          duration: 1,
          delay: 0.2,
          ease: cinematicEase,
        }}
      >
        {/* Date */}

        <div>
          <p className="text-[8px] uppercase tracking-[0.4em] text-[#968A7F]">
            Date
          </p>

          <p className="font-display mt-3 text-2xl font-light leading-tight text-[#201B18] md:text-3xl">
            {date}
          </p>
        </div>

        {/* Time */}

        <div className="mt-7">
          <p className="text-[8px] uppercase tracking-[0.4em] text-[#968A7F]">
            Time
          </p>

          <p className="font-display mt-3 text-3xl font-light italic text-[#5A202A] md:text-4xl">
            {time}
          </p>
        </div>

        {/* Venue */}

        <div className="mt-7">
          <p className="text-[8px] uppercase tracking-[0.4em] text-[#968A7F]">
            Venue
          </p>

          <p className="font-display mt-3 text-xl font-light text-[#201B18] md:text-2xl">
            {venue}
          </p>
        </div>

        {/* Description */}

        <p className="mt-8 max-w-sm text-[11px] leading-[1.9] text-[#716860] md:text-xs">
          {description}
        </p>
      </motion.div>
    </article>
  );
}
