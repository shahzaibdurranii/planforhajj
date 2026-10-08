"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, BookOpen, Compass, MoonStar, Quote } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Arabic } from "@/components/ui/arabic";
import {
  JourneyProvider,
  JourneyToggle,
  useJourney,
} from "@/components/journey/journey-toggle";
import {
  STORY_CHAPTERS,
  STORY_PRACTICE,
  STORY_QUICK_FACTS,
  STORY_TIMELINE,
  basisLabel,
  type Basis,
} from "@/data/story";

const BASIS_STYLE: Record<Basis, string> = {
  "Qur'an": "bg-tide/12 text-tide-deep border-tide/30",
  Hadith: "bg-sun/15 text-ember-deep border-sun/40",
  "Accounts of the Salaf": "bg-cocoa/8 text-cocoa/75 border-cocoa/20",
};

const BASIS_TITLE: Record<Basis, string> = {
  "Qur'an": "Stated in the Qur'an",
  Hadith: "Narrated from the Prophet (peace be upon him)",
  "Accounts of the Salaf": "From the accounts of the early scholars",
};

function ChapterIndex() {
  return (
    <nav aria-label="Chapters" className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {STORY_CHAPTERS.map((chapter) => (
          <li key={chapter.id}>
            <a
              href={`#${chapter.id}`}
              className="group flex items-center gap-4 rounded-2xl border border-sun/20 bg-white/5 px-4 py-3.5 backdrop-blur-sm transition-all duration-300 hover:border-sun/50 hover:bg-white/10"
            >
              <span className="font-serif text-lg text-sun/70 transition-colors group-hover:text-sun">
                {chapter.index}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.68rem] font-bold tracking-[0.2em] text-white/50 uppercase">
                  {chapter.kicker}
                </span>
                <span className="mt-1 block text-sm leading-snug font-medium text-white">
                  {chapter.title}
                </span>
              </span>
              <ArrowRight
                className="size-4 shrink-0 text-white/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-sun"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function StoryBody() {
  const { journey } = useJourney();

  return (
    <>
      {/* Cinematic opening */}
      <section className="relative flex min-h-[86vh] items-end overflow-hidden bg-plum pb-16 sm:min-h-[92vh] sm:pb-20">
        <Image
          src="/images/kaaba-close.jpg"
          alt="Pilgrims performing tawaf around the Kaaba"
          fill
          priority
          sizes="100vw"
          quality={82}
          className="object-cover object-[60%_35%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-plum via-plum/70 to-plum/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-plum/92 via-[#5b3059]/55 to-[#8a3f2c]/25"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-lattice-warm opacity-30" aria-hidden="true" />

        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs font-bold tracking-[0.32em] text-sun uppercase">
              The story of Hajj
            </p>
            <h1 className="mt-5 font-serif text-4xl leading-[1.06] font-medium text-white sm:text-6xl lg:text-[4.25rem]">
              A valley, a command,
              <br />
              and{" "}
              <span className="text-gradient-sun italic">fourteen centuries</span> of
              arrivals
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              How a shrine on an empty ridge became the one place on earth that
              millions of strangers walk toward every single year — and why the
              shape of the pilgrimage has never changed.
            </p>
            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button
                asChild
                size="lg"
                className="h-13 rounded-full bg-gradient-to-b from-[#ffe08a] to-sun px-7 text-base font-extrabold text-cocoa shadow-[0_5px_0_#e2a413] transition-transform hover:-translate-y-0.5"
              >
                <a href="#the-call">
                  Begin the story
                  <ArrowDown className="size-4" aria-hidden="true" />
                </a>
              </Button>
              <div className="rounded-full border border-white/20 bg-white/5 px-4 py-2 backdrop-blur-sm">
                <span className="text-xs text-white/70">
                  Read it for{" "}
                  <span className="font-bold text-sun">Hajj</span> or{" "}
                  <span className="font-bold text-sun">Umrah</span>
                </span>
                <div className="mt-1.5">
                  <JourneyToggle size="sm" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick facts band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0e9a92] via-tide to-[#ff9f45] py-12 sm:py-14">
        <div className="pointer-events-none absolute inset-0 bg-lattice-warm opacity-40" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STORY_QUICK_FACTS.map((fact, i) => (
            <Reveal key={fact.label} delay={i * 0.07}>
              <div className="text-center">
                <p className="font-serif text-4xl text-sun sm:text-5xl">
                  {fact.value}
                </p>
                <p className="mt-1.5 text-[0.7rem] font-bold tracking-[0.2em] text-white/65 uppercase">
                  {fact.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Chapter index */}
      <section className="relative bg-plum py-14 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.28em] text-sun uppercase">
                Nine chapters
              </p>
              <h2 className="mt-3 font-serif text-2xl text-white sm:text-3xl">
                What this story is made of
              </h2>
            </div>
            <p className="max-w-sm text-sm text-white/55">
              Every claim is marked with where it comes from — the Qur&apos;an, a hadith,
              or the accounts those who came after the Prophet ﷺ left behind.
            </p>
          </div>
        </div>
        <ChapterIndex />
      </section>

      {/* Chapters */}
      {STORY_CHAPTERS.map((chapter, i) => {
        const flip = i % 2 === 1;
        const practice = STORY_PRACTICE[chapter.id]?.[journey];
        const basis = basisLabel(chapter);

        return (
          <section
            key={chapter.id}
            id={chapter.id}
            className={
              flip
                ? "relative overflow-hidden bg-cream py-16 sm:py-20 lg:py-24"
                : "relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
            }
          >
            {flip ? (
              <div
                className="pointer-events-none absolute inset-0 bg-dots-warm opacity-50"
                aria-hidden="true"
              />
            ) : null}

            <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                {/* Image */}
                <Reveal
                  y={30}
                  className={
                    flip
                      ? "lg:col-span-5 lg:col-start-8"
                      : "lg:col-span-5 lg:order-2"
                  }
                >
                  <figure className="relative">
                    <div className="relative aspect-4/5 overflow-hidden rounded-4xl shadow-pop-lg sm:aspect-3/4">
                      <Image
                        src={chapter.image}
                        alt={chapter.alt}
                        fill
                        sizes="(min-width: 1024px) 42vw, 100vw"
                        className="object-cover"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                    </div>
                    <span
                      className={`absolute -top-5 font-serif text-[7rem] leading-none text-gradient-sun-ink opacity-25 sm:text-[9rem] ${
                        flip ? "-left-1" : "-right-1"
                      }`}
                      aria-hidden="true"
                    >
                      {chapter.index}
                    </span>
                    <figcaption className="mt-3 flex items-center gap-2 text-xs text-cocoa/55">
                      <BookOpen className="size-3.5 shrink-0" aria-hidden="true" />
                      {BASIS_TITLE[chapter.basis]}
                    </figcaption>
                  </figure>
                </Reveal>

                {/* Text */}
                <div
                  className={
                    flip
                      ? "lg:col-span-6 lg:col-start-1 lg:row-start-1"
                      : "lg:col-span-6 lg:order-1"
                  }
                >
                  <Reveal y={16}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-serif text-2xl text-ember-deep">
                        {chapter.index}
                      </span>
                      <span className="text-xs font-bold tracking-[0.26em] text-tide-deep uppercase">
                        {chapter.kicker}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[0.65rem] font-bold tracking-[0.12em] uppercase ${BASIS_STYLE[chapter.basis]}`}
                      >
                        {basis}
                      </span>
                    </div>
                  </Reveal>

                  <Reveal delay={0.08} y={22}>
                    <h2 className="mt-4 font-serif text-3xl leading-[1.14] text-cocoa sm:text-4xl lg:text-[2.6rem]">
                      {chapter.title}
                    </h2>
                  </Reveal>

                  {chapter.arabic ? (
                    <Reveal delay={0.12}>
                      <div className="mt-6 rounded-2xl border-r-2 border-sun bg-gradient-to-l from-sun/15 to-transparent px-5 py-4">
                        <Arabic className="text-xl leading-[2.1] text-cocoa sm:text-2xl">
                          {chapter.arabic}
                        </Arabic>
                      </div>
                    </Reveal>
                  ) : null}

                  <div className="mt-6 grid gap-4">
                    {chapter.paragraphs.map((paragraph, p) => (
                      <Reveal key={p} delay={0.14 + p * 0.05} y={14}>
                        <p
                          className={`leading-[1.85] text-cocoa/80 ${
                            p === 0 ? "text-base sm:text-lg" : "text-[0.95rem] sm:text-base"
                          }`}
                        >
                          {paragraph}
                        </p>
                      </Reveal>
                    ))}
                  </div>

                  {chapter.pullQuote ? (
                    <Reveal delay={0.3}>
                      <blockquote className="relative mt-8 rounded-4xl bg-gradient-to-br from-forest to-night p-6 text-white shadow-pop-lg sm:p-7">
                        <div
                          className="pointer-events-none absolute inset-0 bg-lattice-warm opacity-40"
                          aria-hidden="true"
                        />
                        <Quote
                          className="relative size-5 text-sun"
                          aria-hidden="true"
                        />
                        <p className="relative mt-3 font-serif text-lg leading-relaxed text-white sm:text-xl">
                          {chapter.pullQuote.text}
                        </p>
                        <footer className="relative mt-4 text-xs font-bold tracking-[0.2em] text-sun uppercase">
                          {chapter.pullQuote.source}
                        </footer>
                      </blockquote>
                    </Reveal>
                  ) : null}

                  {practice ? (
                    <Reveal delay={0.36}>
                      <div className="mt-6 rounded-2xl border border-sun/35 bg-sun/[0.07] p-5">
                        <p className="flex items-center gap-2 text-[0.65rem] font-bold tracking-[0.2em] text-ember-deep uppercase">
                          <Compass className="size-3.5" aria-hidden="true" />
                          {journey === "hajj" ? "What this means for Hajj" : "What this means for Umrah"}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-cocoa/80">
                          {practice}
                        </p>
                      </div>
                    </Reveal>
                  ) : null}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Timeline */}
      <section className="relative overflow-hidden bg-plum py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-lattice-warm opacity-30" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-32 left-1/4 size-96 rounded-full bg-ember/25 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.28em] text-sun uppercase">
              Four turning points
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-white sm:text-4xl">
              How we got from a cave to a calendar
            </h2>
          </div>

          <ol className="relative mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <div
              className="pointer-events-none absolute top-6 right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-sun/50 to-transparent lg:block"
              aria-hidden="true"
            />
{STORY_TIMELINE.map((entry, i) => {
              const Icon = entry.icon;
              return (
                <li key={entry.title} className="relative h-full list-none">
                  <Reveal delay={i * 0.08}>
                    <span className="relative z-10 grid size-12 place-items-center rounded-full border border-sun/40 bg-plum text-sun">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <p className="mt-5 text-[0.65rem] font-bold tracking-[0.2em] text-white/50 uppercase">
                      {entry.era}
                    </p>
                    <p className="mt-1 font-serif text-2xl text-sun">
                      {entry.title}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                      {entry.body}
                    </p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Closing */}
      <section className="relative py-16 sm:py-20">
        <div className="mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="relative mx-auto grid size-16 place-items-center rounded-full border border-sun/40 bg-gradient-to-br from-forest to-night text-sun shadow-pop-lg">
              <span className="pointer-events-none absolute inset-0 rounded-full bg-lattice-warm opacity-35" />
              <MoonStar className="relative size-7" aria-hidden="true" />
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-serif text-3xl leading-tight text-cocoa sm:text-4xl">
              Now read the part you will actually use
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cocoa/70">
              The story is why it matters. The guide is what gets you through the
              days. Both are here.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-13 rounded-full bg-gradient-to-b from-[#7fe6dc] to-tide px-7 text-base font-extrabold text-[#0b3f3c] shadow-[0_5px_0_#12857c] transition-transform hover:-translate-y-0.5"
              >
                <Link href="/guide">
                  Open the step-by-step guide
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 rounded-full border-forest/25 px-7 text-base text-tide-deep hover:bg-tide/12"
              >
                <Link href="/tips">Read the tips</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function StoryView() {
  return (
    <JourneyProvider>
      <StoryBody />
    </JourneyProvider>
  );
}