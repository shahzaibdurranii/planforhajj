import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Compass,
  Lock,
  Luggage,
  MoonStar,
  ScrollText,
  Sparkles,
  Star,
  Store,
  Target,
  type LucideIcon,
} from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { Trust } from "@/components/sections/trust";
import { VirtueCard } from "@/components/sections/virtue-card";
import { VerseBanner } from "@/components/sections/verse-banner";
import { ProductCard } from "@/components/shop/product-card";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { VIRTUES } from "@/data/content";
import { PRODUCTS } from "@/data/products";

const QUICK_ACTIONS: {
  href: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  icon: LucideIcon;
}[] = [
  {
    href: "/guide",
    title: "The Complete Guide",
    body: "Every pillar, all six days, sunnats & duas",
    image: "/images/kaaba-hajj.jpg",
    alt: "Pilgrims circling the Kaaba during Hajj",
    icon: ScrollText,
  },
  {
    href: "/story",
    title: "The Story of Hajj",
    body: "How a valley became the axis of worship",
    image: "/images/kaaba-close.jpg",
    alt: "The Kaaba seen up close",
    icon: Compass,
  },
  {
    href: "/checklist",
    title: "Packing Checklist",
    body: "Everything you must carry, tickable",
    image: "/images/hajj-flight.jpg",
    alt: "Passengers travelling to Saudi Arabia for Hajj",
    icon: Luggage,
  },
  {
    href: "/agencies",
    title: "Agencies & Packages",
    body: "Compare packages before you pay anyone",
    image: "/images/masjid-al-haram-night.jpg",
    alt: "Masjid al-Haram lit up at night",
    icon: Store,
  },
];

const PREPARE: { href: string; title: string; body: string; icon: LucideIcon }[] = [
  {
    href: "/tips",
    title: "Tips & Do's and Don'ts",
    body: "Twenty-five habits that decide how the days go — practical and spiritual.",
    icon: Sparkles,
  },
  {
    href: "/calculator",
    title: "Plan Your Savings",
    body: "Set a target and get the exact daily, weekly and monthly number.",
    icon: Calculator,
  },
  {
    href: "/fazail",
    title: "Fazail of Hajj & Umrah",
    body: "The hadith and Qur'an behind every saved rupee, with Urdu.",
    icon: Star,
  },
];

const STEPS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Store,
    title: "1. Pick your box",
    body: "Choose a savings box or bundle from the shop and order it in under a minute — cash on delivery or online payment.",
  },
  {
    icon: Target,
    title: "2. Set your target",
    body: "Use the calculator to see exactly how much to save every day, week, and month.",
  },
  {
    icon: Lock,
    title: "3. Save & mark daily",
    body: "Put money in, mark the grid each day, and lock it with the key until your Hajj is fully funded.",
  },
];

function SectionHeader({
  eyebrow,
  title,
  href,
  linkLabel,
}: {
  eyebrow: string;
  title: React.ReactNode;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <Reveal y={14}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.28em] text-gold-deep uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-2xl leading-tight text-night sm:text-3xl lg:text-[2.1rem]">
            {title}
          </h2>
        </div>
        {href ? (
          <Link
            href={href}
            className="group inline-flex items-center gap-1.5 rounded-full border border-forest/25 px-4 py-2 text-sm font-semibold text-forest transition-colors hover:border-forest/60 hover:bg-forest/5"
          >
            {linkLabel}
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        ) : null}
      </div>
    </Reveal>
  );
}

