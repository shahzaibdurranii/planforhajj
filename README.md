# NIYYAH — Hajj Guide, Savings Boxes & Islamic Savings Tools

Multi-page site for NIYYAH, a (dummy) Pakistani brand selling lockable Hajj savings
boxes and preparation bundles, **and** publishing a free Hajj/Umrah knowledge
base. Every product page, cart flow, and checkout is wired up on the front end;
orders are confirmed via WhatsApp (cash on delivery) or email via Formspree
(online payment with a bank-transfer screenshot).

## Stack

- **Next.js 16** (App Router, TypeScript, Turbopack) — all routes statically prerendered
- **Tailwind CSS v4** + **shadcn UI** (Radix primitives, Lucide icons)
- **Framer Motion** — scroll reveals, tab transitions, `reducedMotion="user"`
- Fonts: **Baloo 2** (headings) + **Nunito** (body) + **Noto Nastaliq Urdu** (Urdu),
  self-hosted via `next/font`
- **Playwright** (devDependency) for screenshot + overflow verification scripts

## Routes

| Route                      | Contents                                                              |
| -------------------------- | --------------------------------------------------------------------- |
| `/`                        | Hero (Kaaba photo), journey quick-actions, how-it-works, best sellers, prepare strip, Fazail preview, verse banner, CTA band, trust |
| `/guide`                   | **The complete Hajj & Umrah guide** — pillars in order, day-by-day timeline (8–13 Dhul Hijjah), sunnats, duas & dhikr, mistakes that void it |
| `/story`                   | **The Story of Hajj** — nine-chapter narrative on the concept and origin, with photography, timeline and a Hajj/Umrah lens per chapter |
| `/checklist`               | **Packing checklist** — 71 Hajj / 54 Umrah items across 8 categories, tickable, progress saved to `localStorage` |
| `/tips`                    | **Tips & do's and don'ts** — 47 tips split practical / spiritual, plus five "when it goes wrong" recovery guides |
| `/agencies`                | **Travel agencies & packages** — 6 sample licensed operators × tiered Hajj/Umrah packages, tier comparison, government quota explainer, 6 pre-payment checks |
| `/shop`                    | PageHero + category tabs + product grid                               |
| `/products/[slug]`         | 4 SSG detail pages: gallery, includes, price, add-to-cart, related     |
| `/calculator`              | Daily/monthly/weekly plan builder (1–5 years + custom), WhatsApp CTA   |
| `/fazail`                  | 11 virtue cards in two groups (Hereafter / This World), two verse banners (22:27, 22:28), closing CTA |
| `/framework`               | Tabbed halal savings framework guide                                   |
| `/faq`                     | Accordion FAQ + FAQPage JSON-LD                                        |
| `/about`, `/contact`       | Brand story; contact channels + form with success state                |
| `/sitemap.xml`             | All routes                                                             |

## Design system — "warm golden"

The brief was *Pixar*: warm, rounded, illustrative, playful — and legible enough to
actually read a 2000-word guide on.

### Palette

| Token | Hex | Role |
| ----- | --- | --- |
| `cream` / `ivory` | `#FFF6E9` | page background |
| `sand` | `#FFE8C8` | secondary surface |
| `sun` / `gold-light` | `#FFC53D` | primary accent, day badges, CTAs |
| `ember` / `gold` | `#FF7A45` | "don't", warnings, route lines |
| `ember-deep` / `gold-deep` | `#E2542A` | accent text on light surfaces |
| `tide` / `forest-light` | `#2EC4B6` | secondary accent, Umrah, "do" |
| `tide-deep` | `#0E9A92` | teal text |
| `tide-ink` / `forest` | `#0B5F5C` | deep teal headings |
| `plum` / `night` | `#3D2A56` | night scenes, primary button |
| `berry` | `#FF5D8F` | cautions |
| `cocoa` / `ink` | `#4A3728` | body text |

Primary action = **plum button with `sun` text** (~7.8:1). Secondary = **`tide`
with `plum` text**. Never white on `sun` or `ember` — those fail contrast.

### The token-remap trick

The pre-redesign code references `text-forest`, `bg-night`, `text-gold`,
`shadow-luxe`, `bg-pattern-lattice` in roughly a hundred places. Rather than
refactor every call site, those legacy names are **kept and remapped** to the new
palette, so the whole site recoloured from `globals.css` alone. The legacy
utilities are still defined at the bottom of `globals.css` as aliases.

