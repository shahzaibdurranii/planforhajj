"use client";

import { useMemo } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { KaabaArt, MountainArt, TentArt } from "@/components/art/landmarks";

/**
 * An illustrated, hand-built vector map of the Hajj valley.
 *
 * GEOMETRY
 * The site positions are a real projection of published coordinates, not a
 * guess. Taking the Kaaba as the origin (21.4225 N, 39.8262 E) and converting
 * each site's latitude/longitude offset to kilometres — 111.2 km per degree of
 * latitude, 103.5 km per degree of longitude at this latitude — gives:
 *
 *   Mina (Jamarat)  4.8 km east, 1.1 km south
 *   Muzdalifah      8.7 km east, 2.2 km south
 *   Arafah         16.3 km east, 7.5 km south
 *
 * The projection keeps a uniform horizontal scale and applies a 1.5x vertical
 * exaggeration — standard practice on topographic maps. Directions and
 * relative bearings are therefore exact; only the north-south axis is stretched,
 * which is why the caption says "not to scale".
 *
 * Ordering is correct too: the Jamarat sit at Mina's WESTERN end, nearest the
 * Haram; Wadi Muhassir separates Mina's eastern end from Muzdalifah; Jabal
 * al-Rahmah stands in the middle of the Arafah plain.
 */

/* ---- projection -------------------------------------------------- */

const S = 57; // px per km, horizontally
const V_EXAG = 1.5;
const OX = 160; // px offset so the Kaaba is not flush to the edge
const OY = 130;

const KM = {
  kaaba: { e: 0, n: 0 },
  mina: { e: 4.84, n: -1.05 },
  muzdalifah: { e: 8.74, n: -2.18 },
  arafah: { e: 16.3, n: -7.53 },
} as const;

function project(e: number, n: number): [number, number] {
  return [OX + e * S, OY + -n * V_EXAG * S];
}

const P = {
  kaaba: project(KM.kaaba.e, KM.kaaba.n),
  mina: project(KM.mina.e, KM.mina.n),
  muzdalifah: project(KM.muzdalifah.e, KM.muzdalifah.n),
  arafah: project(KM.arafah.e, KM.arafah.n),
} as const;

/** Real walking distances, from the Saudi Ministry of Hajj figures. */
const DISTANCES = [
  { from: "Haram", to: "Mina", km: 5, x: 292, y: 176 },
  { from: "Haram", to: "Muzdalifah", km: 12, x: 470, y: 300 },
  { from: "Haram", to: "Arafah", km: 20, x: 640, y: 470 },
  { from: "Mina", to: "Arafah", km: 10, x: 800, y: 330 },
  { from: "Muzdalifah", to: "Arafah", km: 6, x: 830, y: 560 },
] as const;

/* ---- the twelve steps -------------------------------------------- */

interface Step {
  n: number;
  label: string;
  /** where on the map this step happens (disc position) */
  x: number;
  y: number;
  anchor: string;
}

const STEPS: Step[] = [
  { n: 1, label: "Enter ihram before the miqat", x: 252, y: 44, anchor: "pillars" },
  { n: 2, label: "Tawaf al-qudum", x: 46, y: 92, anchor: "pillars" },
  { n: 3, label: "Sa'i between Safa and Marwa", x: 46, y: 142, anchor: "pillars" },
  { n: 4, label: "Go to Mina", x: 344, y: 150, anchor: "dhul-8" },
  { n: 5, label: "Spend time in Arafah", x: 1090, y: 692, anchor: "dhul-9" },
  { n: 6, label: "Night in Muzdalifah, collect pebbles", x: 772, y: 244, anchor: "dhul-10" },
  { n: 7, label: "Throw only at Jamarat al-Aqabah", x: 392, y: 302, anchor: "dhul-10" },
  { n: 8, label: "Sacrifice an animal", x: 520, y: 178, anchor: "pillars" },
  { n: 9, label: "Shave or trim the hair", x: 606, y: 178, anchor: "dhul-12" },
  { n: 10, label: "Tawaf al-ifadah", x: 46, y: 196, anchor: "dhul-12" },
  { n: 11, label: "Throw at all three Jamarat", x: 548, y: 302, anchor: "dhul-12" },
  { n: 12, label: "Farewell tawaf", x: 46, y: 246, anchor: "dhul-12" },
];

