/** @format */

"use client";

import Image from "next/image";

import { motion, useReducedMotion } from "motion/react";

import { cinematicEase } from "@/lib/motion";
import ImageReveal from "@/components/motion/ImageReveal";

type CouplePersonProps = {
  type: "groom" | "bride";

  firstName: string;
  fullName: string;

  childOrder: string;

  father: string;
  mother: string;

  image: string;

  index: string;
};

export default function CouplePerson({
  type,
  firstName,
  fullName,
  childOrder,
  father,
  mother,
  image,
  index,
}: CouplePersonProps) {
  const reduceMotion = useReducedMotion();

  const isBride = type === "bride";

  return (
    <article
      className={`
        relative
        grid
        min-h-[88svh]
        items-center
        gap-10
        py-20
        md:grid-cols-12
        md:gap-6
        md:min-h-screen
        md:py-32
      `}
    >
      {/* =========================================
          SECTION NUMBER
      ========================================== */}

      <motion.div
        className={`
          md:col-span-2
          ${isBride ? "md:col-start-11 md:row-start-1" : "md:col-start-1"}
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
        <p
          className={`
            text-[8px]
            uppercase
            tracking-[0.45em]
            text-[#8F7650]
            ${isBride ? "md:text-right" : ""}
          `}
        >
          {index}
        </p>
      </motion.div>

      {/* =========================================
          PORTRAIT
      ========================================== */}

      <div
        className={`
          relative
          ${
            isBride
              ? "md:col-start-2 md:col-end-7 md:row-start-1"
              : "md:col-start-7 md:col-end-12 md:row-start-1"
          }
        `}
      >
        <ImageReveal>
          <motion.div
            className="
      relative
      aspect-3/4
      w-full
      overflow-hidden
    "
            initial={{
              scale: reduceMotion ? 1 : 1.06,
            }}
            whileInView={{
              scale: 1,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 1.8,
              ease: cinematicEase,
            }}
          >
            <Image
              src={image}
              alt={fullName}
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="
        object-cover
        object-center
      "
            />

            {/* Warm editorial tone */}
            <div
              className="
        pointer-events-none
        absolute
        inset-0
        bg-[#5A202A]/4
      "
            />

            {/* Fine internal frame */}
            <div
              className="
        pointer-events-none
        absolute
        inset-4
        border
        border-[#F2ECE1]/40
      "
            />
          </motion.div>
        </ImageReveal>

        {/* Decorative photo number */}

        <motion.p
          className={`
            absolute
            -bottom-8
            font-display
            text-5xl
            font-light
            italic
            text-[#B9985A]
            md:text-7xl
            ${isBride ? "-right-2 md:-right-10" : "-left-2 md:-left-10"}
          `}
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
            delay: 0.7,
            ease: cinematicEase,
          }}
        >
          {type === "groom" ? "G" : "B"}
        </motion.p>
      </div>

      {/* =========================================
          TYPOGRAPHY
      ========================================== */}

      <motion.div
        className={`
          relative
          z-20
          ${
            isBride
              ? "md:col-start-7 md:col-end-13 md:row-start-1"
              : "md:col-start-1 md:col-end-8 md:row-start-1"
          }
        `}
        initial={{
          opacity: 0,
          x: reduceMotion ? 0 : isBride ? 40 : -40,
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
          duration: 1.25,
          delay: 0.2,
          ease: cinematicEase,
        }}
      >
        {/* Label */}

        <div
          className={`
            mb-5
            flex
            items-center
            gap-4
            ${isBride ? "md:justify-end" : ""}
          `}
        >
          {!isBride && <span className="h-px w-10 bg-[#8F7650]" />}

          <p className="text-[8px] uppercase tracking-[0.48em] text-[#8F7650] md:text-[9px]">
            {isBride ? "The Bride" : "The Groom"}
          </p>

          {isBride && <span className="h-px w-10 bg-[#8F7650]" />}
        </div>

        {/* First name */}

        <h2
          className={`
            font-display
            text-[clamp(5.25rem,23vw,9rem)]
            font-light
            leading-[0.72]
            tracking-[-0.07em]
            text-[#201B18]
            md:text-[clamp(7rem,10vw,12rem)]
            ${isBride ? "md:text-right" : ""}
          `}
        >
          {firstName}
        </h2>

        {/* Full Name */}

        <div
          className={`
            mt-8
            ${isBride ? "md:ml-auto md:text-right" : ""}
            md:max-w-sm
          `}
        >
          <p className="font-display text-2xl font-light italic text-[#5A202A] md:text-3xl">
            {fullName}
          </p>

          <div
            className={`
              my-6
              h-px
              w-14
              bg-[#B9985A]
              ${isBride ? "md:ml-auto" : ""}
            `}
          />

          <p className="text-[9px] uppercase tracking-[0.3em] text-[#968A7F]">
            {childOrder}
          </p>

          <p className="font-display mt-4 text-xl font-light leading-relaxed text-[#201B18] md:text-2xl">
            {father}
          </p>

          <p className="font-display text-xl font-light italic text-[#8F7650] md:text-2xl">
            &
          </p>

          <p className="font-display text-xl font-light leading-relaxed text-[#201B18] md:text-2xl">
            {mother}
          </p>
        </div>
      </motion.div>
    </article>
  );
}
