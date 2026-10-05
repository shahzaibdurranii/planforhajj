"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/components/cart/cart-context";
import { CheckoutDialog } from "@/components/cart/checkout-dialog";
import { UPSELL_ID, UPSELL_PRICE, getProduct } from "@/data/products";
import { formatPKR } from "@/lib/format";

const EASE = [0.16, 1, 0.3, 1] as const;

export function CartDrawer() {
  const { lines, count, subtotal, open, setOpen, add, setQty, remove } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  const upsell = getProduct(UPSELL_ID);
  const hasUpsell = lines.some((line) => line.product.id === UPSELL_ID);

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            key="cart-drawer"
            className="fixed inset-0 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div
              className="absolute inset-0 bg-night/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={`Shopping cart, ${count} items`}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: EASE }}
              className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-border bg-ivory shadow-luxe-lg"
            >
              <header className="flex items-center justify-between gap-3 border-b border-border bg-white px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-9 place-items-center rounded-full bg-forest text-gold-light">
                    <ShoppingBag className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-serif text-lg text-night">Your Cart</h2>
                    <p className="text-xs text-muted-foreground">
                      {count} {count === 1 ? "item" : "items"} · free shipping
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full"
                  aria-label="Close cart"
                  onClick={() => setOpen(false)}
                >
                  <X className="size-4" />
                </Button>
              </header>

              {upsell && !hasUpsell && lines.length > 0 ? (
                <div className="flex items-center justify-between gap-3 border-b border-gold/30 bg-gold/10 px-5 py-3">
                  <p className="flex items-start gap-2 text-xs leading-relaxed text-ink">
                    <Sparkles className="mt-0.5 size-3.5 shrink-0 text-gold" aria-hidden="true" />
                    <span>
                      Add Pocket Dua Book for{" "}
                      <span className="font-semibold">{formatPKR(UPSELL_PRICE)}</span>{" "}
                      <span className="text-forest">(Save 30%)</span>
                    </span>
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="shrink-0 rounded-full border-forest/30 text-forest hover:bg-forest/5"
                    onClick={() => add(UPSELL_ID, 1, UPSELL_PRICE)}
                  >
                    Add
                  </Button>
                </div>
              ) : null}

              <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
                {lines.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <span className="grid size-14 place-items-center rounded-full bg-forest/8 text-forest">
                      <ShoppingBag className="size-6" aria-hidden="true" />
                    </span>
                    <p className="mt-4 font-serif text-lg text-night">Your cart is empty</p>
                    <p className="mt-1.5 max-w-xs text-sm text-muted-foreground">
                      Start with the Hajj Savings Box — or build a bundle for the whole family.
                    </p>
                    <Button
                      className="mt-5 rounded-full bg-forest text-white hover:bg-forest-light"
                      onClick={() => setOpen(false)}
                    >
                      Browse the shop
                    </Button>
                  </div>
                ) : (
                  <ul className="grid gap-3">
                    {lines.map((line) => (
                      <li
                        key={line.product.id}
                        className="flex gap-3 rounded-2xl border border-border bg-white p-3"
                      >
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-border">
                          <Image
                            src={line.product.images[0]}
                            alt={line.product.imageAlt}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-semibold text-night">
                              {line.product.name}
                            </p>
                            <button
                              type="button"
                              aria-label={`Remove ${line.product.name}`}
                              className="text-muted-foreground transition-colors hover:text-red-600"
                              onClick={() => remove(line.product.id)}
                            >
                              <Trash2 className="size-4" aria-hidden="true" />
                            </button>
                          </div>
                          <p className="mt-0.5 text-sm font-semibold text-forest">
                            {formatPKR(line.product.pricePKR)}
                          </p>
                          <div className="mt-2 flex items-center gap-2">
                            <div className="flex items-center gap-1 rounded-full border border-border bg-ivory px-1 py-0.5">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                className="grid size-6 place-items-center rounded-full text-ink/70 transition-colors hover:bg-accent"
                                onClick={() => setQty(line.product.id, line.qty - 1)}
                              >
                                <Minus className="size-3" aria-hidden="true" />
                              </button>
                              <span className="w-5 text-center text-sm font-semibold text-night">
                                {line.qty}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                className="grid size-6 place-items-center rounded-full text-ink/70 transition-colors hover:bg-accent"
                                onClick={() => setQty(line.product.id, line.qty + 1)}
                              >
                                <Plus className="size-3" aria-hidden="true" />
                              </button>
                            </div>
                            <span className="text-xs text-muted-foreground">
                              Subtotal {formatPKR(line.product.pricePKR * line.qty)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {lines.length > 0 ? (
                <footer className="border-t border-border bg-white px-5 py-4">
                  <Separator className="mb-4" />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-serif text-xl text-night">{formatPKR(subtotal)}</span>
                  </div>
                  <Button
                    size="lg"
                    className="mt-4 h-12 w-full rounded-full bg-gold text-base font-semibold text-night hover:bg-gold-light"
                    onClick={() => {
                      setOpen(false);
                      setCheckoutOpen(true);
                    }}
                  >
                    Checkout · {formatPKR(subtotal)}
                  </Button>
                  <p className="mt-3 text-center text-[0.7rem] text-muted-foreground">
                    Cash on delivery or online payment · every order confirmed within 24 hours.
                  </p>
                </footer>
              ) : null}
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <CheckoutDialog open={checkoutOpen} onOpenChange={setCheckoutOpen} />
    </>
  );
}
