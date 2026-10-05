import { Info, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

export function Trust() {
  return (
    <section className="relative py-12 sm:py-14">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-forest/20 bg-forest px-6 py-8 sm:px-10 sm:py-10">
            <div className="pointer-events-none absolute inset-0 bg-pattern-lattice opacity-20" />
            <div className="relative grid gap-6 lg:grid-cols-[auto_1fr] lg:items-start lg:gap-10">
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold/40 bg-white/10 text-gold-light">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </span>
                <p className="text-xs font-semibold tracking-[0.24em] text-gold-light uppercase">
                  Trust, safety &amp; disclaimer
                </p>
              </div>

              <div>
                <p className="text-base leading-relaxed text-white/85 sm:text-lg">
                  This website sells physical savings tracking boxes and educational guides to help
                  you build financial discipline.{" "}
                  <span className="font-medium text-white">
                    We do not store, hold, or manage financial deposits.
                  </span>
                </p>
                <div className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-white/70">
                  <Info className="mt-0.5 size-4 shrink-0 text-gold-light" aria-hidden="true" />
                  <p>
                    All savings stay with you, in your own possession or bank account. Prices are in
                    Pakistani Rupees (PKR). Hadith references are cited from established sources;
                    please consult your local scholar for personal guidance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
