# One-page food menu + WhatsApp ordering

A fast, mobile-first menu site for small food vendors. Customers tap **Add** on dishes, then **Order on WhatsApp** sends the vendor a ready-made message with the items, quantities, total, and a prompt for their name and delivery address.

No backend, no database, no payments. Everything about a vendor lives in **two files**.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build && npm start   # production check
```

---

## Re-skin for a new vendor (about 15 minutes)

### 1. Brand details: 3 min

Open **`src/config/brand.ts`** and replace the values in `export const brand = { ... }`.

| Field | What to put | Example |
|---|---|---|
| `name` | Business name. An `&` is styled in the serif accent font | `"Ember & Pepper"` |
| `tagline` | One short line under the name | `"Fire-kissed jollof…"` |
| `heroBadge` | Short line above the name in the hero (`""` hides it) | `"Fresh daily · Yaba, Lagos"` |
| `description` | Google / link-preview text, under ~155 characters | |
| `whatsappNumber` | **Digits only, country code, no `+`, no leading 0** | `0801 234 5678` → `"2348012345678"` |
| `address`, `mapUrl` | Address, plus a Google Maps link (`""` hides the button) | |
| `deliveryArea`, `deliveryNote` | Where they deliver, and the fee note | |
| `paymentNote` | Shown in "How to order" step 3 | `"…you pay by bank transfer…"` |
| `hours` | One row per line in the hours list | `{ days: "Sunday", time: "1pm – 8pm" }` |
| `socials` | Full Instagram / TikTok URLs (`""` hides one) | |
| `currency` | Symbol before prices | `"₦"` |
| `colors` | Brand colours (see below) | |
| `logo` | Optional square logo in `/public`, e.g. `"/logo.png"`. `""` shows initials | |
| `heroImage`, `heroImageAlt` | Hero photo path, and a description of the food | |
| `siteUrl` | The live URL once deployed, **no trailing slash** | `"https://mamatees.ng"` |

> ⚠️ **Test the WhatsApp number**: open `https://wa.me/<number>` on your phone. It should open a chat with the vendor.

**Colours**: the whole site re-themes from these 8 values:

| Key | Used for | Rule |
|---|---|---|
| `primary` / `onPrimary` | Add buttons, prices, icons / the text on them | `onPrimary` must be readable on `primary` |
| `accent` / `onAccent` | Tags, badges, step numbers / their text | `onAccent` readable on `accent` |
| `background` | Page background | Light, warm |
| `surface` | Cards | Usually white |
| `ink` | Main text and the order bar | Dark, readable on `background` |
| `muted` | Descriptions | Still readable on `background` |

