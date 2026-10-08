"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Ban, Check, HeartHandshake, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import {
  JourneyProvider,
  JourneySwitch,
  useJourney,
} from "@/components/journey/journey-toggle";
import { RECOVERY, TIPS, TIPS_INTRO, type Tip, type TipDomain } from "@/data/tips";

type Filter = "all" | TipDomain;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "practical", label: "Practical" },
  { id: "spiritual", label: "Spiritual" },
];

function TipCard({ tip }: { tip: Tip }) {
  const Icon = tip.icon;
  const isDo = tip.kind === "do";

  return (
    <Reveal className="h-full">
      <article
        className={`flex h-full gap-4 rounded-2xl border bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-pop ${
          isDo ? "border-tide/40" : "border-berry/30"
        }`}
      >
        <span
          className={`grid size-10 shrink-0 place-items-center rounded-xl ${
            isDo
              ? "bg-gradient-to-b from-[#ffe08a] to-sun text-cocoa"
              : "bg-red-50 text-berry-deep"
          }`}
        >
          <Icon className="size-4.5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h4 className="text-sm leading-snug font-bold text-cocoa sm:text-[0.95rem]">
            {isDo ? "Do" : "Don\u2019t"}: {tip.title}
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-cocoa/70">
            {tip.body}
          </p>
        </div>
      </article>
    </Reveal>
  );
}

