"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bus,
  CalendarClock,
  Check,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  TriangleAlert,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { formatPKR } from "@/lib/format";
import {
  JourneyProvider,
  JourneySwitch,
  useJourney,
} from "@/components/journey/journey-toggle";
import {
  AGENCIES,
  AGENCY_NOTE,
  GOVT_SCHEME,
  TIER_SUMMARY,
  VERIFY_CHECKS,
  type PackageTier,
  type TravelAgency,
} from "@/data/agencies";

const DETAIL_ROWS: { label: string; key: keyof PackageTier; icon: LucideIcon }[] = [
  { label: "Duration", key: "duration", icon: CalendarClock },
  { label: "Makkah", key: "makkah", icon: MapPin },
  { label: "Madinah", key: "madinah", icon: MapPin },
  { label: "Meals", key: "meals", icon: Utensils },
  { label: "Transport", key: "transport", icon: Bus },
  { label: "Group leader", key: "guide", icon: ShieldCheck },
];

function TierPanel({ tier, featured }: { tier: PackageTier; featured?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`rounded-2xl border p-5 transition-colors ${
        featured ? "border-ember/50 bg-ember/[0.07]" : "border-sun/35 bg-white/70"
      }`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-serif text-lg text-cocoa">{tier.name}</h4>
        <p className="text-sm font-bold text-tide-deep">
          from {formatPKR(tier.priceFromPKR)}
          {tier.priceToPKR ? (
            <span className="font-normal text-cocoa/45">
              {" "}
              – {formatPKR(tier.priceToPKR)}
            </span>
          ) : null}
        </p>
      </div>

      <dl className="mt-4 grid gap-2.5">
        {DETAIL_ROWS.map((row) => {
          const Icon = row.icon;
          return (
            <div key={row.label} className="flex gap-3 text-xs">
              <dt className="flex w-28 shrink-0 items-center gap-1.5 font-bold tracking-[0.08em] text-cocoa/45 uppercase">
                <Icon className="size-3 shrink-0" aria-hidden="true" />
                {row.label}
              </dt>
              <dd className="flex-1 leading-relaxed text-cocoa/80">{String(tier[row.key])}</dd>
            </div>
          );
        })}
      </dl>

      <p className="mt-3 text-xs leading-relaxed text-cocoa/55 italic">
        {tier.departures}
      </p>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 grid gap-1.5 border-t border-sun/35 pt-4">
              {tier.inclusions.map((item) => (
                <li key={item} className="flex gap-2 text-xs leading-relaxed text-cocoa/70">
                  <Check
                    className="mt-0.5 size-3.5 shrink-0 text-tide-deep"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </div>
          </motion.ul>
        ) : null}
      </AnimatePresence>

      {tier.note ? (
        <p className="mt-4 flex items-start gap-2 rounded-xl border border-ember/35 bg-ember/[0.09] px-3 py-2 text-xs leading-relaxed text-cocoa/80">
          <TriangleAlert className="mt-0.5 size-3.5 shrink-0 text-ember-deep" aria-hidden="true" />
          {tier.note}
        </p>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mt-3 -mb-1 inline-flex min-h-9 items-center gap-1.5 py-2.5 text-xs font-bold text-tide-deep transition-colors hover:text-tide-deep-light"
      >
        {open ? "Hide inclusions" : `What is included (${tier.inclusions.length})`}
        <ChevronDown
          className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}

function AgencyCard({ agency, isHajj }: { agency: TravelAgency; isHajj: boolean }) {
  const tiers = isHajj ? agency.hajj : agency.umrah;

  return (
    <Reveal className="h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-4xl clay border border-sun/40 shadow-pop">
        <header className="border-b border-sun/35 bg-gradient-to-br from-plum to-[#2c1e40] p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="font-serif text-xl leading-snug text-white">
                {agency.name}
              </h3>
              <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/65">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3" aria-hidden="true" />
                  {agency.city}
                </span>
                <span>Since {agency.established}</span>
                <span className="inline-flex items-center gap-1 font-bold text-sun">
                  <Star className="size-3 fill-current" aria-hidden="true" />
                  {agency.rating}
                  <span className="font-normal text-white/50">
                    ({agency.reviews})
                  </span>
                </span>
              </p>
            </div>
          </div>

          <p className="mt-3 text-[0.68rem] leading-relaxed text-white/50">
            {agency.licence}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {agency.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-ember/35 bg-ember/12 px-2.5 py-0.5 text-[0.68rem] font-bold tracking-[0.08em] text-sun uppercase"
              >
                {badge}
              </span>
            ))}
          </div>
        </header>

        <div className="flex flex-1 flex-col p-6">
          <p className="text-sm leading-relaxed text-cocoa/70">
            {agency.summary}
          </p>

          <div className="mt-6 grid flex-1 gap-4">
            {tiers.map((tier) => (
              <TierPanel
                key={tier.id}
                tier={tier}
                featured={tier.name === tiers[1]?.name}
              />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-sun/35 pt-5">
            <Button asChild size="sm" className="h-9 rounded-full px-4">
              <a
                href={`https://wa.me/${agency.whatsapp}?text=${encodeURIComponent(
                  `Assalam-o-alaikum. I am interested in your ${isHajj ? "Hajj" : "Umrah"} packages listed on NIYYAH. Could you share the departure dates and availability?`,
                )}`}
                target="_blank"
                rel="noreferrer noopener"
              >
                Enquire on WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="sm" className="h-9 rounded-full px-4">
              <a href={`tel:${agency.phone.replace(/\s/g, "")}`}>
                <Phone className="size-3.5" aria-hidden="true" />
                {agency.phone}
              </a>
            </Button>
            <Button asChild variant="ghost" size="sm" className="h-9 rounded-full px-4">
              <a href={`mailto:${agency.email}`}>
                <Mail className="size-3.5" aria-hidden="true" />
                Email
              </a>
            </Button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function AgenciesBody() {
  const { isHajj, journey } = useJourney();
  const tiers = TIER_SUMMARY[journey];
  const allTiers = AGENCIES.flatMap((agency) => (isHajj ? agency.hajj : agency.umrah));
  const lowest = Math.min(...allTiers.map((tier) => tier.priceFromPKR));
  const highest = Math.max(...allTiers.map((tier) => tier.priceToPKR ?? tier.priceFromPKR));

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
            <div className="pointer-events-none absolute inset-0 -z-10 bg-white/70" />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-dots-warm opacity-60" />
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
                <div>
                  <p className="text-xs font-bold tracking-[0.28em] text-ember-deep uppercase">
                    Travel agencies &amp; packages
                  </p>
                  <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-tight text-cocoa sm:text-4xl lg:text-[2.6rem]">
                    {isHajj ? "Comparing Hajj packages" : "Comparing Umrah packages"}
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-cocoa/70">
                    {isHajj
                      ? "Six licensed operators, three price tiers each, and the questions that actually decide which one is right. The differences that matter are not the ones on the front of the brochure."
                      : "Six licensed operators and their Umrah packages, with the details that decide which one is right. Most of the difference is hotel distance and meal count, not the rites."}
                  </p>
                </div>

                <Reveal y={16}>
                  <div className="clay rounded-4xl border border-ember/35 p-6 shadow-pop">
                    <p className="text-[0.65rem] font-bold tracking-[0.2em] text-ember-deep uppercase">
                      Price range on this page
                    </p>
                    <p className="mt-2 font-serif text-2xl text-tide-deep sm:text-3xl">
                      <span className="whitespace-nowrap">{formatPKR(lowest)}</span>
                      <span className="text-cocoa/30"> – </span>
                      <span className="whitespace-nowrap">{formatPKR(highest)}</span>
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-cocoa/55">
                      {AGENCIES.length} operators · {allTiers.length} packages listed
                    </p>
                    <p className="mt-4 border-t border-sun/35 pt-4 text-xs leading-relaxed text-cocoa/55">
                      Prices move every season. Treat these as the shape of the market,
                      not as quotes.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* Tier comparison */}
          <section className="py-4 sm:py-6">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <p className="text-xs font-bold tracking-[0.28em] text-ember-deep uppercase">
                  Before you look at any agency
                </p>
                <h3 className="mt-3 font-serif text-3xl leading-tight text-cocoa sm:text-4xl">
                  The three tiers, honestly
                </h3>
              </div>
              <div className="mt-9 grid gap-5 lg:grid-cols-3">
                {tiers.map((tier, i) => (
                  <Reveal key={tier.name} delay={i * 0.07} className="h-full">
                    <div className="flex h-full flex-col rounded-4xl border border-sun/35 bg-white p-6 shadow-pop">
                      <h4 className="font-serif text-2xl text-cocoa">{tier.name}</h4>
                      <p className="mt-1 text-sm font-bold text-tide-deep">{tier.range}</p>
                      <p className="mt-3 text-sm leading-relaxed text-cocoa/70">
                        {tier.audience}
                      </p>

                      <p className="mt-5 flex items-center gap-2 text-[0.65rem] font-bold tracking-[0.18em] text-tide-deep uppercase">
                        <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                        What you get
                      </p>
                      <ul className="mt-2.5 grid gap-1.5">
                        {tier.pros.map((pro) => (
                          <li key={pro} className="flex gap-2 text-xs leading-relaxed text-cocoa/70">
                            <Check
                              className="mt-0.5 size-3.5 shrink-0 text-tide-deep"
                              strokeWidth={3}
                              aria-hidden="true"
                            />
                            {pro}
                          </li>
                        ))}
                      </ul>

                      <p className="mt-5 flex items-center gap-2 text-[0.65rem] font-bold tracking-[0.18em] text-berry-deep uppercase">
                        <TriangleAlert className="size-3.5" aria-hidden="true" />
                        The trade-off
                      </p>
                      <ul className="mt-2.5 grid flex-1 gap-1.5">
                        {tier.cons.map((con) => (
                          <li key={con} className="flex gap-2 text-xs leading-relaxed text-cocoa/60">
                            <span
                              className="mt-1.5 size-1 shrink-0 rounded-full bg-red-600/50"
                              aria-hidden="true"
                            />
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Government scheme */}
          <section className="py-14 sm:py-16">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="relative overflow-hidden clay-plum rounded-4xl p-8 text-white shadow-pop-lg sm:p-10">
                  <div className="pointer-events-none absolute inset-0 bg-lattice-warm opacity-40" />
                  <div className="relative grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
                    <div>
                      <p className="text-xs font-bold tracking-[0.28em] text-sun uppercase">
                        The cheaper route
                      </p>
                      <h3 className="mt-3 font-serif text-2xl leading-tight sm:text-3xl">
                        {GOVT_SCHEME.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-white/75">
                        {GOVT_SCHEME.body}
                      </p>
                      <p className="mt-5 rounded-2xl border border-ember/35 bg-ember/12 px-4 py-3 text-xs leading-relaxed text-white/80">
                        {GOVT_SCHEME.costNote}
                      </p>
                    </div>
                    <ul className="grid content-start gap-3">
                      {GOVT_SCHEME.points.map((point) => (
                        <li key={point} className="flex gap-3 text-sm leading-relaxed text-white/80">
                          <Check
                            className="mt-0.5 size-4 shrink-0 text-sun"
                            strokeWidth={3}
                            aria-hidden="true"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* Verification */}
          <section className="py-4 sm:py-6">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <p className="text-xs font-bold tracking-[0.28em] text-ember-deep uppercase">
                  Do this before you pay anyone
                </p>
                <h3 className="mt-3 font-serif text-3xl leading-tight text-cocoa sm:text-4xl">
                  Six checks that take ten minutes
                </h3>
                <p className="mt-4 text-base leading-relaxed text-cocoa/70">
                  Most people lose money to Hajj and Umrah fraud in the first week of
                  deciding, not in the Haram. Ten minutes of checking is cheaper than
                  any package.
                </p>
              </div>

              <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {VERIFY_CHECKS.map((check, i) => {
                  const Icon = check.icon;
                  return (
                    <Reveal key={check.title} delay={i * 0.06} className="h-full">
                      <div className="flex h-full gap-4 clay rounded-2xl border border-sun/40 p-5 shadow-pop">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-tide/12 text-tide-deep">
                          <Icon className="size-4.5" aria-hidden="true" />
                        </span>
                        <div>
                          <h4 className="text-sm font-bold text-cocoa">{check.title}</h4>
                          <p className="mt-1.5 text-sm leading-relaxed text-cocoa/70">
                            {check.body}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Agencies */}
          <section className="py-14 sm:py-16">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <p className="text-xs font-bold tracking-[0.28em] text-ember-deep uppercase">
                  {isHajj ? "Hajj operators" : "Umrah operators"}
                </p>
                <h3 className="mt-3 font-serif text-3xl leading-tight text-cocoa sm:text-4xl">
                  {AGENCIES.length} licensed agencies
                </h3>
              </div>

              <div className="mt-9 grid gap-5 lg:grid-cols-2">
                {AGENCIES.map((agency) => (
                  <AgencyCard key={agency.id} agency={agency} isHajj={isHajj} />
                ))}
              </div>

              <p className="mt-8 flex items-start gap-3 rounded-2xl border border-ember/35 bg-ember/10 p-5 text-xs leading-relaxed text-cocoa/70">
                <TriangleAlert className="mt-0.5 size-4 shrink-0 text-ember-deep" aria-hidden="true" />
                {AGENCY_NOTE}
              </p>
            </div>
          </section>

          {/* CTA */}
          <section className="pb-16">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="relative overflow-hidden clay-plum rounded-4xl px-6 py-10 text-center shadow-pop-lg sm:px-10">
                  <div className="pointer-events-none absolute inset-0 bg-lattice-warm opacity-40" />
                  <ShieldCheck className="relative mx-auto size-7 text-sun" aria-hidden="true" />
                  <p className="relative mt-4 font-serif text-2xl text-white sm:text-3xl">
                    Booked? Now prepare properly.
                  </p>
                  <p className="relative mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                    {isHajj
                      ? "Six weeks out, start using the guide. It lines up month by month with what you still need to do."
                      : "Two weeks out, start using the guide and the checklist. Everything you need is on one site."}
                  </p>
                  <div className="relative mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Button
                      asChild
                      size="lg"
                      className="h-13 rounded-full bg-gradient-to-b from-[#ffe08a] to-sun px-7 text-base font-extrabold text-cocoa shadow-[0_5px_0_#e2a413] transition-transform hover:-translate-y-0.5"
                    >
                      <Link href="/guide">
                        Open the guide
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="h-12 rounded-full border-white/30 bg-white/5 px-7 text-base text-white hover:border-white/60 hover:bg-white/10"
                    >
                      <Link href="/checklist">Packing checklist</Link>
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

export function AgenciesView() {
  return (
    <JourneyProvider>
      <AgenciesBody />
    </JourneyProvider>
  );
}