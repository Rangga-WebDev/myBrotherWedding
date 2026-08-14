/** @format */

"use client";

import Image from "next/image";
import { motion } from "motion/react";

import { weddingData } from "@/data/wedding";
import { useGuestName } from "@/hooks/useGuestName";
import { cinematicEase } from "@/lib/motion";
import RevealText from "@/components/motion/RevealText";
import FadeReveal from "@/components/motion/FadeReveal";

type OpeningCoverProps = {
  onOpen: () => void;
};

export default function OpeningCover({ onOpen }: OpeningCoverProps) {
  const guestName = useGuestName();

  const { groom, bride } = weddingData.couple;
  const { meta } = weddingData;

  return (
    <motion.section
      className="fixed inset-0 z-50 overflow-hidden bg-[#120F0E] text-[#F8F3EA]"
      initial={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
      transition={{
        duration: 0.75,
        delay: 0.45,
        ease: cinematicEase,
      }}
    >
      {/* =========================================
          BACKGROUND IMAGE
      ========================================== */}
      {/* =========================================
    RESPONSIVE CINEMATIC BACKGROUND
========================================== */}

      <div className="absolute inset-0 overflow-hidden bg-[#120F0E]">
        {/* BACKGROUND FILL */}
        <motion.div
          className="absolute -inset-8"
          initial={{
            opacity: 0,
            scale: 1.08,
          }}
          animate={{
            opacity: 1,
            scale: 1.04,
          }}
          exit={{
            opacity: 0,
            scale: 1.08,
          }}
          transition={{
            duration: 2.2,
            ease: cinematicEase,
          }}
        >
          <Image
            src={weddingData.media.cover}
            alt=""
            fill
            sizes="100vw"
            aria-hidden="true"
            className="
        object-cover
        object-center
        blur-[22px]
        scale-110
        opacity-60
      "
          />
        </motion.div>

        {/* MAIN IMAGE */}
        <motion.div
          className="
      absolute
      inset-0

      lg:left-[18%]
      lg:right-[4%]
      lg:top-[2%]
      lg:bottom-[2%]

      xl:left-[23%]
      xl:right-[6%]
    "
          initial={{
            opacity: 0,
            scale: 1.06,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            scale: 1.035,
          }}
          transition={{
            duration: 2.1,
            ease: cinematicEase,
          }}
        >
          <Image
            src={weddingData.media.cover}
            alt={`${groom.firstName} & ${bride.firstName}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 80vw"
            className="
        object-cover
        object-center

        lg:object-contain
        lg:object-center
      "
          />
        </motion.div>
      </div>

      {/* =========================================
          CINEMATIC OVERLAYS
      ========================================== */}

      <motion.div
        className="absolute inset-0 bg-black/5"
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
      <div
        className="
    absolute
    inset-0
    bg-linear-to-t
    from-[#120F0E]/70
    via-[#120F0E]/5
    to-[#120F0E]/15
  "
      />
      <div
        className="
    absolute
    inset-0
    bg-[radial-gradient(circle_at_center,transparent_35%,rgba(18,15,14,0.42)_100%)]
  "
      />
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
          scale: 1.01,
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
          y: -25,
          opacity: 0,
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
