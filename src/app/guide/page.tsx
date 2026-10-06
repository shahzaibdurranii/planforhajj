import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { GuideView } from "@/components/guide/guide-view";

export const metadata: Metadata = {
  title: "Hajj & Umrah Guide — Every Faraiz, Sunnah and Day Explained",
  description:
    "The complete step-by-step Hajj and Umrah guide: the pillars in order, all six days from 8 to 13 Dhul Hijjah, the sunnats, the duas, and the mistakes that void the pilgrimage.",
  keywords: [
    "Hajj guide",
    "Hajj steps",
    "Hajj faraz",
    "Hajj day by day",
    "Umrah guide",
    "Arafah rules",
    "Tawaf guide",
    "Sa\u2019i guide",
    "ramzi qurbani",
    "days of tashriq",
  ],
};

export default function GuidePage() {
  return (
    <>
      <PageHero
        eyebrow="Hajj & Umrah"
        title={
          <>
            The complete guide,{" "}
            <span className="text-gradient-gold italic">rite by rite</span>
          </>
        }
        intro="Pillars, all six days, sunnats, duas and the ten mistakes that void the rite — switch between Hajj and Umrah at any point on the page."
        image="/images/kaaba-hajj.jpg"
        alt="Pilgrims circling the Kaaba during Hajj"
        current="Guide"
      />
      <GuideView />
    </>
  );
}