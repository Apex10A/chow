import { brand } from "@/config/brand";
import { BrandMark } from "@/components/ui/BrandMark";
import { ArrowDownIcon } from "@/components/ui/Icons";
import { HeroOrderButton } from "@/components/HeroOrderButton";
import { BrandName } from "@/components/hero/BrandName";
import { HeroPhoto } from "@/components/hero/HeroPhoto";
import { SpinningSticker } from "@/components/hero/SpinningSticker";
import { FeaturedDish } from "@/components/hero/FeaturedDish";
import { DishTicker } from "@/components/hero/DishTicker";

const navLinks = [
  { href: "#menu", label: "Menu" },
  { href: "#how-to-order", label: "How to order" },
  { href: "#find-us", label: "Find us" },
];

export function Hero() {
  return (
    <header className="relative isolate overflow-hidden bg-ink text-background">
      {/* Ember glow + film grain: texture instead of a flat digital fill. */}
      <div
        aria-hidden="true"
        className="absolute -top-1/3 -right-1/3 -z-10 aspect-square w-[min(60rem,140vw)] rounded-full opacity-70"
        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--color-primary) 55%, transparent), transparent)" }}
      />
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 -z-10 opacity-[0.09] mix-blend-overlay" />

      <nav aria-label="Site" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <span className="flex items-center gap-2.5">
          <BrandMark size={36} />
          <span className="font-display text-lg font-extrabold tracking-tight">{brand.name}</span>
        </span>
        <ul className="hidden gap-7 text-sm font-semibold md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="opacity-80 transition-opacity hover:opacity-100">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-6 pb-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:pt-10 lg:pb-24">
        <div>
          {brand.heroBadge && (
            <p className="flex items-center gap-3 text-sm font-bold tracking-[0.2em] text-accent uppercase motion-safe:animate-rise">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              {brand.heroBadge}
            </p>
          )}

          <h1 className="mt-4 text-[clamp(3.5rem,17vw,8rem)] leading-[0.88] font-extrabold tracking-[-0.03em] motion-safe:animate-rise motion-safe:[animation-delay:80ms]">
            <BrandName />
          </h1>

          <p className="mt-6 max-w-md text-lg leading-snug opacity-85 sm:text-xl motion-safe:animate-rise motion-safe:[animation-delay:160ms]">
            {brand.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 motion-safe:animate-rise motion-safe:[animation-delay:240ms]">
            <HeroOrderButton />
            <a
              href="#menu"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-5 font-semibold text-background underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent"
            >
              See the menu
              <ArrowDownIcon size={18} />
            </a>
          </div>
        </div>

        <div className="relative mx-auto mb-6 w-full max-w-[24rem] lg:mb-0 lg:max-w-[28rem]">
          <HeroPhoto />
          <SpinningSticker className="absolute -top-3 -right-3 sm:-right-8" />
          <FeaturedDish className="absolute -bottom-7 left-1/2 w-[min(21rem,94%)] -translate-x-1/2 lg:-left-14 lg:translate-x-0" />
        </div>
      </div>

      <div className="pb-8">
        <DishTicker />
      </div>
    </header>
  );
}
