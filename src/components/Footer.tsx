import { brand } from "@/config/brand";
import { BrandMark } from "@/components/ui/BrandMark";

export function Footer() {
  return (
    // Extra bottom padding so the sticky order bar never covers the footer text.
    <footer className="border-t border-ink/10 px-5 pt-8 pb-32 text-center sm:px-8">
      <div className="flex items-center justify-center gap-2.5">
        <BrandMark size={32} />
        <span className="font-display text-lg font-extrabold">{brand.name}</span>
      </div>
      <p className="mt-3 text-sm text-muted">Demo site, images AI-generated</p>
    </footer>
  );
}