function FilterBar({ filter, onChange }: { filter: Filter; onChange: (f: Filter) => void }) {
  return (
    <div
      role="radiogroup"
      aria-label="Filter tips by type"
      className="inline-flex w-full rounded-full border border-sun/35 bg-white p-1.5 shadow-pop sm:w-auto"
    >
      {FILTERS.map((option) => {
        const selected = option.id === filter;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.id)}
            className={`flex-1 rounded-full px-4 py-2.5 text-xs font-bold whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-sun/60 sm:flex-none ${
              selected
                ? "bg-gradient-to-b from-[#ffe08a] to-sun text-cocoa"
                : "text-cocoa/55 hover:bg-sand/60 hover:text-tide-deep"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function TipsBody() {
  const { journey, isHajj } = useJourney();
  const [filter, setFilter] = useState<Filter>("all");
  const intro = TIPS_INTRO[journey];

  const relevant = TIPS.filter((tip) => tip.journeys.includes(journey));
  const visible = relevant.filter((tip) => filter === "all" || tip.domain === filter);
  const dos = visible.filter((tip) => tip.kind === "do");
  const donts = visible.filter((tip) => tip.kind === "dont");

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
      <JourneySwitch />

      <AnimatePresence mode="wait">
        <motion.div
          key={journey}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Intro */}
          <section className="relative py-14 sm:py-16">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-sand/40" />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-dots-warm opacity-60" />
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
<p className="text-xs font-bold tracking-[0.26em] text-ember-deep uppercase">
                  {visible.length} of {relevant.length} tips shown
                </p>
              <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-tight text-cocoa sm:text-4xl lg:text-[2.6rem]">
                {intro.headline}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-cocoa/70">
                {intro.intro}
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <FilterBar filter={filter} onChange={setFilter} />
                <div className="flex items-center gap-5 text-sm">
                  <span className="flex items-center gap-2 font-bold text-tide-deep">
                    <span className="grid size-6 place-items-center toyo rounded-full bg-gradient-to-b from-[#7fe6dc] to-tide text-[#0b3f3c] [--toyo-base:#12857c]">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {dos.length} do
                  </span>
                  <span className="flex items-center gap-2 font-bold text-berry-deep">
                    <span className="grid size-6 place-items-center rounded-full bg-gradient-to-b from-[#ffa3c2] to-berry text-white">
                      <Ban className="size-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {donts.length} don&apos;ts
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Dos and don'ts */}
          <section className="py-6 sm:py-8">
            <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-b from-[#ffe08a] to-sun text-cocoa">
                    <Check className="size-4.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-xl text-cocoa">
                    Do{" "}
                    <span className="text-sm font-sans text-cocoa/50">
                      {filter === "all" ? "everything" : filter}
                    </span>
                  </h3>
                </div>
                <div className="mt-5 grid gap-3">
                  {dos.length ? (
                    dos.map((tip) => <TipCard key={tip.id} tip={tip} />)
                  ) : (
                    <EmptyState label="No tips in this category yet." />
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-b from-[#ffa3c2] to-berry text-white">
                    <Ban className="size-4.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-xl text-cocoa">
                    Don&apos;t{" "}
                    <span className="text-sm font-sans text-cocoa/50">
                      {filter === "all" ? "anything" : filter}
                    </span>
                  </h3>
                </div>
                <div className="mt-5 grid gap-3">
                  {donts.length ? (
                    donts.map((tip) => <TipCard key={tip.id} tip={tip} />)
                  ) : (
                    <EmptyState label="No tips in this category yet." />
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Recovery */}
          <section className="py-14 sm:py-16">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <p className="text-xs font-bold tracking-[0.26em] text-ember-deep uppercase">
                  When it goes wrong
                </p>
                <h3 className="mt-3 font-serif text-3xl leading-tight text-cocoa sm:text-4xl">
                  And it will
                </h3>
                <p className="mt-4 text-base leading-relaxed text-cocoa/70">
                  Nothing on this page is insurance. These are the five situations
                  every season produces, and the correct first move for each. Read them
                  now, when you are calm.
                </p>
              </div>

              <div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {RECOVERY.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <Reveal key={item.scenario} delay={i * 0.06} className="h-full">
                      <article className="flex h-full flex-col rounded-4xl border border-sun/35 bg-white p-6 shadow-pop">
                        <span className="grid size-11 place-items-center rounded-2xl bg-sun/20 text-ember-deep">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <h4 className="mt-4 font-serif text-lg leading-snug text-cocoa">
                          {item.scenario}
                        </h4>
                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-cocoa/70">
                          {item.action}
                        </p>
                      </article>
                    </Reveal>
                  );
                })}
                <Reveal delay={0.3} className="h-full">
                  <article className="flex h-full flex-col rounded-4xl clay-plum p-6 text-white shadow-pop-lg">
                    <HeartHandshake className="size-6 text-sun" aria-hidden="true" />
                    <h4 className="mt-4 font-serif text-lg leading-snug">
                      {isHajj
                        ? "Ask the man next to you"
                        : "Ask anyone in the Haram"}
                    </h4>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-white/75">
                      In the Haram the most experienced person is usually the one standing
                      next to you holding a water bottle and looking calm. Every seasoned
                      pilgrim learned the layout by asking. Ask.
                    </p>
                  </article>
                </Reveal>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="pb-16">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="relative overflow-hidden rounded-4xl border border-sun/25 clay-plum px-6 py-10 text-center shadow-pop-lg sm:px-10">
                  <div className="pointer-events-none absolute inset-0 bg-lattice-warm opacity-40" />
                  <Sparkles className="relative mx-auto size-7 text-sun" aria-hidden="true" />
                  <p className="relative mt-4 font-serif text-2xl text-white sm:text-3xl">
                    {isHajj ? "Now compare packages" : "Now compare packages"}
                  </p>
                  <p className="relative mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                    Three things to check before you pay any agency: the licence, the
                    departure date, and who your group leader actually is.
                  </p>
                  <div className="relative mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Button
                      asChild
                      size="lg"
                      className="h-13 rounded-full bg-gradient-to-b from-[#ffe08a] to-sun px-7 text-base font-extrabold text-cocoa shadow-[0_5px_0_#e2a413] transition-transform hover:-translate-y-0.5"
                    >
                      <Link href="/agencies">
                        See travel agencies
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="h-13 rounded-full border-white/35 bg-white/10 px-7 text-base text-white hover:bg-white/20"
                    >
                      <Link href="/guide">Back to the guide</Link>
                    </Button>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <p className="rounded-2xl border border-dashed border-sun/35 bg-white/70 px-5 py-8 text-center text-sm text-cocoa/50">
      {label}
    </p>
  );
}

export function TipsView() {
  return (
    <JourneyProvider>
      <TipsBody />
    </JourneyProvider>
  );
}