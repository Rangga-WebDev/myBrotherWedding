/** @format */

"use client";

import Image from "next/image";

import { motion, useReducedMotion } from "motion/react";

import { cinematicEase } from "@/lib/motion";
import ImageReveal from "@/components/motion/ImageReveal";

type GalleryImageProps = {
  src: string;
  alt: string;

  className?: string;
  imageClassName?: string;

  number?: string;
  priority?: boolean;
};

export default function GalleryImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  number,
  priority = false,
}: GalleryImageProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.figure
      className={`
        relative
        ${className}
      `}
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : 35,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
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
        <ImageReveal curtainColor="#F2ECE1" className="h-full w-full">
          <div className="relative h-full w-full overflow-hidden">
            <motion.div
              className="absolute inset-0"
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
          </div>
        </ImageReveal>
      </div>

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
