/** @format */

"use client";

import Image from "next/image";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import { useRef } from "react";

import { weddingData } from "@/data/wedding";
import { cinematicEase } from "@/lib/motion";

import WeddingMonogram from "@/components/closing/WeddingMonogram";
import PetalField from "@/components/botanical/PetalField";
import Flower3D from "@/components/botanical/Flower3D";
import Butterfly from "@/components/botanical/Butterfly";
import BotanicalDraw from "@/components/botanical/BotanicalDraw";

export default function WeddingClosing() {
  const sectionRef = useRef<HTMLElement>(null);

  const reduceMotion = useReducedMotion();

  const { groom, bride } = weddingData.couple;
  const { meta, media } = weddingData;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const imageYMotion = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  const imageScaleMotion = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  const imageY = reduceMotion ? 0 : imageYMotion;

  const imageScale = reduceMotion ? 1 : imageScaleMotion;

  const groomInitial = groom.firstName.charAt(0).toUpperCase();

  const brideInitial = bride.firstName.charAt(0).toUpperCase();

  return (
    <section
      ref={sectionRef}
      id="closing"
      className="
        relative
        isolate
        min-h-[110svh]
        overflow-hidden
        bg-[#120F0E]
        text-[#F8F3EA]
      "
    >
      {/* =========================================
          PHOTO
      ========================================== */}

      <motion.div
        className="
          absolute
          inset-0

          md:left-[38%]
        "
        style={{
          y: imageY,
          scale: imageScale,
        }}
      >
        <Image
          src={media.closing}
          alt={`${groom.firstName} dan ${bride.firstName}`}
          fill
          sizes="100vw"
          className="
            object-cover
            object-center

            md:object-[center_40%]
          "
        />
      </motion.div>

      {/* =========================================
          CINEMATIC TREATMENT
      ========================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0

          bg-black/25
        "
      />

      {/* desktop dark area for typography */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0

          bg-linear-to-t
          from-[#120F0E]
          via-[#120F0E]/20
          to-[#120F0E]/20

          md:bg-linear-to-r
          md:from-[#120F0E]
          md:from-0%
          md:via-[#120F0E]/80
          md:via-35%
          md:to-[#120F0E]/10
          md:to-75%
        "
      />

      {/* vignette */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0

          bg-[radial-gradient(circle_at_center,transparent_30%,rgba(18,15,14,0.5)_100%)]
        "
      />

      {/* =========================================
          FRAME
      ========================================== */}

      <PetalField count={6} compact color="#C6A6A2" />

      <Flower3D
        className="absolute left-[-16%] top-[6%] size-[62vw] opacity-25 md:left-[2%] md:size-[20vw] md:opacity-35"
        color="#C6A6A2"
        accent="#B9985A"
        tilt={60}
        spin={76}
      />

      <BotanicalDraw
        variant="bough"
        className="pointer-events-none absolute right-[-8%] top-[-4%] z-10 w-[64vw] opacity-35 md:right-[-2%] md:w-[26vw] md:opacity-45"
        color="#B9985A"
        strokeWidth={0.9}
        delay={0.4}
        flip
      />

      <Butterfly
        className="absolute right-[18%] top-[24%] z-10 w-14 opacity-70 md:right-[24%] md:w-20"
        color="#C6A6A2"
        accent="#B9985A"
        flap={0.95}
        drift={28}
      />

      <Butterfly
        className="absolute left-[10%] bottom-[26%] z-10 w-12 opacity-55 md:left-[14%] md:w-16"
        color="#B9985A"
        accent="#8F7650"
        flap={1.1}
        drift={34}
        delay={1.2}
      />

      <motion.div
        className="
          pointer-events-none
          absolute
          inset-3

          border
          border-[#B9985A]/20

          md:inset-5
        "
        initial={{
          opacity: 0,
          scale: 0.985,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 1.5,
          ease: cinematicEase,
        }}
      />

      {/* =========================================
          TOP META
      ========================================== */}

      <motion.div
        className="
          absolute
          left-7
          right-7
          top-7
          z-20

          flex
          justify-between

          md:left-12
          md:right-12
          md:top-10
        "
        initial={{
          opacity: 0,
          y: -12,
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
          delay: 0.2,
          ease: cinematicEase,
        }}
      >
        <p
          className="
            text-[8px]
            uppercase
            tracking-[0.45em]
            text-[#B9985A]
          "
        >
          07 / Our Beginning
        </p>

        <p
          className="
            text-right
            text-[8px]
            uppercase
            leading-[1.8]
            tracking-[0.35em]
            text-[#F8F3EA]/55
          "
        >
          {meta.city}
          <br />
          {meta.displayDate}
        </p>
      </motion.div>

      {/* =========================================
          MAIN CONTENT
      ========================================== */}

      <div
        className="
          relative
          z-10

          flex
          min-h-[110svh]
          flex-col
          justify-end

          px-7
          pb-16
          pt-32

          md:w-[58%]
          md:justify-center
          md:px-12
          md:pb-20

          lg:px-16
        "
      >
        {/* Thank You */}

        <motion.p
          className="
            mb-8

            text-[8px]
            uppercase
            tracking-[0.55em]
            text-[#B9985A]

            md:text-[9px]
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
            ease: cinematicEase,
          }}
        >
          Thank You
        </motion.p>

        {/* Groom */}

        <motion.h2
          className="
            font-display

            text-[clamp(5rem,22vw,9rem)]
            font-light
            leading-[0.78]
            tracking-[-0.07em]

            text-[#F8F3EA]

            md:text-[clamp(7rem,11vw,11rem)]
          "
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 24,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 1.25,
            ease: cinematicEase,
          }}
        >
          {groom.firstName}
        </motion.h2>

        {/* Ampersand */}

        <motion.div
          className="
            flex
            items-center
            gap-5

            py-2

            md:ml-[10vw]
            md:py-4
          "
          initial={{
            opacity: 0,
            x: reduceMotion ? 0 : -20,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 1,
            delay: 0.2,
            ease: cinematicEase,
          }}
        >
          <span
            className="
              h-px
              w-12
              bg-[#B9985A]/70

              md:w-20
            "
          />

          <span
            className="
              font-display
              text-5xl
              font-light
              italic
              text-[#B9985A]

              md:text-7xl
            "
          >
            &
          </span>
        </motion.div>

        {/* Bride */}

        <motion.h2
          className="
            font-display

            ml-[6vw]

            text-[clamp(5rem,22vw,9rem)]
            font-light
            leading-[0.78]
            tracking-[-0.07em]

            text-[#F8F3EA]

            md:ml-[10vw]
            md:text-[clamp(7rem,11vw,11rem)]
          "
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 24,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 1.25,
            delay: 0.1,
            ease: cinematicEase,
          }}
        >
          {bride.firstName}
        </motion.h2>

        {/* =========================================
            MESSAGE
        ========================================== */}

        <motion.div
          className="
            mt-12
            grid
            gap-8

            border-t
            border-[#F8F3EA]/15

            pt-7

            md:mt-14
            md:grid-cols-2
            md:items-end
          "
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 1.1,
            delay: 0.25,
            ease: cinematicEase,
          }}
        >
          <div>
            <p
              className="
                font-display

                max-w-sm

                text-2xl
                font-light
                italic
                leading-[1.1]

                text-[#F8F3EA]

                md:text-3xl
              "
            >
              Thank you for being
              <br />
              part of our beginning.
            </p>

            <p
              className="
                mt-5

                text-[8px]
                uppercase
                tracking-[0.4em]
                text-[#968A7F]
              "
            >
              With love & gratitude
            </p>
          </div>

          <div className="md:flex md:justify-end">
            <WeddingMonogram
              groomInitial={groomInitial}
              brideInitial={brideInitial}
            />
          </div>
        </motion.div>
      </div>

      {/* =========================================
          BOTTOM
      ========================================== */}

      <motion.div
        className="
          absolute
          bottom-6
          left-7
          right-7
          z-20

          hidden
          items-end
          justify-between

          md:flex
          md:left-12
          md:right-12
          md:bottom-8
        "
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
          delay: 0.7,
        }}
      >
        <p
          className="
            text-[7px]
            uppercase
            tracking-[0.42em]
            text-[#F8F3EA]/40
          "
        >
          Forever starts here
        </p>

        <p
          className="
            text-[7px]
            uppercase
            tracking-[0.42em]
            text-[#F8F3EA]/40
          "
        >
          {groomInitial} × {brideInitial}
        </p>
      </motion.div>

      {/* =========================================
          FILM GRAIN
      ========================================== */}

      <div className="film-grain pointer-events-none absolute inset-0 z-30 opacity-[0.025]" />
    </section>
  );
}
