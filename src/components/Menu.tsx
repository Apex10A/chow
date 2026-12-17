import { menu } from "@/lib/menu";
import { CategoryNav } from "@/components/CategoryNav";
import { MenuSection } from "@/components/MenuSection";

export function Menu() {
  const categories = menu.categories.filter((c) => c.items.length > 0);
  return (
    <section id="menu" aria-labelledby="menu-title" className="scroll-mt-0">
      <CategoryNav categories={categories.map(({ id, name }) => ({ id, name }))} />
      <div className="mx-auto max-w-5xl px-5 pt-10 sm:px-8">
        <p className="text-sm font-bold tracking-[0.18em] text-primary uppercase">Today&apos;s menu</p>
        <h2 id="menu-title" className="mt-1 text-4xl leading-none font-extrabold tracking-tight sm:text-5xl">
          What are you <em className="font-serif font-normal text-primary">craving</em>?
        </h2>
        <p className="mt-3 max-w-prose text-muted">
          Tap <strong className="text-ink">Add</strong> on anything you like, then send your order to us on WhatsApp.
        </p>
        <div className="mt-10 space-y-14">
          {categories.map((category) => (
            <MenuSection key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
