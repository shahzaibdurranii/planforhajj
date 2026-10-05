"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calculator,
  ChevronDown,
  CircleHelp,
  Compass,
  Home,
  Info,
  Luggage,
  Menu,
  MoonStar,
  PiggyBank,
  ScrollText,
  ShoppingBag,
  Sparkles,
  Store,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart/cart-context";

interface NavLink {
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
}

interface NavGroup {
  label: string;
  href: string;
  icon: LucideIcon;
  links: NavLink[];
}

export const JOURNEY_LINKS: NavLink[] = [
  {
    label: "Hajj & Umrah Guide",
    href: "/guide",
    icon: ScrollText,
    description: "Pillars, all six days, sunnats and duas",
  },
  {
    label: "The Story of Hajj",
    href: "/story",
    icon: Compass,
    description: "How it began, in nine chapters",
  },
  {
    label: "Packing Checklist",
    href: "/checklist",
    icon: Luggage,
    description: "Everything you must carry",
  },
  {
    label: "Tips & Do's and Don'ts",
    href: "/tips",
    icon: Sparkles,
    description: "Practical and spiritual, Hajj and Umrah",
  },
  {
    label: "Agencies & Packages",
    href: "/agencies",
    icon: Store,
    description: "Compare packages before you pay",
  },
];

export const JOURNEY_GROUP: NavGroup = {
  label: "Hajj & Umrah",
  href: "/guide",
  icon: MoonStar,
  links: JOURNEY_LINKS,
};

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/", icon: Home, description: "Start here" },
  {
    label: "Shop",
    href: "/shop",
    icon: Store,
    description: "Savings boxes and bundles",
  },
  {
    label: "Calculator",
    href: "/calculator",
    icon: Calculator,
    description: "Plan your daily savings",
  },
  {
    label: "Fazail",
    href: "/fazail",
    icon: Sparkles,
    description: "Virtues of Hajj and Umrah",
  },
  { label: "FAQ", href: "/faq", icon: CircleHelp, description: "Questions answered" },
  {
    label: "About",
    href: "/about",
    icon: Info,
    description: "Who NIYYAH is — and is not",
  },
];

export const FRAMEWORK_LINK: NavLink = {
  label: "Savings Framework",
  href: "/framework",
  icon: PiggyBank,
  description: "Three habits that fund the goal",
};

const ALL_LINKS: NavLink[] = [...NAV_LINKS, ...JOURNEY_LINKS, FRAMEWORK_LINK];

function findLink(href: string): NavLink {
  const link = ALL_LINKS.find((item) => item.href === href);
  if (!link) throw new Error(`Missing nav link: ${href}`);
  return link;
}

const START_LINKS: NavLink[] = [findLink("/")];
const SAVING_LINKS: NavLink[] = ["/shop", "/calculator", "/framework", "/fazail"].map(findLink);
const HELP_LINKS: NavLink[] = ["/faq", "/about"].map(findLink);

const MOBILE_GROUPS: { label: string; links: NavLink[]; wide: boolean }[] = [
  { label: "Start here", links: START_LINKS, wide: true },
  { label: "Hajj & Umrah", links: JOURNEY_LINKS, wide: true },
  { label: "Save for it", links: SAVING_LINKS, wide: false },
  { label: "Help", links: HELP_LINKS, wide: false },
];

export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function isGroupActive(pathname: string, group: NavGroup) {
  return group.links.some((link) => isActive(pathname, link.href));
}

function CartButton() {
  const { count, setOpen } = useCart();

  return (
    <Button
      variant="outline"
      size="icon-lg"
      className="relative rounded-full border-sun/50 text-cocoa hover:border-sun hover:bg-white"
      aria-label={`Open cart, ${count} items`}
      onClick={() => setOpen(true)}
    >
      <ShoppingBag className="size-5" aria-hidden="true" />
      {count > 0 ? (
        <motion.span
          key={count}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-full bg-ember px-1 text-[0.65rem] font-extrabold text-white"
        >
          {count}
        </motion.span>
      ) : null}
    </Button>
  );
}

function DropdownRow({
  link,
  selected,
  onNavigate,
}: {
  link: NavLink;
  selected: boolean;
  onNavigate: () => void;
}) {
  const LinkIcon = link.icon;

  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      aria-current={selected ? "page" : undefined}
      className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors ${
        selected ? "bg-sun/18" : "hover:bg-sun/12"
      }`}
    >
      <span
        className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg ${
          selected
            ? "toyo bg-gradient-to-b from-[#ffe08a] to-sun text-cocoa [--toyo-base:#e2a413]"
            : "bg-tide/15 text-tide-deep"
        }`}
      >
        <LinkIcon className="size-4" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className={`block text-sm font-bold ${selected ? "text-ember-deep" : "text-cocoa"}`}>
          {link.label}
        </span>
        <span className="mt-0.5 block text-xs font-semibold text-cocoa/55">{link.description}</span>
      </span>
    </Link>
  );
}

