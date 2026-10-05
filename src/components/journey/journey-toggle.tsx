"use client";

import {
  createContext,
  useContext,
  useId,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { motion } from "framer-motion";
import { Footprints, Sparkles, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type Journey = "hajj" | "umrah";

export interface JourneyMeta {
  id: Journey;
  label: string;
  hint: string;
  duration: string;
  icon: LucideIcon;
}

export const JOURNEYS: Record<Journey, JourneyMeta> = {
  hajj: {
    id: "hajj",
    label: "Hajj",
    hint: "The annual pilgrimage — 5 to 6 days in Mina, Arafah and Muzdalifah.",
    duration: "5–6 days",
    icon: Footprints,
  },
  umrah: {
    id: "umrah",
    label: "Umrah",
    hint: "The lesser pilgrimage — a short, year-round journey you can repeat.",
    duration: "2–3 hours",
    icon: Sparkles,
  },
};

const ORDER: Journey[] = ["hajj", "umrah"];

interface JourneyState {
  journey: Journey;
  meta: JourneyMeta;
  isHajj: boolean;
  setJourney: (journey: Journey) => void;
}

const JourneyContext = createContext<JourneyState | null>(null);

/**
 * Wraps a page (not the whole site) so the Hajj / Umrah choice stays local to
 * that page and resets on navigation.
 */
export function JourneyProvider({ children }: { children: ReactNode }) {
  const [journey, setJourney] = useState<Journey>("hajj");

  const value = useMemo<JourneyState>(
    () => ({
      journey,
      meta: JOURNEYS[journey],
      isHajj: journey === "hajj",
      setJourney,
    }),
    [journey],
  );

  return <JourneyContext.Provider value={value}>{children}</JourneyContext.Provider>;
}

export function useJourney() {
  const context = useContext(JourneyContext);
  if (!context) {
    throw new Error("useJourney must be used within a <JourneyProvider>");
  }
  return context;
}

/** Picks the branch of a `{ hajj, umrah }` record for the selected journey. */
export function useJourneyData<T>(data: Record<Journey, T>): T {
  const { journey } = useJourney();
  return data[journey];
}

interface JourneyToggleProps {
  className?: string;
  size?: "sm" | "lg";
}

export function JourneyToggle({ className, size = "lg" }: JourneyToggleProps) {
  const { journey, setJourney } = useJourney();
  const layoutId = useId();
  const large = size === "lg";

  return (
    <div
      role="radiogroup"
      aria-label="Choose Hajj or Umrah"
      className={cn(
        "inline-flex w-full rounded-full border border-sun/40 bg-white p-1.5 shadow-pop sm:w-auto",
        className,
      )}
    >
      {ORDER.map((id) => {
        const option = JOURNEYS[id];
        const Icon = option.icon;
        const selected = id === journey;

        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => setJourney(id)}
            className={cn(
              "group relative flex flex-1 items-center justify-center gap-2 rounded-full font-extrabold whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-sun/60 sm:flex-none",
              large ? "px-6 py-3 text-sm" : "px-3.5 py-1.5 text-xs",
              selected ? "text-cocoa" : "text-cocoa/60 hover:text-cocoa",
            )}
          >
            {selected ? (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-full bg-gradient-to-b from-[#ffe08a] to-sun shadow-[0_4px_0_#e2a413]"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : null}
            <Icon
              className={cn(
                "relative shrink-0 transition-colors",
                large ? "size-4.5" : "size-3.5",
                selected ? "text-ember-deep" : "text-tide-deep",
              )}
              aria-hidden="true"
            />
            <span className="relative">{option.label}</span>
            <span
              className={cn(
                "relative rounded-full px-2 py-0.5 text-[0.62rem] font-bold",
                selected ? "bg-ember/20 text-ember-deep" : "bg-tide/12 text-tide-deep",
              )}
            >
              {option.duration}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Full-width switcher bar: eyebrow, toggle, and the one-line summary that
 * changes with the selection.
 */
export function JourneySwitch({ className }: { className?: string }) {
  const { meta, isHajj } = useJourney();
  const Icon = meta.icon;

  return (
    <div
      className={cn(
        "clay relative overflow-hidden rounded-4xl border border-sun/40 p-5 sm:p-6",
        className,
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-1.5 transition-colors duration-500",
          isHajj ? "bg-gradient-to-r from-sun via-ember to-sun" : "bg-gradient-to-r from-tide via-tide-deep to-tide",
        )}
        aria-hidden="true"
      />
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between sm:gap-6">
        <div className="text-center sm:text-left">
          <p className="text-xs font-extrabold tracking-[0.24em] text-ember-deep uppercase">
            I am going for
          </p>
          <p className="mt-1.5 flex items-center justify-center gap-2 font-serif text-xl text-cocoa sm:justify-start">
            <Icon className="size-4.5 text-ember-deep" aria-hidden="true" />
            {meta.label}
          </p>
        </div>
        <JourneyToggle />
      </div>
      <AnimateSwapText text={meta.hint} />
    </div>
  );
}

function AnimateSwapText({ text }: { text: string }) {
  return (
    <motion.p
      key={text}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mt-4 border-t border-sun/30 pt-4 text-center text-sm leading-relaxed text-cocoa/70 sm:text-left"
    >
      {text}
    </motion.p>
  );
}