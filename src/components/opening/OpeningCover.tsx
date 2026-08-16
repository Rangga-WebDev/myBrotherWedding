/** @format */

"use client";

import Image from "next/image";
import { motion } from "motion/react";

import { weddingData } from "@/data/wedding";
import { useGuestName } from "@/hooks/useGuestName";
import { cinematicEase } from "@/lib/motion";
import RevealText from "@/components/motion/RevealText";
import FadeReveal from "@/components/motion/FadeReveal";
import PetalField from "@/components/botanical/PetalField";
import FlowerBloom from "@/components/botanical/FlowerBloom";

type OpeningCoverProps = {
  onOpen: () => void;
};

/* Wedge geometry for the blooming petal reveal. */
const PETAL_COUNT = 7;

const PETALS = Array.from({ length: PETAL_COUNT }, (_, index) => {
  const sweep = 360 / PETAL_COUNT;
  const start = sweep * index - 90;
  const end = start + sweep;
  const mid = ((start + end) / 2) * (Math.PI / 180);

  const radius = 130;
  const steps = 6;
  const points = ["50% 50%"];

  for (let step = 0; step <= steps; step += 1) {
    const angle = ((start + (sweep * step) / steps) * Math.PI) / 180;
    points.push(
      `${(50 + radius * Math.cos(angle)).toFixed(2)}% ${(
        50 +
        radius * Math.sin(angle)
      ).toFixed(2)}%`,
    );
  }

  return {
    clip: `polygon(${points.join(", ")})`,
    dx: Math.cos(mid),
    dy: Math.sin(mid),
    spin: (index % 2 === 0 ? 1 : -1) * (10 + index * 1.5),
    delay: 0.5 + index * 0.075,
  };
});

