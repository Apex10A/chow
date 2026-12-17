import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { brand } from "@/config/brand";
import { brandInitials } from "@/lib/format";

/** Favicon generated from the brand colour and initials. To use a real logo instead, delete this file and add src/app/icon.png. */

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

const displayFont = readFileSync(join(process.cwd(), "src/assets/fonts/BricolageGrotesque-ExtraBold.ttf"));

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: brand.colors.primary,
          color: brand.colors.onPrimary,
          borderRadius: 16,
          fontFamily: "Display",
          fontSize: 30,
          letterSpacing: -1,
        }}
      >
        {brandInitials(brand.name)}
      </div>
    ),
    { ...size, fonts: [{ name: "Display", data: displayFont, weight: 800, style: "normal" }] },
  );
}
