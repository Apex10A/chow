"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCart } from "@/lib/cart";
import { formatPrice, pluralize } from "@/lib/format";
import { orderMessage, whatsappLink } from "@/lib/whatsapp";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

/** Sticky bottom bar: "N items · ₦total" + Order on WhatsApp. Appears once something is added. */
export function OrderBar() {
  const { lines, count, total } = useCart();
  const reduceMotion = useReducedMotion();
  const summary = `${pluralize(count, "item")}, ${formatPrice(total)}`;

  return (
    <>
      {/* Screen readers hear every change to the order, without moving focus. */}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {count > 0 ? `Your order: ${summary}` : ""}
      </p>

      <AnimatePresence>
        {count > 0 && (
          <motion.div
            data-order-bar
            initial={reduceMotion ? { opacity: 0 } : { y: "110%" }}
            animate={reduceMotion ? { opacity: 1 } : { y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { y: "110%" }}
            transition={{ type: "spring", stiffness: 520, damping: 40 }}
            className="fixed inset-x-0 bottom-0 z-40 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          >
            <div
              role="region"
              aria-label="Your order"
              className="mx-auto flex max-w-xl items-center justify-between gap-2 rounded-[1.75rem] bg-ink py-2 pr-2 pl-4 text-background shadow-2xl shadow-black/40"
            >
              <div className="min-w-0 leading-tight">
                <p className="text-sm font-medium opacity-80">{pluralize(count, "item")}</p>
                <p className="font-display text-xl font-extrabold whitespace-nowrap tabular-nums">
                  <motion.span
                    key={total}
                    initial={reduceMotion ? false : { y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.18 }}
                    className="inline-block"
                  >
                    {formatPrice(total)}
                  </motion.span>
                </p>
              </div>
              <WhatsAppButton href={whatsappLink(orderMessage(lines))} size="sm" className="shrink-0 shadow-none">
                Order on WhatsApp
              </WhatsAppButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
