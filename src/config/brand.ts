/**
 * BRAND CONFIG: edit this file to re-skin the site for a new vendor.
 * Everything on the page (name, colours, WhatsApp, hours, share preview) reads from here.
 * See README.md → "Re-skin for a new vendor".
 */

export type OpeningHours = {
  /** e.g. "Mon – Fri" */
  days: string;
  /** e.g. "10am – 9pm", or "Closed" */
  time: string;
};

export type Brand = {
  /** Shown in the hero, page title and WhatsApp message. */
  name: string;
  /** One short line under the name. */
  tagline: string;
  /** Small sticker above the name in the hero. Leave "" to hide. */
  heroBadge: string;
  /** Used for the page description and link previews. Keep it under ~155 characters. */
  description: string;
  /**
   * WhatsApp number in international format, digits only, no "+" or leading 0.
   * 0801 234 5678 → "2348012345678"
   */
  whatsappNumber: string;
  /** Shown in "Find us". */
  address: string;
  /** Optional Google Maps link for the address. Leave "" to hide the button. */
  mapUrl: string;
  /** Where you deliver to. */
  deliveryArea: string;
  /** Optional note on delivery fee / timing. Leave "" to hide. */
  deliveryNote: string;
  /** How customers pay. Shown in "How to order" step 3. */
  paymentNote: string;
  hours: OpeningHours[];
  /** Full profile URLs. Leave "" to hide an icon. */
  socials: {
    instagram: string;
    tiktok: string;
  };
  /** Currency symbol placed before prices. */
  currency: string;
  /**
   * Brand colours (hex). Keep strong contrast:
   * - `onPrimary` text must be readable on `primary`
   * - `ink` text must be readable on `background` and `surface`
   */
  colors: {
    primary: string;
    onPrimary: string;
    accent: string;
    onAccent: string;
    background: string;
    surface: string;
    ink: string;
    muted: string;
  };
  /**
   * Optional logo in /public (e.g. "/logo.png", square works best).
   * Leave "" to show the brand initials instead.
   */
  logo: string;
  /** Big hero photo in /public. Landscape, at least 1600px wide. */
  heroImage: string;
  /** Alt text for the hero photo: describe the food. */
  heroImageAlt: string;
  /**
   * The live URL of the site once deployed (no trailing slash).
   * Needed so WhatsApp can find the link-preview image.
   */
  siteUrl: string;
};

export const brand: Brand = {
  name: "Mama Tee's Kitchen",
  tagline: "Smoky party jollof, peppered grills and proper Lagos small chops.",
  heroBadge: "Fresh daily · Yaba, Lagos",
  description:
    "Order smoky jollof, suya, asun and small chops from Mama Tee's Kitchen on WhatsApp. Fresh daily, delivered across Yaba, Surulere and Ebute Metta.",
  whatsappNumber: "2348012345678",
  address: "14 Herbert Macaulay Way, Yaba, Lagos",
  mapUrl: "https://maps.google.com/?q=Herbert+Macaulay+Way+Yaba+Lagos",
  deliveryArea: "Yaba, Surulere, Ebute Metta and Akoka",
  deliveryNote: "Delivery fee depends on distance. We confirm it on WhatsApp before you pay.",
  paymentNote: "We confirm your total and delivery fee, you pay by bank transfer, and your food is on its way.",
  hours: [
    { days: "Mon – Fri", time: "10am – 9pm" },
    { days: "Saturday", time: "11am – 10pm" },
    { days: "Sunday", time: "1pm – 8pm" },
  ],
  socials: {
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/",
  },
  currency: "₦",
  colors: {
    primary: "#B3261E",
    onPrimary: "#FFFFFF",
    accent: "#F5A524",
    onAccent: "#2B140B",
    background: "#FFF4E4",
    surface: "#FFFFFF",
    ink: "#2B140B",
    muted: "#6B4A3A",
  },
  logo: "",
  heroImage: "/menu/hero.jpg",
  heroImageAlt: "A steaming tray of smoky party jollof rice with fried plantain and grilled chicken",
  siteUrl: "https://example.com",
};
