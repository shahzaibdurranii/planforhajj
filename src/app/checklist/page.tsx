import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { PackingChecklist } from "@/components/checklist/packing-checklist";

export const metadata: Metadata = {
  title: "Hajj & Umrah Packing Checklist — Everything You Must Carry",
  description:
    "A complete, tickable Hajj and Umrah packing list: documents, ihram, medicines, Mina essentials, phones and power, hygiene and what to bring home. Saves your progress on your device.",
  keywords: [
    "Hajj packing list",
    "Umrah packing list",
    "what to pack for Hajj",
    "Hajj luggage list",
    "Mina packing",
    "Hajj documents required",
  ],
};

export default function ChecklistPage() {
  return (
    <>
      <PageHero
        eyebrow="Pack"
        title={
          <>
            Everything you must carry,{" "}
            <span className="text-gradient-gold italic">in one list</span>
          </>
        }
        intro="Documents, ihram, medicines, and the things you only realise you forgot on day three — seventy-one items sorted by the bag they go in."
        image="/images/masjid-an-nabawi.jpg"
        alt="The Prophet's Mosque in Madinah"
        current="Checklist"
      />
      <PackingChecklist />
    </>
  );
}