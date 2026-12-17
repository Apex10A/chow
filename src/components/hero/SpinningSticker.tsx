import { brand } from "@/config/brand";
import { FlameIcon } from "@/components/ui/Icons";

/** Round badge with the brand name running around the edge, slowly rotating. */
export function SpinningSticker({ className = "" }: { className?: string }) {
  const text = `${brand.name} ✦ Order on WhatsApp ✦ `.toUpperCase();
  return (
    <div
      aria-hidden="true"
      className={`grid size-28 place-items-center rounded-full bg-accent text-on-accent shadow-xl shadow-black/30 sm:size-32 ${className}`}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full motion-safe:animate-spin-slow">
        <defs>
          <path id="sticker-circle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
        </defs>
        {/* textLength stretches any badge text to wrap exactly once around the circle. */}
        <text fontSize="9.5" fontWeight="800" fill="currentColor" style={{ fontFamily: "var(--font-display)" }}>
          <textPath href="#sticker-circle" textLength="230" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <FlameIcon size={30} strokeWidth={2.25} />
    </div>
  );
}
