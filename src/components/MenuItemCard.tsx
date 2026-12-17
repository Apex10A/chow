import Image from "next/image";
import type { MenuItem } from "@/types/menu";
import { formatPrice } from "@/lib/format";
import { AddToOrder } from "@/components/AddToOrder";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const soldOut = item.available === false;

  return (
    <article className="reveal group flex flex-col overflow-hidden rounded-3xl bg-surface shadow-[0_2px_0_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(60,20,0,0.25)] transition-[translate,box-shadow] duration-300 hover:shadow-[0_2px_0_rgba(0,0,0,0.04),0_24px_44px_-14px_rgba(60,20,0,0.35)] motion-safe:hover:-translate-y-1">
      <div className="relative aspect-[16/10] overflow-hidden bg-black/10">
        <Image
          src={item.image}
          alt={item.imageAlt ?? item.name}
          fill
          quality={60}
          sizes="(min-width: 1024px) 330px, (min-width: 640px) 50vw, 100vw"
          className={`object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105 ${soldOut ? "grayscale" : ""}`}
        />
        {item.tag && (
          <span className="absolute top-3 left-3 -rotate-2 rounded-md bg-accent px-2.5 py-1 text-xs font-extrabold tracking-wide text-on-accent uppercase shadow">
            {item.tag}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 pt-3.5">
        <h4 className="font-display text-xl leading-tight font-extrabold tracking-tight">{item.name}</h4>
        <p className="mt-1.5 text-[0.95rem] leading-snug text-muted">{item.description}</p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <p className="font-display text-2xl font-extrabold text-primary tabular-nums">
            <span className="sr-only">Price: </span>
            {formatPrice(item.price)}
          </p>
          <AddToOrder id={item.id} name={item.name} available={!soldOut} />
        </div>
      </div>
    </article>
  );
}
