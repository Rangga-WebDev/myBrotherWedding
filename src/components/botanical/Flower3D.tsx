/** @format */

"use client";

import type { CSSProperties } from "react";

import { motion, useReducedMotion } from "motion/react";

import { botanicalPalette, cinematicEase, decorViewport } from "@/lib/motion";

type Flower3DProps = {
  className?: string;
  color?: string;
  /** Secondary colour used for the inner ring of petals. */
  accent?: string;
  petals?: number;
  /** Radius of the petal ring in px, relative to the 200px design box. */
  radius?: number;
  /** Bowl tilt in degrees; higher reads more edge-on. */
  tilt?: number;
  /** Seconds per full rotation. */
  spin?: number;
  delay?: number;
};

/**
 * A dimensional flower built from real 3D-transformed petals rather than a flat
 * SVG, so it holds depth as the page moves around it.
 */
export default function Flower3D({
  className = "",
  color = botanicalPalette.rose,
  accent = botanicalPalette.gold,
  petals = 8,
  radius = 54,
  tilt = 58,
  spin = 46,
  delay = 0,
}: Flower3DProps) {
  const reduceMotion = useReducedMotion();

  const outer = Array.from({ length: petals }, (_, i) => (360 / petals) * i);
  const inner = Array.from(
    { length: petals },
    (_, i) => (360 / petals) * i + 360 / petals / 2,
  );

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none perspective-[900px] ${className}`}
      initial={
        reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.55 }
      }
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={decorViewport}
      transition={{
        duration: reduceMotion ? 0 : 2.2,
        delay: reduceMotion ? 0 : delay,
        ease: cinematicEase,
      }}
    >
      <div
        className={`relative size-full ${reduceMotion ? "" : "flower-3d"}`}
        style={
          {
            animationDuration: `${spin}s`,
            transform: `rotateX(${tilt}deg)`,
            "--flower-tilt": `${tilt}deg`,
          } as CSSProperties
        }
      >
        {/* Outer petal ring */}
        {outer.map((angle, index) => (
          <span
            key={`o-${angle}`}
            className="flower-3d-petal absolute left-1/2 top-1/2 block"
            style={{
              width: "34%",
              height: "46%",
              marginLeft: "-17%",
              marginTop: "-23%",
              background: `linear-gradient(180deg, ${color}00 0%, ${color}14 55%, ${color}00 100%)`,
              border: `1px solid ${color}59`,
              borderRadius: "50% 50% 50% 50% / 62% 62% 38% 38%",
              transform: `rotateZ(${angle}deg) translateY(-${radius}%) rotateX(18deg)`,
              transformOrigin: "50% 100%",
              animation: reduceMotion
                ? undefined
                : `petal-breathe ${18 + index}s ease-in-out ${index * 0.4}s infinite`,
            }}
          />
        ))}

        {/* Inner petal ring, lifted in Z for real depth */}
        {inner.map((angle) => (
          <span
            key={`i-${angle}`}
            className="flower-3d-petal absolute left-1/2 top-1/2 block"
            style={{
              width: "16%",
              height: "22%",
              marginLeft: "-8%",
              marginTop: "-11%",
              background: `linear-gradient(180deg, ${accent}00 0%, ${accent}1a 55%, ${accent}00 100%)`,
              border: `1px solid ${accent}59`,
              borderRadius: "50% 50% 50% 50% / 62% 62% 38% 38%",
              transform: `rotateZ(${angle}deg) translateY(-${radius * 0.5}%) translateZ(14px) rotateX(34deg)`,
              transformOrigin: "50% 100%",
            }}
          />
        ))}

        {/* Core */}
        <span
          className="absolute left-1/2 top-1/2 block size-[5%] rounded-full"
          style={{
            background: accent,
            opacity: 0.32,
            transform: "translate3d(-50%, -50%, 22px)",
          }}
        />
      </div>
    </motion.div>
  );
}
