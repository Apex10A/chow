import Image from "next/image";
import { brand } from "@/config/brand";
import { BrandMark } from "@/components/ui/BrandMark";
import { ArrowDownIcon } from "@/components/ui/Icons";
import { HeroOrderButton } from "@/components/HeroOrderButton";

export function Hero() {
  return (
    <header className="relative isolate overflow-hidden bg-black text-white">
      <Image
        src={brand.heroImage}
        alt={brand.heroImageAlt}
        fill
        preload
        fetchPriority="high"
        quality={60}
        sizes="100vw"
        className="-z-10 object-cover motion-safe:animate-zoom"
      />
      {/* Darkens the bottom of the photo so white text always has strong contrast. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-black/95 via-black/55 to-black/20"
      />

      <div className="mx-auto flex min-h-[88svh] max-w-5xl flex-col px-5 pt-5 pb-10 sm:px-8 sm:pb-16">
        <div className="flex items-center gap-3">
          <BrandMark size={40} />
          <span className="font-display text-lg font-semibold tracking-tight">{brand.name}</span>
        </div>

        <div className="mt-auto pt-24">
          {brand.heroBadge && (
            <p className="mb-4 inline-block -rotate-2 rounded-lg bg-accent px-3 py-1.5 text-sm font-bold text-on-accent shadow-md motion-safe:animate-rise">
              {brand.heroBadge}
            </p>
          )}

          <h1 className="max-w-[14ch] text-[clamp(2.75rem,13vw,6.5rem)] leading-[0.92] font-extrabold tracking-tight motion-safe:animate-rise motion-safe:[animation-delay:80ms]">
            {brand.name}
          </h1>

          <p className="mt-4 max-w-xl text-lg leading-snug text-white/90 sm:text-xl motion-safe:animate-rise motion-safe:[animation-delay:160ms]">
            {brand.tagline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center motion-safe:animate-rise motion-safe:[animation-delay:240ms]">
            <HeroOrderButton />
            <a
              href="#menu"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/70 px-5 font-semibold text-white transition-colors hover:bg-white hover:text-black"
            >
              See the menu
              <ArrowDownIcon size={18} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
