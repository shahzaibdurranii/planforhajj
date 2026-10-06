import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { AgenciesView } from "@/components/agencies/agencies-view";

export const metadata: Metadata = {
  title: "Hajj & Umrah Travel Agencies & Packages — Compare Before You Pay",
  description:
    "Compare licensed Hajj and Umrah travel agencies in Pakistan: economy, comfort and premium packages with real inclusions, hotel distances, group sizes, plus six checks to run before you pay anyone.",
  keywords: [
    "Hajj packages Pakistan",
    "Umrah packages",
    "Hajj travel agency",
    "Umrah package price",
    "Hajj agency comparison",
    "government Hajj scheme",
    "cheap Hajj package",
  ],
};

export default function AgenciesPage() {
  return (
    <>
      <PageHero
        eyebrow="Agencies & packages"
        title={
          <>
            Compare it properly,{" "}
            <span className="text-gradient-gold italic">before you pay</span>
          </>
        }
        intro="Six operators and thirteen packages side by side — the price range, what each tier changes, and the questions that expose a weak deal."
        image="/images/kaaba-hero.jpg"
        alt="Pilgrims circling the Kaaba at night"
        current="Agencies"
      />
      <AgenciesView />
    </>
  );
}