export default function Home() {
  const featured = PRODUCTS.slice(0, 3);

  return (
    <>
      <Hero />

      {/* Quick actions */}
      <section className="relative py-14 sm:py-16">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-white" />
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Start here"
            title={
              <>
                Everything you need before you go,{" "}
                <span className="text-gradient-gold-ink italic">in one place</span>
              </>
            }
            href="/guide"
            linkLabel="Open the full guide"
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_ACTIONS.map((action, i) => {
              const Icon = action.icon;
              return (
                <Reveal key={action.href} delay={i * 0.07}>
                  <Link
                    href={action.href}
                    className="group relative block h-full overflow-hidden rounded-2xl border border-border shadow-luxe transition-all duration-300 hover:-translate-y-1 hover:border-gold/40"
                  >
                    <div className="relative aspect-[16/11] overflow-hidden">
                      <Image
                        src={action.image}
                        alt={action.alt}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/35 to-transparent"
                        aria-hidden="true"
                      />
                      <span className="absolute top-3 left-3 grid size-9 place-items-center rounded-full border border-gold/40 bg-night/70 text-gold-light backdrop-blur-sm">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div className="absolute inset-x-0 bottom-0 p-4">
                        <p className="font-serif text-lg text-white">{action.title}</p>
                        <p className="mt-0.5 text-xs text-white/75">{action.body}</p>
                      </div>
                    </div>
                    <span className="flex items-center justify-between bg-white px-4 py-3 text-sm font-semibold text-forest">
                      Open
                      <ArrowRight
                        className="size-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative py-14 sm:py-16">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-ivory/70" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-pattern-lattice-light opacity-40" />
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="How it works"
            title={
              <>
                So simple, <span className="text-gradient-gold-ink italic">a child can do it</span>
              </>
            }
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-border bg-white p-6 shadow-luxe">
                    <span className="grid size-12 place-items-center rounded-2xl bg-forest text-gold-light">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-serif text-lg text-night">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="relative py-14 sm:py-16">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-white" />
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Best sellers"
            title={
              <>
                Tools that make saving{" "}
                <span className="text-gradient-gold-ink italic">visible</span>
              </>
            }
            href="/shop"
            linkLabel="View all products"
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Virtues preview */}
      <section className="relative py-14 sm:py-16">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-ivory/70" />
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Fazail & Virtues of Hajj"
            title={
              <>
                The intention behind{" "}
                <span className="text-gradient-gold-ink italic">every saved rupee</span>
              </>
            }
            href="/fazail"
            linkLabel="Read all Fazail"
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {VIRTUES.slice(0, 2).map((virtue, i) => (
              <VirtueCard key={virtue.index} virtue={virtue} delay={i * 0.08} />
            ))}
          </div>
          <VerseBanner className="mt-10" />
        </div>
      </section>

      {/* Prepare */}
      <section className="relative py-14 sm:py-16">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-ivory/70" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-pattern-lattice-light opacity-40" />
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Prepare"
            title={
              <>
                Habits, virtues and a{" "}
                <span className="text-gradient-gold-ink italic">funded plan</span>
              </>
            }
            href="/framework"
            linkLabel="See the savings framework"
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {PREPARE.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.href} delay={i * 0.08} className="h-full">
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-luxe transition-all duration-300 hover:-translate-y-1 hover:border-gold/40"
                  >
                    <span className="grid size-12 place-items-center rounded-2xl bg-forest text-gold-light">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-serif text-lg text-night">{item.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                      Open
                      <ArrowRight
                        className="size-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="relative py-14 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-gold/25 bg-gradient-to-br from-forest via-forest to-night px-6 py-10 text-center shadow-luxe-lg sm:px-10">
              <div className="pointer-events-none absolute inset-0 bg-pattern-lattice opacity-25" />
              <MoonStar className="relative mx-auto size-8 text-gold-light" aria-hidden="true" />
              <p className="relative mt-4 font-serif text-2xl text-white sm:text-3xl">
                Ready to fund your Hajj?
              </p>
              <p className="relative mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                Start with the box, set your target on the calculator, and place your first
                deposit today. Free shipping, cash on delivery.
              </p>
              <div className="relative mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-gold px-7 text-base font-semibold text-night hover:bg-gold-light"
                >
                  <Link href="/shop">
                    Shop Now
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-full border-white/30 bg-white/5 px-7 text-base text-white hover:border-white/60 hover:bg-white/10"
                >
                  <Link href="/guide">Read the Hajj Guide</Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Trust />
    </>
  );
}
