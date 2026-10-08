"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronDown,
  Compass,
  Map,
  Sparkles,
  Star,
  Target,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { ClayBadge, SoftPill } from "@/components/ui/clay";
import { HajjMap, UmrahMap } from "@/components/guide/hajj-map";
import {
  JourneyProvider,
  JourneySwitch,
  useJourney,
} from "@/components/journey/journey-toggle";
import {
  GUIDE_DAYS,
  GUIDE_DUAS,
  GUIDE_INTRO,
  GUIDE_MISTAKES,
  GUIDE_PILLARS,
  GUIDE_SUNNATS,
  type Dua,
  type GuideDay,
  type GuideStep,
  type Rite,
  type RiteKind,
} from "@/data/guide";

const KIND_META: Record<
  RiteKind,
  { label: string; icon: LucideIcon; chip: string }
> = {
  farz: { label: "Must do", icon: Target, chip: "bg-tide text-[#0b3f3c]" },
  sunnat: { label: "The Prophet's way", icon: Sparkles, chip: "bg-sun text-[#4a3728]" },
  dua: { label: "Say this", icon: Compass, chip: "bg-berry text-white" },
};

const SECTIONS = [
  { id: "map", label: "The 12 rites" },
  { id: "pillars", label: "The pillars" },
  { id: "days", label: "Day by day" },
  { id: "sunnats", label: "Sunnats" },
  { id: "duas", label: "Duas" },
  { id: "mistakes", label: "Don'ts" },
];

function SectionNav() {
  return (
    <nav
      aria-label="Guide sections"
      className="sticky top-16 z-30 border-y border-border/60 bg-cream/85 backdrop-blur-md"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center gap-1 overflow-x-auto px-4 py-1 sm:px-6 lg:px-8">
        {SECTIONS.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="shrink-0 rounded-full px-3.5 py-2.5 text-xs font-bold text-cocoa/65 transition-colors hover:bg-sun/25 hover:text-cocoa"
          >
            {section.label}
          </a>
        ))}
        <Link
          href="/checklist"
          className="ml-auto hidden shrink-0 items-center gap-1.5 rounded-full bg-plum px-3.5 py-2.5 text-xs font-bold text-sun transition-colors hover:bg-plum-light sm:inline-flex"
        >
          Packing checklist
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </nav>
  );
}

