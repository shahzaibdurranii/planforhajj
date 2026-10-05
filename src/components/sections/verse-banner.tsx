import { Reveal } from "@/components/motion/reveal";
import { Urdu } from "@/components/ui/urdu";
import { VERSES, type Verse } from "@/data/content";

export function VerseBanner({
  verse = VERSES.tawaf,
  className = "",
}: {
  verse?: Verse;
  className?: string;
}) {
  return (
    <Reveal className={className}>
      <figure className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-forest/15 bg-forest px-6 py-8 text-center sm:px-10 sm:py-10">
        <div className="pointer-events-none absolute inset-0 bg-pattern-lattice opacity-25" />

        <p
          dir="rtl"
          lang="ar"
          className="relative font-serif text-xl leading-[2] text-gold-light sm:text-2xl sm:leading-[2.1]"
        >
          {verse.arabic}
        </p>

        <blockquote className="relative mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/85 italic sm:text-base">
          {verse.translation}
        </blockquote>

        <Urdu className="relative mx-auto mt-4 max-w-2xl text-sm text-white sm:text-base">
          {verse.urdu}
        </Urdu>

        <figcaption className="relative mt-5 text-xs font-semibold tracking-[0.24em] text-gold uppercase">
          {verse.source}
        </figcaption>
      </figure>
    </Reveal>
  );
}
