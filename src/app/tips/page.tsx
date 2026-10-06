import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { TipsView } from "@/components/tips/tips-view";

export const metadata: Metadata = {
  title: "Hajj & Umrah Tips — Do's and Don'ts, Practical and Spiritual",
  description:
    "Practical and spiritual do's and don'ts for Hajj and Umrah: money, health, Mina, crowd, dhikr, character — plus what to do when things go wrong on the ground.",
  keywords: [
    "Hajj tips",
    "Umrah tips",
    "Hajj do and dont",
    "Mina tips",
    "Arafah dua tips",
    "Hajj mistakes",
    "spiritual hajj tips",
  ],
};

export default function TipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Advice"
        title={
          <>
            Do this.{" "}
            <span className="text-gradient-gold italic">Never that.</span>
          </>
        }
        intro="Twenty-five do's, twenty-two don'ts, and the reason behind each one — best read before you fly, not in the crowd."
        image="/images/tasbih.jpg"
        alt="Tasbih prayer beads resting on a table"
        current="Tips"
      />
      <TipsView />
    </>
  );
}