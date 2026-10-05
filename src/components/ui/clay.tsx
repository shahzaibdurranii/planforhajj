import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "cream" | "sand" | "plum" | "tide";

const SURFACE: Record<Tone, string> = {
  cream: "clay",
  sand: "clay-sand",
  plum: "clay-plum",
  tide: "clay-tide",
};

export function ClayCard({
  children,
  className,
  tone = "cream",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  tone?: Tone;
  as?: "div" | "article" | "section" | "li";
}) {
  return (
    <Tag className={cn("rounded-3xl border border-border/70", SURFACE[tone], className)}>
      {children}
    </Tag>
  );
}

/**
 * The chunky 3D icon chip. `base` is the solid colour of the extruded edge
 * underneath the face — set it per tone so it reads like a moulded object.
 */
export function ClayBadge({
  children,
  className,
  tone = "tide",
  size = "md",
}: {
  children: ReactNode;
  className?: string;
  tone?: "sun" | "ember" | "tide" | "plum" | "berry";
  size?: "sm" | "md" | "lg";
}) {
  const face: Record<typeof tone, string> = {
    sun: "bg-gradient-to-b from-#ffe08a to-#ffc53d text-#4a3728",
    ember: "bg-gradient-to-b from-#ffb185 to-#ff7a45 text-white",
    tide: "bg-gradient-to-b from-#7fe6dc to-#2ec4b6 text-#0b3f3c",
    plum: "bg-gradient-to-b from-#7c5ba5 to-#3d2a56 text-#ffc53d",
    berry: "bg-gradient-to-b from-#ffa3c2 to-#ff5d8f text-white",
  };
  const base: Record<typeof tone, string> = {
    sun: "#e2a413",
    ember: "#d1551f",
    tide: "#12857c",
    plum: "#2a1c3d",
    berry: "#cf3563",
  };
  const dims = {
    sm: "size-9",
    md: "size-11",
    lg: "size-14",
  } as const;

  return (
    <span
      style={{ "--toyo-base": base[tone] } as React.CSSProperties}
      className={cn(
        "toyo inline-grid shrink-0 place-items-center rounded-2xl",
        face[tone],
        dims[size],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Big soft rounded pill used for filters, chips and CTAs. */
export function SoftPill({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-white px-3.5 py-1.5 text-xs font-bold",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Dashed "path" divider used between map stops. */
export function TrailDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn("flex items-center gap-2", className)}
      aria-hidden="true"
    >
      {Array.from({ length: 7 }).map((_, i) => (
        <span
          key={i}
          className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-sun to-ember/60"
          style={{ opacity: 1 - i * 0.11 }}
        />
      ))}
    </div>
  );
}