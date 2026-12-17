import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { brand } from "@/config/brand";
import { brandInitials } from "@/lib/format";

/** Home-screen icon for iPhone. To use a real logo instead, delete this file and add src/app/apple-icon.png (180×180). */

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const displayFont = readFileSync(join(process.cwd(), "src/assets/fonts/BricolageGrotesque-ExtraBold.ttf"));

export default function AppleIcon() {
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
          fontFamily: "Display",
          fontSize: 84,
          letterSpacing: -3,
        }}
      >
        {brandInitials(brand.name)}
      </div>
    ),
    { ...size, fonts: [{ name: "Display", data: displayFont, weight: 800, style: "normal" }] },
  );
}