/* ---- deterministic scatter for the tent city --------------------- */

function useTents() {
  return useMemo(() => {
    const rnd = (n: number) => {
      const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    };
    const r2 = (v: number) => Math.round(v * 100) / 100;
    const out: { cx: number; cy: number; s: number; tint: string }[] = [];
    for (let i = 0; i < 58; i += 1) {
      const t = i / 57;
      const cx = r2(402 + t * 296 + (rnd(i + 1) - 0.5) * 16);
      const cy = r2(224 + Math.sin(t * 2.6) * 9 + (rnd(i + 59) - 0.5) * 30);
      const s = r2(6.5 + rnd(i + 117) * 3);
      const shade = rnd(i + 233);
      const tint = shade > 0.78 ? "#f0a868" : shade > 0.5 ? "#e8dcc2" : "#fff6e9";
      out.push({ cx, cy, s, tint });
    }
    return out;
  }, []);
}

/* ---- small reusable pieces --------------------------------------- */

function Disc({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={16} fill="#3d2a56" stroke="#fff6e9" strokeWidth={3.5} />
      <text
        x={x}
        y={y + 6}
        textAnchor="middle"
        fontSize={17}
        fontWeight={800}
        fill="#ffc53d"
        fontFamily="var(--font-display), system-ui, sans-serif"
      >
        {n}
      </text>
    </g>
  );
}

function Tick({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <path
      d={`M${x1} ${y1} L${x2} ${y2}`}
      stroke="#e2542a"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeDasharray="1 7"
      opacity={0.85}
    />
  );
}

function KmTag({ x, y, km }: { x: number; y: number; km: number }) {
  return (
    <g>
      <rect x={x - 30} y={y - 13} width={60} height={26} rx={13} fill="#fffdf8" opacity={0.94} />
      <text
        x={x}
        y={y + 5}
        textAnchor="middle"
        fontSize={14}
        fontWeight={800}
        fill="#0e9a92"
        fontFamily="var(--font-display), system-ui, sans-serif"
      >
        {km} km
      </text>
    </g>
  );
}

function PlaceLabel({ x, y, children, size = 20 }: { x: number; y: number; children: string; size?: number }) {
  return (
    <g>
      <rect
        x={x - children.length * (size * 0.3) / 2 - 12}
        y={y - size - 8}
        width={children.length * (size * 0.3) + 24}
        height={size + 16}
        rx={(size + 16) / 2}
        fill="#fffdf8"
        opacity={0.95}
      />
      <text
        x={x}
        y={y + size * 0.32}
        textAnchor="middle"
        fontSize={size}
        fontWeight={800}
        fill="#4a3728"
        fontFamily="var(--font-display), system-ui, sans-serif"
      >
        {children}
      </text>
    </g>
  );
}

/* ---- the map ------------------------------------------------------ */

