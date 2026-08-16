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

import ImageReveal from "@/components/motion/ImageReveal";
import LocationButton from "@/components/location/LocationButton";
import BotanicalDraw from "@/components/botanical/BotanicalDraw";
import SceneTransition from "@/components/motion/SceneTransition";

export default function WeddingLocation() {
  const sectionRef = useRef<HTMLElement>(null);

  const reduceMotion = useReducedMotion();

  const { name, address, city, country, coordinates, mapsUrl } =
    weddingData.wedding.venue;

  const { venue } = weddingData.media;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageYMotion = useTransform(scrollYProgress, [0, 1], [-35, 35]);

  const backgroundTextYMotion = useTransform(
    scrollYProgress,
    [0, 1],
    [80, -80],
  );

  const imageY = reduceMotion ? 0 : imageYMotion;

  const backgroundTextY = reduceMotion ? 0 : backgroundTextYMotion;

  return (
    <section
      ref={sectionRef}
      id="location"
      className="
        relative
        isolate
        overflow-hidden

        bg-[#120F0E]
        px-6
        py-28

        text-[#F8F3EA]

        md:px-12
        md:py-40

        lg:px-16
      "
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-28 bg-linear-to-b from-[#F2ECE1]/10 to-transparent" />

      <BotanicalDraw
        variant="branch"
        className="pointer-events-none absolute right-[-10%] top-6 z-0 w-[70vw] opacity-25 md:right-[3%] md:w-[30vw] md:opacity-35"
        color="#8F7650"
        strokeWidth={0.9}
        delay={0.2}
        flip
      />

      {/* =========================================
          BACKGROUND TYPOGRAPHY
      ========================================== */}

      <motion.p
        aria-hidden="true"
        className="
          pointer-events-none

          absolute
          left-1/2
          top-[38%]

          -translate-x-1/2

          whitespace-nowrap

          font-display
          text-[32vw]
          font-light
          italic
          leading-none
          tracking-[-0.08em]

          text-[#F8F3EA]/[0.018]

          md:text-[19vw]
        "
        style={{
          y: backgroundTextY,
        }}
      >
        Venue
      </motion.p>

      {/* =========================================
          SUBTLE GRID
      ========================================== */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-y-0 left-[7%] w-px bg-[#F8F3EA]/[0.035]" />

        <div className="absolute inset-y-0 right-[7%] w-px bg-[#F8F3EA]/[0.035]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px]">
        {/* =========================================
            TOP LABEL
        ========================================== */}

        <motion.div
          className="
            flex
            items-center
            justify-between

            border-b
            border-[#F8F3EA]/10

            pb-6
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
          }}
        >
          <p
            className="
              text-[8px]
              uppercase
              tracking-[0.45em]
              text-[#B9985A]

              md:text-[9px]
            "
          >
            05 / The Venue
          </p>

          <p
            className="
              hidden
              text-[8px]
              uppercase
              tracking-[0.4em]
              text-[#968A7F]

              md:block
            "
          >
            {city} — {country}
          </p>
        </motion.div>

        {/* =========================================
            TITLE
        ========================================== */}

        <div className="relative py-20 md:py-28">
          <motion.p
            className="
              mb-4

              text-[8px]
              uppercase
              tracking-[0.55em]
              text-[#B9985A]

              md:text-[9px]
            "
            initial={{
              opacity: 0,
              y: 10,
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
            Where forever begins
          </motion.p>

          <motion.h2
            className="
              font-display

              text-[clamp(5.5rem,22vw,10rem)]
              font-light
              leading-[0.78]
              tracking-[-0.07em]

              text-[#F8F3EA]

              md:text-[clamp(9rem,12vw,16rem)]
            "
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 24,
              scale: reduceMotion ? 1 : 0.97,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 1.25,
              ease: cinematicEase,
            }}
          >
            The Venue
          </motion.h2>
        </div>

        {/* =========================================
            VENUE IMAGE
        ========================================== */}

        <div
          className="
            grid
            gap-10

            md:grid-cols-12
            md:gap-6
          "
        >
          <div
            className="
              relative

              md:col-span-9
              md:col-start-1
            "
          >
            <ImageReveal curtainColor="#120F0E" variant="veil">
              <div
                className="
                  relative

                  aspect-4/5
                  w-full
                  overflow-hidden

                  sm:aspect-16/10

                  md:aspect-video
                "
              >
                <motion.div
                  className="absolute -inset-y-10 inset-x-0"
                  style={{
                    y: imageY,
                  }}
                >
                  <Image
                    src={venue}
                    alt={name}
                    fill
                    sizes="(max-width: 768px) 100vw, 75vw"
                    className="
                      object-cover
                      object-center
                    "
                  />
                </motion.div>

                {/* cinematic treatment */}

                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-0

                    bg-linear-to-t
                    from-[#120F0E]/45
                    via-transparent
                    to-[#120F0E]/10
                  "
                />

                {/* internal frame */}

                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-4

                    border
                    border-[#F8F3EA]/15

                    md:inset-5
                  "
                />
              </div>
            </ImageReveal>

            {/* Coordinates */}

            <motion.div
              className="
                absolute
                bottom-6
                left-6
                z-20

                md:bottom-8
                md:left-8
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
                delay: 0.8,
                ease: cinematicEase,
              }}
            >
              <p
                className="
                  text-[7px]
                  uppercase
                  leading-[1.9]
                  tracking-[0.38em]
                  text-[#F8F3EA]/60

                  md:text-[8px]
                "
              >
                {coordinates.latitude}
                <br />
                {coordinates.longitude}
              </p>
            </motion.div>
          </div>

          {/* =========================================
              VERTICAL DETAIL
          ========================================== */}

          <motion.div
            className="
              hidden

              md:col-span-2
              md:col-start-11
              md:flex
              md:items-center
              md:justify-center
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
                [writing-mode:vertical-rl]

                text-[8px]
                uppercase
                tracking-[0.5em]
                text-[#968A7F]
              "
            >
              Celebrate With Us
            </p>
          </motion.div>
        </div>

        {/* =========================================
            VENUE INFORMATION
        ========================================== */}

        <div
          className="
            grid
            gap-12

            border-b
            border-[#F8F3EA]/10

            py-16

            md:grid-cols-12
            md:py-24
          "
        >
          <motion.div
            className="
              md:col-span-7
            "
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
              amount: 0.2,
            }}
            transition={{
              duration: 1.1,
              ease: cinematicEase,
            }}
          >
            <p
              className="
                mb-5

                text-[8px]
                uppercase
                tracking-[0.45em]
                text-[#B9985A]
              "
            >
              The Location
            </p>

            <h3
              className="
                font-display

                max-w-3xl

                text-5xl
                font-light
                leading-[0.92]
                tracking-[-0.04em]

                text-[#F8F3EA]

                md:text-7xl
                lg:text-8xl
              "
            >
              {name}
            </h3>
          </motion.div>

          <motion.div
            className="
              md:col-span-4
              md:col-start-9
              md:flex
              md:flex-col
              md:justify-end
            "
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
            }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: cinematicEase,
            }}
          >
            <p
              className="
                max-w-sm

                text-[11px]
                leading-[1.9]
                text-[#968A7F]

                md:text-xs
              "
            >
              {address}
            </p>

            <div className="mt-8">
              <LocationButton href={mapsUrl} />
            </div>
          </motion.div>
        </div>

        {/* =========================================
            CLOSING MICROCOPY
        ========================================== */}

        <motion.div
          className="
            flex
            flex-col
            gap-8

            pt-12

            md:flex-row
            md:items-end
            md:justify-between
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
            duration: 1.2,
          }}
        >
          <p
            className="
              text-[8px]
              uppercase
              leading-[1.9]
              tracking-[0.38em]
              text-[#968A7F]
            "
          >
            {city}
            <br />
            {country}
          </p>

          <p
            className="
              font-display

              max-w-md

              text-3xl
              font-light
              italic
                leading-none

              text-[#B9985A]

              md:text-right
              md:text-4xl
            "
          >
            We would be honoured
            <br />
            to celebrate with you.
          </p>
        </motion.div>
      </div>

      <SceneTransition color="#F2ECE1" height={130} />
    </section>
  );
}
