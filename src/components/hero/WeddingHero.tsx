/** @format */

"use client";

import { useRef } from "react";
import Image from "next/image";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import { weddingData } from "@/data/wedding";
import { cinematicEase } from "@/lib/motion";
import RevealText from "@/components/motion/RevealText";

export default function WeddingHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { groom, bride } = weddingData.couple;
  const { meta, media } = weddingData;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageYMotion = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const imageScaleMotion = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);

  const groomYMotion = useTransform(scrollYProgress, [0, 1], [0, -65]);

  const brideYMotion = useTransform(scrollYProgress, [0, 1], [0, -35]);

  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

  const imageY = reduceMotion ? 0 : imageYMotion;
  const imageScale = reduceMotion ? 1.03 : imageScaleMotion;
  const groomY = reduceMotion ? 0 : groomYMotion;
  const brideY = reduceMotion ? 0 : brideYMotion;

  return (
    <section
      ref={sectionRef}
      id="wedding-hero"
      className="relative isolate min-h-[110svh] overflow-hidden bg-[#120F0E] text-[#F8F3EA]"
    >
      {/* =========================================
          BACKGROUND LIGHT
      ========================================== */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[40%] size-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B9985A]/[0.05] blur-[120px]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(185,152,90,0.08),transparent_45%)]" />
      </div>

      {/* =========================================
          SUBTLE GRID / EDITORIAL LINES
      ========================================== */}

      <div className="pointer-events-none absolute inset-y-0 left-[7%] w-px bg-[#F8F3EA]/[0.05]" />

      <div className="pointer-events-none absolute inset-y-0 right-[7%] w-px bg-[#F8F3EA]/[0.05]" />

      {/* =========================================
          TOP META
      ========================================== */}

      <motion.div
        className="absolute left-6 right-6 top-7 z-30 flex items-start justify-between md:left-12 md:right-12 md:top-10"
        initial={{
          opacity: 0,
          y: -14,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
          delay: 0.55,
          ease: cinematicEase,
        }}
      >
        <div>
          <p className="text-[8px] uppercase tracking-[0.42em] text-[#B9985A] md:text-[9px]">
            Wedding Celebration
          </p>
        </div>

        <div className="text-right">
          <p className="text-[8px] uppercase tracking-[0.34em] text-[#F8F3EA]/55 md:text-[9px]">
            {meta.city}
          </p>

          <p className="mt-1 text-[8px] uppercase tracking-[0.34em] text-[#B9985A] md:text-[9px]">
            {meta.displayDate}
          </p>
        </div>
      </motion.div>

      {/* =========================================
          HERO COMPOSITION
      ========================================== */}

      <motion.div
        className="relative min-h-[100svh]"
        style={{
          opacity: reduceMotion ? 1 : contentOpacity,
        }}
      >
        {/* GROOM NAME */}

        <motion.div
          className="
    absolute
    left-[5vw]
    top-[20%]
    z-20

    sm:left-[6vw]
    sm:top-[21%]

    md:left-[4vw]
    md:top-[24%]
    md:z-[5]

    lg:left-[4vw]
    lg:top-[25%]
  "
          style={{
            y: groomY,
          }}
        >
          <h1
            className="
      font-display
      whitespace-nowrap
      text-[clamp(5.5rem,24vw,9rem)]
      font-light
      leading-[0.78]
      tracking-[-0.075em]
      text-[#F8F3EA]

      md:text-[clamp(8rem,14vw,13rem)]
    "
          >
            <RevealText delay={0.2}>{groom.firstName}</RevealText>
          </h1>
        </motion.div>

        {/* -----------------------------------------
            PORTRAIT
        ------------------------------------------ */}

        <motion.div
          className="
            absolute
            left-1/2
            top-[14%]
            z-10
            h-[64svh]
            w-[68vw]
            -translate-x-1/2
            overflow-hidden
            md:left-[53%]
            md:top-[10%]
            md:h-[78svh]
            md:w-[35vw]
          "
          initial={{
            clipPath: "inset(100% 0% 0% 0%)",
          }}
          animate={{
            clipPath: "inset(0% 0% 0% 0%)",
          }}
          transition={{
            duration: 1.65,
            delay: 0.15,
            ease: cinematicEase,
          }}
        >
          <motion.div
            className="absolute inset-0"
            style={{
              y: imageY,
              scale: imageScale,
            }}
          >
            <Image
              src={media.hero}
              alt={`${groom.firstName} dan ${bride.firstName}`}
              fill
              priority
              sizes="(max-width: 768px) 70vw, 35vw"
              className="object-cover object-center"
            />
          </motion.div>

          {/* Image tone */}
          <div className="pointer-events-none absolute inset-0 bg-[#120F0E]/10" />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120F0E]/55 via-transparent to-[#120F0E]/10" />

          {/* Fine border */}
          <div className="pointer-events-none absolute inset-3 border border-[#F8F3EA]/15" />
        </motion.div>

        {/* -----------------------------------------
            AMPERSAND
        ------------------------------------------ */}

        <motion.div
          className="absolute left-[9vw] top-[54%] z-20 md:left-[25vw] md:top-[52%]"
          initial={{
            opacity: 0,
            scale: 0.8,
            rotate: -8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 0,
          }}
          transition={{
            duration: 1.2,
            delay: 0.85,
            ease: cinematicEase,
          }}
        >
          <span className="font-display text-[15vw] font-light italic leading-none text-[#B9985A] md:text-[8vw]">
            &
          </span>
        </motion.div>

        {/* -----------------------------------------
            BRIDE NAME - IN FRONT OF IMAGE
        ------------------------------------------ */}

        <motion.div
          className="absolute bottom-[14%] right-[5vw] z-20 md:bottom-[11%] md:right-[4vw]"
          style={{
            y: brideY,
          }}
        >
          <h2 className="font-display whitespace-nowrap text-right text-[24vw] font-light leading-[0.68] tracking-[-0.075em] text-[#F8F3EA] md:text-[14vw]">
            <RevealText delay={0.45}>{bride.firstName}</RevealText>
          </h2>
        </motion.div>

        {/* =========================================
            EDITORIAL NUMBER
        ========================================== */}

        <motion.p
          className="absolute bottom-[33%] right-6 z-20 hidden text-[8px] uppercase tracking-[0.45em] text-[#F8F3EA]/45 md:block md:right-12"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 1,
            delay: 1.2,
          }}
        >
          01 / Forever Begins
        </motion.p>
      </motion.div>

      {/* =========================================
          BOTTOM META
      ========================================== */}

      <motion.div
        className="absolute bottom-7 left-6 right-6 z-30 flex items-end justify-between md:bottom-10 md:left-12 md:right-12"
        initial={{
          opacity: 0,
          y: 15,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
          delay: 1.2,
          ease: cinematicEase,
        }}
      >
        <div className="hidden md:block">
          <p className="text-[8px] uppercase leading-[1.8] tracking-[0.35em] text-[#F8F3EA]/45">
            {meta.city}
            <br />
            {meta.country}
          </p>
        </div>

        {/* Scroll indicator */}

        <a
          href="#couple"
          className="group ml-auto flex items-center gap-4"
          aria-label="Scroll to wedding content"
        >
          <span className="text-[8px] uppercase tracking-[0.42em] text-[#F8F3EA]/55 transition-colors duration-500 group-hover:text-[#B9985A]">
            Scroll to celebrate
          </span>

          <span className="relative block h-14 w-px overflow-hidden bg-[#F8F3EA]/20">
            <motion.span
              className="absolute inset-x-0 top-0 block h-1/2 bg-[#B9985A]"
              animate={
                reduceMotion
                  ? undefined
                  : {
                      y: ["-100%", "200%"],
                    }
              }
              transition={
                reduceMotion
                  ? undefined
                  : {
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            />
          </span>
        </a>
      </motion.div>

      {/* =========================================
          BOTTOM FADE
      ========================================== */}

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-32 bg-gradient-to-t from-[#120F0E] to-transparent" />
    </section>
  );
}