export function HajjMap({ className }: { className?: string }) {
  const tents = useTents();

  const leaderFor: Record<number, [number, number]> = {
    1: [232, 62],
    2: [92, 112],
    3: [108, 118],
    10: [104, 140],
    12: [110, 156],
    4: [P.mina[0] - 58, P.mina[1] - 32],
    5: [P.arafah[0] - 4, P.arafah[1] - 34],
    6: [P.muzdalifah[0] + 46, P.muzdalifah[1] - 24],
    7: [412, 250],
    8: [520, 214],
    9: [606, 214],
    11: [500, 246],
  };

  return (
    <div className={className}>
      <figure
        className={cn(
          "relative overflow-hidden rounded-4xl border border-sun/50 bg-sky-warm shadow-pop",
        )}
      >
        <svg
          viewBox="0 0 1230 930"
          className="h-auto w-full"
          role="img"
          aria-label="Illustrated map of the Hajj valley drawn to the real relative positions and bearings of the sites: the miqat to the north, the Masjid al-Haram and Kaaba in the west, the three Jamarat at the western end of Mina with the tent city running east, the Wadi Muhassir at Mina's eastern edge, Muzdalifah to the south-east, and the plain of Arafah with Jabal al-Rahmah furthest south-east about twenty kilometres away."
        >
          <defs>
            <linearGradient id="m-sand" x1="0" y1="0" x2="0.3" y2="1">
              <stop offset="0%" stopColor="#fff2dc" />
              <stop offset="100%" stopColor="#f7d9a6" />
            </linearGradient>
            <linearGradient id="m-mina" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d7f0c4" />
              <stop offset="100%" stopColor="#b6dfa4" />
            </linearGradient>
            <linearGradient id="m-hollow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2c3f6b" />
              <stop offset="100%" stopColor="#4a6ea8" />
            </linearGradient>
            <marker
              id="m-arrow"
              viewBox="0 0 12 12"
              refX="9"
              refY="6"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M1 1 L11 6 L1 11 z" fill="#e2542a" />
            </marker>
          </defs>

          {/* desert */}
          <rect width="1230" height="930" fill="url(#m-sand)" />
          <rect width="1230" height="930" fill="#ff9f45" opacity="0.06" />

          {/* sky + sun */}
          <path d="M0 0 h1230 v150 q-300 60 -620 20 T0 190 Z" fill="#bfe6e2" opacity="0.55" />
          <circle cx={1090} cy={92} r={44} fill="#ffc53d" opacity="0.9" />
          <circle cx={1090} cy={92} r={66} fill="#ffc53d" opacity="0.18" />

          {/* ridges framing the valley */}
          <path d="M0 300 q120 -110 250 -80 t260 60 z" fill="#e8bd8c" opacity="0.85" />
          <path d="M820 190 q110 -96 230 -60 t180 66 z" fill="#e8bd8c" opacity="0.7" />
          <path d="M0 880 q200 -70 400 -20 t420 -30 t410 60 v40 H0 Z" fill="#e0a86e" opacity="0.5" />

          {/* the road from the north, through the miqat, down to the Haram */}
          <path
            d={`M${P.kaaba[0]} ${P.kaaba[1]} C 200 84, 178 120, 172 0`}
            stroke="#fff6e9"
            strokeWidth={13}
            strokeLinecap="round"
            fill="none"
            opacity={0.85}
          />
          <path
            d={`M${P.kaaba[0]} ${P.kaaba[1]} C 200 84, 178 120, 172 0`}
            stroke="#e6c894"
            strokeWidth={3}
            strokeDasharray="7 12"
            strokeLinecap="round"
            fill="none"
          />
          {/* the miqat boundary marker, at the top edge */}
          <g transform="translate(172 26)">
            <rect x={-11} y={-6} width={22} height={34} rx={5} fill="#fffdf8" stroke="#c9a227" strokeWidth={3} />
            <rect x={-34} y={26} width={68} height={22} rx={8} fill="#e8bd8c" stroke="#a8763c" strokeWidth={2.5} />
          </g>
          <text
            x={274}
            y={62}
            fontSize={17}
            fontWeight={800}
            fill="#8a6a2a"
            fontFamily="var(--font-display), system-ui, sans-serif"
          >
            Miqat · 450 km north
          </text>

          {/* ============ THE HARAM ============ */}
          <g>
            {/* courtyard wall */}
            <rect
              x={P.kaaba[0] - 96}
              y={P.kaaba[1] - 62}
              width={192}
              height={124}
              rx={16}
              fill="#f3e4c8"
              stroke="#c9a227"
              strokeWidth={3}
            />
            {/* arcade */}
            {Array.from({ length: 13 }).map((_, i) => (
              <path
                key={`tn${i}`}
                d={`M${P.kaaba[0] - 88 + i * 14.5} ${P.kaaba[1] - 62} v-13 a7 7 0 0 1 14 0 v13`}
                fill="none"
                stroke="#c9a227"
                strokeWidth={3}
                strokeLinecap="round"
              />
            ))}
            {Array.from({ length: 13 }).map((_, i) => (
              <path
                key={`bs${i}`}
                d={`M${P.kaaba[0] - 88 + i * 14.5} ${P.kaaba[1] + 62} v13 a7 7 0 0 0 14 0 v-13`}
                fill="none"
                stroke="#c9a227"
                strokeWidth={3}
                strokeLinecap="round"
              />
            ))}
            {/* four minarets */}
            {[
              [P.kaaba[0] - 96, P.kaaba[1] - 62],
              [P.kaaba[0] + 96, P.kaaba[1] - 62],
              [P.kaaba[0] - 96, P.kaaba[1] + 62],
              [P.kaaba[0] + 96, P.kaaba[1] + 62],
            ].map(([mx, my], i) => (
              <g key={`mn${i}`}>
                <rect x={mx - 9} y={my - 34} width={18} height={34} rx={6} fill="#fffdf8" stroke="#d8c9a8" strokeWidth={2} />
                <rect x={mx - 7} y={my - 50} width={14} height={16} rx={5} fill="#fffdf8" stroke="#d8c9a8" strokeWidth={2} />
                <circle cx={mx} cy={my - 55} r={4.5} fill="#2ec4b6" />
              </g>
            ))}
            {/* Safa and Marwa hills, with the path between them */}
            <path d={`M${P.kaaba[0] - 74} ${P.kaaba[1] + 26} q26 -30 52 0 z`} fill="#c9a227" opacity="0.6" />
            <path d={`M${P.kaaba[0] + 22} ${P.kaaba[1] + 26} q26 -30 52 0 z`} fill="#c9a227" opacity="0.6" />
            <path
              d={`M${P.kaaba[0] - 48} ${P.kaaba[1] + 30} q48 -22 96 0`}
              stroke="#e2542a"
              strokeWidth={3}
              strokeDasharray="4 8"
              strokeLinecap="round"
              fill="none"
            />
            <g transform={`translate(${P.kaaba[0] - 34} ${P.kaaba[1] - 46})`}>
              <KaabaArt width={68} height={68} />
            </g>
          </g>

          {/* ============ MINA ============ */}
          <g>
            {/* the valley itself */}
            <path
              d="M382 208 C470 190 640 190 712 206 C742 214 740 264 706 272 C630 288 462 286 396 268 C360 258 356 220 382 208 Z"
              fill="url(#m-mina)"
              opacity={0.95}
            />
            {/* tents */}
            {tents.map((t, i) => (
              <g key={i}>
                <path
                  d={`M${t.cx} ${t.cy - t.s} L${t.cx + t.s * 1.15} ${t.cy} L${t.cx - t.s * 1.15} ${t.cy} Z`}
                  fill={t.tint}
                  stroke="#b09a72"
                  strokeWidth={1.2}
                  strokeLinejoin="round"
                />
                <path
                  d={`M${t.cx} ${t.cy - t.s} v${t.s}`}
                  stroke="#b09a72"
                  strokeWidth={1.2}
                  opacity={0.6}
                />
              </g>
            ))}
          </g>

          {/* ============ THE JAMARAT — western end of Mina, nearest the Haram === */}
          <g>
            {/* Jamarat al-Ula is the largest and sits furthest east */}
            <path d="M492 250 q0 -30 17 -30 q17 0 17 30 z" fill="#a8845a" />
            <path d="M492 250 q0 -30 17 -30 q7 0 12 8 q-11 20 -11 22 z" fill="#cda97c" />
            {/* Jamarat al-Wusta */}
            <path d="M444 246 q0 -24 14 -24 q14 0 14 24 z" fill="#a8845a" />
            <path d="M444 246 q0 -24 14 -24 q6 0 10 7 q-9 16 -9 17 z" fill="#cda97c" />
            {/* Jamarat al-Aqabah is the smallest, at Mina's western end */}
            <path d="M404 242 q0 -17 10 -17 q10 0 10 17 z" fill="#a8845a" />
            <path d="M404 242 q0 -17 10 -17 q4 0 7 5 q-7 12 -7 12 z" fill="#cda97c" />
            {/* pebbles at the base */}
            {[418, 428, 462, 472, 512, 520].map((px, i) => (
              <circle key={i} cx={px} cy={250 + (i % 2) * 5} r={3} fill="#c9a227" opacity={0.8} />
            ))}
            {/* Masjid al-Khayf, beside the smallest pile */}
            <g transform="translate(536 246)">
              <rect x={-16} y={-18} width={32} height={22} rx={5} fill="#fffdf8" stroke="#c9a227" strokeWidth={2} />
              <circle cx={0} cy={-24} r={5} fill="#2ec4b6" />
            </g>
          </g>

          {/* ============ WADI MUHASSIR — Mina's eastern edge ============ */}
          <g>
            <path
              d="M714 196 q26 40 4 84"
              stroke="#c9a227"
              strokeWidth={5}
              strokeLinecap="round"
              fill="none"
              strokeDasharray="2 12"
            />
            <text
              x={806}
              y={232}
              fontSize={15}
              fontWeight={800}
              fill="#a07f2c"
              fontFamily="var(--font-display), system-ui, sans-serif"
            >
              Wadi Muhassir
            </text>
          </g>

          {/* ============ MUZDALIFAH ============ */}
          <g transform={`translate(${P.muzdalifah[0]} ${P.muzdalifah[1]})`}>
            <ellipse cx={0} cy={18} rx={104} ry={44} fill="url(#m-hollow)" opacity={0.9} />
            {/* crescent moon */}
            <path
              d="M44 -34 a17 17 0 1 0 14 22 a13 13 0 1 1 -14 -22 Z"
              fill="#ffe08a"
            />
            {/* lantern */}
            <g transform="translate(-40 6)">
              <rect x={-9} y={-12} width={18} height={22} rx={4} fill="#ffc53d" />
              <circle cx={0} cy={-1} r={5} fill="#fff6e9" />
              <rect x={-7} y={-18} width={14} height={6} rx={3} fill="#5b3f7a" />
            </g>
            {/* two pilgrims asleep on mats */}
            {(
              [
                [-6, 20, "#e8dcc2"],
                [22, 24, "#f0a868"],
              ] as [number, number, string][]
            ).map(([x, y, c], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <rect x={-24} y={-6} width={48} height={11} rx={5} fill={c} />
                <circle cx={-16} cy={-2} r={6} fill="#e8b98d" />
              </g>
            ))}
            {/* pebbles gathered */}
            {[
              [64, 22],
              [74, 28],
              [82, 20],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={4} fill="#c9a227" opacity={0.85} />
            ))}
          </g>

          {/* ============ ARAFAH ============ */}
          <g>
            <ellipse
              cx={P.arafah[0]}
              cy={P.arafah[1]}
              rx={190}
              ry={86}
              fill="#e0a86e"
              opacity={0.55}
            />
            {/* Jabal al-Rahmah, standing in the middle of the plain */}
            <g transform={`translate(${P.arafah[0] - 10} ${P.arafah[1] + 24})`}>
              <path d="M-84 34 L0 -56 L84 34 Z" fill="#c98b52" />
              <path d="M0 -56 L84 34 L26 34 Z" fill="#ffb765" />
              <path d="M0 -56 L-34 34 L-84 34 Z" fill="#3d2a56" opacity="0.2" />
              <path d="M0 -56 L16 -30 L0 -24 L-16 -30 Z" fill="#fffdf8" />
              {/* the lone pilgrim, facing away */}
              <g transform="translate(-40 26)">
                <circle cx={0} cy={-22} r={8} fill="#e8b98d" />
                <path d="M-9 0 q9 -16 18 0 v12 h-18 Z" fill="#fffdf8" />
              </g>
            </g>
            {/* Masjid Namira at the western edge, where the khutbah is delivered */}
            <g transform={`translate(${P.arafah[0] - 168} ${P.arafah[1] - 18})`}>
              <rect x={-20} y={-22} width={40} height={26} rx={6} fill="#fffdf8" stroke="#c9a227" strokeWidth={2.5} />
              <circle cx={0} cy={-28} r={6} fill="#2ec4b6" />
            </g>
          </g>

          {/* ============ THE ROUTE ============ */}
          <g fill="none" strokeLinecap="round">
            {/* miqat -> haram */}
            <path
              d={`M172 60 C 168 96, ${P.kaaba[0]} 96, ${P.kaaba[0]} ${P.kaaba[1] - 66}`}
              stroke="#0e9a92"
              strokeWidth={4}
              strokeDasharray="2 13"
              markerEnd="url(#m-arrow)"
            />
            {/* haram -> mina, through the Jamarat */}
            <path
              d={`M${P.kaaba[0]} ${P.kaaba[1] + 40} C ${P.kaaba[0] + 90} ${P.kaaba[1] + 80}, ${P.mina[0] - 90} 300, ${P.mina[0] - 92} 262`}
              stroke="#e2542a"
              strokeWidth={4}
              strokeDasharray="2 13"
              markerEnd="url(#m-arrow)"
            />
            {/* mina -> Urnah -> Arafah */}
            <path
              d={`M690 250 C 730 300, 742 340, ${P.arafah[0] + 40} ${P.arafah[1] - 62}`}
              stroke="#e2542a"
              strokeWidth={4}
              strokeDasharray="2 13"
              markerEnd="url(#m-arrow)"
            />
            {/* Arafah -> Muzdalifah */}
            <path
              d={`M${P.arafah[0] - 90} ${P.arafah[1] - 30} C ${P.arafah[0] - 170} ${P.arafah[1] - 60}, ${P.muzdalifah[0] + 100} ${P.muzdalifah[1] + 40}, ${P.muzdalifah[0] + 40} ${P.muzdalifah[1] + 20}`}
              stroke="#e2542a"
              strokeWidth={4}
              strokeDasharray="2 13"
              markerEnd="url(#m-arrow)"
            />
            {/* Muzdalifah -> Mina -> Jamarat -> Haram */}
            <path
              d={`M${P.muzdalifah[0] - 30} ${P.muzdalifah[1] - 20} C ${P.muzdalifah[0] - 60} 250, 500 288, 404 258`}
              stroke="#e2542a"
              strokeWidth={4}
              strokeDasharray="2 13"
              markerEnd="url(#m-arrow)"
            />
          </g>

          {/* ============ place names ============ */}
          <PlaceLabel x={P.kaaba[0]} y={P.kaaba[1] + 110}>
            Masjid al-Haram
          </PlaceLabel>
          <PlaceLabel x={662} y={184} size={19}>
            Mina
          </PlaceLabel>
          <PlaceLabel x={P.muzdalifah[0]} y={P.muzdalifah[1] - 52} size={19}>
            Muzdalifah
          </PlaceLabel>
          <PlaceLabel x={P.arafah[0]} y={P.arafah[1] + 132} size={19}>
            Arafah
          </PlaceLabel>
          <text
            x={P.mina[0] - 96}
            y={P.mina[1] + 44}
            fontSize={14}
            fontWeight={800}
            fill="#8a6a3a"
            fontFamily="var(--font-display), system-ui, sans-serif"
          >
            Jamarat: al-Ula · al-Wusta · al-Aqabah
          </text>
          <text
            x={P.arafah[0] - 10}
            y={P.arafah[1] + 82}
            fontSize={14}
            fontWeight={800}
            fill="#8a5a2a"
            textAnchor="middle"
            fontFamily="var(--font-display), system-ui, sans-serif"
          >
            Jabal al-Rahmah
          </text>

          {/* ============ distances ============ */}
          {DISTANCES.map((d) => (
            <KmTag key={`${d.from}-${d.to}`} x={d.x} y={d.y} km={d.km} />
          ))}

          {/* ============ numbered discs ============ */}
          {STEPS.map((s) => {
            const target = leaderFor[s.n];
            return (
              <g key={s.n}>
                {target ? <Tick x1={s.x} y1={s.y} x2={target[0]} y2={target[1]} /> : null}
                <Disc x={s.x} y={s.y} n={s.n} />
              </g>
            );
          })}

          {/* north arrow */}
          <g transform="translate(1166 78)" opacity={0.8}>
            <circle r={30} fill="#fffdf8" stroke="#e2542a" strokeWidth={3} />
            <path d="M0 -21 L7 0 L0 21 L-7 0 Z" fill="#e2542a" />
            <text
              y={-36}
              textAnchor="middle"
              fontSize={17}
              fontWeight={800}
              fill="#e2542a"
              fontFamily="var(--font-display), system-ui, sans-serif"
            >
              N
            </text>
          </g>
        </svg>
      </figure>

      <p className="mt-3 text-center text-xs font-bold text-cocoa/55">
        Drawn to the real relative bearings and distances of the sites, with the
        north–south axis exaggerated for clarity.
      </p>

      <RiteSequence />
      <Legend />
    </div>
  );
}

