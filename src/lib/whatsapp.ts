import { brand } from "@/config/brand";
import { formatPrice } from "@/lib/format";
import type { MenuItem } from "@/types/menu";

export type OrderLine = { item: MenuItem; quantity: number };

export function whatsappLink(message: string): string {
  const number = brand.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function orderTotal(lines: OrderLine[]): number {
  return lines.reduce((sum, l) => sum + l.item.price * l.quantity, 0);
}

/** Message used when the cart is empty (e.g. hero button). */
export function generalEnquiryMessage(): string {
  return `Hi ${brand.name}! I'd like to place an order. What's available today?`;
}

/** Prefilled WhatsApp order: items, quantities, total, then name + address prompts. */
export function orderMessage(lines: OrderLine[]): string {
  if (lines.length === 0) return generalEnquiryMessage();

  const itemLines = lines.map(
    ({ item, quantity }) => `• ${quantity} × ${item.name}: ${formatPrice(item.price * quantity)}`,
  );

  return [
    `Hi ${brand.name}! I'd like to order:`,
    "",
    ...itemLines,
    "",
    `Total: ${formatPrice(orderTotal(lines))} (plus delivery)`,
    "",
    "My name: ",
    "Delivery address: ",
  ].join("\n");
}
