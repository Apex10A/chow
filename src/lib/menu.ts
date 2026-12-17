import rawMenu from "@/data/menu.json";
import type { Menu, MenuItem } from "@/types/menu";

export const menu: Menu = rawMenu;

/** Every item across all categories, keyed by id. */
export const itemsById: Record<string, MenuItem> = Object.fromEntries(
  menu.categories.flatMap((c) => c.items).map((item) => [item.id, item]),
);

if (process.env.NODE_ENV !== "production") {
  const ids = menu.categories.flatMap((c) => c.items.map((i) => i.id));
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dupes.length) {
    console.warn(`[menu.json] Duplicate item ids: ${dupes.join(", ")}. Each id must be unique.`);
  }
}