function MobileRow({
  link,
  wide,
  onNavigate,
}: {
  link: NavLink;
  wide: boolean;
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  const Icon = link.icon;
  const active = isActive(pathname, link.href);

  const surface = active
    ? "border-sun/40 bg-gradient-to-b from-[#ffe08a] to-sun text-cocoa"
    : "clay border-sun/40 text-cocoa active:bg-sun/15";

  if (wide) {
    return (
      <Link
        href={link.href}
        aria-current={active ? "page" : undefined}
        onClick={onNavigate}
        className={`col-span-2 flex min-h-14 items-center gap-3 rounded-3xl border px-4 py-2.5 text-sm font-semibold transition-colors ${surface}`}
      >
        <Icon
          className={`size-5 shrink-0 ${active ? "text-ember-deep" : "text-tide-deep"}`}
          aria-hidden="true"
        />
        <span className="min-w-0 flex-1">
          {link.label}
          <span
            className={`block text-[0.65rem] font-semibold ${active ? "text-cocoa/70" : "text-cocoa/55"}`}
          >
            {link.description}
          </span>
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={link.href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={`flex min-h-20 flex-col justify-center gap-1 rounded-3xl border px-4 py-3 text-sm font-semibold transition-colors ${surface}`}
    >
      <span className="flex items-center gap-2.5">
        <Icon
          className={`size-5 shrink-0 ${active ? "text-ember-deep" : "text-tide-deep"}`}
          aria-hidden="true"
        />
        <span className="min-w-0">{link.label}</span>
      </span>
      <span
        className={`text-[0.63rem] leading-snug font-semibold ${active ? "text-cocoa/70" : "text-cocoa/55"}`}
      >
        {link.description}
      </span>
    </Link>
  );
}

function JourneyDropdown() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 140);
  };

  const Icon = JOURNEY_GROUP.icon;
  const active = isGroupActive(pathname, JOURNEY_GROUP);
  const current = JOURNEY_GROUP.links.find((link) => isActive(pathname, link.href));

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onMouseEnter={cancelClose}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold transition-colors ${
          active ? "bg-sun/25 text-cocoa" : "text-cocoa/70 hover:bg-sun/20 hover:text-cocoa"
        }`}
      >
        {current ? (
          <current.icon className="size-4" aria-hidden="true" />
        ) : (
          <Icon className="size-4" aria-hidden="true" />
        )}
        {current ? current.label : JOURNEY_GROUP.label}
        <ChevronDown
          className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full left-1/2 z-50 w-[24rem] -translate-x-1/2 pt-2"
          >
            <div
              className="clay overflow-hidden rounded-3xl border border-sun/40 p-2 shadow-pop-lg"
            >
              {JOURNEY_GROUP.links.map((link) => (
                <DropdownRow
                  key={link.href}
                  link={link}
                  selected={isActive(pathname, link.href)}
                  onNavigate={() => setOpen(false)}
                />
              ))}
              <p className="mt-1 border-t border-sun/30 px-3 pt-2.5 pb-1 text-[0.6rem] font-extrabold tracking-[0.18em] text-ember-deep/80 uppercase">
                Also on NIYYAH
              </p>
              <DropdownRow
                link={FRAMEWORK_LINK}
                selected={isActive(pathname, FRAMEWORK_LINK.href)}
                onNavigate={() => setOpen(false)}
              />
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-plum px-3 py-2.5 text-sm font-bold text-sun transition-colors hover:brightness-110"
              >
                Talk to a human
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-sun/35 bg-cream/90 backdrop-blur-md"
          : "border-b border-transparent bg-cream/75 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid size-9 place-items-center rounded-full toyo border border-sun/40 bg-gradient-to-b from-[#ffe08a] to-sun text-cocoa [--toyo-base:#e2a413] transition-transform duration-300 group-hover:rotate-[22deg]">
            <MoonStar className="size-4" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-base font-bold tracking-tight text-cocoa">
              NIYYAH
            </span>
            <span className="block text-[0.62rem] font-extrabold tracking-[0.2em] text-ember-deep uppercase">
              Save · Intend · Arrive
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.slice(0, 1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-sm font-bold transition-colors ${
                isActive(pathname, link.href)
                  ? "bg-sun/30 text-cocoa"
                  : "text-cocoa/70 hover:bg-sun/20 hover:text-cocoa"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <JourneyDropdown />
          {NAV_LINKS.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-sm font-bold transition-colors ${
                isActive(pathname, link.href)
                  ? "bg-sun/30 text-cocoa"
                  : "text-cocoa/70 hover:bg-sun/20 hover:text-cocoa"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="lg" className="hidden rounded-full px-5 sm:inline-flex">
            <Link href="/shop">Shop Now</Link>
          </Button>
          <CartButton />
          <Button
            variant="outline"
            size="icon-lg"
            className="rounded-full lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border bg-ivory/95 backdrop-blur-md lg:hidden"
          >
            <nav
              className="mx-auto grid max-h-[calc(100dvh-4rem)] w-full max-w-7xl grid-cols-2 gap-2.5 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6"
              aria-label="Mobile"
            >
              {MOBILE_GROUPS.map((group) => (
                <Fragment key={group.label}>
                  <p className="col-span-2 pt-3 text-[0.62rem] font-extrabold tracking-[0.2em] text-ember-deep uppercase first:pt-1">
                    {group.label}
                  </p>
                  {group.links.map((link) => (
                    <MobileRow key={link.href} link={link} wide={group.wide} onNavigate={() => setOpen(false)} />
                  ))}
                </Fragment>
              ))}

              <Link
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="col-span-2 mt-1 flex min-h-14 items-center justify-center gap-2 rounded-3xl bg-gradient-to-b from-[#ffe08a] to-sun text-sm font-extrabold text-cocoa active:brightness-95"
              >
                Contact &amp; Orders
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}