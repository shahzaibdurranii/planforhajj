"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AddToCartButton } from "@/components/shop/add-to-cart-button";
import type { Product } from "@/data/products";
import { formatPKR } from "@/lib/format";

export function StockBadge({ product }: { product: Product }) {
  const low = product.stock === "low";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.65rem] font-semibold backdrop-blur-sm ${
        low
          ? "border-gold/40 bg-gold/15 text-gold-deep"
          : "border-forest/25 bg-white/90 text-forest"
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${low ? "bg-gold" : "bg-forest"}`}
        aria-hidden="true"
      />
      {product.stockLabel}
    </span>
  );
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const savings = product.compareAtPKR - product.pricePKR;

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-luxe"
    >
      <Link
        href={`/products/${product.id}`}
        className="relative block aspect-[4/3] overflow-hidden border-b border-border"
        aria-label={`View ${product.name}`}
      >
        <Image
          src={product.images[0]}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
        />
        {product.badge ? (
          <Badge className="absolute top-3 left-3 border border-gold/40 bg-white/95 text-gold-deep shadow-sm">
            {product.badge}
          </Badge>
        ) : null}
        <span className="absolute right-3 bottom-3">
          <StockBadge product={product} />
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Star className="size-3.5 fill-gold text-gold" aria-hidden="true" />
          <span className="font-semibold text-night">{product.rating.toFixed(1)}</span>
          <span>({product.reviews} reviews)</span>
        </div>

        <h3 className="mt-2 font-serif text-lg leading-snug text-night">
          <Link href={`/products/${product.id}`} className="transition-colors hover:text-gold-deep">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{product.tagline}</p>

        <ul className="mt-3 grid gap-1.5">
          {product.includes.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-ink/75">
              <Check className="mt-0.5 size-3.5 shrink-0 text-forest" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-end gap-2">
            <span className="font-serif text-2xl leading-none text-night">
              {formatPKR(product.pricePKR)}
            </span>
            <span className="pb-0.5 text-xs text-muted-foreground line-through">
              {formatPKR(product.compareAtPKR)}
            </span>
            <span className="pb-0.5 text-[0.68rem] font-semibold text-forest">
              Save {formatPKR(savings)}
            </span>
          </div>

          <AddToCartButton productId={product.id} className="mt-4 h-11 w-full text-sm" />
        </div>
      </div>
    </motion.article>
  );
}
