"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import HeroExploded, { type Group } from "./HeroExploded";
import { useReducedMotionSafe } from "../case-studies/useReducedMotionSafe";

const ACCENT = "#3631F5";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

/* Says what I work on, not a general claim. Each group of words lights up while the exploded
 * view beside it shows the matching object. (Earlier hero ideas are kept outside the site in
 * assets-src/hero-trials.) */
const HEADLINE: { w: string; g?: Group }[] = [
  { w: "I" },
  { w: "design", g: "ai" },
  { w: "complex", g: "logo" },
  { w: "products,", g: "logo" },
  { w: "from" },
  { w: "bitcoin", g: "bitcoin" },
  { w: "trades", g: "bitcoin" },
  { w: "to" },
  { w: "paper", g: "paper" },
  { w: "machines", g: "paper" },
  { w: "and" },
  { w: "ships.", g: "ship" },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};
const word = {
  hidden: { y: "110%" },
  visible: { y: 0, transition: { duration: 0.7, ease } },
};

function Word({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
      <motion.span variants={word} className="inline-block">
        {children}
      </motion.span>
    </span>
  );
}

export default function V2Hero() {
  const reduced = useReducedMotionSafe();
  const [lit, setLit] = useState<Group>("paper");
  return (
    <section
      className="relative flex min-h-[max(100svh,760px)] overflow-hidden lg:min-h-[max(100svh,640px)] lg:items-center"
      /* A very soft glow behind the exploded view, and a little light from the top. */
      style={{ background: "radial-gradient(55% 65% at 76% 56%, rgba(54,49,245,0.075), rgba(54,49,245,0) 70%), linear-gradient(to bottom, rgba(255,255,255,0.6), rgba(255,255,255,0) 55%)" }}
    >
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pb-16 pt-28 md:pt-36 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:items-center lg:gap-12 lg:py-28">
        <div className="max-w-[35rem]">
          {/* Status pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="flex items-center gap-3 mb-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 backdrop-blur px-3 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-[family-name:var(--font-inter)] text-xs text-[#0a0a0a]/70">
                Available for work
              </span>
            </span>
            <span className="inline-flex items-center rounded-full border border-black/10 bg-white/60 backdrop-blur px-3 py-1.5 font-[family-name:var(--font-inter)] text-xs text-[#0a0a0a]/70">
              Based in Tampere
            </span>
          </motion.div>

          {/* Headline with line reveal */}
          <motion.h1
            variants={container}
            initial="hidden"
            animate="visible"
            className="font-[family-name:var(--font-inter)] font-semibold tracking-tight text-[#0a0a0a]"
            style={{
              fontSize: "clamp(2.3rem, 4.4vw, 3.6rem)",
              lineHeight: 1.08,
            }}
          >
            {/* Real spaces between the words, so screen readers and search engines read a sentence. */}
            {HEADLINE.map((x, i) => (
              <span key={i}>
                {i > 0 && " "}
                <Word>
                  <span
                    className="transition-colors duration-700"
                    style={x.g && x.g === lit ? { color: ACCENT } : undefined}
                  >
                    {x.w}
                  </span>
                </Word>
              </span>
            ))}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9, ease }}
            className="mt-6 font-[family-name:var(--font-inter)] text-base text-[#0a0a0a]/60 md:text-lg"
          >
            UX designer at Valmet. Before that, LocalBitcoins.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease }}
          className="mt-12 lg:mt-0"
        >
          <HeroExploded reduced={reduced} onShape={setLit} />
        </motion.div>
      </div>

      {/* A quiet pointer to the work below. */}
      <motion.a
        href="#work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.6 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 font-[family-name:var(--font-inter)] text-xs text-[#0a0a0a]/50 transition-colors hover:text-[#0a0a0a] lg:flex"
      >
        Selected work
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="motion-safe:animate-bounce">
          <path d="M8 3v10M4 9l4 4 4-4" />
        </svg>
      </motion.a>
    </section>
  );
}