function KindBadge({ kind }: { kind: RiteKind }) {
  const meta = KIND_META[kind];
  const Icon = meta.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 text-[0.65rem] font-extrabold tracking-[0.1em] uppercase ${meta.chip}`}
    >
      <Icon className="size-3" aria-hidden="true" />
      {meta.label}
    </span>
  );
}

function StepList({ steps, offset = 0 }: { steps: GuideStep[]; offset?: number }) {
  return (
    <ol className="grid gap-2.5">
      {steps.map((step, i) => (
        <li
          key={step.title}
          className="group rounded-2xl border border-sun/30 bg-white/85 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-ember/50 hover:shadow-pop sm:p-5"
        >
          <div className="flex gap-3.5">
            <span className="toyo grid size-7 shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#ffe08a] to-sun text-[0.7rem] font-extrabold text-cocoa [--toyo-base:#e2a413] transition-transform group-hover:-translate-y-0.5">
              {offset + i + 1}
            </span>
            <div className="min-w-0">
              <h4 className="text-[0.95rem] font-bold text-cocoa">{step.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-cocoa/70">{step.body}</p>
              {step.done ? (
                <p className="mt-3 flex items-start gap-2 rounded-xl border border-tide/30 bg-tide/10 px-3 py-2 text-xs leading-relaxed font-bold text-tide-deep">
                  <Check className="mt-0.5 size-3.5 shrink-0" strokeWidth={3} aria-hidden="true" />
                  {step.done}
                </p>
              ) : null}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Caution({ children }: { children: string }) {
  return (
    <p className="mt-4 flex items-start gap-2.5 rounded-2xl border border-ember/35 bg-ember/10 p-4 text-sm leading-relaxed font-medium text-cocoa/85">
      <TriangleAlert className="mt-0.5 size-4 shrink-0 text-ember-deep" aria-hidden="true" />
      {children}
    </p>
  );
}

function PillarCard({ rite, index }: { rite: Rite; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const Icon = rite.icon;

  return (
    <Reveal>
      <article className="clay rounded-4xl border border-sun/40">
        <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="flex flex-wrap items-center gap-3">
              <span className="grid size-9 place-items-center rounded-2xl bg-plum font-display text-lg font-extrabold text-sun">
                {index + 1}
              </span>
              <KindBadge kind={rite.kind} />
            </div>
            <ClayBadge tone="tide" size="lg" className="mt-5">
              <Icon className="size-6" aria-hidden="true" />
            </ClayBadge>
            <h3 className="mt-4 font-serif text-2xl leading-tight text-cocoa">{rite.title}</h3>
            {rite.arabic ? (
              <p dir="rtl" lang="ar" className="mt-1 font-serif text-2xl text-ember-deep">
                {rite.arabic}
              </p>
            ) : null}
            {rite.meaning ? (
              <p className="mt-1 text-sm leading-relaxed text-cocoa/65">{rite.meaning}</p>
            ) : null}
            {rite.body ? (
              <p className="mt-4 text-sm leading-relaxed text-cocoa/70">{rite.body}</p>
            ) : null}
            {rite.caution ? (
              <div className="mt-5">
                <Caution>{rite.caution}</Caution>
              </div>
            ) : null}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="toyo mt-6 inline-flex items-center gap-2 rounded-full bg-sun px-5 py-2.5 text-sm font-extrabold text-cocoa [--toyo-base:#e2a413] lg:hidden"
            >
              {open ? "Hide the steps" : `Show all ${rite.steps.length} steps`}
              <ChevronDown
                className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
          </div>

          <div className={open ? "block" : "hidden lg:block"}>
            <StepList steps={rite.steps} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function DayTimeline({ days }: { days: GuideDay[] }) {
  return (
    <ol className="relative grid gap-8 sm:gap-10">
      {/* the trail */}
      <div
        className="pointer-events-none absolute top-6 bottom-6 left-[1.55rem] w-1.5 rounded-full bg-gradient-to-b from-sun via-ember to-berry"
        aria-hidden="true"
      />
      {days.map((day, i) => (
        <li key={day.id} id={day.id} className="relative scroll-mt-32 pl-16">
          <span className="toyo absolute top-0 left-0 grid size-12 place-items-center rounded-full bg-gradient-to-b from-[#ffe08a] to-sun font-display text-xl font-extrabold text-cocoa [--toyo-base:#e2a413]">
            {i + 1}
          </span>

          <Reveal delay={0.05} className="max-w-4xl">
            <article className="clay rounded-4xl border border-sun/40 p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-plum px-3 py-1 text-[0.65rem] font-extrabold tracking-[0.1em] text-sun uppercase">
                  {day.day}
                </span>
                <span className="rounded-full border border-ember/40 bg-ember/12 px-3 py-1 text-[0.65rem] font-extrabold tracking-[0.1em] text-ember-deep uppercase">
                  {day.hijri}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-xl text-cocoa sm:text-2xl">{day.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cocoa/70">{day.summary}</p>

              <div className="mt-6 grid gap-6">
                {day.rites.map((rite) => (
                  <div key={rite.id}>
                    <KindBadge kind={rite.kind} />
                    <h4 className="mt-3 flex items-center gap-2 font-serif text-lg text-cocoa">
                      <rite.icon className="size-4 text-ember" aria-hidden="true" />
                      {rite.title}
                    </h4>
                    {rite.body ? (
                      <p className="mt-2 text-sm leading-relaxed text-cocoa/70">{rite.body}</p>
                    ) : null}
                    {rite.arabic ? (
                      <div className="mt-4 clay-sand rounded-2xl border border-sun/50 p-4">
                        <p dir="rtl" lang="ar" className="font-serif text-xl leading-[2] text-cocoa">
                          {rite.arabic}
                        </p>
                        <p className="mt-1 text-xs text-cocoa/60">{rite.translit}</p>
                        {rite.meaning ? (
                          <p className="mt-2 text-sm leading-relaxed text-cocoa/80">
                            {rite.meaning}
                          </p>
                        ) : null}
                      </div>
                    ) : null}
                    <div className="mt-4">
                      <StepList steps={rite.steps} />
                    </div>
                    {rite.caution ? <Caution>{rite.caution}</Caution> : null}
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

function DuaCard({ dua }: { dua: Dua }) {
  return (
    <Reveal className="h-full">
      <article className="clay-plum flex h-full flex-col overflow-hidden rounded-3xl border border-sun/25">
        <div className="relative px-5 py-5">
          <div className="pointer-events-none absolute inset-0 bg-lattice-warm opacity-40" />
          <p className="relative text-[0.68rem] font-extrabold tracking-[0.16em] text-sun uppercase">
            {dua.occasion}
          </p>
          <p dir="rtl" lang="ar" className="relative mt-3 font-serif text-lg leading-[2] text-white">
            {dua.arabic}
          </p>
        </div>
        <div className="flex flex-1 flex-col bg-white/95 p-5">
          <p className="text-sm leading-relaxed font-semibold text-tide-deep italic">
            {dua.translit}
          </p>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-cocoa/75">{dua.meaning}</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
            <span className="text-xs text-cocoa/55">{dua.source}</span>
            {dua.count ? (
              <span className="rounded-full bg-sun/20 px-2.5 py-1 text-[0.65rem] font-extrabold text-ember-deep">
                {dua.count}
              </span>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function GuideBody() {
  const { journey, meta, isHajj } = useJourney();
  const intro = GUIDE_INTRO[journey];
  const pillars = GUIDE_PILLARS[journey];
  const days = GUIDE_DAYS[journey];
  const sunnats = GUIDE_SUNNATS[journey];
  const mistakes = GUIDE_MISTAKES[journey];
  const duas = GUIDE_DUAS.filter((dua) => dua.journeys.includes(journey));

  return (
    <>
      <SectionNav />

      <div className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <JourneySwitch />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={journey}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Headline */}
          <section className="relative py-12 sm:py-14">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-sunburst" />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-dots-warm opacity-60" />
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <p className="text-xs font-extrabold tracking-[0.26em] text-ember-deep uppercase">
                {intro.eyebrow}
              </p>
              <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-[1.1] text-cocoa sm:text-4xl lg:text-[2.9rem]">
                {intro.headline}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-cocoa/70">
                {intro.intro}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
                {intro.stats.map((stat) => (
                  <SoftPill key={stat.label} className="gap-2 px-4 py-2">
                    <span className="font-serif text-lg text-ember-deep">{stat.value}</span>
                    <span className="text-[0.68rem] tracking-[0.12em] text-cocoa/60 uppercase">
                      {stat.label}
                    </span>
                  </SoftPill>
                ))}
              </div>
            </div>
          </section>

          {/* The map */}
          <section id="map" className="relative scroll-mt-32 pb-14 sm:pb-16">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="flex items-center gap-2 text-xs font-extrabold tracking-[0.26em] text-ember-deep uppercase">
                    <Map className="size-3.5" aria-hidden="true" />
                    The shape of it
                  </p>
                  <h2 className="mt-2 font-serif text-2xl text-cocoa sm:text-3xl">
                    {isHajj ? "The twelve rites, in order" : "The whole of Umrah, on one loop"}
                  </h2>
                </div>
              </div>
              {isHajj ? <HajjMap /> : <UmrahMap />}
            </div>
          </section>

          {/* Pillars */}
          <section id="pillars" className="relative scroll-mt-32 py-14 sm:py-16">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-sand/40" />
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <p className="text-xs font-extrabold tracking-[0.26em] text-ember-deep uppercase">
                  The must-dos
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-cocoa sm:text-4xl">
                  {pillars.rites.length} pillars, in order
                </h2>
                <p className="mt-4 text-base leading-relaxed text-cocoa/70">{pillars.intro}</p>
                <p className="mt-4 flex items-start gap-2.5 rounded-2xl border border-tide/30 bg-tide/10 px-4 py-3 text-sm leading-relaxed font-bold text-tide-deep">
                  <BadgeCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {pillars.summary}
                </p>
              </div>

              <div className="mt-9 grid gap-6">
                {pillars.rites.map((rite, i) => (
                  <PillarCard key={rite.id} rite={rite} index={i} />
                ))}
              </div>
            </div>
          </section>

          {/* Day by day */}
          <section id="days" className="relative scroll-mt-32 py-14 sm:py-16">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-sky-warm" />
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <p className="text-xs font-extrabold tracking-[0.26em] text-ember-deep uppercase">
                  {isHajj ? "8 → 13 Dhul Hijjah" : "Before · during · after"}
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-cocoa sm:text-4xl">
                  {isHajj ? "Follow the trail, day by day" : "Your day, hour by hour"}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-cocoa/70">
                  {isHajj
                    ? "Six days with the exact counts pilgrims get wrong. Save this section — it is the one you will actually use in the valley."
                    : "Three stages covering everything before the road, inside the Haram, and after the rites are done."}
                </p>
              </div>

              <div className="mt-12">
                <DayTimeline days={days} />
              </div>
            </div>
          </section>

          {/* Sunnats */}
          <section id="sunnats" className="relative scroll-mt-32 py-14 sm:py-16">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-dots-warm opacity-50" />
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <p className="text-xs font-extrabold tracking-[0.26em] text-ember-deep uppercase">
                  The easy way
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-cocoa sm:text-4xl">
                  The sunnats of {meta.label.toLowerCase()}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-cocoa/70">{sunnats.intro}</p>
              </div>

              <div className="mt-9 grid gap-5 lg:grid-cols-3">
                {sunnats.rites.map((rite, i) => (
                  <Reveal key={rite.id} delay={i * 0.07} className="h-full">
                    <article className="clay flex h-full flex-col rounded-4xl border border-sun/40 p-6">
                      <KindBadge kind={rite.kind} />
                      <h3 className="mt-4 font-serif text-xl text-cocoa">{rite.title}</h3>
                      {rite.body ? (
                        <p className="mt-2 text-sm leading-relaxed text-cocoa/70">{rite.body}</p>
                      ) : null}
                      <div className="mt-5">
                        <StepList steps={rite.steps} />
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Duas */}
          <section id="duas" className="relative scroll-mt-32 overflow-hidden py-14 sm:py-16">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-plum-sky" />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-lattice-warm opacity-50" />
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <p className="text-xs font-extrabold tracking-[0.26em] text-sun uppercase">
                  What to say, and when
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-white sm:text-4xl">
                  Duas &amp; dhikr of the journey
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/70">
                  Learn these before you fly. On the ground the crowd moves fast and you
                  will not have time to look them up.
                </p>
              </div>

              <div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {duas.map((dua) => (
                  <DuaCard key={dua.id} dua={dua} />
                ))}
              </div>
            </div>
          </section>

          {/* Mistakes */}
          <section id="mistakes" className="relative scroll-mt-32 py-14 sm:py-16">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <p className="text-xs font-extrabold tracking-[0.26em] text-ember-deep uppercase">
                  Borrowed from other people&apos; {meta.label.toLowerCase()}
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-cocoa sm:text-4xl">
                  Ten things that void it
                </h2>
                <p className="mt-4 text-base leading-relaxed text-cocoa/70">
                  Every row here is a real mistake made in a real {meta.label.toLowerCase()}{" "}
                  season. Read it once before you travel.
                </p>
              </div>

              <div className="clay mt-9 overflow-hidden rounded-4xl border border-sun/40">
                <div className="hidden grid-cols-2 gap-px bg-sun/30 sm:grid">
                  <p className="bg-plum px-5 py-3 text-xs font-extrabold tracking-[0.16em] text-white uppercase">
                    What people do
                  </p>
                  <p className="bg-plum px-5 py-3 text-xs font-extrabold tracking-[0.16em] text-sun uppercase">
                    What to do instead
                  </p>
                </div>
                <ul className="divide-y divide-sun/25">
                  {mistakes.map((mistake) => (
                    <li
                      key={mistake.wrong}
                      className="grid gap-2 p-5 transition-colors hover:bg-white/60 sm:grid-cols-2 sm:gap-8"
                    >
                      <div className="flex gap-3">
                        <TriangleAlert className="mt-0.5 size-4 shrink-0 text-berry" aria-hidden="true" />
                        <div className="min-w-0">
                          <span className="mb-1 block text-[0.68rem] font-extrabold tracking-[0.16em] text-berry-deep uppercase sm:hidden">
                            What people do
                          </span>
                          <p className="text-sm leading-relaxed text-cocoa/65">{mistake.wrong}</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <Check className="mt-0.5 size-4 shrink-0 text-tide-deep" strokeWidth={3} aria-hidden="true" />
                        <div className="min-w-0">
                          <span className="mb-1 block text-[0.68rem] font-extrabold tracking-[0.16em] text-tide-deep uppercase sm:hidden">
                            What to do instead
                          </span>
                          <p className="text-sm leading-relaxed font-bold text-cocoa">
                            {mistake.right}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="border-t border-sun/30 bg-white/60 px-5 py-3 text-xs leading-relaxed text-cocoa/60">
                  Positions differ between schools of fiqh on some of these points. When in
                  doubt, follow the scholar of your community — especially for the order of the
                  qurbani and the timing of the tawaf.
                </p>
              </div>
            </div>
          </section>

          {/* Next steps */}
          <section className="relative py-14 sm:py-16">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="clay-plum relative overflow-hidden rounded-4xl px-6 py-12 text-center shadow-pop-lg sm:px-10">
                  <div className="pointer-events-none absolute inset-0 bg-lattice-warm opacity-40" />
                  <Star className="relative mx-auto size-8 text-sun" aria-hidden="true" />
                  <p className="relative mt-4 font-serif text-2xl text-white sm:text-3xl">
                    You know the rites. Now pack for them.
                  </p>
                  <p className="relative mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                    The bag, the do&apos;s and don&apos;ts, and the agencies that can get you
                    there — all on this site.
                  </p>
                  <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Button
                      asChild
                      size="lg"
                      className="h-13 rounded-full bg-sun px-7 text-base font-extrabold text-cocoa hover:bg-[#ffd97a]"
                    >
                      <Link href="/checklist">
                        Open the checklist
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="h-13 rounded-full border-white/35 bg-white/10 px-7 text-base font-bold text-white hover:bg-white/20"
                    >
                      <Link href="/agencies">See packages</Link>
                    </Button>
                  </div>
                </div>
              </Reveal>

              <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-cocoa/55">
                Written for a general Sunni audience, summarising the mainstream positions. It
                is educational, not a fatwa — for rulings specific to your situation, ask a
                qualified scholar.
              </p>
            </div>
          </section>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export function GuideView() {
  return (
    <JourneyProvider>
      <GuideBody />
    </JourneyProvider>
  );
}