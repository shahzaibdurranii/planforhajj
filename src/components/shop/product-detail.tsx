"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Home, Landmark, MessageCircle, ShieldCheck, Star, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StockBadge } from "@/components/shop/product-card";
import { AddToCartButton } from "@/components/shop/add-to-cart-button";
import type { Product } from "@/data/products";
import { formatPKR } from "@/lib/format";

export function ProductDetail({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const savings = product.compareAtPKR - product.pricePKR;

  return (
    <section className="relative py-10 sm:py-12">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-white" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="-my-2 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="inline-flex min-h-8 items-center gap-1 py-2 hover:text-forest">
            <Home className="size-3.5" aria-hidden="true" />
            Home
          </Link>
          <ChevronRight className="size-3" aria-hidden="true" />
          <Link href="/shop" className="inline-flex min-h-8 items-center py-2 hover:text-forest">
            Shop
          </Link>
          <ChevronRight className="size-3" aria-hidden="true" />
          <span className="font-semibold text-night" aria-current="page">
            {product.name}
          </span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Gallery */}
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-ivory shadow-luxe">
              <Image
                key={product.images[active]}
                src={product.images[active]}
                alt={product.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              {product.badge ? (
                <Badge className="absolute top-4 left-4 border border-gold/40 bg-white/95 text-gold-deep shadow-sm">
                  {product.badge}
                </Badge>
              ) : null}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {product.images.map((image, i) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`View photo ${i + 1}`}
                  aria-pressed={active === i}
                  className={`relative aspect-[4/3] overflow-hidden rounded-xl border-2 transition-colors ${
                    active === i ? "border-forest" : "border-border hover:border-gold/50"
                  }`}
                >
                  <Image src={image} alt={product.imageAlt} fill sizes="200px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Star className="size-4 fill-gold text-gold" aria-hidden="true" />
                <span className="font-semibold text-night">{product.rating.toFixed(1)}</span>
                <span>({product.reviews} reviews)</span>
              </span>
              <StockBadge product={product} />
            </div>

            <h1 className="mt-3 font-serif text-3xl leading-tight text-night sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {product.description}
            </p>

            <div className="mt-6 flex flex-wrap items-end gap-3">
              <span className="font-serif text-4xl leading-none text-night sm:text-5xl">
                {formatPKR(product.pricePKR)}
              </span>
              <span className="pb-1 text-sm text-muted-foreground line-through">
                {formatPKR(product.compareAtPKR)}
              </span>
              <Badge className="bg-forest/10 pb-1 text-forest">Save {formatPKR(savings)}</Badge>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Includes GST · Free nationwide shipping · Ships in 2–4 working days
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <AddToCartButton
                productId={product.id}
                className="h-12 flex-1 px-7 text-base"
                label={`Add to Cart · ${formatPKR(product.pricePKR)}`}
              />
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 rounded-full border-forest/25 px-6 text-forest hover:border-forest/50 hover:bg-forest/5"
              >
                <a
                  href="https://wa.me/923001234567"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Ask on WhatsApp
                </a>
              </Button>
            </div>

            <ul className="mt-7 grid gap-2.5 rounded-2xl border border-border bg-ivory/70 p-5 text-sm">
              {product.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-ink/80">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-forest/10 text-forest">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-5 grid grid-cols-3 gap-3 text-center text-[0.7rem] font-medium text-muted-foreground">
              <span className="flex flex-col items-center gap-1.5 rounded-xl border border-border bg-white p-3">
                <Truck className="size-4 text-forest" aria-hidden="true" />
                Free delivery
              </span>
              <span className="flex flex-col items-center gap-1.5 rounded-xl border border-border bg-white p-3">
                <ShieldCheck className="size-4 text-forest" aria-hidden="true" />
                7-day replacement
              </span>
              <span className="flex flex-col items-center gap-1.5 rounded-xl border border-border bg-white p-3">
                <Landmark className="size-4 text-forest" aria-hidden="true" />
                COD or online
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
