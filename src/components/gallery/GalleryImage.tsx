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
import ImageReveal, {
  type RevealVariant,
} from "@/components/motion/ImageReveal";
import BotanicalDraw from "@/components/botanical/BotanicalDraw";
import Butterfly from "@/components/botanical/Butterfly";

type GalleryImageProps = {
  src: string;
  alt: string;

  className?: string;
  imageClassName?: string;

  number?: string;
  priority?: boolean;
  /** Parallax travel in pixels; vary per image to break the rhythm. */
  parallax?: number;
  /** Peak 3D swing in degrees as the image crosses the viewport. */
  tilt?: number;
  /** Which choreography uncovers the photograph. */
  reveal?: RevealVariant;
  /** Strip or tile count for the chosen reveal. */
  pieces?: number;
  /** Botanical detail layered over the photograph. */
  ornament?: "none" | "bough" | "butterfly" | "both";
};

export default function GalleryImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  number,
  priority = false,
  parallax = 60,
  tilt = 0,
  reveal = "curtain",
  pieces = 5,
  ornament = "none",
}: GalleryImageProps) {
  const reduceMotion = useReducedMotion();

  const figureRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: figureRef,
    offset: ["start end", "end start"],
  });

  const yRaw = useTransform(scrollYProgress, [0, 1], [parallax, -parallax]);

  const rotateYRaw = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [tilt, 0, -tilt],
  );

  const ySpring = useSpring(yRaw, {
    stiffness: 110,
    damping: 30,
    mass: 0.4,
  });

  const rotateYSpring = useSpring(rotateYRaw, {
    stiffness: 80,
    damping: 26,
    mass: 0.5,
  });

  const y = reduceMotion ? 0 : ySpring;
  const rotateY = reduceMotion || !tilt ? 0 : rotateYSpring;

  return (
    <motion.figure
      ref={figureRef}
      className={`
        relative
        perspective-[1300px]
        ${className}
      `}
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 1,
      }}
      viewport={{
        once: true,
        amount: 0.05,
      }}
      transition={{
        duration: 1.15,
        ease: cinematicEase,
      }}
    >
      <div className="absolute inset-0">
        <ImageReveal
          curtainColor="#F2ECE1"
          className="h-full w-full"
          variant={reveal}
          pieces={pieces}
        >
          <motion.div
            className="relative h-full w-full overflow-hidden transform-3d"
            style={{ rotateY }}
          >
            <motion.div
              className="absolute inset-x-0 inset-y-[-12%]"
              style={{ y }}
              initial={{
                scale: reduceMotion ? 1 : 1.06,
              }}
              whileInView={{
                scale: 1,
              }}
              viewport={{
                once: true,
                amount: 0.05,
              }}
              transition={{
                duration: 1.8,
                ease: cinematicEase,
              }}
            >
              <Image
                src={src}
                alt={alt}
                fill
                priority={priority}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 80vw, 50vw"
                className={`
                  object-cover
                  object-center

                  transition-transform
                  duration-1600
                  ease-out

                  hover:scale-[1.025]

                  ${imageClassName}
                `}
              />
            </motion.div>

            {/* Warm editorial tone */}
            <div
              className="
                pointer-events-none
                absolute
                inset-0
                z-10
                bg-[#5A202A]/3
              "
            />

            {/* Fine internal frame */}
            <div
              className="
                pointer-events-none
                absolute
                inset-3
                z-20

                border
                border-[#F2ECE1]/25

                md:inset-4
              "
            />
          </motion.div>
        </ImageReveal>
      </div>

      {/* Botanical detail layered over the photograph */}

      {(ornament === "bough" || ornament === "both") && (
        <BotanicalDraw
          variant="bough"
          className="pointer-events-none absolute -left-6 -top-6 z-40 w-[58%] opacity-70 md:-left-10 md:-top-10"
          color="#F2ECE1"
          strokeWidth={1.1}
          delay={0.5}
        />
      )}

      {(ornament === "butterfly" || ornament === "both") && (
        <Butterfly
          className="absolute -right-4 top-[12%] z-40 w-14 opacity-90 md:-right-7 md:w-20"
          color="#F2ECE1"
          accent="#B9985A"
          flap={0.95}
          drift={22}
          delay={0.6}
        />
      )}

      {/* Caption dibuat absolute agar tidak merusak aspect ratio */}

      {number && (
        <figcaption
          className="
            absolute
            left-0
            top-full

            mt-3

            flex
            items-center
            gap-3

            text-[7px]
            uppercase
            tracking-[0.4em]
            text-[#968A7F]
          "
        >
          <span className="h-px w-6 bg-[#B9985A]" />

          {number}
        </figcaption>
      )}
    </motion.figure>
  );
}
