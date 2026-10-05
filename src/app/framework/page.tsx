import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Framework } from "@/components/sections/framework";

export const metadata: Metadata = {
  title: "Hajj Savings Framework — 3 Habits That Finish the Plan",
  description:
    "Automate transfers, cut micro-expenses, and keep savings halal — the three practical habits that turn a Hajj plan into a funded reality.",
};

export default function FrameworkPage() {
  return (
    <>
      <PageHero
        eyebrow="Practical Hajj Savings Framework"
        title={
          <>
            Three habits that make the goal{" "}
            <span className="text-gradient-gold italic">inevitable</span>
          </>
        }
        intro="Motivation starts the plan; systems finish it. Pick a track and apply it this week."
        image="/images/tasbih.jpg"
        alt="Prayer beads resting on a table"
        current="Framework"
      />
      <Framework />
    </>
  );
}
