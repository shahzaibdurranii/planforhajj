import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";

const BASE = "https://niyyah.pk";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/guide",
    "/story",
    "/checklist",
    "/tips",
    "/agencies",
    "/shop",
    "/calculator",
    "/fazail",
    "/framework",
    "/faq",
    "/about",
    "/contact",
  ];

  return [
    ...pages.map((page) => ({
      url: `${BASE}${page}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: page === "" ? 1 : 0.8,
    })),
    ...PRODUCTS.map((product) => ({
      url: `${BASE}/products/${product.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}
