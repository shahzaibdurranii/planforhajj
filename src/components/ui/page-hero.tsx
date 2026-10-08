import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  image: string;
  alt: string;
  current: string;
}

export function PageHero({ eyebrow, title, intro, image, alt, current }: PageHeroProps) {
  return (
<section className="relative overflow-hidden bg-plum pt-8 pb-14 sm:pt-10 sm:pb-16">
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        quality={76}
        className="object-cover object-center"
      />
      {/* warm plum → terracotta wash, matching the palette */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-plum/95 via-[#4a2f63]/88 to-[#8a3f2c]/70"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-stars-warm opacity-35" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal y={12}>
          <nav aria-label="Breadcrumb" className="-my-2 flex items-center gap-1.5 text-xs text-white/70">
            <Link
              href="/"
              className="inline-flex min-h-9 items-center gap-1.5 px-1 py-2 transition-colors hover:text-sun"
            >
              <Home className="size-3.5" aria-hidden="true" />
              Home
            </Link>
            <ChevronRight className="size-3" aria-hidden="true" />
            <span className="font-bold text-sun" aria-current="page">
              {current}
            </span>
          </nav>
        </Reveal>

        <Reveal delay={0.06} y={18}>
          <p className="mt-5 text-xs font-extrabold tracking-[0.26em] text-sun uppercase">
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.12} y={22}>
          <h1 className="mt-3 max-w-3xl font-serif text-3xl leading-[1.1] font-bold text-white sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h1>
        </Reveal>
        {intro ? (
          <Reveal delay={0.18} y={18}>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed font-medium text-white/75 sm:text-base">
              {intro}
            </p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
