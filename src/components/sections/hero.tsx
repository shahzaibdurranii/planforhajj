import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  KeyRound,
  Lock,
  Sparkles,
  Star,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { KaabaArt, HillsArt } from "@/components/art/landmarks";

const TRACKER_CELLS = Array.from({ length: 30 }, (_, i) => i);
const FILLED_CELLS = 19;

function BoxPreview() {
  return (
    <div className="relative">
      <Reveal delay={0.15} y={34}>
        <div className="clay-plum relative overflow-hidden rounded-[2rem] border border-sun/30 p-5 shadow-pop-lg sm:p-6">
          <div className="pointer-events-none absolute inset-0 bg-lattice-warm opacity-40" />
          <div className="pointer-events-none absolute -top-14 -right-10 size-52 rounded-full bg-ember/25 blur-3xl" />

          <div className="relative">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.68rem] font-extrabold tracking-[0.26em] text-sun uppercase">
                  Physical savings tracker
                </p>
                <h3 className="mt-1.5 font-serif text-2xl text-white sm:text-[1.65rem]">
                  The Hajj Savings Box
                </h3>
              </div>
              <span className="toyo grid size-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-b from-[#ffe08a] to-sun text-cocoa [--toyo-base:#e2a413]">
                <KeyRound className="size-4" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-5 rounded-2xl border border-sun/20 bg-white/8 p-4">
              <div className="flex items-center justify-between text-xs font-bold text-white/85">
                <span>Daily tracker grid</span>
                <span>Day 19 / 30</span>
              </div>
              <div className="mt-3 grid grid-cols-10 gap-1.5">
                {TRACKER_CELLS.map((cell) => {
                  const filled = cell < FILLED_CELLS;
                  return (
                    <span
                      key={cell}
                      className={`aspect-square rounded-[6px] border transition-colors ${
                        filled
                          ? "border-[#ffe08a]/70 bg-gradient-to-b from-[#ffe08a] to-sun shadow-[0_0_10px_rgba(255,197,61,0.35)]"
                          : "border-white/15 bg-white/5"
                      }`}
                    />
                  );
                })}
              </div>
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[63%] rounded-full bg-gradient-to-r from-sun to-ember" />
              </div>
              <div className="mt-2 flex items-center justify-between text-[0.7rem] font-bold text-white/75">
                <span>63% to target</span>
                <span className="text-sun">Barakah in consistency</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-sun/20 bg-white/8 px-3 py-2.5">
                <p className="text-[0.68rem] font-extrabold tracking-[0.18em] text-white/65 uppercase">
                  Sealed
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-sm font-bold text-white">
                  <Lock className="size-3.5 text-sun" aria-hidden="true" />
                  Lock &amp; reusable key
                </p>
              </div>
              <div className="rounded-xl border border-sun/20 bg-white/8 px-3 py-2.5">
                <p className="text-[0.68rem] font-extrabold tracking-[0.18em] text-white/65 uppercase">
                  Target
                </p>
                <p className="mt-0.5 text-sm font-bold text-white">PKR 1,300,000</p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.35} y={18} className="relative z-10 -mt-7 ml-auto w-fit sm:-mt-9 sm:mr-4">
        <Badge className="border border-sun/40 bg-white px-3.5 py-2 text-xs font-extrabold text-cocoa shadow-pop">
          <Sparkles className="size-3.5 text-ember-deep" aria-hidden="true" />
          Target: 1.3 Million (or any custom goal)
        </Badge>
      </Reveal>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-plum pt-10 pb-16 sm:pt-16 lg:pt-20 lg:pb-24">
      <Image
        src="/images/kaaba-hero.jpg"
        alt="Pilgrims performing tawaf around the Kaaba at Masjid al-Haram at night"
        fill
        priority
        sizes="100vw"
        quality={78}
        className="object-cover object-center"
      />
      {/* warm plum wash instead of the old cold slate overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-plum/95 via-plum/85 to-[#7a3b2e]/80"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum via-transparent to-plum/45"
        aria-hidden="true"
      />

      {/* illustrated horizon and sky */}
      <div
        className="pointer-events-none absolute inset-0 bg-stars-warm opacity-60"
        aria-hidden="true"
      />
      <HillsArt
        className="pointer-events-none absolute -bottom-1 left-0 h-20 w-full opacity-30"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
        <div>
          <Reveal y={14}>
            <span className="inline-flex items-center gap-2 rounded-full border border-sun/35 bg-white/10 px-3.5 py-1.5 text-xs font-extrabold tracking-[0.14em] text-sun uppercase backdrop-blur-sm">
              <Star className="size-3.5 fill-sun text-sun" aria-hidden="true" />
              A free guide, plus a way to fund it
            </span>
          </Reveal>

          <Reveal delay={0.08} y={26}>
            <h1 className="mt-6 font-serif text-[2.4rem] leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
              Begin Your Journey to the House of Allah,{" "}
              <span className="text-gradient-sun">one day at a time.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16} y={22}>
            <p className="mt-6 max-w-xl text-base leading-relaxed font-medium text-white/80 sm:text-lg">
              Read the whole pilgrimage before you travel — every pillar, every day, the
              packing list, and the do&apos;s and don&apos;ts. Then use the savings box to
              actually fund it.
            </p>
          </Reveal>

          <Reveal delay={0.24} y={20}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                asChild
                size="lg"
                className="group h-13 rounded-full bg-gradient-to-b from-[#ffe08a] to-sun px-7 text-base font-extrabold text-cocoa shadow-[0_5px_0_#e2a413] transition-transform hover:-translate-y-0.5"
              >
                <Link href="/guide">
                  Start the guide
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-13 rounded-full border-white/35 bg-white/10 px-7 text-base font-bold text-white backdrop-blur-sm hover:bg-white/20"
              >
                <Link href="/calculator">
                  <Calculator className="size-4" aria-hidden="true" />
                  Calculate Your Target
                </Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.32} y={16}>
            <dl className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-white/20 pt-6">
              {[
                { term: "5 pillars", detail: "Every rite, explained" },
                { term: "71 items", detail: "On the packing list" },
                { term: "PKR 2,499", detail: "Savings box from" },
              ].map((stat) => (
                <div key={stat.term}>
                  <dt className="font-serif text-xl text-sun sm:text-2xl">{stat.term}</dt>
                  <dd className="mt-1 text-xs font-semibold text-white/65">{stat.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative">
          <Reveal delay={0.2} y={30}>
            <KaabaArt
              className="pointer-events-none absolute -top-16 -right-6 hidden w-40 opacity-25 lg:block"
              aria-hidden="true"
            />
          </Reveal>
          <BoxPreview />
        </div>
      </div>
    </section>
  );
}