import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Shop } from "@/components/sections/shop";

export const metadata: Metadata = {
  title: "Shop Hajj Savings Boxes, Bundles & Dua Booklets",
  description:
    "Shop NIYYAH lockable Hajj savings boxes, preparation bundles, family kits, and pocket dua booklets. Free shipping across Pakistan with cash on delivery.",
};

export default function ShopPage() {
  return (
    <>
      <PageHero
        eyebrow="The NIYYAH Shop"
        title={
          <>
            Savings tools you can{" "}
            <span className="text-gradient-gold italic">hold, lock, and gift</span>
          </>
        }
        intro="Every product ships free across Pakistan with cash on delivery. Pick your kit, add it to the cart, and confirm the order on WhatsApp."
        image="/images/kaaba-close.jpg"
        alt="Close-up of the Kaaba at Masjid al-Haram"
        current="Shop"
      />
      <Shop />
    </>
  );
}
