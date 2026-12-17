import type { AnchorHTMLAttributes, ReactNode } from "react";
import { WhatsAppIcon } from "@/components/ui/Icons";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  size?: "md" | "lg";
};

/** A link styled as a big green WhatsApp button. Opens WhatsApp in a new tab/app. */
export function WhatsAppButton({ href, children, size = "md", className = "", ...props }: Props) {
  const sizing = size === "lg" ? "min-h-14 px-6 text-lg" : "min-h-12 px-5 text-base";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-whatsapp font-semibold text-white shadow-lg shadow-black/20 transition-[transform,background-color] duration-150 hover:bg-whatsapp-dark active:scale-[0.97] ${sizing} ${className}`}
      {...props}
    >
      <WhatsAppIcon size={size === "lg" ? 24 : 20} />
      <span>{children}</span>
      <span className="sr-only">(opens WhatsApp)</span>
    </a>
  );
}
