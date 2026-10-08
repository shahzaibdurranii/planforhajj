import Link from "next/link";
import { Mail, MapPin, MoonStar, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "YouTube", href: "https://youtube.com" },
];

export const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Savings Calculator", href: "/calculator" },
  { label: "Fazail of Hajj", href: "/fazail" },
  { label: "Savings Framework", href: "/framework" },
  { label: "FAQ", href: "/faq" },
  { label: "About NIYYAH", href: "/about" },
  { label: "Contact & Orders", href: "/contact" },
];

export const FOOTER_JOURNEY_NAV = [
  { label: "Hajj & Umrah Guide", href: "/guide" },
  { label: "The Story of Hajj", href: "/story" },
  { label: "Packing Checklist", href: "/checklist" },
  { label: "Tips & Do's and Don'ts", href: "/tips" },
  { label: "Agencies & Packages", href: "/agencies" },
];

export function SiteFooter() {
  return (
    <footer id="contact" className="relative overflow-hidden clay-plum text-white">
      <div className="pointer-events-none absolute inset-0 bg-lattice-warm opacity-40" />
      <div className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-ember/25 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center toyo rounded-full border border-sun/40 bg-gradient-to-b from-[#ffe08a] to-sun text-cocoa [--toyo-base:#e2a413]">
                <MoonStar className="size-4" aria-hidden="true" />
              </span>
              <span className="font-serif text-lg text-white">NIYYAH</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Lockable savings boxes, dua booklets, and family kits built to turn a sincere Niyyah
              into a funded, dated plan for the House of Allah.
            </p>
            <p className="mt-4 max-w-xs rounded-xl border border-sun/20 bg-white/8 px-3 py-2.5 text-xs leading-relaxed text-white/65">
              NIYYAH is not a travel agency and does not arrange Hajj or Umrah. We publish the
              guide and the checklist; booking is done with a licensed operator you choose.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-block rounded-full border border-sun/25 px-4 py-2.5 text-xs font-medium text-white/70 transition-colors hover:border-sun/60 hover:text-sun"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.24em] text-sun uppercase">
              Plan Your Journey
            </h3>
            <ul className="mt-3 space-y-1">
              {FOOTER_JOURNEY_NAV.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2 text-sm text-white/75 transition-colors hover:text-sun"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-xs font-semibold tracking-[0.24em] text-sun uppercase">
              Explore
            </h3>
            <ul className="mt-3 space-y-1">
              {FOOTER_NAV.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2 text-sm text-white/70 transition-colors hover:text-sun"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.24em] text-sun uppercase">
              Contact & Orders
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-sun" aria-hidden="true" />
                <a href="tel:+923001234567" className="inline-block py-2 transition-colors hover:text-sun">
                  +92 300 123 4567
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-sun" aria-hidden="true" />
                <a
                  href="mailto:orders@niyyah.pk"
                  className="inline-block py-2 break-all transition-colors hover:text-sun"
                >
                  orders@niyyah.pk
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-sun" aria-hidden="true" />
                <span>Shipping nationwide from Lahore, Pakistan</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.24em] text-sun uppercase">
              Order Hours
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li className="flex justify-between gap-4">
                <span>Mon – Sat</span>
                <span className="text-white/70">10:00 – 20:00</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Sunday</span>
                <span className="text-white/70">12:00 – 18:00</span>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-white/70">
              Cash on delivery and bank transfer accepted. Free shipping on every order.
            </p>
          </div>
        </div>

        <Separator className="my-8 bg-white/8" />

        <div className="flex flex-col gap-3 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NIYYAH. All rights reserved.</p>
          <p className="max-w-xl sm:text-right">
            Photography via Wikimedia Commons: Basheer Olakara (CC BY 2.0), Indonesiagood (CC BY
            4.0), Shahid Siddiqi (CC0).
          </p>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-white/65 sm:text-right">
          NIYYAH sells physical tracking tools and educational resources only — not a bank, wallet,
          or investment product.
        </p>
      </div>
    </footer>
  );
}
