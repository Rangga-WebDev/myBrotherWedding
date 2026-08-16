/** @format */

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cinematicEase } from "@/lib/motion";
import WeddingHero from "@/components/hero/WeddingHero";
import OpeningCover from "@/components/opening/OpeningCover";
import CoupleSection from "@/components/couple/CoupleSection";
import WeddingCountdown from "@/components/countdown/WeddingCountdown";
import WeddingEvent from "@/components/event/WeddingEvent";
import WeddingLocation from "@/components/location/WeddingLocation";
import WeddingGallery from "@/components/gallery/WeddingGallery";
import MusicPlayer from "@/components/music/MusicPlayer";
import ScrollProgress from "@/components/motion/ScrollProgress";
import WeddingClosing from "@/components/closing/WeddingClosing";
export default function InvitationExperience() {
  const [isOpened, setIsOpened] = useState(false);

  /*
   * Opening cover menggunakan position: fixed.
   *
   * Tanpa ini user masih bisa scroll halaman
   * yang berada di belakang cover.
   */
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpened]);

  return (
    <>
      {/* Mounts beneath the cover so the opening gate reveals it in place. */}
      {isOpened && (
        <motion.main
          className="min-h-screen bg-[#120F0E] text-[#F8F3EA]"
          initial={{
            opacity: 0,
            scale: 1.06,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 2,
            ease: cinematicEase,
          }}
        >
          <WeddingHero />
          <CoupleSection />
          <WeddingCountdown />
          <WeddingEvent />
          <WeddingLocation />
          <WeddingGallery />
          <WeddingClosing />
        </motion.main>
      )}

      <AnimatePresence>
        {!isOpened && (
          <OpeningCover key="opening-cover" onOpen={() => setIsOpened(true)} />
        )}
      </AnimatePresence>

      {isOpened && <ScrollProgress />}

      <MusicPlayer shouldPlay={isOpened} />
    </>
  );
}