Check each pair at [webaim.org/resources/contrastchecker](https://webaim.org/resources/contrastchecker/) and aim for **4.5:1 or higher**. Deep reds, oranges, greens and browns work well as `primary` with white text. Bright yellow does not, so use it as `accent` with dark text.

### 2. Menu: 5 min

Edit **`src/data/menu.json`**. Categories appear in the order listed, and so do the items within each one.

```json
{
  "categories": [
    {
      "id": "grills",
      "name": "Grills",
      "description": "Optional line under the category name.",
      "items": [
        {
          "id": "beef-suya",
          "name": "Beef Suya (Wrap of 10)",
          "description": "Thin-sliced beef in yaji spice with onions.",
          "price": 3500,
          "image": "/menu/beef-suya.jpg",
          "imageAlt": "Skewers of spiced beef suya with sliced onions",
          "tag": "Bestseller"
        }
      ]
    }
  ]
}
```

- **`id`** must be unique across the whole menu. Use lowercase with dashes.
- **`price`** is whole naira as a number: `3500`, not `"₦3,500"`.
- **`tag`** is optional: `"Bestseller"`, `"Spicy"`, `"New"`, `"Chef's pick"`…
- **`imageAlt`** is optional but recommended. Describe the food for blind users.
- **`"available": false`** shows an item as *Sold out* without deleting it.

### 3. Photos: 5 min

Put photos in **`public/menu/`** and point `image` at them (`"/menu/jollof.jpg"`).

| | Size | Shape |
|---|---|---|
| Menu items | ~1200 × 900 px | Landscape. Cards crop to 16:10, so keep the food centred |
| Hero (`heroImage`) | ~1800 × 1200 px | Landscape. Shown zoomed-in inside a tall arch, so pick a shot packed with food edge to edge, without a plate rim or empty table at the bottom |
| Logo (optional) | 256 × 256 px | Square |

- JPG at 80% quality is plenty. Try to keep each file **under 300 KB**.
- You don't need to resize further. `next/image` serves small AVIF/WebP versions to phones automatically, and loads menu photos lazily as you scroll.
- **Still seeing an old photo locally after replacing a file with the same name?** Delete `.next/cache/images` (for `npm start`) and `.next/dev/cache/images` (for `npm run dev`), then hard-refresh the browser (Ctrl+Shift+R). Next.js caches optimised images by filename. Fresh deploys aren't affected.
- `npm run placeholders` draws stand-in images for any dish that has no photo yet. It never overwrites existing files unless you run `npm run placeholders -- --force`.

### 4. Check and deploy: 2 min

```bash
npm run build     # catches typos in brand.ts / menu.json
```

Deploy to [Vercel](https://vercel.com/new) (import the repo, then click Deploy) or any Node host. Then:

1. Set `siteUrl` in `brand.ts` to the real domain and redeploy. Link previews need this.
2. Open the site on a phone, add two items, tap **Order on WhatsApp** and check the message.
3. Paste the link into a WhatsApp chat to see the preview. WhatsApp caches previews per URL, so if you're re-testing, add `?v=2` to the end.

---

## Optional tweaks

| Want to change… | Where |
|---|---|
| Fonts | `src/app/layout.tsx`: swap `Bricolage_Grotesque` (headings), `Instrument_Serif` (italic accent words) / `Inter` for any `next/font/google` font. For the link-preview image, also replace `src/assets/fonts/*.ttf` with a TTF of the new heading font |
| Footer note ("Demo site…") | `src/components/Footer.tsx`. **Remove it for a real vendor using real photos** |
| "How to order" steps | `src/components/HowToOrder.tsx` |
| WhatsApp message wording | `src/lib/whatsapp.ts` (`orderMessage`) |
| Favicon | Generated from `colors.primary` and the initials. To use a logo, delete `src/app/icon.tsx` and `src/app/apple-icon.tsx`, and add `src/app/icon.png` + `src/app/apple-icon.png` (180×180) |
| Link-preview image | Generated from the hero photo + brand in `src/app/opengraph-image.tsx`. To use a designed image instead, delete that file and add `src/app/opengraph-image.jpg` (1200×630, < 300 KB) |

---

## How it works

```
src/
├─ config/brand.ts          ← vendor details (edit me)
├─ data/menu.json           ← menu (edit me)
├─ app/
│  ├─ layout.tsx            fonts, metadata, brand colours → CSS variables, JSON-LD
│  ├─ page.tsx              puts the sections in order
│  ├─ globals.css           Tailwind theme tokens + base styles
│  ├─ not-found.tsx         branded 404 ("This plate is empty")
│  ├─ opengraph-image.tsx   link-preview image (built at deploy time)
│  └─ icon.tsx, apple-icon.tsx
├─ components/
│  ├─ Hero.tsx, HeroOrderButton.tsx
│  ├─ hero/                 BrandName, HeroPhoto (arch + parallax), FeaturedDish (first "Bestseller")
│  ├─ Menu.tsx, CategoryNav.tsx, MenuSection.tsx, MenuItemCard.tsx, AddToOrder.tsx
│  ├─ OrderBar.tsx          sticky "N items · ₦total · Order on WhatsApp"
│  ├─ HowToOrder.tsx, FindUs.tsx, Footer.tsx
│  └─ ui/                   Icons, WhatsAppButton, BrandMark
├─ lib/
│  ├─ cart.ts               cart state (useSyncExternalStore + sessionStorage)
│  ├─ whatsapp.ts           wa.me link + order message
│  ├─ format.ts             ₦ formatting
│  └─ menu.ts               typed menu loader
└─ types/menu.ts
```

- **Cart.** It lives in the browser only and survives a page reload (sessionStorage). Items removed from the menu are dropped automatically.
- **The order message** lists items in menu order, with quantity, line price and total marked "(plus delivery)", followed by blank *My name:* and *Delivery address:* lines for the customer to fill in.
- **Featured dish** in the hero is the first item tagged `"Bestseller"` (or the first item on the menu).
- **Speed.** The page is fully static. Only the hero photo loads up front; menu photos lazy-load. The hero text uses CSS animations, so it shows even before JavaScript arrives on slow data. Framer Motion is only used for the Add/stepper swap and the order bar. The hero photo parallax and card reveals are CSS scroll-driven animations, which run off the main thread, so scrolling stays smooth even on cheap phones.
- **Accessibility.** There's a skip-to-content link, labelled +/− buttons, and focus that follows the Add → stepper swap. Order changes are announced to screen readers, focus rings are visible, touch targets are at least 44 px, and `prefers-reduced-motion` is respected.
