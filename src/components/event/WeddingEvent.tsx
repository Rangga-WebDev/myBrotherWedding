/** @format */

"use client";

import { motion, useReducedMotion } from "motion/react";

import { weddingData } from "@/data/wedding";
import { cinematicEase } from "@/lib/motion";

import EventScheduleItem from "@/components/event/EventScheduleItem";
import BotanicalDraw from "@/components/botanical/BotanicalDraw";
import FlowerBloom from "@/components/botanical/FlowerBloom";
import Flower3D from "@/components/botanical/Flower3D";
import SceneTransition from "@/components/motion/SceneTransition";

export default function WeddingEvent() {
  const reduceMotion = useReducedMotion();

  const { ceremony, reception, venue } = weddingData.wedding;
  const weddingDate = new Date(weddingData.wedding.date);
  const weddingTimeZone = "Asia/Makassar";
  const month = new Intl.DateTimeFormat("en-US", {
    month: "long",
    timeZone: weddingTimeZone,
  }).format(weddingDate);
  const weekday = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: weddingTimeZone,
  }).format(weddingDate);
  const day = new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    timeZone: weddingTimeZone,
  }).format(weddingDate);
  const year = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    timeZone: weddingTimeZone,
  }).format(weddingDate);

  return (
    <section
      id="event"
      className="
        relative
        overflow-hidden
        bg-[#F2ECE1]
        px-6
        py-28
        text-[#201B18]
        md:px-12
        md:py-40
        lg:px-16
      "
    >
      {/* =========================================
          SUBTLE BACKGROUND DETAILS
      ========================================== */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[7%] top-0 h-full w-px bg-[#8F7650]/8" />

        <div className="absolute right-[7%] top-0 h-full w-px bg-[#8F7650]/8" />

        <div
          className="
            absolute
            right-[-15vw]
            top-[20%]
            size-[50vw]
            rounded-full
            border
            border-[#B9985A]/10
          "
        />
      </div>

      <div className="relative mx-auto max-w-[1600px]">
        {/* =========================================
            TOP LABEL
        ========================================== */}

        <motion.div
          className="
            flex
            items-center
            justify-between
            border-b
            border-[#8F7650]/25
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
          <p className="text-[8px] uppercase tracking-[0.45em] text-[#8F7650] md:text-[9px]">
            04 / Wedding Day
          </p>

          <p className="hidden text-[8px] uppercase tracking-[0.4em] text-[#968A7F] md:block">
            Sacred Prelude
          </p>
        </motion.div>

        {/* =========================================
            HUGE SAVE THE DATE
        ========================================== */}

        {/* =========================================
    SACRED VERSE
========================================== */}

        <div
          className="
    relative
    border-b
    border-[#8F7650]/25
    py-24

    md:py-36
  "
        >
          {/* Decorative number */}

          <FlowerBloom
            className="pointer-events-none absolute left-1/2 top-1/2 w-[86vw] -translate-x-1/2 -translate-y-1/2 opacity-[0.06] md:w-[38vw]"
            color="#8F7650"
            petals={9}
            strokeWidth={0.6}
            delay={0.2}
            duration={2.4}
          />

          <BotanicalDraw
            variant="sprig"
            className="pointer-events-none absolute left-1/2 top-6 h-16 -translate-x-1/2 opacity-40 md:h-24"
            color="#B9985A"
            strokeWidth={0.9}
            delay={0.3}
          />

          <Flower3D
            className="absolute left-[-14%] top-[18%] size-[46vw] opacity-20 md:left-[2%] md:size-[15vw] md:opacity-30"
            color="#C6A6A2"
            accent="#B9985A"
            petals={7}
            tilt={62}
            spin={92}
          />

          <Flower3D
            className="absolute bottom-[12%] right-[-12%] size-[42vw] opacity-20 md:right-[3%] md:size-[13vw] md:opacity-30"
            color="#8F7650"
            accent="#C6A6A2"
            petals={6}
            tilt={50}
            spin={104}
            delay={0.4}
          />

          <motion.p
            className="
      absolute
      right-0
      top-20

      hidden

      font-display
      text-[10rem]
      font-light
      italic
      leading-none

      text-[#B9985A]/[0.07]

      md:block
      lg:text-[14rem]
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
              duration: 1.4,
            }}
          >
            21
          </motion.p>

          <div
            className="
      relative
      mx-auto
      max-w-4xl
      text-center
    "
          >
            {/* Small ornament */}

            <motion.div
              className="
        mx-auto
        mb-10
        flex
        items-center
        justify-center
        gap-4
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
              <span className="h-px w-8 bg-[#B9985A]" />

              <p
                className="
          text-[8px]
          uppercase
          tracking-[0.5em]
          text-[#8F7650]
        "
              >
                A Sacred Promise
              </p>

              <span className="h-px w-8 bg-[#B9985A]" />
            </motion.div>

            {/* Bismillah */}

            <motion.p
              dir="rtl"
              className="
        mb-10
        text-3xl
        leading-relaxed
        text-[#B9985A]

        md:text-4xl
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
                duration: 1.1,
                delay: 0.1,
                ease: cinematicEase,
              }}
            >
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
            </motion.p>

            {/* Quote */}

            <motion.blockquote
              className="
        font-display

        text-[clamp(2.5rem,10vw,4.5rem)]
        font-light
        leading-[1.02]
        tracking-[-0.035em]

        text-[#201B18]
      "
              initial={{
                opacity: 0,
                y: 25,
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
                duration: 1.2,
                delay: 0.15,
                ease: cinematicEase,
              }}
            >
              “Dan di antara tanda-tanda kebesaran-Nya, Dia menciptakan
              pasangan-pasangan untukmu dari jenismu sendiri, agar kamu
              <span className="italic text-[#5A202A]">
                {" "}
                cenderung dan merasa tenteram kepadanya.
              </span>
              ”
            </motion.blockquote>

            {/* Gold divider */}

            <motion.div
              className="
        mx-auto
        my-10

        h-px
        w-14
        origin-center

        bg-[#B9985A]
      "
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
                duration: 1.2,
                delay: 0.4,
                ease: cinematicEase,
              }}
            />

            {/* Reference */}

            <motion.p
              className="
        text-[8px]
        uppercase
        tracking-[0.5em]
        text-[#8F7650]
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
                delay: 0.5,
              }}
            >
              QS. Ar-Rum · 21
            </motion.p>
          </div>
        </div>

        {/* =========================================
            FEATURE DATE
        ========================================== */}

        <div
          className="
            relative
            grid
            border-y
            border-[#8F7650]/25
            py-16
            md:grid-cols-12
            md:items-center
            md:py-24
          "
        >
          {/* Month */}

          <motion.div
            className="md:col-span-3"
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
            <p className="text-[16px] uppercase tracking-[0.55em] text-[#5A202A]">
              {month}
            </p>

            <p className="mt-3 text-[16px] uppercase tracking-[0.4em] text-[#968A7F]">
              {weekday}
            </p>
          </motion.div>

          {/* =========================================
    GIANT DATE
========================================== */}

          <div
            className="
    relative
    z-10
    my-10

    flex
    min-h-105
    items-center
    justify-center

    md:col-span-6
    md:my-0
    md:min-h-140
  "
          >
            {/* Giant Number */}

            <motion.p
              className="
      relative
      z-20

      font-display

      text-[clamp(11rem,44vw,19rem)]
      font-light
      leading-none
      tracking-[-0.09em]

      text-[#5A202A]

      md:text-[clamp(16rem,24vw,28rem)]
    "
              initial={{
                opacity: reduceMotion ? 1 : 0,
                scale: reduceMotion ? 1 : 0.92,
                y: reduceMotion ? 0 : 30,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.05,
              }}
              transition={{
                duration: 1.25,
                ease: cinematicEase,
              }}
            >
              {day}
            </motion.p>

            {/* Botanical crown around the date */}

            <BotanicalDraw
              variant="arc"
              className="pointer-events-none absolute left-1/2 top-[6%] z-10 w-[74vw] max-w-125 -translate-x-1/2 opacity-45 md:w-[32vw] md:max-w-150"
              color="#8F7650"
              strokeWidth={0.8}
              delay={0.45}
            />

            {/* Outer Circle */}

            <motion.div
              className="
      pointer-events-none

      absolute
      left-1/2
      top-1/2
      z-10

      aspect-square
      w-[78vw]
      max-w-130

      -translate-x-1/2
      -translate-y-1/2

      rounded-full
      border
      border-[#B9985A]/20

      md:w-[34vw]
      md:max-w-155
    "
              initial={{
                opacity: 0,
                scale: 0.82,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
                amount: 0.05,
              }}
              transition={{
                duration: 1.5,
                delay: 0.15,
                ease: cinematicEase,
              }}
            />

            {/* Small Center Circle */}

            <motion.div
              className="
      pointer-events-none

      absolute
      left-1/2
      top-1/2
      z-10

      size-3

      -translate-x-1/2
      -translate-y-1/2

      rounded-full
      border
      border-[#B9985A]/40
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
                delay: 0.8,
              }}
            />
          </div>

          {/* Year */}

          <motion.div
            className="md:col-span-3 md:text-right"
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
              delay: 0.2,
            }}
          >
            <p className="font-display text-4xl font-light text-[#201B18] md:text-5xl">
              {year}
            </p>

            <p className="mt-3 text-[8px] uppercase tracking-[0.4em] text-[#968A7F]">
              {venue.city}
            </p>
          </motion.div>
        </div>

        {/* =========================================
            EVENT SCHEDULE
        ========================================== */}

        <div className="pt-16 md:pt-28">
          <EventScheduleItem
            index="01 / CEREMONY"
            eyebrow={ceremony.eyebrow}
            title={ceremony.title}
            date={ceremony.date}
            time={ceremony.time}
            venue={venue.name}
            description={ceremony.description}
          />

          <EventScheduleItem
            index="02 / RECEPTION"
            eyebrow={reception.eyebrow}
            title={reception.title}
            date={reception.date}
            time={reception.time}
            venue={venue.name}
            description={reception.description}
            align="right"
          />
        </div>

        {/* =========================================
            CLOSING
        ========================================== */}

        <motion.div
          className="
            grid
            gap-10
            border-t
            border-[#8F7650]/25
            pb-6
            pt-14
            md:grid-cols-12
            md:pt-20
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
            ease: cinematicEase,
          }}
        >
          <div className="md:col-span-3">
            <p className="text-[8px] uppercase tracking-[0.45em] text-[#8F7650]">
              Together
            </p>
          </div>

          <div className="md:col-span-7 md:col-start-5">
            <p
              className="
                font-display
                text-4xl
                font-light
                leading-none
                tracking-[-0.03em]
                text-[#201B18]
                md:text-6xl
              "
            >
              One day,
              <br />
              <span className="italic text-[#5A202A]">one promise,</span>
              <br />
              one beginning.
            </p>
          </div>
        </motion.div>
      </div>

      <SceneTransition color="#120F0E" height={130} variant="sweepReverse" />
    </section>
  );
}
