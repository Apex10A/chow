"use client";

import { useSyncExternalStore } from "react";
import { itemsById, menu } from "@/lib/menu";
import { orderTotal, type OrderLine } from "@/lib/whatsapp";

/** item id → quantity */
type CartState = Readonly<Record<string, number>>;

const STORAGE_KEY = "menu-cart-v1";
const MAX_QTY = 99;
const EMPTY: CartState = Object.freeze({});

let state: CartState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function isOrderable(id: string) {
  const item = itemsById[id];
  return Boolean(item) && item.available !== false;
}

/** Restore the cart after a reload, dropping anything no longer on the menu. */
function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return;
    const clean: Record<string, number> = {};
    for (const [id, qty] of Object.entries(parsed)) {
      if (isOrderable(id) && Number.isInteger(qty) && qty > 0) clean[id] = Math.min(qty, MAX_QTY);
    }
    state = clean;
  } catch {
    // Storage blocked or corrupt: start with an empty cart.
  }
}

function setQuantity(id: string, qty: number) {
  if (!isOrderable(id)) return;
  const next = { ...state };
  if (qty <= 0) delete next[id];
  else next[id] = Math.min(qty, MAX_QTY);
  state = next;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore: cart still works for this visit.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  load();
  return state;
}

function getServerSnapshot() {
  return EMPTY;
}

export const cartActions = {
  add: (id: string) => setQuantity(id, (state[id] ?? 0) + 1),
  remove: (id: string) => setQuantity(id, (state[id] ?? 0) - 1),
};

/** Lines in menu order (not tap order), so the WhatsApp message reads like the menu. */
function toLines(quantities: CartState): OrderLine[] {
  return menu.categories
    .flatMap((c) => c.items)
    .filter((item) => quantities[item.id])
    .map((item) => ({ item, quantity: quantities[item.id]! }));
}

export function useCartQuantity(id: string): number {
  const quantities = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return quantities[id] ?? 0;
}

export function useCart() {
  const quantities = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const lines = toLines(quantities);
  return {
    lines,
    count: lines.reduce((n, l) => n + l.quantity, 0),
    total: orderTotal(lines),
  };
}
