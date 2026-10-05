import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

type ArtProps = SVGProps<SVGSVGElement>;

/*
 * Chunky, warm-lit landmark art. Everything is drawn to read at 56–120px,
 * so each piece fills its viewBox and drops fine detail that would turn to
 * mush at pin size.
 */

export function KaabaArt({ className, ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn("shrink-0", className)} aria-hidden="true" {...props}>
      <ellipse cx="50" cy="92" rx="34" ry="5" fill="#3d2a56" opacity="0.16" />
      {/* top face */}
      <path d="M20 40 L36 24 L80 24 L64 40 Z" fill="#55555f" />
      {/* right face */}
      <path d="M64 40 L80 24 L80 78 L64 90 Z" fill="#191921" />
      {/* front face */}
      <rect x="20" y="40" width="44" height="50" rx="4" fill="#26262f" />
      {/* kiswa gold band, front + right */}
      <path d="M20 54 h44 v11 H20 Z" fill="#ffc53d" />
      <path d="M64 59 L80 45 L80 56 L64 70 Z" fill="#e9a825" />
      <path
        d="M25 59.5 h34 M67 62 L77 52"
        stroke="#3d2a56"
        strokeWidth="1.4"
        strokeDasharray="2 2.6"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* door */}
      <rect x="35" y="70" width="14" height="20" rx="2.5" fill="#ffc53d" />
      <rect x="37" y="72" width="10" height="16" rx="1.5" fill="#8a6320" opacity="0.55" />
      {/* warm rim light */}
      <path d="M20 41.5 h44" stroke="#ffe08a" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      {/* tawaf sparks */}
      <circle cx="88" cy="16" r="3.4" fill="#ffc53d" />
      <circle cx="94" cy="28" r="1.9" fill="#ff7a45" />
      <circle cx="12" cy="22" r="2.6" fill="#2ec4b6" />
    </svg>
  );
}

export function TentArt({ className, ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn("shrink-0", className)} aria-hidden="true" {...props}>
      <ellipse cx="50" cy="90" rx="34" ry="5" fill="#3d2a56" opacity="0.16" />
      {/* canopy: four bold stripes */}
      <path d="M50 12 L88 66 L12 66 Z" fill="#fff6e9" />
      <path d="M50 12 L64 66 L36 66 Z" fill="#ffc53d" />
      <path d="M50 12 L88 66 L64 66 Z" fill="#ff7a45" />
      <path d="M50 12 L36 66 L12 66 Z" fill="#2ec4b6" />
      <path
        d="M50 12 L88 66"
        stroke="#c94f1c"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.3"
      />
      <path
        d="M50 12 L12 66"
        stroke="#0b7d76"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.3"
      />
      {/* scalloped hem */}
      <path
        d="M12 66 q9 8 18 0 q9 8 18 0 q9 8 18 0 q9 8 18 0"
        stroke="#ff7a45"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      {/* entrance */}
      <path d="M39 66 h22 l-6 24 h-10 Z" fill="#4a3728" />
      <path d="M50 66 v24" stroke="#ffc53d" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
      {/* lantern on the pole */}
      <path d="M88 66 V48" stroke="#8a6a2a" strokeWidth="2" strokeLinecap="round" />
      <circle cx="88" cy="44" r="5" fill="#ffc53d" />
      <circle cx="88" cy="44" r="2" fill="#fff6e9" />
    </svg>
  );
}

export function MountainArt({ className, ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn("shrink-0", className)} aria-hidden="true" {...props}>
      <ellipse cx="50" cy="92" rx="32" ry="5" fill="#3d2a56" opacity="0.18" />
      {/* far ridge for depth */}
      <path d="M8 90 L32 54 L48 74 L60 62 L92 90 Z" fill="#ffc07a" opacity="0.8" />
      {/* main peak: shadow side first, then the sunlit side over it */}
      <path d="M10 90 L50 16 L90 90 Z" fill="#c98b52" />
      <path d="M50 16 L90 90 Z" fill="#ffb765" />
      <path d="M50 16 L66 90 L38 90 Z" fill="#ff7a45" opacity="0.5" />
      {/* snow cap */}
      <path d="M50 16 L62 32 L50 38 L38 32 Z" fill="#fffdf8" />
      <path d="M50 16 L58 26 L50 30 Z" fill="#e6f3ff" />
      {/* ridge definition */}
      <path d="M50 16 L90 90" stroke="#c94f1c" strokeWidth="1.8" strokeLinecap="round" opacity="0.4" />
      <path d="M50 16 L10 90" stroke="#8a5a2a" strokeWidth="1.8" strokeLinecap="round" opacity="0.3" />
      {/* plateau pilgrims, big enough to read */}
      <path d="M4 90 h92 v6 H4 Z" fill="#e2542a" opacity="0.65" />
      <g fill="#3d2a56" opacity="0.7">
        <circle cx="34" cy="84" r="3.4" />
        <path d="M30 90 v-4 a4 4 0 0 1 8 0 v4 Z" />
        <circle cx="66" cy="85" r="3" />
        <path d="M62.5 90 v-3.5 a3.5 3.5 0 0 1 7 0 v3.5 Z" />
      </g>
    </svg>
  );
}

