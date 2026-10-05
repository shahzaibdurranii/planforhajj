"use client";

import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart/cart-context";

export function AddToCartButton({
  productId,
  className = "",
  size = "lg",
  label = "Add to Cart",
}: {
  productId: string;
  className?: string;
  size?: "default" | "lg";
  label?: string;
}) {
  const { add } = useCart();

  return (
    <Button
      size={size}
      className={`rounded-full bg-forest font-semibold text-white hover:bg-forest-light ${className}`}
      onClick={() => add(productId)}
    >
      <ShoppingBag className="size-4" aria-hidden="true" />
      {label}
    </Button>
  );
}
