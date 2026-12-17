import Image from "next/image";
import { brand } from "@/config/brand";
import { brandInitials } from "@/lib/format";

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
      {brandInitials(brand.name)}
    </span>
  );
}
