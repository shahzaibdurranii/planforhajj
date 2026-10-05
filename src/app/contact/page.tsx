import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = {
  title: "Contact & Orders — WhatsApp, Phone or Email",
  description:
    "Order or ask about NIYYAH savings boxes via WhatsApp, phone, or email. Mon–Sat 10:00–20:00. Shipping nationwide from Lahore, Pakistan.",
};

const CHANNELS = [
  {
    icon: MessageCircle,
    label: "WhatsApp orders",
    value: "+92 300 123 4567",
    href: "https://wa.me/923001234567",
    note: "Fastest — usually replies in minutes",
  },
  {
    icon: Phone,
    label: "Call us",
    value: "+92 300 123 4567",
    href: "tel:+923001234567",
    note: "Mon–Sat, 10:00 – 20:00",
  },
  {
    icon: Mail,
    label: "Email",
    value: "orders@niyyah.pk",
    href: "mailto:orders@niyyah.pk",
    note: "For bulk & wholesale enquiries",
  },
  {
    icon: MapPin,
    label: "Shipping from",
    value: "Lahore, Pakistan",
    href: undefined,
    note: "Free delivery nationwide",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & Orders"
        title={
          <>
            We are one message{" "}
            <span className="text-gradient-gold italic">away</span>
          </>
        }
        intro="Order a box, ask a question, or track an existing order — WhatsApp is fastest, but call or email also work."
        image="/images/haram-night.jpg"
        alt="Masjid al-Haram at night"
        current="Contact"
      />

      <section className="relative py-14 sm:py-16">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-white" />

        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:px-8">
          <div>
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.28em] text-gold-deep uppercase">
                Reach us directly
              </p>
              <h2 className="mt-3 font-serif text-2xl text-night sm:text-3xl">
                Choose whatever is easiest for you
              </h2>
            </Reveal>

            <div className="mt-6 grid gap-4">
              {CHANNELS.map((channel, i) => {
                const Icon = channel.icon;
                const inner = (
                  <>
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-forest/8 text-forest">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold tracking-[0.16em] text-gold-deep uppercase">
                        {channel.label}
                      </span>
                      <span className="mt-1 block truncate font-serif text-lg text-night">
                        {channel.value}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {channel.note}
                      </span>
                    </span>
                  </>
                );
                return (
                  <Reveal key={channel.label} delay={i * 0.06}>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        target={channel.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer noopener"
                        className="flex items-center gap-4 rounded-2xl border border-border bg-ivory/70 p-4 transition-all hover:-translate-y-0.5 hover:border-gold/40 hover:bg-white hover:shadow-luxe"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-2xl border border-border bg-ivory/70 p-4">
                        {inner}
                      </div>
                    )}
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.1} className="mt-6">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border">
                <Image
                  src="/images/islamic-tiles.jpg"
                  alt="Islamic geometric tile pattern"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-night/85 to-transparent p-5">
                  <p className="flex items-center gap-2 text-sm font-medium text-white">
                    <Clock className="size-4 text-gold-light" aria-hidden="true" />
                    Order hours: Mon–Sat 10:00–20:00 · Sun 12:00–18:00
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
