import Image from "next/image";
import { brand } from "@/config/brand";

/**
 * Hero photo in an arched frame. The photo drifts slightly slower than the page as you scroll
 * (CSS scroll-driven animation in globals.css: smooth, no JavaScript).
 * Zoomed in a little so wide photos (e.g. a whole tray) fill the arch with food, not table.
 */
export function HeroPhoto() {
  return (
    <div className="relative aspect-[5/6] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-black/30 shadow-2xl shadow-black/50 ring-1 ring-white/10 lg:aspect-[4/5]">
      <div className="parallax absolute -inset-[8%]">
        <Image
          src={brand.heroImage}
          alt={brand.heroImageAlt}
          fill
          preload
          fetchPriority="high"
          quality={75}
          // A wide photo filling a tall arch, then zoomed 1.4×, is drawn ~3× wider than the frame.
          // Tell the browser that, or it downloads a small version and stretches it (blurry).
          sizes="(min-width: 1024px) 1400px, 270vw"
          className="origin-[50%_15%] scale-[1.4] object-cover"
        />
      </div>
      {/* Soft inner vignette so the frame edge feels lit, not cut out. */}
      <div aria-hidden="true" className="absolute inset-0 shadow-[inset_0_-60px_80px_-40px_rgba(0,0,0,0.55)]" />
    </div>
  );
}
