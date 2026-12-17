import { menu } from "@/lib/menu";

/** Slowly scrolling strip of dish names under the hero. Decorative: the real menu is below. */
export function DishTicker() {
  const names = menu.categories
    .flatMap((c) => c.items)
    .map((i) => i.name.replace(/\s*\(.*?\)\s*/g, "").trim());

  // Rendered twice so the loop is seamless (the animation moves exactly one copy's width).
  const row = (copy: number) => (
    <ul className="flex shrink-0 items-center">
      {names.map((name) => (
        <li key={`${copy}-${name}`} className="flex items-center whitespace-nowrap">
          <span className="px-5">{name}</span>
          <span className="text-primary">✦</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div aria-hidden="true" className="relative -mx-[3%] -rotate-[1.5deg] bg-accent py-3 text-on-accent shadow-lg">
      <div className="flex w-max font-display text-lg font-extrabold tracking-tight uppercase motion-safe:animate-marquee sm:text-xl">
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}
