"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Flame,
  Luggage,
  RotateCcw,
  Sparkles,
  Star,
  TriangleAlert,
} from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { ClayBadge, SoftPill } from "@/components/ui/clay";
import { KaabaArt, MountainArt, TentArt } from "@/components/art/landmarks";
import {
  JourneyProvider,
  JourneySwitch,
  useJourney,
} from "@/components/journey/journey-toggle";
import { usePackedList } from "@/components/checklist/packing-store";
import { PACKING_CATEGORIES, PACKING_INTRO } from "@/data/packing";

/** A little scene per category so the list reads as a journey, not a form. */
const CATEGORY_ART: Record<string, () => React.ReactNode> = {
  documents: () => <KaabaArt width={54} height={54} />,
  ihram: () => <TentArt width={54} height={54} />,
  health: () => (
    <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-b from-[#ffa3c2] to-berry text-white">
      <Flame className="size-5" aria-hidden="true" />
    </span>
  ),
  rites: () => <MountainArt width={54} height={54} />,
  mina: () => <TentArt width={54} height={54} />,
  power: () => (
    <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-b from-[#7fe6dc] to-tide text-[#0b3f3c]">
      <Luggage className="size-5" aria-hidden="true" />
    </span>
  ),
  hygiene: () => <KaabaArt width={54} height={54} />,
  after: () => <TentArt width={54} height={54} />,
};

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/70" role="presentation">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-tide via-sun to-ember"
        initial={false}
        animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
      />
    </div>
  );
}

