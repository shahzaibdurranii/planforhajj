"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Coins, Sparkles, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Reveal } from "@/components/motion/reveal";
import { DEFAULT_TARGET, computePlan, describeMonths } from "@/lib/hajj-calc";
import { formatNumber } from "@/lib/format";

const TARGET_MIN = 100_000;
const TARGET_MAX = 5_000_000;
const TARGET_STEP = 50_000;
const YEARS_MIN = 1;
const YEARS_MAX = 5;

export function Calculator() {
  const [target, setTarget] = useState(DEFAULT_TARGET);
  const [targetDraft, setTargetDraft] = useState(formatNumber(DEFAULT_TARGET));
  const [years, setYears] = useState(3);

  const months = years * 12;
  const plan = computePlan(target, months);

  const syncTarget = (value: number) => {
    const clamped = Math.min(TARGET_MAX, Math.max(TARGET_MIN, value || TARGET_MIN));
    setTarget(clamped);
    setTargetDraft(formatNumber(clamped));
  };

  return (
    <section id="calculator" className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-night" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-pattern-lattice opacity-[0.18]" />
      <div className="pointer-events-none absolute -top-32 right-0 -z-10 size-[30rem] rounded-full bg-forest/40 blur-3xl" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mt-2 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal delay={0.05} className="min-w-0">
            <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl text-white sm:text-2xl">Your plan</h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[0.7rem] font-semibold tracking-[0.14em] text-gold-light uppercase">
                  <Sparkles className="size-3" aria-hidden="true" />
                  Fully customizable
                </span>
              </div>

              <div className="mt-8">
                <Label
                  htmlFor="target-amount"
                  className="text-xs font-semibold tracking-[0.18em] text-white/75 uppercase"
                >
                  Target Hajj Amount (PKR)
                </Label>
                <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 focus-within:border-gold/60 focus-within:ring-3 focus-within:ring-gold/25">
                  <span className="text-sm font-semibold text-white/70">PKR</span>
                  <Input
                    id="target-amount"
                    inputMode="numeric"
                    value={targetDraft}
                    aria-label="Target Hajj amount in rupees"
                    onChange={(e) => {
                      const digits = e.target.value.replace(/[^\d]/g, "").slice(0, 7);
                      const numeric = digits ? Number.parseInt(digits, 10) : 0;
                      setTargetDraft(digits ? formatNumber(numeric) : "");
                      setTarget(Math.min(TARGET_MAX, numeric));
                    }}
                    onBlur={() => syncTarget(target)}
                    className="h-11 border-0 bg-transparent px-0 text-lg font-semibold text-white shadow-none outline-none focus-visible:ring-0"
                  />
                </div>
                <Slider
                  className="mt-4"
                  aria-label="Target amount slider"
                  min={TARGET_MIN}
                  max={TARGET_MAX}
                  step={TARGET_STEP}
                  value={[Math.min(TARGET_MAX, Math.max(TARGET_MIN, target))]}
                  onValueChange={(v) => syncTarget(v[0] ?? TARGET_MIN)}
                />
                <div className="mt-2 flex justify-between text-[0.68rem] text-white/65">
                  <span>PKR {formatNumber(TARGET_MIN)}</span>
                  <span>PKR {formatNumber(TARGET_MAX)}</span>
                </div>
              </div>

              <fieldset className="mt-8">
                <legend className="text-xs font-semibold tracking-[0.18em] text-white/75 uppercase">
                  Duration
                </legend>
                <div className="mt-3 rounded-xl border border-white/12 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">
                      {years} {years === 1 ? "Year" : "Years"}
                    </span>
                    <span className="text-xs text-white/70">{describeMonths(months)}</span>
                  </div>
                  <Slider
                    className="mt-4"
                    aria-label="Savings duration in years"
                    min={YEARS_MIN}
                    max={YEARS_MAX}
                    step={1}
                    value={[years]}
                    onValueChange={(v) => setYears(v[0] ?? YEARS_MIN)}
                  />
                  <div className="mt-2 flex justify-between text-[0.68rem] text-white/65">
                    <span>1 Year — intense & focused</span>
                    <span>5 Years — effortless & steady</span>
                  </div>
                </div>
              </fieldset>

              <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-white/70">
                <Timer className="mt-0.5 size-3.5 shrink-0 text-gold-light" aria-hidden="true" />
                {formatNumber(plan.days)} days · {describeMonths(plan.months)} · recalculated live
                as you adjust.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="min-w-0">
            <div className="flex h-full flex-col rounded-3xl border border-gold/25 bg-gradient-to-br from-forest via-forest to-night p-6 shadow-luxe-lg sm:p-8">
              <p className="text-xs font-semibold tracking-[0.24em] text-gold-light uppercase">
                Your savings cadence
              </p>
              <p className="mt-3 font-serif text-lg leading-relaxed text-white/85">
                Save{" "}
                <span className="text-white">PKR {formatNumber(plan.target)}</span> in{" "}
                {describeMonths(plan.months)} and you will be standing at the Kaaba on schedule.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-5">
                  <div className="flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.2em] text-white/75 uppercase">
                    <Coins className="size-3.5 text-gold-light" aria-hidden="true" />
                    Daily savings
                  </div>
                  <motion.p
                    key={`daily-${plan.daily}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="mt-3 font-serif text-3xl text-white sm:text-4xl"
                  >
                    {formatNumber(plan.daily)}
                  </motion.p>
                  <p className="mt-1 text-xs text-white/70">PKR per day</p>
                </div>

                <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-5">
                  <div className="flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.2em] text-white/75 uppercase">
                    <CalendarDays className="size-3.5 text-gold-light" aria-hidden="true" />
                    Monthly savings
                  </div>
                  <motion.p
                    key={`monthly-${plan.monthly}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="mt-3 font-serif text-3xl text-white sm:text-4xl"
                  >
                    {formatNumber(plan.monthly)}
                  </motion.p>
                  <p className="mt-1 text-xs text-white/70">PKR per month</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm text-white/70">
                <span>
                  Weekly: <span className="font-semibold text-white">PKR {formatNumber(plan.weekly)}</span>
                </span>
                <span>
                  Days remaining in plan: <span className="font-semibold text-white">{formatNumber(plan.days)}</span>
                </span>
              </div>

              <div className="mt-auto pt-6">
                <Button
                  asChild
                  size="lg"
                  className="group h-12 w-full rounded-full bg-gold px-5 text-base font-semibold whitespace-normal text-night hover:bg-gold-light"
                >
                  <a href="/shop">
                    Start Saving With This Plan
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </Button>
                <p className="mt-3 text-center text-[0.7rem] text-white/70">
                  Nothing is stored or managed by us — you keep every rupee yourself.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
