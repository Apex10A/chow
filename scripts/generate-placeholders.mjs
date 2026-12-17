/**
 * Generates stylised placeholder food photos into /public/menu.
 * Run: npm run placeholders            (only fills in missing images)
 *      npm run placeholders -- --force (overwrites every image, including real photos!)
 * Replace the generated .jpg files with real photos for each vendor (same filenames,
 * or update the paths in src/data/menu.json).
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "public", "menu");
const FORCE = process.argv.includes("--force");

// Seeded RNG so placeholders are identical on every run.
function rng(seed) {
  let s = 0;
  for (const ch of seed) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

const DISHES = {
  "party-jollof": { table: ["#3b1d10", "#1c0d06"], base: ["#f07a2a", "#b8381a"], bits: ["#ffb02e", "#d9481c", "#7a2a10", "#f2d27a", "#2f7d32"], side: "#e2a23b" },
  "fried-rice": { table: ["#3a2a14", "#1a1208"], base: ["#f2c45a", "#c98b22"], bits: ["#3f9d3a", "#f07b2a", "#fff0b8", "#6a3a1a"], side: "#a8d5a0" },
  "ofada-ayamase": { table: ["#26301a", "#10160a"], base: ["#d8c9a8", "#a8946a"], bits: ["#3f7a20", "#6c9a2a", "#5a2e14", "#f2e6c0"], side: "#4f8a2a" },
  "beans-and-dodo": { table: ["#3a2214", "#180c06"], base: ["#b98a5a", "#7a5232"], bits: ["#2a1208", "#4a1e0c", "#f2a33a", "#e5862a"], side: "#f0a030" },
  egusi: { table: ["#2a2416", "#120f08"], base: ["#e8c25a", "#b88a2a"], bits: ["#2f6a22", "#fff3c8", "#7a3214", "#d65a1a"], side: "#f6eedd" },
  "efo-riro": { table: ["#1f2a18", "#0c1208"], base: ["#3f7a22", "#1f4a12"], bits: ["#c8381a", "#7a3214", "#f2c05a", "#5a9a2a"], side: "#cbb79a" },
  "beef-suya": { table: ["#2e1a10", "#140a05"], base: ["#8a3a18", "#4a1a08"], bits: ["#c86a2a", "#f2e6d0", "#d8281a", "#3a8a2a", "#b0501a"], side: "#f2e6d0" },
  asun: { table: ["#33180e", "#160904"], base: ["#a8401a", "#5a1a08"], bits: ["#e8501a", "#f2e0c0", "#3a8a2a", "#ffb02e"], side: "#f2e0c0" },
  "grilled-chicken": { table: ["#3a2010", "#180c05"], base: ["#c8642a", "#7a2e10"], bits: ["#3a160a", "#f2a03a", "#d8401a", "#5a9a2a"], side: "#e8d8a8" },
  "small-chops": { table: ["#3a2412", "#1a0f06"], base: ["#d8902e", "#9a5a18"], bits: ["#f2c05a", "#b86a1a", "#e8a040", "#7a3a10"], side: "#f2c05a" },
  "meat-pie": { table: ["#3a2614", "#1a1006"], base: ["#e8b45a", "#b87a2a"], bits: ["#f2d08a", "#7a3a1a", "#e88a2a", "#5a8a2a"], side: "#f2d08a" },
  zobo: { table: ["#2a0f16", "#12060a"], drink: ["#8a0f2a", "#3a0412"], garnish: "#f2a33a" },
  chapman: { table: ["#33140e", "#160806"], drink: ["#e0402a", "#8a1410"], garnish: "#6ab04a" },
};

function plateSvg(w, h, d, seed) {
  const r = rng(seed);
  const cx = w * 0.52, cy = h * 0.54;
  const plateR = Math.min(w, h) * 0.42;
  const foodR = plateR * 0.66;

  let bits = "";
  for (let i = 0; i < 260; i++) {
    const a = r() * Math.PI * 2;
    const dist = Math.sqrt(r()) * foodR * 0.95;
    const x = cx + Math.cos(a) * dist;
    const y = cy + Math.sin(a) * dist * 0.9;
    const size = 3 + r() * (i < 30 ? 22 : 9);
    const c = d.bits[Math.floor(r() * d.bits.length)];
    const rot = Math.floor(r() * 180);
    bits += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${size.toFixed(1)}" ry="${(size * (0.4 + r() * 0.5)).toFixed(1)}" fill="${c}" opacity="${(0.65 + r() * 0.35).toFixed(2)}" transform="rotate(${rot} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }

  const sideX = cx + plateR * 0.62, sideY = cy - plateR * 0.5;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <radialGradient id="table" cx="45%" cy="40%" r="80%"><stop offset="0" stop-color="${d.table[0]}"/><stop offset="1" stop-color="${d.table[1]}"/></radialGradient>
    <radialGradient id="plate" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#fffaf2"/><stop offset="0.85" stop-color="#efe4d4"/><stop offset="1" stop-color="#d6c6b0"/></radialGradient>
    <radialGradient id="food" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="${d.base[0]}"/><stop offset="1" stop-color="${d.base[1]}"/></radialGradient>
    <radialGradient id="light" cx="30%" cy="20%" r="70%"><stop offset="0" stop-color="#fff3d6" stop-opacity="0.35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <filter id="blur"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="soft"><feGaussianBlur stdDeviation="1.2"/></filter>
  </defs>
  <rect width="100%" height="100%" fill="url(#table)"/>
  <ellipse cx="${cx + 18}" cy="${cy + 26}" rx="${plateR}" ry="${plateR * 0.92}" fill="#000" opacity="0.45" filter="url(#blur)"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${plateR}" ry="${plateR * 0.92}" fill="url(#plate)"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${plateR * 0.8}" ry="${plateR * 0.74}" fill="none" stroke="#d8c8b2" stroke-width="3" opacity="0.6"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${foodR}" ry="${foodR * 0.9}" fill="url(#food)"/>
  <g filter="url(#soft)">${bits}</g>
  <ellipse cx="${sideX}" cy="${sideY}" rx="${plateR * 0.22}" ry="${plateR * 0.2}" fill="${d.side}" opacity="0.95"/>
  <rect width="100%" height="100%" fill="url(#light)"/>
</svg>`;
}

function drinkSvg(w, h, d, seed) {
  const r = rng(seed);
  const cx = w * 0.5, top = h * 0.16, bottom = h * 0.88, gw = w * 0.2;
  let ice = "";
  for (let i = 0; i < 7; i++) {
    const x = cx - gw * 0.7 + r() * gw * 1.4, y = top + 60 + r() * (bottom - top) * 0.6, s = 24 + r() * 26;
    ice += `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="6" fill="#fff" opacity="0.22" transform="rotate(${Math.floor(r() * 40)} ${x} ${y})"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <radialGradient id="table" cx="50%" cy="35%" r="80%"><stop offset="0" stop-color="${d.table[0]}"/><stop offset="1" stop-color="${d.table[1]}"/></radialGradient>
    <linearGradient id="drink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d.drink[0]}"/><stop offset="1" stop-color="${d.drink[1]}"/></linearGradient>
    <filter id="blur"><feGaussianBlur stdDeviation="16"/></filter>
  </defs>
  <rect width="100%" height="100%" fill="url(#table)"/>
  <ellipse cx="${cx + 14}" cy="${bottom + 6}" rx="${gw * 1.3}" ry="26" fill="#000" opacity="0.5" filter="url(#blur)"/>
  <path d="M${cx - gw} ${top} L${cx + gw} ${top} L${cx + gw * 0.82} ${bottom} L${cx - gw * 0.82} ${bottom} Z" fill="#ffffff" opacity="0.14"/>
  <path d="M${cx - gw * 0.95} ${top + 50} L${cx + gw * 0.95} ${top + 50} L${cx + gw * 0.8} ${bottom - 12} L${cx - gw * 0.8} ${bottom - 12} Z" fill="url(#drink)"/>
  ${ice}
  <rect x="${cx - gw * 0.8}" y="${top + 20}" width="14" height="${bottom - top - 60}" rx="7" fill="#fff" opacity="0.18"/>
  <circle cx="${cx + gw * 0.9}" cy="${top + 30}" r="${gw * 0.42}" fill="${d.garnish}" opacity="0.95"/>
  <circle cx="${cx + gw * 0.9}" cy="${top + 30}" r="${gw * 0.3}" fill="none" stroke="#fff" stroke-width="4" opacity="0.5"/>
</svg>`;
}

async function render(name, svg) {
  const file = join(OUT, `${name}.jpg`);
  if (existsSync(file) && !FORCE) {
    console.log("skip (exists)", file);
    return;
  }
  await sharp(Buffer.from(svg)).jpeg({ quality: 78, mozjpeg: true }).toFile(file);
  console.log("wrote", file);
}

await mkdir(OUT, { recursive: true });

for (const [name, d] of Object.entries(DISHES)) {
  const svg = d.drink ? drinkSvg(1200, 900, d, name) : plateSvg(1200, 900, d, name);
  await render(name, svg);
}

// Hero: wide jollof shot.
await render("hero", plateSvg(1800, 1200, DISHES["party-jollof"], "hero"));
