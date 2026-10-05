import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { MadinahCard } from "@/components/sections/madinah-card";
import { VirtueCard } from "@/components/sections/virtue-card";
import { VerseBanner } from "@/components/sections/verse-banner";
import { Button } from "@/components/ui/button";
import { VERSES, VIRTUES, type VirtueGroup } from "@/data/content";

const GROUPS: { id: VirtueGroup; label: string; blurb: string }[] = [
  {
    id: "hereafter",
    label: "The Hereafter",
    blurb: "What these days write into your book forever — a clean page, forgiveness, and a reward with no ceiling.",
  },
  {
    id: "world",
    label: "This World",
    blurb: "Protection, provision, and barakah — benefits that begin before you even leave home.",
  },
];

export function Fazail() {
  return (
    <section className="relative py-14 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-white" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal delay={0.05} className="lg:sticky lg:top-24">
            <MadinahCard />
          </Reveal>

          <div className="grid gap-10">
            {GROUPS.map((group, gi) => {
              const cards = VIRTUES.filter((v) => v.group === group.id);
              return (
                <div key={group.id} className="grid gap-6">
                  <Reveal>
                    <div className="flex items-center gap-3">
                      <span className="h-px w-8 bg-gold" aria-hidden="true" />
                      <p className="text-xs font-semibold tracking-[0.24em] text-gold-deep uppercase">
                        {group.label} · {cards.length} virtues
                      </p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {group.blurb}
                    </p>
                  </Reveal>

                  {cards.map((virtue, i) => (
                    <VirtueCard key={virtue.index} virtue={virtue} delay={i * 0.08} />
                  ))}

                  {gi === 0 && <VerseBanner verse={VERSES.benefits} />}
                </div>
              );
            })}
          </div>
        </div>

        <VerseBanner className="mt-12" />

        <Reveal className="mt-10">
          <div className="relative overflow-hidden rounded-3xl border border-gold/25 bg-gradient-to-br from-forest via-forest to-night px-6 py-10 text-center shadow-luxe sm:px-10">
            <div className="pointer-events-none absolute inset-0 bg-pattern-lattice opacity-25" />
            <p className="relative font-serif text-2xl text-white sm:text-3xl">
              Don’t just read the rewards — start funding them
            </p>
            <p className="relative mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              Set your target on the calculator, place your first deposit today, and let the
              box carry the intention every single day.
            </p>
            <div className="relative mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-full bg-gold px-7 text-base font-semibold text-night hover:bg-gold-light"
              >
                <Link href="/shop">
                  Start with the Box
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 rounded-full border-white/30 bg-white/5 px-7 text-base text-white hover:border-white/60 hover:bg-white/10"
              >
                <Link href="/calculator">Calculate my plan</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