Prefer the descriptive names (`tide`, `ember`, `plum`, `sun`) in new code.

### Type

- **Baloo 2** — headings. Chunky and rounded, the closest match to a Pixar title card.
- **Nunito** — body. Round terminals, comfortable at length, with a real italic.
- **Noto Nastaliq Urdu** — Urdu only.

`--font-serif` is pointed at Baloo 2, so the site's existing `font-serif` headings
picked up the new face with no edits. Baloo has no true italic, so
`font-synthesis-style: none` is set on headings — italic spans render upright
rather than faux-slanted, which looks intentional on a rounded face.

### Surfaces

Three utilities carry the 3D feel:

- `.clay` / `.clay-sand` — cream panels with an inset top highlight and a base shadow
- `.clay-plum` — the night/hero surface, warm gradient plus inner glow
- `.clay-tide`, and `.toyo` — chunky toy-button depth via `0 6px 0` solid base edge

`<ClayCard>` and `<ClayBadge>` (`src/components/ui/clay.tsx`) wrap these for React.

### Illustration

`src/components/art/landmarks.tsx` holds hand-built SVG landmarks: `KaabaArt`,
`TentArt`, `MountainArt`, `JamrahArt`, `PilgrimArt`, `CamelArt`, `SunArt`,
`LanternArt`, `HillsArt`, `StarsArt`. Each is drawn to read at 38–120px, so they
carry no detail that turns to mush at pin size.

There is no Pixar artwork on this site and none is hotlinked — the look is built
entirely in CSS and SVG over CC0 photography.

Two cautions learned the hard way:

- **Do not stretch these SVGs to full-bleed.** `HillsArt` uses
  `preserveAspectRatio="none"` and a fixed height, because a 200-unit-wide
  silhouette scaled to 1440px becomes 500px tall.
- **Do not scale a star field with the container.** `StarsArt` is drawn at natural
  size; for full-bleed stars use the fixed-pixel `.bg-stars-warm` utility instead.

## The rites map

`/guide` opens with a painted map of the twelve rites of Hajj —
`public/images/hajj-rites-map.jpg`, a 2752×1536 illustration generated for this
project with Google's Gemini image model (credited in `CREDITS.json` as
project-owned artwork).

A legend of five cards sits underneath it. That is deliberate: the image
carries the sequence, the legend carries the detail and the jump-links down to
the matching day section, which a flat image cannot provide.

The image is **not to scale** — Arafah sits above Muzdalifah and the Kaaba is
drawn more than once — so the caption tells the reader to follow the numbers
rather than the geography. Intrinsic dimensions are set and it renders at
`quality={88}`, so Next.js serves it correctly on retina with no layout shift.
On phones the small in-image labels stop being readable, which is what the
legend is for.

Switching to Umrah swaps the whole section for a much simpler diagram: Safa, the
Kaaba, Marwa, and the loop between them.

### Why the artwork has no text in it

Image models paint *letterforms*; they do not know words. Asking one to render
"JAMARAT AL-AQABAH" is twelve independent dice rolls — the model has no concept
that the word must end in **T**, it just draws plausible-looking glyphs. Three
generations of this illustration produced, in order: misspelled transliterations,
then duplicate numbered badges and three Kaabas, then a spread of new
inconsistencies. The failure moves around but never disappears, because the
capability is not there.

`public/images/hajj-rites-map.jpg` is therefore generated with **no lettering at
all**, and the twelve labels are rendered as HTML on top of it
(`StepOverlay` in `src/components/guide/hajj-map.tsx`).

What that buys, none of which is available to baked-in text:

- exact spelling, guaranteed
- each number appears exactly once, guaranteed
- legible at any zoom, and at any viewport
- real links — each pill can deep-link to the day section that covers it
- translatable to Urdu later by changing one array

On phones the overlay is hidden (`hidden sm:block`) because the artwork shrinks
too far for labels to read; `RiteSequence` carries the same twelve steps as a
linked list underneath, which also makes them keyboard-accessible.

### Moving the labels

Every label is one line in the `MARKERS` array:

```ts
{ n: 4, label: "Go to Mina", x: 47, y: 27, side: "right", anchor: "dhul-8" }
```

`x` and `y` are percentages of the image box, so they scale with it at any
width. `side` chooses which way the caption pill extends from the numbered
circle. Changing the artwork means re-tuning these twelve values and nothing
else.

## Structure

