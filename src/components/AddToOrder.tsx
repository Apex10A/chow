"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cartActions, useCartQuantity } from "@/lib/cart";
import { MinusIcon, PlusIcon } from "@/components/ui/Icons";

const swap = {
  initial: { opacity: 0, scale: 0.85 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.85 },
  transition: { duration: 0.14 },
};

/** "+ Add" button that turns into a − qty + stepper once the item is in the order. */
export function AddToOrder({ id, name, available = true }: { id: string; name: string; available?: boolean }) {
  const qty = useCartQuantity(id);
  const addRef = useRef<HTMLButtonElement>(null);
  const plusRef = useRef<HTMLButtonElement>(null);
  // Set when the focused control is about to be swapped out, so focus moves to its replacement.
  const moveFocus = useRef(false);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (qty === 0 ? addRef : plusRef).current?.focus();
  }, [qty]);

  if (!available) {
    return (
      <span className="inline-flex min-h-11 items-center rounded-full bg-black/5 px-4 text-sm font-semibold text-muted">
        Sold out
      </span>
    );
  }

  return (
    // initial={false}: server-rendered button appears instantly, no entrance animation.
    <AnimatePresence mode="popLayout" initial={false}>
      {qty === 0 ? (
        <motion.button
          key="add"
          {...swap}
          type="button"
          ref={addRef}
          onClick={() => {
            moveFocus.current = true;
            cartActions.add(id);
          }}
          aria-label={`Add ${name} to order`}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary pr-5 pl-4 font-bold text-on-primary shadow-md shadow-primary/30 transition-transform active:scale-95"
        >
          <PlusIcon size={18} />
          Add
        </motion.button>
      ) : (
        <motion.div
          key="stepper"
          {...swap}
          role="group"
          aria-label={`${name} quantity`}
          className="inline-flex min-h-11 items-center rounded-full bg-primary p-1 text-on-primary shadow-md shadow-primary/30"
        >
          <button
            type="button"
            onClick={() => {
              if (qty === 1) moveFocus.current = true;
              cartActions.remove(id);
            }}
            aria-label={qty === 1 ? `Remove ${name} from order` : `Remove one ${name}`}
            className="grid size-9 place-items-center rounded-full transition-colors hover:bg-white/15 active:scale-90"
          >
            <MinusIcon size={18} />
          </button>
          <span className="w-8 text-center font-bold tabular-nums" aria-live="polite">
            {qty}
          </span>
          <button
            ref={plusRef}
            type="button"
            onClick={() => cartActions.add(id)}
            aria-label={`Add one more ${name}`}
            className="grid size-9 place-items-center rounded-full transition-colors hover:bg-white/15 active:scale-90"
          >
            <PlusIcon size={18} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
