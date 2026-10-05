import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Calculator } from "@/components/sections/calculator";

export const metadata: Metadata = {
  title: "Hajj Savings Calculator — Daily & Monthly Targets",
  description:
    "Set your Hajj target and duration (1–5 years) and get the exact daily, weekly, and monthly savings you need. Free, instant, and fully customizable.",
};

export default function CalculatorPage() {
  return (
    <>
      <PageHero
        eyebrow="Interactive Hajj Savings Calculator"
        title={
          <>
            Turn a distant goal into{" "}
            <span className="text-gradient-gold italic">a number you can hit</span>
          </>
        }
        intro="Set your target and duration. We will break it into the exact daily and monthly amounts your box needs to collect."
        image="/images/coins.jpg"
        alt="A stack of coins"
        current="Calculator"
      />
      <Calculator />
    </>
  );
}
