/** @format */

"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import { useEffect, useRef, useState } from "react";

import { weddingData } from "@/data/wedding";

import { getCountdown, type CountdownTime } from "@/lib/countdown";
import { cinematicEase } from "@/lib/motion";

import CountdownUnit from "@/components/countdown/CountdownUnit";
import FlowerBloom from "@/components/botanical/FlowerBloom";
import Flower3D from "@/components/botanical/Flower3D";
import SceneTransition from "@/components/motion/SceneTransition";

export default function WeddingCountdown() {
  const sectionRef = useRef<HTMLElement>(null);

  const reduceMotion = useReducedMotion();

  const [countdown, setCountdown] = useState<CountdownTime | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundTextYMotion = useTransform(
    scrollYProgress,
    [0, 1],
    [80, -80],
  );

  const backgroundTextY = reduceMotion ? 0 : backgroundTextYMotion;

  useEffect(() => {
    const updateCountdown = () => {
      setCountdown(getCountdown(weddingData.wedding.date));
    };

    updateCountdown();

    const interval = window.setInterval(updateCountdown, 1000);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="countdown"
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
      {/* =========================================
          BACKGROUND GLOW
      ========================================== */}

      <div className="pointer-events-none absolute inset-0">
        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[60vw]
            w-[60vw]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[#5A202A]/10
            blur-[150px]
          "
        />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(185,152,90,0.05),transparent_55%)]" />
      </div>

      {/* =========================================
          DECORATIVE GRID
      ========================================== */}

      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <div className="absolute inset-y-0 left-1/4 w-px bg-[#F8F3EA]/[0.035]" />

        <div className="absolute inset-y-0 left-1/2 w-px bg-[#F8F3EA]/[0.035]" />

        <div className="absolute inset-y-0 left-3/4 w-px bg-[#F8F3EA]/[0.035]" />
      </div>

      {/* =========================================
          FAINT ROTATING BLOOM
      ========================================== */}

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 w-[110vw] -translate-x-1/2 -translate-y-1/2 opacity-[0.05] md:w-[52vw]"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 190, repeat: Infinity, ease: "linear" }
        }
      >
        <FlowerBloom
          color="#C6A6A2"
          petals={10}
          strokeWidth={0.5}
          delay={0.2}
        />
      </motion.div>

      {/* =========================================
          DIMENSIONAL FLOWERS
      ========================================== */}

      <Flower3D
        className="absolute left-[-18%] top-[4%] size-[54vw] opacity-25 md:left-[-4%] md:size-[19vw] md:opacity-30"
        color="#5A202A"
        accent="#B9985A"
        tilt={42}
        spin={80}
      />

      {/* =========================================
          HUGE BACKGROUND TYPOGRAPHY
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
          text-[34vw]
          font-light
          italic
          leading-none
          tracking-[-0.08em]
          text-[#F8F3EA]/[0.018]
          md:text-[22vw]
        "
        style={{
          y: backgroundTextY,
        }}
      >
        Forever
      </motion.p>

      {/* =========================================
          CONTENT
      ========================================== */}

      <div className="relative z-10 mx-auto max-w-[1600px]">
        {/* Top metadata */}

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
          <p className="text-[8px] uppercase tracking-[0.45em] text-[#B9985A] md:text-[9px]">
            03 / The Countdown
          </p>

          <p className="hidden text-[8px] uppercase tracking-[0.35em] text-[#968A7F] md:block">
            Until our celebration
          </p>
        </motion.div>

        {/* =========================================
            HEADLINE
        ========================================== */}

        <div className="py-20 md:py-28">
          <motion.p
            className="
              mb-2
              text-[9px]
              uppercase
              tracking-[0.6em]
              text-[#B9985A]
              md:text-center
            "
            initial={{
              opacity: 0,
              y: 12,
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
            Until
          </motion.p>

          <motion.h2
            className="
              font-display
              text-[clamp(5.5rem,23vw,10rem)]
              font-light
              leading-[0.78]
              tracking-[-0.07em]
              text-[#F8F3EA]
              md:text-center
              md:text-[clamp(9rem,13vw,16rem)]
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
              amount: 0.25,
            }}
            transition={{
              duration: 1.25,
              ease: cinematicEase,
            }}
          >
            Forever
          </motion.h2>

          <motion.p
            className="
              font-display
              mt-5
              max-w-md
              text-xl
              font-light
              italic
              leading-relaxed
              text-[#968A7F]
              md:mx-auto
              md:text-center
              md:text-2xl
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
              delay: 0.3,
              ease: cinematicEase,
            }}
          >
            Counting every moment until the day our forever begins.
          </motion.p>
        </div>

        {/* =========================================
            COUNTDOWN GRID
        ========================================== */}

        {countdown && (
          <motion.div
            className="
              grid
              grid-cols-2
              gap-x-7
              gap-y-14
              md:grid-cols-4
              md:gap-10
            "
            initial={{
              opacity: 0,
              y: 35,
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
            aria-label="Wedding countdown"
          >
            <CountdownUnit
              value={countdown.days}
              label="Days"
              minimumDigits={3}
            />

            <CountdownUnit value={countdown.hours} label="Hours" />

            <CountdownUnit value={countdown.minutes} label="Minutes" />

            <CountdownUnit value={countdown.seconds} label="Seconds" />
          </motion.div>
        )}

        {/* =========================================
            WHEN EVENT HAS ARRIVED
        ========================================== */}

        {countdown?.isExpired && (
          <motion.div
            className="mt-16 text-center"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
          >
            <p className="font-display text-4xl font-light italic text-[#B9985A] md:text-6xl">
              Today is the day.
            </p>
          </motion.div>
        )}

        {/* =========================================
            BOTTOM INFORMATION
        ========================================== */}

        <motion.div
          className="
            mt-24
            flex
            flex-col
            gap-7
            border-t
            border-[#F8F3EA]/10
            pt-7
            md:mt-32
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
          <div>
            <p className="text-[8px] uppercase tracking-[0.38em] text-[#968A7F]">
              Save the date
            </p>

            <p className="font-display mt-2 text-3xl font-light text-[#F8F3EA] md:text-4xl">
              {weddingData.meta.displayDate}
            </p>
          </div>

          <div className="md:text-right">
            <p className="text-[8px] uppercase leading-[1.9] tracking-[0.38em] text-[#968A7F]">
              {weddingData.meta.city}
              <br />
              {weddingData.meta.country}
            </p>
          </div>
        </motion.div>
      </div>

      {/* =========================================
          FILM GRAIN
      ========================================== */}

      <div className="film-grain pointer-events-none absolute inset-0 z-20 opacity-[0.025]" />

      <SceneTransition color="#F2ECE1" height={130} />
    </section>
  );
}
