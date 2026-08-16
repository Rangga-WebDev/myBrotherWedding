/** @format */

"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import { useRef } from "react";

import { weddingData } from "@/data/wedding";
import { cinematicEase } from "@/lib/motion";

import GalleryImage from "@/components/gallery/GalleryImage";
import CinematicFrame from "@/components/gallery/CinematicFrame";
import FlowerBloom from "@/components/botanical/FlowerBloom";
import BotanicalDraw from "@/components/botanical/BotanicalDraw";
import SceneTransition from "@/components/motion/SceneTransition";

export default function WeddingGallery() {
  const sectionRef = useRef<HTMLElement>(null);

  const reduceMotion = useReducedMotion();

  const gallery = weddingData.media.gallery;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundTextYMotion = useTransform(
    scrollYProgress,
    [0, 1],
    [100, -120],
  );

  const backgroundTextY = reduceMotion ? 0 : backgroundTextYMotion;

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="
        relative
        isolate
        overflow-x-clip

        bg-[#F2ECE1]
        px-6
        py-28

        text-[#201B18]

        md:px-12
        md:py-40

        lg:px-16
      "
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-linear-to-b from-[#120F0E]/10 to-transparent" />

      {/* =========================================
          BACKGROUND TYPOGRAPHY
      ========================================== */}

      <motion.p
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-1/2
          top-[37%]

          -translate-x-1/2

          whitespace-nowrap

          font-display
          text-[34vw]
          font-light
          italic
          leading-none
          tracking-[-0.08em]

          text-[#201B18]/2.5

          md:text-[20vw]
        "
        style={{
          y: backgroundTextY,
        }}
      >
        Memories
      </motion.p>

      {/* vertical lines */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-y-0 left-[7%] w-px bg-[#8F7650]/[0.07]" />

        <div className="absolute inset-y-0 right-[7%] w-px bg-[#8F7650]/[0.07]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px]">
        {/* =========================================
            TOP LABEL
        ========================================== */}

        <motion.div
          className="
            flex
            items-center
            justify-between

            border-b
            border-[#8F7650]/25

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
          <p className="text-[8px] uppercase tracking-[0.45em] text-[#8F7650] md:text-[9px]">
            06 / The Moments
          </p>

          <p className="hidden text-[8px] uppercase tracking-[0.4em] text-[#968A7F] md:block">
            Our Wedding Gallery
          </p>
        </motion.div>

        {/* =========================================
            INTRO
        ========================================== */}

        <div className="grid gap-10 py-20 md:grid-cols-12 md:py-32">
          <motion.div
            className="md:col-span-3"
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
              className="
                text-[8px]
                uppercase
                leading-[1.9]
                tracking-[0.45em]
                text-[#8F7650]
              "
            >
              A Collection
              <br />
              of moments
            </p>
          </motion.div>

          <div className="md:col-span-8 md:col-start-5">
            <motion.h2
              className="
                font-display

                text-[clamp(5rem,22vw,10rem)]
                font-light
                leading-[0.72]
                tracking-[-0.075em]

                text-[#201B18]

                md:text-[clamp(9rem,12vw,16rem)]
              "
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 24,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.25,
              }}
              transition={{
                duration: 1.2,
                ease: cinematicEase,
              }}
            >
              Our
            </motion.h2>

            <motion.h2
              className="
                font-display

                ml-[15vw]

                text-[clamp(5rem,22vw,10rem)]
                font-light
                italic
                leading-[0.72]
                tracking-[-0.075em]

                text-[#5A202A]

                md:ml-[13vw]
                md:text-[clamp(9rem,12vw,16rem)]
              "
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 24,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.25,
              }}
              transition={{
                duration: 1.2,
                delay: 0.1,
                ease: cinematicEase,
              }}
            >
              Moments
            </motion.h2>
          </div>
        </div>

        {/* =========================================
            GALLERY 01
        ========================================== */}

        <div
          className="
            grid
            gap-14
            md:grid-cols-12
            md:gap-6
          "
        >
          <GalleryImage
            src={gallery[0].src}
            alt={gallery[0].alt}
            number="01 / TOGETHER"
            parallax={85}
            tilt={9}
            reveal="bloom"
            ornament="bough"
            className="
              aspect-2/3

              md:col-span-5
              md:col-start-2
            "
          />

          <motion.div
            className="
              relative
              self-end

              md:col-span-4
              md:col-start-8
              md:pb-16
            "
            initial={{
              opacity: 0,
              y: 25,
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
            <FlowerBloom
              className="pointer-events-none absolute -right-6 -top-16 size-40 opacity-[0.18] md:-right-10 md:size-56"
              color="#C6A6A2"
              petals={8}
              strokeWidth={0.7}
              delay={0.3}
            />

            <p className="font-display relative text-4xl font-light italic leading-none text-[#8F7650] md:text-5xl">
              Every photograph
              <br />
              holds a piece
              <br />
              of our story.
            </p>
          </motion.div>
        </div>

        {/* =========================================
            GALLERY 02 + 03
        ========================================== */}

        <div
          className="
            mt-28
            grid
            gap-20

            md:mt-48
            md:grid-cols-12
            md:gap-6
          "
        >
          <GalleryImage
            src={gallery[1].src}
            alt={gallery[1].alt}
            number="02 / STORY"
            parallax={45}
            tilt={-7}
            reveal="blindsH"
            pieces={5}
            className="
              aspect-3/2

              md:col-span-6
              md:col-start-1
            "
          />

          <GalleryImage
            src={gallery[2].src}
            alt={gallery[2].alt}
            number="03 / LOVE"
            parallax={105}
            tilt={11}
            reveal="iris"
            ornament="butterfly"
            className="
              aspect-4/5

              md:col-span-4
              md:col-start-9
              md:mt-32
            "
          />
        </div>

        {/* =========================================
            FULL BLEED IMAGE
        ========================================== */}

        <div className="my-32 md:my-52">
          <CinematicFrame
            src={gallery[3].src}
            alt={gallery[3].alt}
            caption="04 / FOREVER"
          />
        </div>

        {/* =========================================
            STATEMENT
        ========================================== */}

        <motion.div
          className="
            grid
            gap-10
            py-12

            md:grid-cols-12
            md:py-20
          "
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 1.2,
            ease: cinematicEase,
          }}
        >
          <div className="md:col-span-3">
            <p className="text-[8px] uppercase tracking-[0.45em] text-[#8F7650]">
              The Story
            </p>

            <BotanicalDraw
              variant="sprig"
              className="mt-6 h-20 opacity-60 md:h-28"
              color="#8F7650"
              strokeWidth={1}
              delay={0.2}
            />
          </div>

          <div className="md:col-span-8 md:col-start-5">
            <p
              className="
                font-display

                max-w-4xl

                text-4xl
                font-light
                leading-[0.98]
                tracking-[-0.035em]

                text-[#201B18]

                md:text-7xl
              "
            >
              Some moments pass,
              <span className="italic text-[#5A202A]">
                {" "}
                some become memories.
              </span>
            </p>
          </div>
        </motion.div>

        {/* =========================================
            GALLERY 05 + 06
        ========================================== */}

        <div
          className="
            mt-28
            grid
            gap-20

            md:mt-40
            md:grid-cols-12
            md:gap-6
          "
        >
          <GalleryImage
            src={gallery[4].src}
            alt={gallery[4].alt}
            number="05 / US"
            parallax={95}
            tilt={-10}
            reveal="blinds"
            pieces={4}
            className="
              aspect-3/4

              md:col-span-4
              md:col-start-2
            "
          />

          <GalleryImage
            src={gallery[5].src}
            alt={gallery[5].alt}
            number="06 / ALWAYS"
            parallax={50}
            tilt={8}
            reveal="veil"
            className="
              aspect-2/3

              md:col-span-5
              md:col-start-8
              md:mt-40
            "
          />
        </div>

        {/* =========================================
            GALLERY 07 + 08
        ========================================== */}

        <div
          className="
            mt-32
            grid
            gap-20

            md:mt-56
            md:grid-cols-12
            md:gap-6
          "
        >
          <GalleryImage
            src={gallery[6].src}
            alt={gallery[6].alt}
            number="07 / MOMENT"
            parallax={70}
            tilt={-9}
            reveal="shutter"
            ornament="both"
            className="
              aspect-3/2

              md:col-span-7
            "
          />

          <GalleryImage
            src={gallery[7].src}
            alt={gallery[7].alt}
            number="08 / FOREVER"
            parallax={110}
            tilt={12}
            reveal="mosaic"
            className="
              aspect-4/5

              md:col-span-4
              md:col-start-9
              md:mt-28
            "
          />
        </div>

        {/* =========================================
            GALLERY CLOSING
        ========================================== */}

        <motion.div
          className="
            mt-36
            border-t
            border-[#8F7650]/25

            pb-10
            pt-20

            md:mt-52
            md:pt-28
          "
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 1.2,
            ease: cinematicEase,
          }}
        >
          <p
            className="
              text-[8px]
              uppercase
              tracking-[0.5em]
              text-[#8F7650]
            "
          >
            Memories Made
          </p>

          <p
            className="
              font-display

              mt-5

              text-[18vw]
              font-light
              leading-[0.78]
              tracking-[-0.07em]

              text-[#201B18]

              md:text-[9vw]
            "
          >
            Forever
            <span className="italic text-[#B9985A]">.</span>
          </p>
        </motion.div>
      </div>

      <SceneTransition color="#120F0E" height={130} variant="sweepReverse" />
    </section>
  );
}