```text
src/
  app/                layout.tsx (fonts, metadata, shell), page.tsx (home), route pages,
                      globals.css (tokens, clay utilities, warm patterns)
  components/
    layout/           site-header.tsx (journey dropdown, active nav, icon mobile menu),
                      site-footer.tsx
    art/              landmarks.tsx (Kaaba, tent, mountain, jamrah, camel, pilgrim, sun,
                      lantern, hills, stars)
    journey/          journey-toggle.tsx (provider + hook + segmented control + switch bar)
    guide/            guide-view.tsx (section nav, pillars, day trail, duas),
                      hajj-map.tsx (HajjMap, UmrahMap)
    story/            story-view.tsx (cinematic hero, chapter index, alternating chapters)
    checklist/        packing-checklist.tsx, packing-store.ts
    tips/             tips-view.tsx (domain filter, do/don't columns, recovery grid)
    agencies/         agencies-view.tsx (tier comparison, quota panel, agency cards)
    cart/             cart-context.tsx, cart-drawer.tsx, checkout-dialog.tsx
    shop/             product-card.tsx, product-detail.tsx, add-to-cart-button.tsx
    sections/         hero, fazail, calculator, framework, faq, trust, madinah-card,
                      virtue-card, verse-banner, contact-form, shop
    motion/           motion-provider.tsx, reveal.tsx
    ui/               shadcn primitives + page-hero.tsx, clay.tsx (ClayCard, ClayBadge),
                      urdu.tsx, arabic.tsx, slider.tsx
  data/               guide.ts, story.ts, packing.ts, tips.ts, agencies.ts,
                      products.ts, content.ts, payment.ts
  lib/                hajj-calc.ts, format.ts, utils.ts
public/images/        photography (see CREDITS.json for full attribution)
scripts/              journey.mjs, screenshot.mjs, overflow.mjs, shots-sheet.mjs,
                      contact-sheet.mjs, image-stats.mjs (Playwright helpers)
```

## The Hajj / Umrah switch

Five of the pages carry a **Hajj ⇄ Umrah selector** (`/guide`, `/story`,
`/checklist`, `/tips`, `/agencies`). The choice is **per page**, not global —
selecting Umrah on one page does not silently change another.

`src/components/journey/journey-toggle.tsx` exports:

- `JourneyProvider` — a client context mounted **per page**, so state resets on navigation
- `useJourney()` — `{ journey, meta, isHajj, setJourney }`
- `JourneyToggle` — the segmented control, `size="sm" | "lg"`
- `JourneySwitch` — the full switcher bar (label + toggle + rotating summary line)

Content is shaped as parallel branches so the switch is a pure data swap:

```ts
const GUIDE_PILLARS: Record<Journey, { intro: string; rites: Rite[] }> = { hajj: {...}, umrah: {...} };
```

Items that differ only sometimes carry a `journeys: Journey[]` array instead
(`PACKING_CATEGORIES` → `PackingItem.journeys`, `TIPS` → `Tip.journeys`,
`STORY_PRACTICE` → per-chapter `Record<Journey, string>`). Each page renders its
two branches inside a `framer-motion` `AnimatePresence` crossfade keyed on
`journey`.

## Content model

All guide/checklist/tips/agency copy lives in `src/data/` as typed objects —
nothing is hard-coded in JSX. Adding a day, a tip or a package is a data edit.

| File                    | Exports                                                                 |
| ----------------------- | ----------------------------------------------------------------------- |
| `data/guide.ts`         | `GUIDE_INTRO`, `GUIDE_PILLARS`, `GUIDE_DAYS`, `GUIDE_SUNNATS`, `GUIDE_DUAS`, `GUIDE_MISTAKES` |
| `data/story.ts`         | `STORY_CHAPTERS` (9), `STORY_TIMELINE`, `STORY_QUICK_FACTS`, `STORY_PRACTICE`, `basisLabel` |
| `data/packing.ts`       | `PACKING_CATEGORIES` (8 categories, 71 Hajj items), `PACKING_INTRO`       |
| `data/tips.ts`          | `TIPS` (47), `RECOVERY` (5), `TIPS_INTRO`                                 |
| `data/agencies.ts`      | `AGENCIES` (6 × tiered packages), `TIER_SUMMARY`, `VERIFY_CHECKS`, `GOVT_SCHEME` |
| `data/content.ts`       | Pre-existing: `VIRTUES`, `VERSES`, `FRAMEWORK_TABS`                      |

`GuideStep.done` is an optional *"you are finished when…"* completion signal,
rendered as a green confirmation chip — the single highest-value field for the
"am I doing this right?" anxiety that pilgrims actually feel.

