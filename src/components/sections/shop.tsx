"use client";

import { useState } from "react";
import { ShieldCheck, Truck } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductCard } from "@/components/shop/product-card";
import { CATEGORIES, PRODUCTS, type CategoryId } from "@/data/products";

export function Shop() {
  const [category, setCategory] = useState<CategoryId>("all");
  const visible = PRODUCTS.filter(
    (product) => category === "all" || product.category === category,
  );

  return (
    <section className="relative py-14 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-white" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal y={14}>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <Tabs
              value={category}
              onValueChange={(value) => setCategory(value as CategoryId)}
            >
              <TabsList className="h-auto w-fit flex-wrap gap-1 rounded-full bg-ivory p-1.5">
                {CATEGORIES.map((option) => (
                  <TabsTrigger
                    key={option.id}
                    value={option.id}
                    className="min-h-9 rounded-full px-4 py-2.5 text-sm data-active:bg-forest data-active:text-white"
                  >
                    {option.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
            <p className="text-sm font-semibold text-muted-foreground">
              {visible.length} {visible.length === 1 ? "product" : "products"}
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl border border-forest/15 bg-forest/5 px-6 py-4 text-xs font-medium text-forest sm:text-sm">
            <span className="flex items-center gap-2">
              <Truck className="size-4" aria-hidden="true" /> Free nationwide shipping
            </span>
            <span className="hidden h-4 w-px bg-forest/20 sm:block" />
            <span>Cash on delivery available</span>
            <span className="hidden h-4 w-px bg-forest/20 sm:block" />
            <span>7-day replacement guarantee</span>
            <span className="hidden h-4 w-px bg-forest/20 sm:block" />
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="size-4" aria-hidden="true" /> Order confirmed on WhatsApp
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
