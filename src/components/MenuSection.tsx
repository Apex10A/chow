import type { MenuCategory } from "@/types/menu";
import { MenuItemCard } from "@/components/MenuItemCard";

export function MenuSection({ category }: { category: MenuCategory }) {
  const headingId = `cat-${category.id}-title`;
  return (
    <section id={`cat-${category.id}`} aria-labelledby={headingId} className="scroll-mt-20" data-category={category.id}>
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h3 id={headingId} className="text-[1.75rem] leading-none font-extrabold tracking-tight sm:text-3xl">
          {category.name}
        </h3>
        <span className="text-sm font-semibold text-muted">{category.items.length} items</span>
      </div>
      {category.description && <p className="-mt-2 mb-4 text-muted">{category.description}</p>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {category.items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
