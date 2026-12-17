import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { brand } from "@/config/brand";
import { menu } from "@/lib/menu";
import { formatPrice } from "@/lib/format";
import { generalEnquiryMessage, whatsappLink } from "@/lib/whatsapp";
import { BrandMark } from "@/components/ui/BrandMark";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

// Server Component only: the root not-found ships with every page, so keep it free of client JS.

export const metadata: Metadata = {
  title: `Page not found | ${brand.name}`,
};

/** The "0" in 404: an empty plate with a few crumbs and a sauce smear. */
function EmptyPlate() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className="h-[0.9em] w-[0.9em] -rotate-12">
      <circle cx="100" cy="104" r="92" fill="black" opacity="0.35" />
      <circle cx="100" cy="100" r="92" fill="var(--color-background)" />
      <circle cx="100" cy="100" r="68" fill="none" stroke="var(--color-ink)" strokeOpacity="0.12" strokeWidth="3" />
      <path
        d="M112 146c16-6 30-20 34-38"
        fill="none"
        stroke="var(--color-primary)"
        strokeOpacity="0.55"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <ellipse cx="128" cy="78" rx="4" ry="2.5" fill="var(--color-accent)" transform="rotate(30 128 78)" />
      <ellipse cx="74" cy="124" rx="3" ry="2" fill="var(--color-primary)" />
      <ellipse cx="112" cy="96" rx="2.5" ry="1.6" fill="var(--color-accent)" />
      <ellipse cx="139" cy="112" rx="3" ry="2" fill="var(--color-ink)" fillOpacity="0.35" />
    </svg>
  );
}

export default function NotFound() {
  const all = menu.categories.flatMap((c) => c.items.map((item) => ({ item, categoryId: c.id })));
  const picks = [
    ...all.filter(({ item }) => item.tag && item.available !== false),
    ...all.filter(({ item }) => !item.tag && item.available !== false),
  ].slice(0, 3);

  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-ink text-background">
      <div
        aria-hidden="true"
        className="absolute -top-1/3 -left-1/4 -z-10 aspect-square w-[min(56rem,140vw)] rounded-full opacity-60"
        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--color-primary) 55%, transparent), transparent)" }}
      />
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 -z-10 opacity-[0.06]" />

      <header className="mx-auto w-full max-w-5xl px-5 py-4 sm:px-8">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <BrandMark size={36} />
          <span className="font-display text-lg font-extrabold tracking-tight">{brand.name}</span>
        </Link>
      </header>

      <main id="main" className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-5 py-10 sm:px-8">
        <p
          aria-hidden="true"
          className="flex items-center font-display text-[clamp(6rem,34vw,13rem)] leading-none font-extrabold tracking-[-0.04em] motion-safe:animate-rise"
        >
          4<EmptyPlate />4
        </p>

        <h1 className="mt-6 text-[clamp(2.25rem,9vw,4rem)] leading-[0.95] font-extrabold tracking-tight motion-safe:animate-rise motion-safe:[animation-delay:80ms]">
          This plate is <em className="font-serif font-normal text-accent">empty</em>.
        </h1>
        <p className="mt-4 max-w-md text-lg leading-snug opacity-85 motion-safe:animate-rise motion-safe:[animation-delay:160ms]">
          The page you&apos;re looking for has been eaten, or it never left the kitchen. The menu is still hot, though.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 motion-safe:animate-rise motion-safe:[animation-delay:240ms]">
          <Link
            href="/#menu"
            className="inline-flex min-h-14 items-center justify-center rounded-full bg-accent px-6 text-lg font-bold text-on-accent shadow-lg shadow-black/30 transition-transform active:scale-[0.97]"
          >
            Back to the menu
          </Link>
          <WhatsAppButton href={whatsappLink(generalEnquiryMessage())} size="lg">
            Ask us on WhatsApp
          </WhatsAppButton>
        </div>

        {picks.length > 0 && (
          <section aria-labelledby="picks-title" className="mt-14 motion-safe:animate-rise motion-safe:[animation-delay:320ms]">
            <h2 id="picks-title" className="text-sm font-bold tracking-[0.2em] text-accent uppercase">
              Or go straight for a favourite
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {picks.map(({ item, categoryId }) => (
                <li key={item.id}>
                  <Link
                    href={`/#cat-${categoryId}`}
                    className="group flex items-center gap-3 rounded-2xl bg-white/[0.06] p-2.5 ring-1 ring-white/10 transition-colors hover:bg-white/[0.12]"
                  >
                    <span className="relative size-14 shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="56px"
                        quality={60}
                        className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-110"
                      />
                    </span>
                    <span className="min-w-0 leading-tight">
                      <span className="block font-display font-extrabold">{item.name}</span>
                      <span className="text-sm opacity-75 tabular-nums">{formatPrice(item.price)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <footer className="px-5 py-6 text-center text-sm opacity-60">Demo site, images AI-generated</footer>
    </div>
  );
}
