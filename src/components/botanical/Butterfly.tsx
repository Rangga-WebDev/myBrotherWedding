/** @format */

"use client";

import type { CSSProperties } from "react";

import { useReducedMotion } from "motion/react";

import { botanicalPalette } from "@/lib/motion";

type ButterflyProps = {
  className?: string;
  color?: string;
  accent?: string;
  /** Wing beat duration in seconds. */
  flap?: number;
  /** Flight loop duration in seconds. */
  drift?: number;
  delay?: number;
};

const UPPER_WING = "M50 34C43 15 27 1 15 7C3 13 4 29 16 36C28 43 42 40 50 34Z";
const LOWER_WING =
  "M50 38C44 52 33 63 23 59C13 55 14 44 24 41C34 38 44 35 50 38Z";

/** A butterfly whose wings beat in real 3D space. */
export default function Butterfly({
  className = "",
  color = botanicalPalette.rose,
  accent = botanicalPalette.gold,
  flap = 0.9,
  drift = 26,
  delay = 0,
}: ButterflyProps) {
  const reduceMotion = useReducedMotion();

  const wingStyle = (): CSSProperties => ({
    animationDuration: `${flap}s`,
    animationDelay: `${delay}s`,
  });

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none perspective-[420px] ${className}`}
    >
      <div
        className={reduceMotion ? "" : "butterfly-flight"}
        style={
          reduceMotion
            ? undefined
            : {
                animationDuration: `${drift}s`,
                animationDelay: `${delay}s`,
              }
        }
      >
        <svg
          viewBox="0 0 100 70"
          fill="none"
          className="size-full overflow-visible transform-3d"
        >
          {/* Left wings */}
          <g
            className={reduceMotion ? "" : "butterfly-wing-left"}
            style={reduceMotion ? undefined : wingStyle()}
          >
            <path
              d={UPPER_WING}
              fill={color}
              fillOpacity="0.5"
              stroke={accent}
              strokeWidth="1"
            />
            <path
              d={LOWER_WING}
              fill={color}
              fillOpacity="0.36"
              stroke={accent}
              strokeWidth="0.9"
            />
          </g>

          {/* Mirror wrapper is separate so the CSS animation transform
              on the inner group does not override it. */}
          <g transform="translate(100 0) scale(-1 1)">
            <g
              className={reduceMotion ? "" : "butterfly-wing-left"}
              style={reduceMotion ? undefined : wingStyle()}
            >
              <path
                d={UPPER_WING}
                fill={color}
                fillOpacity="0.5"
                stroke={accent}
                strokeWidth="1"
              />
              <path
                d={LOWER_WING}
                fill={color}
                fillOpacity="0.36"
                stroke={accent}
                strokeWidth="0.9"
              />
            </g>
          </g>

          {/* Body + antennae */}
          <ellipse
            cx="50"
            cy="38"
            rx="1.8"
            ry="13"
            fill={accent}
            opacity="0.8"
          />
          <path
            d="M50 26C48 19 45 14 40 10M50 26C52 19 55 14 60 10"
            stroke={accent}
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      </div>
    </div>
  );
}
