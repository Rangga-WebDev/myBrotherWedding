/** @format */

"use client";

import Image from "next/image";
import { useRef } from "react";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

import { cinematicEase } from "@/lib/motion";
import ImageReveal from "@/components/motion/ImageReveal";
import BotanicalDraw from "@/components/botanical/BotanicalDraw";
import Butterfly from "@/components/botanical/Butterfly";
import FlowerBloom from "@/components/botanical/FlowerBloom";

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

  const articleRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ["start end", "end start"],
  });

  const imageYRaw = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const nameYRaw = useTransform(scrollYProgress, [0, 1], [-38, 38]);

  /* Portrait swings through a shallow 3D arc as it crosses the viewport. */
  const rotateYRaw = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    isBride ? [-11, 0, 11] : [11, 0, -11],
  );
  const rotateXRaw = useTransform(scrollYProgress, [0, 0.5, 1], [6, 0, -6]);
  const zRaw = useTransform(scrollYProgress, [0, 0.5, 1], [-70, 0, -70]);

  const imageYSpring = useSpring(imageYRaw, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  const rotateYSpring = useSpring(rotateYRaw, {
    stiffness: 90,
    damping: 26,
    mass: 0.5,
  });

  const rotateXSpring = useSpring(rotateXRaw, {
    stiffness: 90,
    damping: 26,
    mass: 0.5,
  });

  const zSpring = useSpring(zRaw, { stiffness: 90, damping: 28, mass: 0.5 });

  const imageY = reduceMotion ? 0 : imageYSpring;
  const nameY = reduceMotion ? 0 : nameYRaw;
  const rotateY = reduceMotion ? 0 : rotateYSpring;
  const rotateX = reduceMotion ? 0 : rotateXSpring;
  const translateZ = reduceMotion ? 0 : zSpring;

  return (
    <article
      ref={articleRef}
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
          perspective-[1400px]
          ${
            isBride
              ? "md:col-start-2 md:col-end-7 md:row-start-1"
              : "md:col-start-7 md:col-end-12 md:row-start-1"
          }
        `}
      >
        <ImageReveal variant={isBride ? "bloom" : "iris"}>
          <motion.div
            className="
      relative
      aspect-3/4
      w-full
      overflow-hidden
      transform-3d
    "
            style={{ rotateY, rotateX, z: translateZ }}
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
            {/* Oversized so continuous parallax never exposes an edge */}
            <motion.div
              className="absolute inset-x-0 inset-y-[-14%]"
              style={{ y: imageY }}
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
            </motion.div>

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

        {/* Botanical motif — structured stem for the groom, bloom for the bride */}

        <BotanicalDraw
          variant="bough"
          className={`pointer-events-none absolute -top-8 z-30 w-[52%] opacity-60 md:-top-12 ${
            isBride ? "-right-6 md:-right-10" : "-left-6 md:-left-10"
          }`}
          color="#F2ECE1"
          strokeWidth={1.1}
          delay={0.6}
          flip={isBride}
        />

        <Butterfly
          className={`absolute bottom-[14%] z-30 w-12 opacity-90 md:w-16 ${
            isBride ? "-left-4 md:-left-8" : "-right-4 md:-right-8"
          }`}
          color="#F2ECE1"
          accent="#B9985A"
          flap={isBride ? 1 : 0.85}
          drift={isBride ? 27 : 23}
          delay={0.8}
        />

        {isBride ? (
          <FlowerBloom
            className="absolute -right-6 -top-8 size-16 md:-right-12 md:-top-12 md:size-24"
            color="#C6A6A2"
            petals={7}
            delay={0.5}
          />
        ) : (
          <BotanicalDraw
            variant="sprig"
            className="absolute -left-5 -top-10 h-24 opacity-70 md:-left-10 md:-top-14 md:h-36"
            color="#8F7650"
            strokeWidth={1.1}
            delay={0.5}
          />
        )}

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
        style={{ y: nameY }}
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
