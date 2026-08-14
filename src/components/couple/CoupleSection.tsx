/** @format */

"use client";

import { motion } from "motion/react";

import { weddingData } from "@/data/wedding";
import { cinematicEase } from "@/lib/motion";
import CouplePerson from "@/components/couple/CouplePerson";

export default function CoupleSection() {
  const { groom, bride } = weddingData.couple;
  const { couple } = weddingData.media;

  return (
    <section
      id="couple"
      className="
        relative
        overflow-hidden
        bg-[#F2ECE1]
        px-6
        text-[#201B18]
        md:px-12
        lg:px-16
      "
    >
      {/* =========================================
          HERO → COUPLE TRANSITION
      ========================================== */}

      <div className="pointer-events-none absolute left-0 right-0 top-0 h-32 bg-linear-to-b from-[#120F0E] to-transparent opacity-[0.08]" />

      {/* =========================================
          SECTION INTRO
      ========================================== */}

      <div className="relative mx-auto max-w-[1600px] pt-32 md:pt-44">
        <motion.div
          className="grid gap-10 md:grid-cols-12"
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.4,
          }}
          transition={{
            duration: 1.2,
            ease: cinematicEase,
          }}
        >
          <div className="md:col-span-3">
            <p className="text-[8px] uppercase tracking-[0.48em] text-[#8F7650] md:text-[9px]">
              02 / The Couple
            </p>
          </div>

          <div className="md:col-span-8 md:col-start-5">
            <p className="font-display max-w-4xl text-[clamp(2.75rem,11vw,5rem)] font-light leading-[0.95] tracking-[-0.035em] text-[#201B18] md:text-[clamp(4.5rem,7vw,7.5rem)]">
              Two souls,
              <span className="italic text-[#8F7650]"> one promise</span>, and a
              lifetime yet to be written.
            </p>
          </div>
        </motion.div>

        {/* =========================================
            GROOM
        ========================================== */}

        <CouplePerson
          type="groom"
          index="01 / GROOM"
          firstName={groom.firstName}
          fullName={groom.fullName}
          childOrder={groom.childOrder}
          father={groom.father}
          mother={groom.mother}
          image={couple.groom}
        />

        {/* =========================================
            DIVIDER
        ========================================== */}

        <div className="relative py-16 md:py-24">
          <motion.div
            className="h-px origin-left bg-[#8F7650]/30"
            initial={{
              scaleX: 0,
            }}
            whileInView={{
              scaleX: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 1.5,
              ease: cinematicEase,
            }}
          />

          <motion.p
            className="
              font-display
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              bg-[#F2ECE1]
              px-7
              text-5xl
              font-light
              italic
              text-[#B9985A]
              md:text-7xl
            "
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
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
            &
          </motion.p>
        </div>

        {/* =========================================
            BRIDE
        ========================================== */}

        <CouplePerson
          type="bride"
          index="02 / BRIDE"
          firstName={bride.firstName}
          fullName={bride.fullName}
          childOrder={bride.childOrder}
          father={bride.father}
          mother={bride.mother}
          image={couple.bride}
        />

        {/* =========================================
            CLOSING MICROCOPY
        ========================================== */}

        <motion.div
          className="flex justify-center pb-32 pt-16 md:pb-44"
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
            duration: 1.3,
          }}
        >
          <p className="max-w-xs text-center text-[8px] uppercase leading-loose tracking-[0.4em] text-[#968A7F]">
            Together with our families
            <br />
            we invite you to celebrate
            <br />
            the beginning of forever
          </p>
        </motion.div>
      </div>
      <div
        className="
    pointer-events-none
    absolute
    bottom-0
    left-0
    right-0
    h-40
    bg-linear-to-b
    from-transparent
    to-[#120F0E]/10
  "
      />
    </section>
  );
}
