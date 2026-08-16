/** @format */

"use client";

import { motion, useReducedMotion } from "motion/react";

import { botanicalPalette, cinematicEase, decorViewport } from "@/lib/motion";

type BotanicalVariant = "stem" | "branch" | "sprig" | "arc" | "bough" | "tree";

type BotanicalDrawProps = {
  variant?: BotanicalVariant;
  className?: string;
  color?: string;
  strokeWidth?: number;
  delay?: number;
  duration?: number;
  /** Mirrors the illustration so one motif can face either direction. */
  flip?: boolean;
};

const PATHS: Record<
  BotanicalVariant,
  { viewBox: string; stem: string; leaves: string[] }
> = {
  stem: {
    viewBox: "0 0 120 400",
    stem: "M60 398C60 330 44 292 52 236C60 180 76 140 64 74C58 42 60 22 60 4",
    leaves: [
      "M54 300C34 296 22 282 18 262C40 262 54 274 58 296",
      "M56 232C76 226 88 210 90 188C68 190 56 204 52 226",
      "M62 160C42 154 30 138 28 116C50 118 64 132 66 154",
      "M62 96C82 90 94 74 96 52C74 54 62 68 58 90",
    ],
  },
  branch: {
    viewBox: "0 0 400 140",
    stem: "M2 118C74 118 132 100 190 76C248 52 316 30 398 24",
    leaves: [
      "M96 110C92 88 100 70 118 58C126 80 118 98 100 108",
      "M176 82C172 60 182 42 200 32C206 54 198 72 180 80",
      "M262 54C258 32 268 16 288 8C292 30 284 46 266 54",
      "M132 100C112 96 98 84 92 66C114 66 128 76 134 94",
    ],
  },
  sprig: {
    viewBox: "0 0 120 160",
    stem: "M60 158C60 120 54 96 58 66C62 40 60 20 60 4",
    leaves: [
      "M58 118C42 114 32 102 30 86C48 88 58 98 60 114",
      "M60 78C76 72 86 60 88 44C70 46 60 56 56 72",
    ],
  },
  arc: {
    viewBox: "0 0 300 200",
    stem: "M6 196C6 110 72 44 150 44C228 44 294 110 294 196",
    leaves: [
      "M74 92C60 76 58 58 66 40C82 52 88 70 82 88",
      "M150 46C136 32 132 14 138 2C154 12 160 30 156 44",
      "M226 92C240 76 242 58 234 40C218 52 212 70 218 88",
    ],
  },
  /* Foliage hanging from a top corner, used to frame a scene. */
  bough: {
    viewBox: "0 0 320 240",
    stem: "M2 6C58 22 104 52 140 92C176 132 206 176 232 232",
    leaves: [
      "M46 22C42 42 30 56 10 60C12 40 24 26 44 20",
      "M78 42C76 64 64 80 42 86C42 64 54 48 76 40",
      "M112 70C112 92 100 110 78 118C76 94 88 76 110 68",
      "M144 102C146 124 136 144 114 154C110 130 120 110 142 100",
      "M172 138C176 160 168 180 146 192C140 168 150 148 170 136",
      "M198 178C204 200 198 220 178 234C170 210 178 190 196 176",
      "M60 30C80 26 98 32 110 48C90 56 72 52 58 38",
      "M96 60C116 58 134 66 144 82C124 88 106 82 94 68",
      "M130 94C150 94 166 104 174 120C154 124 138 116 128 102",
    ],
  },
  /* Slender tree silhouette for distant depth. */
  tree: {
    viewBox: "0 0 200 400",
    stem: "M100 398C100 320 98 260 100 200C102 140 100 80 100 20",
    leaves: [
      "M100 210C74 200 58 180 54 152C82 158 98 178 102 204",
      "M100 168C126 158 142 138 146 110C118 116 102 136 98 162",
      "M100 128C78 118 66 100 64 76C88 82 100 98 102 122",
      "M100 92C122 82 134 64 136 40C112 46 100 62 98 86",
      "M100 258C76 250 60 232 56 208C82 214 98 232 102 254",
    ],
  },
};

/** Inline botanical line art that draws itself when scrolled into view. */
export default function BotanicalDraw({
  variant = "stem",
  className = "",
  color = botanicalPalette.gold,
  strokeWidth = 1,
  delay = 0,
  duration = 1.8,
  flip = false,
}: BotanicalDrawProps) {
  const reduceMotion = useReducedMotion();
  const art = PATHS[variant];

  const hidden = reduceMotion
    ? { pathLength: 1, opacity: 1 }
    : { pathLength: 0, opacity: 0 };

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      role="presentation"
      viewBox={art.viewBox}
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      className={`pointer-events-none ${className}`}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <motion.path
        d={art.stem}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        initial={hidden}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={decorViewport}
        transition={{
          duration: reduceMotion ? 0 : duration,
          delay: reduceMotion ? 0 : delay,
          ease: cinematicEase,
        }}
      />

      {art.leaves.map((leaf, index) => (
        <motion.path
          key={leaf}
          d={leaf}
          stroke={color}
          strokeWidth={strokeWidth * 0.85}
          strokeLinecap="round"
          initial={hidden}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={decorViewport}
          transition={{
            duration: reduceMotion ? 0 : duration * 0.6,
            delay: reduceMotion ? 0 : delay + 0.35 + index * 0.18,
            ease: cinematicEase,
          }}
        />
      ))}
    </svg>
  );
}
