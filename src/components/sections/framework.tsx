"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { FRAMEWORK_TABS } from "@/data/content";

export function Framework() {
  const [activeId, setActiveId] = useState(FRAMEWORK_TABS[0].id);
  const active =
    FRAMEWORK_TABS.find((tab) => tab.id === activeId) ?? FRAMEWORK_TABS[0];
  const activeIndex = FRAMEWORK_TABS.indexOf(active);

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const order = FRAMEWORK_TABS.map((tab) => tab.id);
    const current = order.indexOf(activeId);
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      setActiveId(order[(current + 1) % order.length]);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      setActiveId(order[(current - 1 + order.length) % order.length]);
    }
  };

  return (
    <section id="framework" className="relative py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-ivory" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-pattern-lattice-light opacity-40" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal delay={0.1} className="mt-2">
          <div
            role="tablist"
            aria-label="Hajj savings framework"
            className="mx-auto flex w-full flex-col gap-2 rounded-3xl border border-border bg-white p-2 shadow-luxe sm:w-fit sm:flex-row sm:rounded-full"
          >
            {FRAMEWORK_TABS.map((tab) => {
              const Icon = tab.icon;
              const selected = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(tab.id)}
                  onKeyDown={onKeyDown}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition-all duration-300 outline-none focus-visible:ring-3 focus-visible:ring-gold/40 sm:flex-none sm:rounded-full ${
                    selected
                      ? "bg-forest text-white shadow-[0_10px_24px_-14px_rgba(6,78,59,0.9)]"
                      : "text-ink/60 hover:bg-ivory hover:text-forest"
                  }`}
                >
                  <Icon
                    className={`size-4 ${selected ? "text-gold-light" : "text-gold"}`}
                    aria-hidden="true"
                  />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              role="tabpanel"
              id={`panel-${active.id}`}
              aria-labelledby={`tab-${active.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-6 rounded-3xl border border-border bg-white p-6 shadow-luxe sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10"
            >
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-forest/5 px-3 py-1 text-[0.68rem] font-semibold tracking-[0.18em] text-forest uppercase">
                  Track {activeIndex + 1} of {FRAMEWORK_TABS.length}
                </span>
                <h3 className="mt-4 font-serif text-2xl leading-snug text-night">
                  {active.heading}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {active.intro}
                </p>
                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-gold/30 bg-gold/[0.07] p-4">
                  <Lightbulb className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-ink/80">{active.tip}</p>
                </div>
              </div>

              <ol className="grid gap-4">
                {active.steps.map((step, i) => (
                  <li
                    key={step.title}
                    className="group flex gap-4 rounded-2xl border border-transparent bg-ivory/70 p-4 transition-all duration-300 hover:border-forest/15 hover:bg-white hover:shadow-luxe"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-forest text-xs font-bold text-white transition-colors group-hover:bg-gold group-hover:text-night">
                      {i + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-night">{step.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