/** The three stone piles at the Jamarat. */
export function JamrahArt({ className, ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn("shrink-0", className)} aria-hidden="true" {...props}>
      <ellipse cx="50" cy="92" rx="34" ry="5" fill="#3d2a56" opacity="0.16" />
      {/* Aqabah — the largest, nearest the Kaaba */}
      <g>
        <path d="M12 84 q0 -34 16 -34 q16 0 16 34 Z" fill="#b08a5e" />
        <path d="M12 84 q0 -34 16 -34 q6 0 10 10 q-8 22 -8 24 Z" fill="#d8b183" />
        <path d="M12 84 h32" stroke="#8a6a3a" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* middle pile */}
      <g>
        <path d="M38 84 q0 -24 12 -24 q12 0 12 24 Z" fill="#b08a5e" />
        <path d="M38 84 q0 -24 12 -24 q5 0 8 8 q-7 15 -7 16 Z" fill="#d8b183" />
        <path d="M38 84 h24" stroke="#8a6a3a" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* first pile */}
      <g>
        <path d="M62 84 q0 -18 10 -18 q10 0 10 18 Z" fill="#b08a5e" />
        <path d="M62 84 q0 -18 10 -18 q4 0 6 6 q-6 12 -6 12 Z" fill="#d8b183" />
        <path d="M62 84 h20" stroke="#8a6a3a" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* pebbles in flight */}
      <circle cx="86" cy="40" r="4" fill="#ffc53d" />
      <circle cx="94" cy="54" r="2.8" fill="#ff7a45" />
      <circle cx="80" cy="26" r="2.2" fill="#2ec4b6" />
      <path
        d="M70 22 q6 -6 12 -4"
        stroke="#e2542a"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="1 6"
      />
    </svg>
  );
}

export function PilgrimArt({ className, ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 100 130" className={cn("shrink-0", className)} aria-hidden="true" {...props}>
      <ellipse cx="50" cy="122" rx="24" ry="5" fill="#3d2a56" opacity="0.16" />
      {/* arms raised in dua */}
      <path d="M30 48 L13 32" stroke="#e8b98d" strokeWidth="8" strokeLinecap="round" />
      <path d="M70 48 L87 32" stroke="#e8b98d" strokeWidth="8" strokeLinecap="round" />
      <circle cx="12" cy="30" r="5.5" fill="#e8b98d" />
      <circle cx="88" cy="30" r="5.5" fill="#e8b98d" />
      {/* body */}
      <path
        d="M50 34 c-14 0 -21 10 -21 24 v28 h42 V58 c0 -14 -7 -24 -21 -24 Z"
        fill="#fffdf8"
      />
      <path d="M29 46 h42 v10 H29 Z" fill="#ffc53d" />
      <path d="M50 34 v52" stroke="#e6d6bd" strokeWidth="1.8" strokeLinecap="round" />
      {/* head */}
      <circle cx="50" cy="20" r="13" fill="#e8b98d" />
      <path d="M37 17 a13 13 0 0 1 26 0 Z" fill="#fffdf8" stroke="#e2542a" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M45 24 q5 4 10 0" stroke="#8a5a3a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function CamelArt({ className, ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 120 100" className={cn("shrink-0", className)} aria-hidden="true" {...props}>
      <ellipse cx="60" cy="90" rx="40" ry="5" fill="#3d2a56" opacity="0.16" />
      <circle cx="20" cy="22" r="10" fill="#ffc53d" opacity="0.9" />
      <circle cx="20" cy="22" r="16" fill="#ffc53d" opacity="0.2" />
      {/* humps */}
      <path
        d="M40 50 q8 -16 16 -3 q10 -14 18 1"
        fill="#d99a5e"
        stroke="#a06c3c"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* neck + head */}
      <path d="M80 52 q10 -5 13 -19" stroke="#d99a5e" strokeWidth="10" strokeLinecap="round" fill="none" />
      <circle cx="96" cy="28" r="7.5" fill="#d99a5e" />
      <path d="M102 27 q7 1 6 7" stroke="#a06c3c" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="97" cy="25" r="1.6" fill="#3d2a56" />
      {/* body */}
      <path d="M32 54 q-6 13 3 21 h44 q9 -2 9 -11 q0 -8 -8 -10 z" fill="#d99a5e" />
      {/* legs */}
      <path d="M42 75 v14 M54 75 v14 M74 75 v14 M83 75 v14" stroke="#c98b52" strokeWidth="6" strokeLinecap="round" />
      {/* tail */}
      <path d="M32 58 q-6 8 -2 14" stroke="#a06c3c" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* saddle blanket */}
      <path d="M44 50 h20 v12 h-20 Z" fill="#2ec4b6" />
    </svg>
  );
}

