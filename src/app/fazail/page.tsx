import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Fazail } from "@/components/sections/fazail";

export const metadata: Metadata = {
  title: "Fazail of Hajj — Virtues, Hadith & Qur'an with Urdu",
  description:
    "Eleven authentic virtues of Hajj — hadith and Qur'an with English meaning and Urdu translation: forgiveness, Paradise, protection and barakah — the intention behind every saved rupee.",
};

export default function FazailPage() {
  return (
    <>
      <PageHero
        eyebrow="Fazail & Virtues of Hajj"
        title={
          <>
            The virtues that make every saved rupee{" "}
            <span className="text-gradient-gold italic">an act of worship</span>
          </>
        }
        intro="Before the numbers, the intention. Eleven authentic hadith and Qur'anic passages — each with English meaning and Urdu translation — showing everything Hajj writes into your hereafter and your life right here, right now."
        image="/images/masjid-an-nabawi.jpg"
        alt="Masjid an-Nabawi, the Prophet's Mosque in Madinah"
        current="Fazail"
      />
      <Fazail />
    </>
  );
}