function ChecklistBody() {
  const { journey, isHajj } = useJourney();
  const { isPacked, toggle, clear } = usePackedList();
  const intro = PACKING_INTRO[journey];

  const categories = PACKING_CATEGORIES.map((category) => ({
    ...category,
    items: category.items.filter((item) => item.journeys.includes(journey)),
  })).filter((category) => category.items.length > 0);

  const allItems = categories.flatMap((category) => category.items);
  const doneCount = allItems.filter((item) => isPacked(item.id)).length;
  const percent = allItems.length ? (doneCount / allItems.length) * 100 : 0;
  const essentialTotal = allItems.filter((item) => item.essential).length;
  const essentialCount = allItems.filter((item) => item.essential && isPacked(item.id)).length;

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
          {/* Intro + progress */}
          <section className="relative py-14 sm:py-16">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-sunburst" />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-dots-warm opacity-70" />
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div>
                  <p className="text-xs font-extrabold tracking-[0.26em] text-ember-deep uppercase">
                    The list
                  </p>
                  <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-tight text-cocoa sm:text-4xl lg:text-[2.7rem]">
                    {intro.headline}
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-cocoa/70">
                    {intro.intro}
                  </p>
                </div>

                <Reveal y={20}>
                  <div className="clay-plum relative overflow-hidden rounded-4xl border border-sun/25 p-6">
                    <div className="pointer-events-none absolute inset-0 bg-lattice-warm opacity-40" />
                    <div className="relative">
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <p className="font-serif text-4xl text-sun">
                            {doneCount}
                            <span className="text-2xl text-white/45">/{allItems.length}</span>
                          </p>
                          <p className="mt-1 text-xs font-extrabold tracking-[0.16em] text-white/60 uppercase">
                            items packed
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={clear}
                          disabled={doneCount === 0}
                          className="text-white/70 hover:bg-white/10 hover:text-white"
                        >
                          <RotateCcw className="size-3.5" aria-hidden="true" />
                          Reset
                        </Button>
                      </div>
                      <div className="mt-4">
                        <ProgressBar value={percent} />
                      </div>
                      <p className="mt-3 flex items-center gap-2 text-xs font-bold text-white/65">
                        <Flame className="size-3.5 shrink-0 text-ember" aria-hidden="true" />
                        {essentialCount} of {essentialTotal} essentials packed
                      </p>

                      <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-5">
                        {intro.stats.map((stat) => (
                          <div key={stat.label} className="text-center">
                            <p className="font-serif text-xl text-sun">{stat.value}</p>
                            <p className="mt-0.5 text-[0.68rem] font-extrabold tracking-[0.12em] text-white/55 uppercase">
                              {stat.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* Categories */}
          <section className="py-4 sm:py-6">
            <div className="mx-auto grid w-full max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
              {categories.map((category, i) => {
                const packed = category.items.filter((item) => isPacked(item.id)).length;
                const Scene = CATEGORY_ART[category.id];

                return (
                  <Reveal key={category.id} delay={i * 0.05} className="h-full">
                    <section className="clay flex h-full flex-col rounded-4xl border border-sun/40 p-6">
                      <div className="flex items-start gap-4">
                        {Scene ? (
                          <span className="shrink-0">{Scene()}</span>
                        ) : (
                          <ClayBadge tone="sun" size="lg">
                            <category.icon className="size-6" aria-hidden="true" />
                          </ClayBadge>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="text-[0.68rem] font-extrabold tracking-[0.18em] text-ember-deep uppercase">
                            {category.kicker}
                          </p>
                          <h3 className="mt-1 font-serif text-xl text-cocoa">{category.title}</h3>
                        </div>
                        <SoftPill className="shrink-0 bg-sun/20 text-ember-deep">
                          {packed}/{category.items.length}
                        </SoftPill>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-cocoa/70">
                        {category.intro}
                      </p>

                      <ul className="mt-5 flex-1 grid gap-2">
                        {category.items.map((item) => {
                          const checked = isPacked(item.id);
                          return (
                            <li key={item.id}>
                              <label
                                className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3 transition-all duration-200 ${
                                  checked
                                    ? "border-tide/35 bg-tide/10"
                                    : "border-sun/30 bg-white/70 hover:border-ember/40 hover:bg-white"
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggle(item.id)}
                                  className="sr-only"
                                />
                                <span
                                  className={`toyo mt-0.5 grid size-5 shrink-0 place-items-center rounded-md [--toyo-base:#12857c] ${
                                    checked
                                      ? "bg-gradient-to-b from-[#7fe6dc] to-tide text-[#0b3f3c]"
                                      : "border-2 border-cocoa/25 bg-white"
                                  }`}
                                  aria-hidden="true"
                                >
                                  {checked ? <Check className="size-3.5" strokeWidth={3.5} /> : null}
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span
                                    className={`flex flex-wrap items-center gap-2 text-sm font-bold transition-colors ${
                                      checked ? "text-cocoa/45 line-through" : "text-cocoa"
                                    }`}
                                  >
                                    {item.label}
                                    {item.essential ? (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-ember/15 px-1.5 py-0.5 text-[0.68rem] font-extrabold tracking-[0.08em] text-ember-deep uppercase">
                                        <Star className="size-2.5 fill-current" aria-hidden="true" />
                                        Essential
                                      </span>
                                    ) : null}
                                  </span>
                                  {item.note ? (
                                    <span className="mt-1 block text-xs leading-relaxed text-cocoa/55">
                                      {item.note}
                                    </span>
                                  ) : null}
                                </span>
                              </label>
                            </li>
                          );
                        })}
                      </ul>
                    </section>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* Advice band */}
          <section className="py-14 sm:py-16">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid gap-5 lg:grid-cols-3">
                <Reveal className="h-full">
                  <div className="clay-plum flex h-full flex-col rounded-4xl p-6 text-white">
                    <TriangleAlert className="size-6 text-sun" aria-hidden="true" />
                    <h3 className="mt-4 font-serif text-xl">
                      The weight rule nobody tells you
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed font-medium text-white/75">
                      Your flight from Jeddah is not the problem. The problem is the walk from
                      your tent to the bus, and the bus to the jamrah, six times a day. If your
                      bag is over seven kilos you will resent it.
                    </p>
                  </div>
                </Reveal>
                <Reveal delay={0.07} className="h-full">
                  <div className="clay flex h-full flex-col rounded-4xl border border-sun/40 p-6">
                    <Sparkles className="size-6 text-ember-deep" aria-hidden="true" />
                    <h3 className="mt-4 font-serif text-xl text-cocoa">
                      Pack twice, then remove a third
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-cocoa/70">
                      Lay out everything you think you need. Then remove a third of it.
                      {isHajj
                        ? " In Mina you will have five days of laundry and no laundrette — the fewer tops you own, the better."
                        : " An Umrah bag should fit in the cabin locker, not the hold."}
                    </p>
                  </div>
                </Reveal>
                <Reveal delay={0.14} className="h-full">
                  <div className="clay flex h-full flex-col rounded-4xl border border-tide/30 p-6">
                    <Check className="size-6 text-tide-deep" strokeWidth={3} aria-hidden="true" />
                    <h3 className="mt-4 font-serif text-xl text-cocoa">
                      Weigh it, then weigh it again
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-cocoa/70">
                      Weigh the bag before you leave home. Weigh it again at the airport.
                      Anything you regret is usually weight, and weight is the one thing you can
                      fix on the ground at a price.
                    </p>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.18}>
                <div className="mt-10 flex flex-col items-center gap-4 text-center">
                  <p className="max-w-2xl text-sm leading-relaxed font-medium text-cocoa/60">
                    You have the bag sorted. Next: the mistakes that cost pilgrims money, health
                    and peace of mind.
                  </p>
                  <Button
                    asChild
                    size="lg"
                    className="h-13 rounded-full bg-gradient-to-b from-[#ffe08a] to-sun px-7 text-base font-extrabold text-cocoa shadow-[0_5px_0_#e2a413] transition-transform hover:-translate-y-0.5"
                  >
                    <Link href="/tips">
                      Read the do&apos;s and don&apos;ts
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </Reveal>
            </div>
          </section>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function PackingChecklist() {
  return (
    <JourneyProvider>
      <ChecklistBody />
    </JourneyProvider>
  );
}