export default function OpeningCover({ onOpen }: OpeningCoverProps) {
  const guestName = useGuestName();

  const { groom, bride } = weddingData.couple;
  const { meta } = weddingData;

  return (
    <motion.section
      className="fixed inset-0 z-50 perspective-[1800px] transform-3d"
      initial={{ opacity: 1 }}
      exit={{ opacity: 1 }}
      transition={{
        duration: 0.1,
      }}
    >
      {/* =========================================
          BLOOMING PETAL REVEAL
          The cover photograph is cut into radial petals that open
          outward like a flower, uncovering the hero beneath.
      ========================================== */}

      {PETALS.map((petal, index) => (
        <motion.div
          key={petal.clip}
          className="absolute inset-0 overflow-hidden bg-[#120F0E]"
          style={{ clipPath: petal.clip }}
          initial={{ x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }}
          exit={{
            x: `${petal.dx * 78}%`,
            y: `${petal.dy * 78}%`,
            scale: 1.22,
            rotate: petal.spin,
            opacity: 0,
            transition: {
              duration: 1.85,
              delay: petal.delay,
              ease: [0.7, 0, 0.25, 1],
            },
          }}
        >
          {/* Blurred atmospheric fill */}
          <Image
            src={weddingData.media.cover}
            alt=""
            fill
            aria-hidden="true"
            sizes="100vw"
            className="scale-110 object-cover object-center opacity-60 blur-[22px]"
          />

          {/* Main photograph */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2.1, ease: cinematicEase }}
          >
            <Image
              src={weddingData.media.cover}
              alt={index === 0 ? `${groom.firstName} & ${bride.firstName}` : ""}
              aria-hidden={index !== 0}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>

          {/* Gold seam that catches light as the petal parts */}
          <motion.div
            className="absolute inset-0 border border-[#B9985A]/0"
            exit={{
              borderColor: "rgba(185,152,90,0.45)",
              transition: { duration: 0.6, delay: petal.delay },
            }}
          />
        </motion.div>
      ))}

      {/* =========================================
          CINEMATIC OVERLAYS
      ========================================== */}

      <motion.div
        className="pointer-events-none absolute inset-0 bg-black/5"
        initial={{
          opacity: 1,
        }}
        animate={{
          opacity: 1,
        }}
        exit={{
          opacity: 0.2,
        }}
        transition={{
          duration: 0.8,
        }}
      />
      <motion.div
        className="
    pointer-events-none
    absolute
    inset-0
    bg-linear-to-t
    from-[#120F0E]/70
    via-[#120F0E]/5
    to-[#120F0E]/15
  "
        exit={{ opacity: 0, transition: { duration: 0.5 } }}
      />
      <motion.div
        className="
    pointer-events-none
    absolute
    inset-0
    bg-[radial-gradient(circle_at_center,transparent_35%,rgba(18,15,14,0.42)_100%)]
  "
        exit={{ opacity: 0, transition: { duration: 0.5 } }}
      />

      {/* =========================================
          DRIFTING PETALS
      ========================================== */}

      <motion.div
        className="pointer-events-none absolute inset-0"
        exit={{ opacity: 0, transition: { duration: 0.45 } }}
      >
        <PetalField count={7} compact />
      </motion.div>

      {/* =========================================
          DECORATIVE FRAME
      ========================================== */}

      <motion.div
        className="pointer-events-none absolute inset-3 border border-[#B9985A]/25 md:inset-5"
        initial={{
          opacity: 0,
          scale: 0.985,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          scale: 1.06,
          transition: { duration: 0.55, ease: cinematicEase },
        }}
        transition={{
          duration: 1.4,
          delay: 0.35,
          ease: cinematicEase,
        }}
      />

      {/* =========================================
          TOP INFORMATION
      ========================================== */}

      <motion.div
        className="absolute left-7 right-7 top-7 z-10 flex items-start justify-between md:left-10 md:right-10 md:top-10"
        initial={{
          opacity: 0,
          y: -12,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          y: -15,
          transition: { duration: 0.5, ease: cinematicEase },
        }}
        transition={{
          duration: 1,
          delay: 1.1,
          ease: cinematicEase,
        }}
      >
        <p className="text-[8px] uppercase tracking-[0.42em] text-[#F8F3EA]/60 md:text-[9px]">
          The Wedding
        </p>

        <div className="text-right">
          <p className="text-[8px] uppercase tracking-[0.35em] text-[#F8F3EA]/60 md:text-[9px]">
            {meta.city}
          </p>

          <p className="mt-1 text-[8px] uppercase tracking-[0.35em] text-[#B9985A] md:text-[9px]">
            {meta.displayDate}
          </p>
        </div>
      </motion.div>

      {/* =========================================
          MAIN CONTENT
      ========================================== */}

      <motion.div
        className="
    relative
    z-10
    flex
    min-h-svh
    flex-col
    justify-end

    px-6
    pb-8
    pt-24

    sm:px-7
    sm:pb-10

    md:px-10
    md:pb-10
    md:pt-24

    lg:px-12
    lg:pb-8
    lg:pt-20

    xl:px-14
  "
        exit={{
          y: -60,
          opacity: 0,
          scale: 0.94,
          transition: { duration: 0.7, ease: cinematicEase },
        }}
        transition={{
          duration: 0.8,
          ease: cinematicEase,
        }}
      >
        {/* Wedding Label */}

        <div className="mb-auto flex items-center gap-3">
          <motion.span
            className="h-px w-8 origin-left bg-[#B9985A]"
            initial={{
              scaleX: 0,
            }}
            animate={{
              scaleX: 1,
            }}
            transition={{
              duration: 1.1,
              delay: 0.7,
              ease: cinematicEase,
            }}
          />

          <FlowerBloom className="size-6 shrink-0 md:size-7" delay={1.1} />

          <FadeReveal delay={0.8}>
            <p className="text-[8px] uppercase tracking-[0.48em] text-[#F8F3EA]/75 md:text-[9px]">
              The Wedding Of
            </p>
          </FadeReveal>
        </div>

        {/* =========================================
            COUPLE NAME
        ========================================== */}

        <div className="relative">
          <h1
            className="
    font-display
    text-[22vw]
    font-light
    leading-[0.78]
    tracking-[-0.065em]
    text-[#F8F3EA]
    sm:text-[20vw]
    md:text-[15vw]
    lg:text-[11vw]
    xl:text-[10vw]
    2xl:text-[9vw]
  "
          >
            <RevealText delay={0.85}>{groom.firstName}</RevealText>
          </h1>

          <motion.div
            className="relative z-10 flex items-center gap-4 py-3 md:py-5"
            initial={{
              opacity: 0,
              x: -20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 1,
              delay: 1.15,
              ease: cinematicEase,
            }}
          >
            <motion.span
              className="h-px w-10 origin-left bg-[#B9985A]/80 md:w-16"
              initial={{
                scaleX: 0,
              }}
              animate={{
                scaleX: 1,
              }}
              transition={{
                duration: 0.9,
                delay: 1.25,
                ease: cinematicEase,
              }}
            />

            <span className="font-display text-5xl font-light italic text-[#B9985A] md:text-7xl">
              &
            </span>

            <FlowerBloom
              className="size-10 shrink-0 md:size-14"
              petals={6}
              delay={1.45}
            />
          </motion.div>

          <h1
            className="
    font-display
    ml-[7vw]
    text-[22vw]
    font-light
    leading-[0.78]
    tracking-[-0.065em]
    text-[#F8F3EA]
    sm:text-[20vw]
    md:ml-[10vw]
    md:text-[15vw]
    lg:ml-[8vw]
    lg:text-[11vw]
    xl:text-[10vw]
    2xl:text-[9vw]
  "
          >
            <RevealText delay={1.05}>{bride.firstName}</RevealText>
          </h1>
        </div>

        {/* =========================================
            GUEST + OPEN BUTTON
        ========================================== */}

        <motion.div
          className="mt-12 grid gap-8 border-t border-[#F8F3EA]/20 pt-6 md:grid-cols-2 md:items-end"
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 1.55,
            ease: cinematicEase,
          }}
        >
          {/* Guest */}

          <div>
            <p className="mb-2 text-[8px] uppercase tracking-[0.4em] text-[#B9985A]">
              Dear
            </p>

            <p className="font-display max-w-md text-2xl font-light italic leading-tight text-[#F8F3EA] md:text-3xl">
              {guestName}
            </p>
          </div>

          {/* Open Button */}

          <div className="md:flex md:justify-end">
            <button
              type="button"
              onClick={onOpen}
              className="group flex cursor-pointer items-center gap-5"
              aria-label="Open wedding invitation"
            >
              <span className="relative overflow-hidden pb-2 text-[9px] uppercase tracking-[0.38em] text-[#F8F3EA]">
                Open Invitation
                <span className="absolute bottom-0 left-0 h-px w-full origin-left bg-[#B9985A] transition-transform duration-500 group-hover:scale-x-0" />
              </span>

              <span className="flex size-11 items-center justify-center rounded-full border border-[#B9985A]/60 transition-all duration-500 group-hover:rotate-45 group-hover:border-[#B9985A] group-hover:bg-[#B9985A] group-hover:text-[#120F0E]">
                ↗
              </span>
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* =========================================
          FILM GRAIN
      ========================================== */}

      <div className="film-grain pointer-events-none absolute inset-0 z-20 opacity-[0.03]" />
    </motion.section>
  );
}
