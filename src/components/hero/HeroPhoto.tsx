"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { brand } from "@/config/brand";

/**
 * Hero photo in an arched frame. The photo drifts slightly slower than the page as you scroll.
 * Zoomed in a little so wide photos (e.g. a whole tray) fill the arch with food, not table.
 * The image itself is server-rendered and visible before JavaScript loads. Parallax is a bonus.
 */
export function HeroPhoto() {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <div
      ref={frameRef}
      className="relative aspect-[5/6] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-black/30 shadow-2xl shadow-black/50 ring-1 ring-white/10 lg:aspect-[4/5]"
    >
      <motion.div className="absolute -inset-[8%]" style={reduceMotion ? undefined : { y }}>
        <Image
          src={brand.heroImage}
          alt={brand.heroImageAlt}
          fill
          preload
          fetchPriority="high"
          quality={60}
          sizes="(min-width: 1024px) 480px, 92vw"
          className="origin-[50%_15%] scale-[1.4] object-cover"
        />
      </motion.div>
      {/* Soft inner vignette so the frame edge feels lit, not cut out. */}
      <div aria-hidden="true" className="absolute inset-0 shadow-[inset_0_-60px_80px_-40px_rgba(0,0,0,0.55)]" />
    </div>
  );
}
