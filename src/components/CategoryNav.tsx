"use client";

import { useEffect, useRef, useState } from "react";
import type { MenuCategory } from "@/types/menu";

/** Sticky, horizontally scrolling category chips that highlight the section in view. */
export function CategoryNav({ categories }: { categories: Pick<MenuCategory, "id" | "name">[] }) {
  const [active, setActive] = useState<string | undefined>(categories[0]?.id);
  const listRef = useRef<HTMLUListElement>(null);

  // Highlight the category currently under the nav.
  useEffect(() => {
    const sections = categories
      .map((c) => document.getElementById(`cat-${c.id}`))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive((visible[0].target as HTMLElement).dataset.category);
      },
      { rootMargin: "-80px 0px -65% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [categories]);

  // Keep the active chip visible in the scroller (horizontal only, never moves the page).
  useEffect(() => {
    const list = listRef.current;
    const chip = list?.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    if (!list || !chip) return;
    const target = chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2;
    list.scrollTo({ left: target, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label="Menu categories" className="sticky top-0 z-30 border-b border-black/5 bg-background/95 backdrop-blur">
      <ul ref={listRef} className="no-scrollbar mx-auto flex max-w-5xl gap-2 overflow-x-auto px-5 py-3 sm:px-8">
        {categories.map((c) => {
          const isActive = c.id === active;
          return (
            <li key={c.id} className="shrink-0">
              <a
                href={`#cat-${c.id}`}
                data-chip={c.id}
                aria-current={isActive ? "true" : undefined}
                className={`inline-flex min-h-10 items-center rounded-full px-4 text-sm font-bold whitespace-nowrap transition-colors ${
                  isActive ? "bg-ink text-background" : "bg-black/5 text-ink hover:bg-black/10"
                }`}
              >
                {c.name}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
