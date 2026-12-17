export type MenuItem = {
  /** Unique, URL-safe id, e.g. "party-jollof". Used for the cart. */
  id: string;
  name: string;
  description: string;
  /** Price in whole naira (no kobo). */
  price: number;
  /** Path in /public, e.g. "/menu/party-jollof.jpg". */
  image: string;
  /** Describes the food for screen readers. Falls back to the item name. */
  imageAlt?: string;
  /** Optional badge, e.g. "Bestseller", "Spicy", "New". */
  tag?: string;
  /** Set to false to show the item as sold out. */
  available?: boolean;
};

export type MenuCategory = {
  id: string;
  name: string;
  description?: string;
  items: MenuItem[];
};

export type Menu = {
  categories: MenuCategory[];
};
