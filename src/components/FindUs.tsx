import type { ReactNode } from "react";
import { brand } from "@/config/brand";
import { generalEnquiryMessage, whatsappLink } from "@/lib/whatsapp";
import { ClockIcon, InstagramIcon, MapPinIcon, TikTokIcon, TruckIcon, WhatsAppIcon } from "@/components/ui/Icons";

/** "2348012345678" → "+234 801 234 5678" (falls back to "+<digits>"). */
function displayPhone(number: string) {
  const d = number.replace(/\D/g, "");
  const ng = d.match(/^234(\d{3})(\d{3})(\d{4})$/);
  return ng ? `+234 ${ng[1]} ${ng[2]} ${ng[3]}` : `+${d}`;
}

function Card({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="rounded-3xl bg-surface p-5 shadow-[0_10px_30px_-14px_rgba(60,20,0,0.25)] sm:p-6">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-primary text-on-primary">{icon}</span>
        <h3 className="text-xl font-extrabold">{title}</h3>
      </div>
      <div className="mt-3 leading-relaxed">{children}</div>
    </div>
  );
}

const linkStyle =
  "inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink/15 px-4 font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-background";

export function FindUs() {
  const socials = [
    { href: brand.socials.instagram, label: "Instagram", icon: <InstagramIcon size={18} /> },
    { href: brand.socials.tiktok, label: "TikTok", icon: <TikTokIcon size={18} /> },
  ].filter((s) => s.href);

  return (
    <section id="find-us" aria-labelledby="find-title" className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
      <p className="text-sm font-bold tracking-[0.18em] text-primary uppercase">Come through</p>
      <h2 id="find-title" className="mt-1 text-4xl leading-none font-extrabold tracking-tight sm:text-5xl">
        Find <em className="font-serif font-normal text-primary">us</em>
      </h2>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Card icon={<MapPinIcon />} title="Address">
          <address className="not-italic">{brand.address}</address>
          {brand.mapUrl && (
            <a href={brand.mapUrl} target="_blank" rel="noopener noreferrer" className={`mt-3 ${linkStyle}`}>
              Open in Google Maps
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </Card>

        <Card icon={<TruckIcon />} title="Delivery">
          <p>
            We deliver to <strong>{brand.deliveryArea}</strong>.
          </p>
          {brand.deliveryNote && <p className="mt-1.5 text-muted">{brand.deliveryNote}</p>}
        </Card>

        <Card icon={<ClockIcon />} title="Opening hours">
          <dl className="divide-y divide-ink/10">
            {brand.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 py-2 first:pt-0 last:pb-0">
                <dt className="font-semibold">{h.days}</dt>
                <dd className="text-right tabular-nums">{h.time}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card icon={<WhatsAppIcon />} title="Say hello">
          <p>
            Chat with us on WhatsApp:{" "}
            <a
              href={whatsappLink(generalEnquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold whitespace-nowrap underline decoration-2 underline-offset-4"
            >
              {displayPhone(brand.whatsappNumber)}
            </a>
          </p>
          {socials.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkStyle}>
                    {s.icon}
                    {s.label}
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </section>
  );
}
