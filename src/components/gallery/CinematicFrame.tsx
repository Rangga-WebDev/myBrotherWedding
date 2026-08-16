/** @format */

"use client";

import Image from "next/image";
import { useRef } from "react";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

type CinematicFrameProps = {
  src: string;
  alt: string;
  caption?: string;
  /** Total scroll length of the pinned scene, as a multiple of viewport height. */
  scrollLength?: number;
};

/**
 * A pinned scene where the photograph expands from a framed portrait to a
 * full-bleed still as the user scrolls, then releases.
 */
export default function CinematicFrame({
  src,
  alt,
  caption,
  scrollLength = 2.2,
}: CinematicFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const width = useTransform(scrollYProgress, [0, 0.55], ["62%", "100%"]);
  const height = useTransform(scrollYProgress, [0, 0.55], ["62svh", "100svh"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const captionOpacity = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5],
    [1, 1, 0],
  );
  const frameOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  if (reduceMotion) {
    return (
      <figure className="relative aspect-video w-full overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        {caption && (
          <figcaption className="absolute bottom-5 left-5 text-[8px] uppercase tracking-[0.4em] text-[#F2ECE1]">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <div
      ref={ref}
      className="relative left-1/2 w-screen -translate-x-1/2"
      style={{ height: `${scrollLength * 100}svh` }}
    >
      <div className="sticky top-0 flex h-svh w-full items-center justify-center overflow-hidden">
        <motion.figure
          className="relative overflow-hidden"
          style={{ width, height }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ scale: imageScale }}
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>

          <div className="pointer-events-none absolute inset-0 bg-[#5A202A]/4" />

          <motion.div
            className="pointer-events-none absolute inset-4 border border-[#F2ECE1]/30 md:inset-6"
            style={{ opacity: frameOpacity }}
          />

          {caption && (
            <motion.figcaption
              className="absolute bottom-6 left-6 flex items-center gap-3 text-[8px] uppercase tracking-[0.4em] text-[#F2ECE1] md:bottom-8 md:left-8"
              style={{ opacity: captionOpacity }}
            >
              <span className="h-px w-6 bg-[#B9985A]" />
              {caption}
            </motion.figcaption>
          )}
        </motion.figure>
      </div>
    </div>
  );
}
