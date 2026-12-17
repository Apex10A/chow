import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { generalEnquiryMessage, whatsappLink } from "@/lib/whatsapp";

export function HeroOrderButton() {
  return (
    <WhatsAppButton href={whatsappLink(generalEnquiryMessage())} size="lg">
      Order on WhatsApp
    </WhatsAppButton>
  );
}
