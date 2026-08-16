/** @format */

"use client";

import type { ReactNode } from "react";

import { motion, useReducedMotion } from "motion/react";

export type RevealVariant =
  | "curtain"
  | "blinds"
  | "blindsH"
  | "iris"
  | "mosaic"
  | "shutter"
  | "diagonal"
  | "bloom"
  | "veil";

/* Radial wedges reused from the opening so the bloom reads as a signature. */
const BLOOM_PETALS = Array.from({ length: 6 }, (_, index) => {
  const sweep = 360 / 6;
  const start = sweep * index - 90;
  const mid = ((start + sweep / 2) * Math.PI) / 180;

  const radius = 130;
  const steps = 5;
  const points = ["50% 50%"];

  for (let step = 0; step <= steps; step += 1) {
    const angle = ((start + (sweep * step) / steps) * Math.PI) / 180;
    points.push(
      `${(50 + radius * Math.cos(angle)).toFixed(2)}% ${(
        50 +
        radius * Math.sin(angle)
      ).toFixed(2)}%`,
    );
  }

  return {
    clip: `polygon(${points.join(", ")})`,
    dx: Math.cos(mid),
    dy: Math.sin(mid),
    spin: (index % 2 === 0 ? 1 : -1) * (8 + index * 2),
  };
});

type ImageRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  curtainColor?: string;
  variant?: RevealVariant;
  /** Strip or tile count, depending on the variant. */
  pieces?: number;
};

const cinematicEase = [0.22, 1, 0.36, 1] as const;
const viewport = { once: true, amount: 0.15 } as const;

