import Image from "next/image";
import { menu } from "@/lib/menu";
import { formatPrice } from "@/lib/format";
import { AddToOrder } from "@/components/AddToOrder";

/** Floating card for the first "Bestseller" (or first item) with a working Add button. */
export function FeaturedDish({ className = "" }: { className?: string }) {
  const items = menu.categories.flatMap((c) => c.items).filter((i) => i.available !== false);
  const dish = items.find((i) => i.tag?.toLowerCase() === "bestseller") ?? items[0];
  if (!dish) return null;

  return (
    <div
      className={`flex items-center gap-3 rounded-2xl bg-surface p-2.5 pr-3 text-ink shadow-2xl shadow-black/40 motion-safe:animate-rise motion-safe:[animation-delay:450ms] ${className}`}
    >
      <div className="relative size-14 shrink-0 overflow-hidden rounded-xl">
        <Image src={dish.image} alt="" fill sizes="56px" quality={60} className="object-cover" />
      </div>
      <div className="min-w-0 flex-1 leading-tight">
        <p className="text-[0.7rem] font-extrabold tracking-wider text-primary uppercase">{dish.tag ?? "Try this"}</p>
        <p className="font-display font-extrabold">{dish.name}</p>
        <p className="text-sm font-semibold text-muted tabular-nums">{formatPrice(dish.price)}</p>
      </div>
      <AddToOrder id={dish.id} name={dish.name} />
    </div>
  );
}
