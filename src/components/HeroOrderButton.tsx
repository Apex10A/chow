"use client";

import { useCart } from "@/lib/cart";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { orderMessage, whatsappLink } from "@/lib/whatsapp";

/** Sends the current order if there is one, otherwise a general "I'd like to order" message. */
export function HeroOrderButton() {
  const { lines } = useCart();
  return (
    <WhatsAppButton href={whatsappLink(orderMessage(lines))} size="lg">
      Order on WhatsApp
    </WhatsAppButton>
  );
}
