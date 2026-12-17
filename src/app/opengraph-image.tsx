import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { extname, join } from "node:path";
import sharp from "sharp";
import { brand } from "@/config/brand";

/**
 * Link preview image (WhatsApp, Instagram DMs, X, etc). Generated at build time from brand.ts
 * and the hero photo, so every vendor gets a branded preview with no design work.
 * Text is kept to the centre so it survives WhatsApp's square thumbnail crop.
 */

export const alt = `${brand.name}: ${brand.tagline}`;
export const size = { width: 1200, height: 630 };
// JPEG keeps the file well under WhatsApp's ~300 KB preview limit (a PNG photo is often bigger).
export const contentType = "image/jpeg";

// Read once at module scope (build time). Predictable values, so the image is prerendered.
const displayFont = readFileSync(join(process.cwd(), "src/assets/fonts/BricolageGrotesque-ExtraBold.ttf"));
const heroMime = extname(brand.heroImage).toLowerCase() === ".png" ? "image/png" : "image/jpeg";
const heroSrc = `data:${heroMime};base64,${readFileSync(join(process.cwd(), "public", brand.heroImage)).toString("base64")}`;

export default async function OpenGraphImage() {
  return new Response(await renderJpeg(), { headers: { "Content-Type": contentType } });
}

/** Cached so the preview is rendered once at build time instead of on every request. */
async function renderJpeg(): Promise<Uint8Array<ArrayBuffer>> {
  "use cache";
  const png = new ImageResponse(
    (
      <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", fontFamily: "Display" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- next/image isn't available inside ImageResponse */}
        <img
          src={heroSrc}
          alt=""
          width={1200}
          height={630}
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100%",
            padding: "0 140px",
            textAlign: "center",
            color: "#fff",
          }}
        >
          {brand.heroBadge && (
            <div
              style={{
                display: "flex",
                background: brand.colors.accent,
                color: brand.colors.onAccent,
                fontSize: 30,
                padding: "8px 22px",
                borderRadius: 14,
                transform: "rotate(-2deg)",
                marginBottom: 26,
              }}
            >
              {brand.heroBadge}
            </div>
          )}
          <div style={{ display: "flex", fontSize: 108, lineHeight: 0.95, letterSpacing: -3, maxWidth: 720, justifyContent: "center" }}>
            {brand.name}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              marginTop: 34,
              background: "#0f7a36",
              color: "#fff",
              fontSize: 34,
              padding: "14px 34px",
              borderRadius: 999,
            }}
          >
            Order on WhatsApp
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Display", data: displayFont, weight: 800, style: "normal" }],
    },
  );
  const jpeg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 80, mozjpeg: true }).toBuffer();
  return new Uint8Array(jpeg);
}