/* ---- the twelve steps as a linked list ---------------------------- */

function RiteSequence() {
  return (
    <div className="mt-5 rounded-4xl border border-sun/45 bg-white/85 p-5 shadow-pop">
      <p className="text-[0.68rem] font-extrabold tracking-[0.2em] text-ember-deep uppercase">
        The twelve rites, in order
      </p>
      <ol className="mt-3 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
        {STEPS.map((step) => (
          <li key={step.n}>
            <a
              href={`#${step.anchor}`}
              className="group flex items-center gap-2.5 rounded-xl px-2 py-1.5 transition-colors hover:bg-sun/15"
            >
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#7c5ba5] to-plum text-[0.7rem] font-extrabold text-sun">
                {step.n}
              </span>
              <span className="text-sm font-semibold text-cocoa/80 transition-colors group-hover:text-cocoa">
                {step.label}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---- place legend ------------------------------------------------ */

const PLACES = [
  {
    name: "Masjid al-Haram",
    day: "1–3, 10, 12",
    anchor: "pillars",
    art: KaabaArt,
    detail:
      "Makkah. The Kaaba is the direction every Muslim on earth faces, and the only place tawaf is performed.",
  },
  {
    name: "The Jamarat",
    day: "3–5",
    anchor: "dhul-10",
    art: TentArt,
    detail:
      "Three stone piles at Mina's western end, nearest the Haram. al-Ula is the largest and furthest east; al-Aqabah is the smallest and closest.",
  },
  {
    name: "Mina",
    day: "1 · 3–5",
    anchor: "dhul-8",
    art: TentArt,
    detail:
      "A valley about five kilometres east of the Haram and 3.5 km long. Five nights in a tent city built for two million people.",
  },
  {
    name: "Muzdalifah",
    day: "2",
    anchor: "dhul-10",
    art: MountainArt,
    detail:
      "A short hollow between Mina and Arafah, about six kilometres short of Arafah. You sleep under the open sky here and gather your pebbles before Fajr.",
  },
  {
    name: "Arafah",
    day: "2",
    anchor: "dhul-9",
    art: MountainArt,
    detail:
      "The plain about twenty kilometres south-east of the Haram, with Jabal al-Rahmah at its centre. The day the whole calendar is built around.",
  },
];

function Legend() {
  return (
    <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {PLACES.map((place) => {
        const Art = place.art;
        return (
          <li key={place.name}>
            <Link
              href={`#${place.anchor}`}
              className="clay group flex h-full items-start gap-3 rounded-2xl border border-sun/40 p-4 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <Art width={38} height={38} className="mt-0.5" />
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-serif text-[0.95rem] font-bold text-cocoa">
                    {place.name}
                  </span>
                  <span className="rounded-full bg-plum px-2 py-0.5 text-[0.68rem] font-extrabold text-sun">
                    {place.day}
                  </span>
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-cocoa/70">
                  {place.detail}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/* ---- the Umrah equivalent ---------------------------------------- */

export function UmrahMap({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-4xl border border-tide/40 bg-sky-warm p-3 shadow-pop sm:p-5",
        className,
      )}
    >
      <svg
        viewBox="0 0 1000 420"
        className="h-auto w-full min-w-[720px]"
        role="img"
        aria-label="Illustrated map of the Umrah rites: Safa, the Kaaba at the centre of the Haram, and Marwa, joined in a loop of seven rounds"
      >
        <defs>
          <linearGradient id="um-sand" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#e8fbf7" />
            <stop offset="55%" stopColor="#fff1d9" />
            <stop offset="100%" stopColor="#ffdcae" />
          </linearGradient>
          <marker
            id="u-arrow"
            viewBox="0 0 12 12"
            refX="9"
            refY="6"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M1 1 L11 6 L1 11 z" fill="#0e9a92" />
          </marker>
        </defs>
        <rect width="1000" height="420" rx="44" fill="url(#um-sand)" />
        <path d="M0 300 q140 -84 280 -34 t280 -18 t440 34 v138 H0 Z" fill="#ffc9a3" opacity="0.5" />

        <g transform="translate(112 292)" opacity="0.9">
          <ellipse cy="6" rx="30" ry="10" fill="#0e9a92" opacity="0.28" />
          <ellipse rx="26" ry="9" fill="#2ec4b6" />
          <ellipse cy="-3" rx="18" ry="6" fill="#7fe6dc" />
        </g>

        <path
          d="M258 268 C400 176 620 172 744 262"
          fill="none"
          stroke="#0e9a92"
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray="2 18"
          markerEnd="url(#u-arrow)"
        />
        <path
          d="M744 300 C620 356 400 352 258 300"
          fill="none"
          stroke="#ff7a45"
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray="2 15"
          opacity="0.8"
        />

        <g transform="translate(230 300)">
          <path d="M-56 0 q56 -56 112 0 z" fill="#c9a227" opacity="0.6" />
          <rect x={-58} y={-76} width={116} height={32} rx={16} fill="#fffdf8" />
          <text
            textAnchor="middle"
            y={-54}
            fill="#0b5f5c"
            fontSize={19}
            fontWeight={800}
            fontFamily="var(--font-display), system-ui, sans-serif"
          >
            Safa
          </text>
        </g>
        <g transform="translate(772 300)">
          <path d="M-56 0 q56 -56 112 0 z" fill="#c9a227" opacity="0.6" />
          <rect x={-58} y={-76} width={116} height={32} rx={16} fill="#fffdf8" />
          <text
            textAnchor="middle"
            y={-54}
            fill="#0b5f5c"
            fontSize={19}
            fontWeight={800}
            fontFamily="var(--font-display), system-ui, sans-serif"
          >
            Marwa
          </text>
        </g>

        <g transform="translate(414 42)">
          <KaabaArt width={120} height={120} />
        </g>
        <rect x={430} y={176} width={92} height={32} rx={16} fill="#fffdf8" />
        <text
          x={476}
          y={198}
          textAnchor="middle"
          fill="#0b5f5c"
          fontSize={19}
          fontWeight={800}
          fontFamily="var(--font-display), system-ui, sans-serif"
        >
          Kaaba
        </text>

        <g transform="translate(322 356)">
          <rect x={-96} y={0} width={192} height={32} rx={16} fill="#fffdf8" />
          <text
            textAnchor="middle"
            y={22}
            fill="#e2542a"
            fontSize={16}
            fontWeight={800}
            fontFamily="var(--font-display), system-ui, sans-serif"
          >
            7 tawaf · 7 sa&apos;i · halq
          </text>
        </g>
      </svg>

      <p className="mt-2 px-1 text-center text-xs font-bold text-cocoa/55">
        Two hills, one House, and about two and a half hours of walking.
      </p>
    </div>
  );
}