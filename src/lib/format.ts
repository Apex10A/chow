import { brand } from "@/config/brand";

/**
 * 12500 → "₦12,500".
 * Done by hand (not Intl) so server and browser always render the same string.
 */
export function formatPrice(amount: number): string {
  const whole = Math.round(amount).toString();
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${brand.currency}${grouped}`;
}

export function pluralize(count: number, one: string, many = `${one}s`): string {
  return `${count} ${count === 1 ? one : many}`;
}

/** "Mama Tee's Kitchen" → "MT", "Ember & Pepper" → "EP" */
export function brandInitials(name: string): string {
  return name
    .replace(/['’]s\b/g, "")
    .split(/\s+/)
    .filter((w) => /^\p{L}/u.test(w))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}
