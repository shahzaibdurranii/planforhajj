export type CategoryId = "all" | "savings-boxes" | "bundles" | "accessories";

export interface Product {
  id: string;
  name: string;
  tagline: string;
  pricePKR: number;
  compareAtPKR: number;
  category: Exclude<CategoryId, "all">;
  rating: number;
  reviews: number;
  stock: "in" | "low";
  stockLabel: string;
  badge?: string;
  includes: string[];
  description: string;
  images: string[];
  imageAlt: string;
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "savings-boxes", label: "Savings Boxes" },
  { id: "bundles", label: "Bundles & Kits" },
  { id: "accessories", label: "Accessories" },
];

export const PRODUCTS: Product[] = [
  {
    id: "hajj-savings-box",
    name: "Hajj Savings Box",
    tagline: "The original lockable tracker box with a 365-day milestone grid.",
    pricePKR: 2_499,
    compareAtPKR: 3_499,
    category: "savings-boxes",
    rating: 5.0,
    reviews: 214,
    stock: "in",
    stockLabel: "In stock",
    badge: "Bestseller",
    includes: [
      "Matte-finish tracker box with gold-foil motif",
      "Lock with reusable key",
      "365-day + 52-week visual tracker grid",
      "Printable Dua guide (PDF)",
    ],
    description:
      "The original NIYYAH box: a lockable savings tracker built for a PKR 1.3 million Hajj target — or any goal you set. Mark each day, seal it with the key, and watch a distant dream become a date on the calendar.",
    images: ["/images/product-money-box.jpg", "/images/coins.jpg"],
    imageAlt: "A classic lockable savings money box",
  },
  {
    id: "hajj-preparation-bundle",
    name: "Hajj Preparation Bundle",
    tagline: "Savings Box plus the Pocket Dua Booklet and a 90-day habit planner.",
    pricePKR: 3_299,
    compareAtPKR: 4_398,
    category: "bundles",
    rating: 4.9,
    reviews: 96,
    stock: "in",
    stockLabel: "In stock",
    badge: "Save 25%",
    includes: [
      "Hajj Savings Box with lock & key",
      "Pocket Hajj & Umrah Dua Booklet",
      "90-day habit planner chart",
      "Printable Dua guide (PDF)",
    ],
    description:
      "Everything you need to start this week: the tracker box, the pocket dua booklet for daily recitation, and a 90-day planner that turns good intentions into a visible streak.",
    images: ["/images/product-gift-box.jpg", "/images/rupee.jpg"],
    imageAlt: "A gift box wrapped with ribbon",
  },
  {
    id: "complete-family-hajj-kit",
    name: "Complete Family Hajj Kit",
    tagline: "Four boxes, four booklets — the whole household saving together.",
    pricePKR: 6_499,
    compareAtPKR: 9_996,
    category: "bundles",
    rating: 5.0,
    reviews: 58,
    stock: "low",
    stockLabel: "Only 12 left",
    badge: "Flagship",
    includes: [
      "4 × Hajj Savings Box (family set)",
      "4 × Pocket Dua Booklet",
      "Shared family progress wall chart",
      "Priority dispatch + free gift wrap",
    ],
    description:
      "For households saving together: four boxes, four dua booklets, and one shared wall chart so parents and children can celebrate every milestone as a family.",
    images: ["/images/product-family-eid.jpg", "/images/kaaba-hajj.jpg"],
    imageAlt: "Families gathered for Eid prayer in Bangladesh",
  },
  {
    id: "pocket-dua-booklet",
    name: "Pocket Hajj & Umrah Dua Booklet",
    tagline: "64 pages of duas for tawaf, sa'i, Arafah and daily travel.",
    pricePKR: 699,
    compareAtPKR: 999,
    category: "accessories",
    rating: 4.9,
    reviews: 141,
    stock: "in",
    stockLabel: "In stock",
    includes: [
      "64 pocket-size pages, lay-flat binding",
      "Arabic, transliteration & translation",
      "Water-resistant cover",
      "Fits the Savings Box side pocket",
    ],
    description:
      "Sixty-four pocket pages of the duas you actually use: tawaf, sa'i, Arafah, Muzdalifah, and daily travel — in Arabic, transliteration, and English so you can read from day one.",
    images: ["/images/product-quran.jpg", "/images/tasbih.jpg"],
    imageAlt: "An open Quran on a wooden stand",
  },
];

export const UPSELL_ID = "pocket-dua-booklet";
export const UPSELL_PRICE = 499;

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