### Sourcing and accuracy

Religious content follows the mainstream Sunni (largely Hanafi) position. Where
schools differ — the order of the qurbani, when the talbiyah ends, whether sa'i
is obligatory for the non-Hajj pilgrim — both positions are stated rather than
picked. Every `/guide` and `/story` page carries an educational-not-fatwa
disclaimer.

`/story` marks every chapter with its source (`basis` + optional `basisAlso`):
`Qur'an`, `Hadith`, or `Accounts of the Salaf`, rendered as a visible badge.

`/agencies` data is **sample data**, labelled as such on the page (`AGENCY_NOTE`).
Replace `AGENCIES` in `src/data/agencies.ts` with real, licensed operators
before launch. NIYYAH does not sell or broker travel — the footer says so
explicitly.

## Deferred: guide download

The guide is deliberately structured for a future export: every step lives in
`GUIDE_PILLARS` / `GUIDE_DAYS` / `GUIDE_SUNNATS`, so a PDF, EPUB or plain-text
generator can walk the same objects with no scraping. Two options were
weighed and left unbuilt on request:

- **print-to-PDF + `.txt`** — zero dependencies; a print stylesheet plus a
  `Blob` download generated from the data
- **client-side PDF library** (jsPDF / pdf-lib) — +200–400 kB, unreliable Arabic
  and RTL shaping

## Checklist persistence

`src/components/checklist/packing-store.ts` mirrors the cart's
`useSyncExternalStore` pattern — a module-level store plus `localStorage` under
`niyyah-packing-v1`, so there are no `setState`-in-effect lint issues and the
list works identically on the server and client.

## Cart & checkout

- Cart persists in `localStorage` (`niyyah-cart-v1`) via `useSyncExternalStore`
  — no `setState`-in-effect lint issues
- Drawer shows line items, quantity steppers, and a line-level upsell
  (Pocket Dua Booklet at PKR 499)
- Checkout collects name/phone/address + payment method:
  - **Cash on delivery** — opens a prefilled `wa.me` message to `+92 300 1234567`
    and clears the cart on success
  - **Online payment** — second popup step shows the bank account (bank, title,
    account number, IBAN with one-tap copy), requires a payment-screenshot upload,
    and POSTs a multipart order (details + items + total + screenshot) to Formspree;
    on success you receive the email with the screenshot attached
- Set `NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/{id}` at build time
  (create the form on formspree.io and enable file uploads). Without it, the online
  flow falls back to a prefilled WhatsApp message so checkout never dead-ends
- The contact form posts to the same endpoint (or falls back to WhatsApp)

## Commands

```bash
npm run dev      # dev server
npm run build    # production build (SSG for all routes)
npm run start    # serve the build
npm run lint     # eslint
npx tsc --noEmit # typecheck
```

## Calculator math

`computePlan(target, months)` in `src/lib/hajj-calc.ts`:

- `days = round(months × 365 ÷ 12)`
- `daily = ceil(target ÷ days)`, `monthly = ceil(target ÷ months)`, `weekly = ceil(target ÷ weeks)`

Preset targets: PKR 1.3M / 2M / 5M (or custom), durations 1–5 years plus a custom
month range. E.g. 2,000,000 over 1 year → PKR 5,480/day, PKR 166,667/month.

## Verification scripts

```bash
npm run start -p 3100 &

node scripts/journey.mjs             # journey pages: overflow at 390/768/1440,
                                     # Hajj<->Umrah switch, checklist persistence
TARGET_PATH=/shop node scripts/overflow.mjs
WIDTH=390 node scripts/overflow.mjs   # horizontal-overflow audit
node scripts/screenshot.mjs           # .next/shots/*.png + interaction checks
node scripts/shots-sheet.mjs          # contact sheet from .next/shots
```

`journey.mjs` is the gate for the guide/checklist/tips/agencies work: it fails
loudly if a page gains horizontal overflow at any of the three widths, if the
Hajj/Umrah switch stops swapping content, or if checklist persistence or reset
regresses.

## Photography

All photos are from Wikimedia Commons — full attribution (title, author, license) lives
in `public/images/CREDITS.json` and a short credit line sits in the site footer.

## Disclaimer

The site sells physical savings trackers and educational guides. It does not store, hold,
or manage any financial deposits, and it does not sell or broker Hajj and Umrah travel —
that is handled by licensed operators listed as sample data on `/agencies`.
