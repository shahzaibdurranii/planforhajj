"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, y = 26, className }: RevealProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "light",
}: SectionHeadingProps) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Reveal y={16}>
        <p
          className={`text-xs font-semibold tracking-[0.28em] uppercase ${
            dark ? "text-gold-light" : "text-gold-deep"
          }`}
        >
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.08} y={20}>
        <h2
          className={`mt-4 font-serif text-3xl leading-[1.15] font-medium tracking-tight sm:text-4xl lg:text-[2.75rem] ${
            dark ? "text-white" : "text-night"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {intro ? (
        <Reveal delay={0.14} y={20}>
          <p
            className={`mt-4 text-base leading-relaxed sm:text-lg ${
              dark ? "text-white/70" : "text-muted-foreground"
            }`}
          >
            {intro}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
