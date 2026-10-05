import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Faq, FAQ_JSON_LD } from "@/components/sections/faq";

export const metadata: Metadata = {
  title: "FAQ — Boxes, Orders, Delivery & What NIYYAH Is",
  description:
    "Answers about NIYYAH savings boxes, pricing, cash on delivery and online payment, returns, and our no-deposit, tools-only promise.",
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Questions, answered{" "}
            <span className="text-gradient-gold italic">before you order</span>
          </>
        }
        intro="Everything about the boxes, the checkout, and what NIYYAH is — and is not."
        image="/images/islamic-tiles.jpg"
        alt="Islamic geometric tile patterns"
        current="FAQ"
      />
      <Faq />
    </>
  );
}
