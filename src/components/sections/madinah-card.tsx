"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function MadinahCard() {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-2xl border border-amber-500/20 bg-night shadow-luxe"
    >
      <div className="relative aspect-[4/3] w-full lg:aspect-[4/5]">
        <Image
          src="/images/masjid-an-nabawi.jpg"
          alt="Masjid an-Nabawi, the Prophet's Mosque in Madinah"
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          quality={80}
          className="object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent"
          aria-hidden="true"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <p className="text-[0.68rem] font-semibold tracking-[0.28em] text-gold-light uppercase">
          Madinah Munawwarah
        </p>
        <p className="mt-1.5 font-serif text-xl text-white sm:text-2xl">
          Masjid an-Nabawi
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-white/70">
          The journey begins with intention — and every saved rupee is written as one.
        </p>
      </div>
    </motion.div>
  );
}
