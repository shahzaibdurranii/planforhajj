import { Quote } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Urdu } from "@/components/ui/urdu";
import type { Virtue } from "@/data/content";

export function VirtueCard({ virtue, delay = 0 }: { virtue: Virtue; delay?: number }) {
  const Icon = virtue.icon;

  return (
    <Reveal delay={delay}>
      <Card className="group relative h-full overflow-hidden rounded-2xl border border-border/80 bg-ivory/70 p-0 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:bg-white hover:shadow-luxe">
        <CardContent className="flex h-full flex-col p-6">
          <div className="flex items-center justify-between">
            <span className="grid size-11 place-items-center rounded-xl border border-forest/15 bg-forest/5 text-forest transition-colors group-hover:border-gold/40 group-hover:bg-gold/10 group-hover:text-gold">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span className="font-serif text-3xl text-forest/10">{virtue.index}</span>
          </div>

          <h3 className="mt-5 font-serif text-xl text-night">{virtue.title}</h3>

          <figure className="mt-4 rounded-xl border-l-2 border-gold bg-gold/[0.06] px-4 py-3">
            <Quote className="size-4 text-gold/70" aria-hidden="true" />
            <blockquote className="mt-1.5 text-sm leading-relaxed text-ink/85 italic">
              {virtue.hadith}
            </blockquote>
            <Urdu className="mt-3 text-sm text-ink/80">{virtue.urdu}</Urdu>
            <figcaption className="mt-2 text-[0.68rem] font-semibold tracking-[0.18em] text-gold-deep uppercase">
              {virtue.source}
            </figcaption>
          </figure>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{virtue.body}</p>
        </CardContent>
      </Card>
    </Reveal>
  );
}
