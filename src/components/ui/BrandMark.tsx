import Image from "next/image";
import { brand } from "@/config/brand";

function initials(name: string) {
  return name
    .replace(/['’]s\b/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

/** Vendor logo from brand.ts, or their initials on a brand-coloured disc. Decorative: the name is always shown next to it. */
export function BrandMark({ size = 40 }: { size?: number }) {
  if (brand.logo) {
    return (
      <Image
        src={brand.logo}
        alt=""
        width={size}
        height={size}
        className="rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="grid place-items-center rounded-full bg-primary font-display font-extrabold text-on-primary ring-2 ring-white/80"
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {initials(brand.name)}
    </span>
  );
}
