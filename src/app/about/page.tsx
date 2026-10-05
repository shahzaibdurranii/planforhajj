import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartHandshake, PackageCheck, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { VerseBanner } from "@/components/sections/verse-banner";
import { Trust } from "@/components/sections/trust";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About NIYYAH — Why We Make Hajj Savings Tools",
  description:
    "NIYYAH builds physical Hajj savings boxes, dua booklets, and family kits from Lahore, Pakistan — tools that turn intention into a funded, dated plan.",
};

const VALUES: { icon: typeof ShieldCheck; title: string; body: string }[] = [
  {
    icon: PackageCheck,
    title: "Tools, never deposits",
    body: "We sell physical trackers and educational resources only. Your money never leaves your hands — we hold no accounts, no wallets, no investments.",
  },
  {
    icon: HeartHandshake,
    title: "Built with the family in mind",
    body: "From a single box to a four-member family kit, every product is designed so parents and children can save together and stay motivated.",
  },
  {
    icon: ShieldCheck,
    title: "Honest, simple shopping",
    body: "Clear prices in PKR, free nationwide shipping, cash on delivery, and every order confirmed by a real person on WhatsApp.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About NIYYAH"
        title={
          <>
            From a sincere Niyyah to{" "}
            <span className="text-gradient-gold">a funded, dated plan</span>
          </>
        }
        intro="We build small, beautiful tools that help Muslim families in Pakistan save for Hajj — one day, one rupee, one marked square at a time."
        image="/images/hajj-flight.jpg"
        alt="Pilgrims greeting each other on a plane bound for Hajj"
        current="About"
      />

      {/* Story */}
      <section className="relative py-14 sm:py-16">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-white" />
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border shadow-luxe">
              <Image
                src="/images/kaaba-close.jpg"
                alt="The Kaaba at Masjid al-Haram"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <p className="text-xs font-semibold tracking-[0.28em] text-gold-deep uppercase">
                Our story
              </p>
              <h2 className="mt-3 font-serif text-2xl leading-snug text-night sm:text-3xl">
                Hajj is a duty for those who can afford it — so we made affording it{" "}
                <span className="text-gradient-gold-ink italic">visible</span>
              </h2>
              <div className="mt-5 grid gap-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  NIYYAH started with a simple observation: most families intend to save for Hajj,
                  but intentions fade without a system. Banks feel distant, apps feel abstract, and
                  a jar in the cupboard gets opened for emergencies.
                </p>
                <p>
                  So we built something different — a lockable box with a printed tracker grid, a
                  dua booklet for the journey, and a calculator that turns PKR 1,300,000 into a
                  number you can actually hit. Everything ships from Lahore, free across Pakistan,
                  with cash on delivery.
                </p>
                <p className="font-medium text-ink">
                  We never touch your savings. You keep every rupee — we just make the progress
                  impossible to ignore.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-forest px-6 text-white hover:bg-forest-light"
                >
                  <Link href="/shop">
                    Shop the boxes
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-full border-forest/25 px-6 text-forest hover:bg-white"
                >
                  <Link href="/calculator">Plan your target</Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-14 sm:py-16">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-ivory/70" />
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal y={14}>
            <p className="text-center text-xs font-semibold tracking-[0.28em] text-gold-deep uppercase">
              What we promise
            </p>
            <h2 className="mt-3 text-center font-serif text-2xl text-night sm:text-3xl">
              Three promises we never break
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {VALUES.map((value, i) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-border bg-white p-6 shadow-luxe">
                    <span className="grid size-11 place-items-center rounded-xl bg-forest/8 text-forest">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-serif text-lg text-night">{value.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {value.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <Reveal delay={0.05}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border">
                <Image
                  src="/images/tasbih.jpg"
                  alt="Prayer beads on a wooden table"
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border">
                <Image
                  src="/images/kaaba-hajj.jpg"
                  alt="Pilgrims around the Kaaba during Hajj"
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <VerseBanner className="mt-10" />
        </div>
      </section>

      <Trust />
    </>
  );
}
