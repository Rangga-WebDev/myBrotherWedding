/** @format */

"use client";

import { useEffect, useRef, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import { weddingData } from "@/data/wedding";
import { cinematicEase } from "@/lib/motion";

type MusicPlayerProps = {
  shouldPlay: boolean;
};

export default function MusicPlayer({ shouldPlay }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  const reduceMotion = useReducedMotion();

  const [isPlaying, setIsPlaying] = useState(false);

  const [hasStarted, setHasStarted] = useState(false);

  /*
   * Trigger pertama berasal dari tombol
   * Open Invitation.
   */
  useEffect(() => {
    if (!shouldPlay) return;

    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = 0.65;

    const startAudio = async () => {
      try {
        await audio.play();

        setIsPlaying(true);
        setHasStarted(true);
      } catch {
        /*
         * Jika browser menolak play,
         * user masih bisa menekan
         * MusicPlayer secara manual.
         */
        setIsPlaying(false);
      }
    };

    startAudio();
  }, [shouldPlay]);

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    try {
      if (audio.paused) {
        await audio.play();

        setIsPlaying(true);
        setHasStarted(true);
      } else {
        audio.pause();

        setIsPlaying(false);
      }
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={weddingData.media.music} loop preload="none" />

      <motion.div
        className="
          fixed
          bottom-4
          right-4
          z-70

          md:bottom-7
          md:right-7
        "
        initial={{
          opacity: 0,
          scale: 0.85,
        }}
        animate={{
          opacity: shouldPlay ? 1 : 0,
          scale: shouldPlay ? 1 : 0.85,
          pointerEvents: shouldPlay ? "auto" : "none",
        }}
        transition={{
          duration: 0.8,
          ease: cinematicEase,
        }}
      >
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={isPlaying ? "Pause wedding music" : "Play wedding music"}
          aria-pressed={isPlaying}
          className="
            group
            relative

            flex
            size-12
            items-center
            justify-center

            rounded-full

            border
            border-[#B9985A]/40

            bg-[#120F0E]/75

            text-[#F8F3EA]

            backdrop-blur-md

            transition-all
            duration-500

            hover:border-[#B9985A]
            hover:bg-[#120F0E]
            focus-visible:outline-none
            focus-visible:ring-1
            focus-visible:ring-[#B9985A]
            focus-visible:ring-offset-4
            focus-visible:ring-offset-[#120F0E]

            md:size-16
          "
        >
          {/* Rotating text ring */}

          <motion.div
            className="
              pointer-events-none
              absolute
              -inset-2

              rounded-full
            "
            animate={
              !reduceMotion && isPlaying
                ? {
                    rotate: 360,
                  }
                : {
                    rotate: 0,
                  }
            }
            transition={
              !reduceMotion && isPlaying
                ? {
                    duration: 14,
                    repeat: Infinity,
                    ease: "linear",
                  }
                : {
                    duration: 0.5,
                  }
            }
          >
            <svg viewBox="0 0 100 100" className="h-full w-full">
              <defs>
                <path
                  id="music-ring"
                  d="
                    M 50,50
                    m -37,0
                    a 37,37 0 1,1 74,0
                    a 37,37 0 1,1 -74,0
                  "
                />
              </defs>

              <text fill="#B9985A" fontSize="7" letterSpacing="2.8">
                <textPath href="#music-ring" startOffset="0%">
                  OUR WEDDING • OUR WEDDING •
                </textPath>
              </text>
            </svg>
          </motion.div>

          {/* Center symbol */}

          <motion.span
            className="
              font-display
              relative
              z-10

              text-lg
              text-[#B9985A]

              md:text-xl
            "
            animate={
              isPlaying && !reduceMotion
                ? {
                    scale: [1, 1.08, 1],
                  }
                : {
                    scale: 1,
                  }
            }
            transition={
              isPlaying && !reduceMotion
                ? {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : undefined
            }
          >
            {isPlaying ? "♫" : "♪"}
          </motion.span>

          {/* Small status dot */}

          <span
            className={`
              absolute
              bottom-1.5
              right-1.5

              size-1.5
              rounded-full

              transition-colors
              duration-500

              ${isPlaying ? "bg-[#B9985A]" : "bg-[#968A7F]"}
            `}
          />

          <span className="absolute -left-8 top-1/2 hidden -translate-y-1/2 text-[7px] uppercase tracking-[0.34em] text-[#B9985A] md:block">
            {isPlaying ? "On" : "Off"}
          </span>
        </button>

        {hasStarted && <span className="sr-only">Wedding music player</span>}
      </motion.div>
    </>
  );
}