export function SunArt({ className, ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn("shrink-0", className)} aria-hidden="true" {...props}>
      <g stroke="#ffc53d" strokeWidth="6" strokeLinecap="round">
        <path d="M50 4 v11 M50 85 v11 M4 50 h11 M85 50 h11" />
        <path d="M18 18 l8 8 M74 74 l8 8 M82 18 l-8 8 M26 74 l-8 8" />
      </g>
      <circle cx="50" cy="50" r="27" fill="#ffc53d" />
      <circle cx="50" cy="50" r="20" fill="#ffd97a" />
      <circle cx="43" cy="46" r="3" fill="#7a5a1e" />
      <circle cx="57" cy="46" r="3" fill="#7a5a1e" />
      <path d="M42 58 q8 8 16 0" stroke="#7a5a1e" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function LanternArt({ className, ...props }: ArtProps) {
  return (
    <svg viewBox="0 0 100 130" className={cn("shrink-0", className)} aria-hidden="true" {...props}>
      <path d="M50 4 v12" stroke="#5b3f7a" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M36 20 h28 l5 11 H31 Z" fill="#5b3f7a" />
      <circle cx="50" cy="58" r="30" fill="#ffc53d" opacity="0.14" />
      <path
        d="M31 33 h38 v48 a19 19 0 0 1 -38 0 Z"
        fill="#ffc53d"
        opacity="0.3"
      />
      <path
        d="M31 33 h38 v48 a19 19 0 0 1 -38 0 Z"
        fill="none"
        stroke="#ffc53d"
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="57" r="12" fill="#ffe08a" />
      <path d="M31 76 h38" stroke="#ffc53d" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M37 90 h26 l-5 16 H42 Z" fill="#5b3f7a" />
    </svg>
  );
}

/**
 * Horizon silhouette. Meant to be stretched wide and short
 * (`preserveAspectRatio="none"` + a fixed height), so it reads as a
 * background band rather than a picture.
 */
export function HillsArt({ className, ...props }: ArtProps) {
  return (
    <svg
      viewBox="0 0 200 70"
      preserveAspectRatio="none"
      className={cn("shrink-0", className)}
      aria-hidden="true"
      {...props}
    >
      <path d="M0 70 q30 -52 62 -52 t62 52 z" fill="#ffd9a8" />
      <path d="M52 70 q36 -44 70 -44 t78 44 z" fill="#ffc9a3" opacity="0.85" />
      <circle cx="168" cy="14" r="9" fill="#ffc53d" />
    </svg>
  );
}

/**
 * Star field. Dots must never scale with the container, so render this at its
 * natural aspect rather than stretching — or use the `.bg-stars-warm` utility,
 * which is fixed-pixel and therefore correct at any width.
 */
export function StarsArt({ className, ...props }: ArtProps) {
  const stars = [
    [16, 18, 2.6],
    [50, 34, 1.8],
    [84, 12, 2.4],
    [116, 40, 1.6],
    [148, 20, 2.8],
    [176, 48, 1.8],
    [32, 54, 1.6],
    [96, 60, 2],
    [138, 62, 1.6],
  ] as const;
  return (
    <svg viewBox="0 0 200 70" className={cn("shrink-0", className)} aria-hidden="true" {...props}>
      {stars.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#ffd97a" opacity={0.4 + (i % 3) * 0.2} />
      ))}
    </svg>
  );
}