export default function ImageReveal({
  children,
  className = "",
  delay = 0,
  curtainColor = "#F2ECE1",
  variant = "curtain",
  pieces = 5,
}: ImageRevealProps) {
  const reduceMotion = useReducedMotion();

  const cover = { backgroundColor: curtainColor };

  const renderOverlay = () => {
    switch (variant) {
      /* Vertical blinds retracting upward in sequence. */
      case "blinds":
        return (
          <div className="pointer-events-none absolute inset-0 z-30 flex">
            {Array.from({ length: pieces }, (_, i) => (
              <motion.div
                key={i}
                className="h-full flex-1 origin-top"
                style={cover}
                initial={{ scaleY: 1 }}
                whileInView={{ scaleY: 0 }}
                viewport={viewport}
                transition={{
                  duration: 1.1,
                  delay: delay + 0.1 + i * 0.09,
                  ease: cinematicEase,
                }}
              />
            ))}
          </div>
        );

      /* Horizontal bands sliding away in alternating directions. */
      case "blindsH":
        return (
          <div className="pointer-events-none absolute inset-0 z-30 flex flex-col">
            {Array.from({ length: pieces }, (_, i) => (
              <motion.div
                key={i}
                className="w-full flex-1"
                style={cover}
                initial={{ x: "0%" }}
                whileInView={{ x: i % 2 === 0 ? "-101%" : "101%" }}
                viewport={viewport}
                transition={{
                  duration: 1.25,
                  delay: delay + 0.08 + i * 0.1,
                  ease: cinematicEase,
                }}
              />
            ))}
          </div>
        );

      /* Circular iris opening from the centre. */
      case "iris":
        return (
          <motion.div
            className="pointer-events-none absolute inset-0 z-30"
            style={cover}
            initial={{ clipPath: "circle(140% at 50% 50%)" }}
            whileInView={{ clipPath: "circle(0% at 50% 50%)" }}
            viewport={viewport}
            transition={{
              duration: 1.6,
              delay: delay + 0.1,
              ease: cinematicEase,
            }}
          />
        );

      /* Tiles flipping away in 3D, staggered diagonally. */
      case "mosaic": {
        const cols = 4;
        const rows = 3;
        return (
          <div
            className="pointer-events-none absolute inset-0 z-30 grid perspective-[900px]"
            style={{
              gridTemplateColumns: `repeat(${cols}, 1fr)`,
              gridTemplateRows: `repeat(${rows}, 1fr)`,
            }}
          >
            {Array.from({ length: cols * rows }, (_, i) => {
              const row = Math.floor(i / cols);
              const col = i % cols;
              return (
                <motion.div
                  key={i}
                  className="size-full origin-top transform-3d"
                  style={cover}
                  initial={{ rotateX: 0, opacity: 1 }}
                  whileInView={{ rotateX: -92, opacity: 0 }}
                  viewport={viewport}
                  transition={{
                    duration: 0.95,
                    delay: delay + 0.06 * (row + col),
                    ease: cinematicEase,
                  }}
                />
              );
            })}
          </div>
        );
      }

      /* Two halves parting like a shutter. */
      case "shutter":
        return (
          <div className="pointer-events-none absolute inset-0 z-30 flex">
            {(["left", "right"] as const).map((side) => (
              <motion.div
                key={side}
                className="h-full w-1/2"
                style={cover}
                initial={{ x: "0%" }}
                whileInView={{ x: side === "left" ? "-101%" : "101%" }}
                viewport={viewport}
                transition={{
                  duration: 1.5,
                  delay: delay + 0.1,
                  ease: cinematicEase,
                }}
              />
            ))}
          </div>
        );

      /* Skewed panel sweeping off the corner. */
      case "diagonal":
        return (
          <motion.div
            className="pointer-events-none absolute z-30"
            style={{ ...cover, inset: "-25%" }}
            initial={{ x: "0%", y: "0%", rotate: -12 }}
            whileInView={{ x: "-118%", y: "-40%", rotate: -12 }}
            viewport={viewport}
            transition={{
              duration: 1.5,
              delay: delay + 0.1,
              ease: cinematicEase,
            }}
          />
        );

      /* Radial petals bursting outward, echoing the opening bloom. */
      case "bloom":
        return (
          <div className="pointer-events-none absolute inset-0 z-30">
            {BLOOM_PETALS.map((petal, i) => (
              <motion.div
                key={petal.clip}
                className="absolute inset-0"
                style={{ ...cover, clipPath: petal.clip }}
                initial={{ x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }}
                whileInView={{
                  x: `${petal.dx * 62}%`,
                  y: `${petal.dy * 62}%`,
                  scale: 1.2,
                  rotate: petal.spin,
                  opacity: 0,
                }}
                viewport={viewport}
                transition={{
                  duration: 1.5,
                  delay: delay + 0.08 + i * 0.06,
                  ease: [0.7, 0, 0.25, 1],
                }}
              />
            ))}
          </div>
        );

      /* Sheer veil lifting away with a soft drift. */
      case "veil":
        return (
          <motion.div
            className="pointer-events-none absolute inset-0 z-30"
            style={{
              background: `linear-gradient(180deg, ${curtainColor} 0%, ${curtainColor} 62%, transparent 100%)`,
            }}
            initial={{ y: "0%", opacity: 1, scaleY: 1 }}
            whileInView={{ y: "-104%", opacity: 0.9, scaleY: 1.15 }}
            viewport={viewport}
            transition={{
              duration: 1.8,
              delay: delay + 0.1,
              ease: cinematicEase,
            }}
          />
        );

      default:
        return (
          <motion.div
            className="pointer-events-none absolute inset-0 z-30 origin-top"
            style={cover}
            initial={{ scaleY: 1 }}
            whileInView={{ scaleY: 0 }}
            viewport={viewport}
            transition={{
              duration: 1.35,
              delay: delay + 0.1,
              ease: cinematicEase,
            }}
          />
        );
    }
  };

  return (
    <motion.div
      className={`
        relative
        w-full
        overflow-hidden
        ${className}
      `}
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={viewport}
      transition={{
        duration: 1.1,
        delay,
        ease: cinematicEase,
      }}
    >
      {children}

      {!reduceMotion && renderOverlay()}
    </motion.div>
  );
}
