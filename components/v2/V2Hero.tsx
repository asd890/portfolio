"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import HandNote from "./HandNote";
import HandMark, { type MarkKind } from "./HandMark";
import HeroInk from "./HeroInk";
import ToolPill from "./ToolPill";
import { useReducedMotionSafe } from "../case-studies/useReducedMotionSafe";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

/* One confident colour and big type: a purple panel with the headline in large white
 * letters, and a short note in Ahmed's own handwriting that writes itself once. Soft
 * lighter and deeper purples drift slowly behind it for depth. (Earlier heroes are kept
 * outside the site in assets-src/hero-trials.) */
type PeekId = "lbc" | "valmet" | "nibnote";
const HEADLINE: { w: string; peek?: PeekId; mark?: MarkKind }[] = [
  { w: "I" },
  { w: "design" },
  { w: "complex", mark: "underline" },
  { w: "products," },
  { w: "from" },
  { w: "bitcoin", peek: "lbc" },
  { w: "trades", peek: "lbc" },
  { w: "to" },
  { w: "paper", peek: "valmet" },
  { w: "machines", peek: "valmet" },
  { w: "and" },
  { w: "ships.", mark: "circle" },
];

/* Experiment "peek": pointing at a phrase shows a small picture of that work by the
 * cursor, and the phrase opens the case study. The previews use the full-colour pictures
 * (the same ones the cards show on hover). Ships stay in words, on purpose. */
const PEEKS: Record<PeekId, { href: string; src: string; label: string }> = {
  lbc: {
    href: "/projects/localbitcoins",
    src: "/projects/lbc-thumb8-bright.jpg",
    label: "LocalBitcoins",
  },
  valmet: {
    href: "/projects/valmet",
    src: "/projects/valmet/thumb16-bright.jpg",
    label: "Valmet",
  },
  nibnote: {
    href: "/projects/nibnote",
    src: "/projects/nibnote/thumb12-bright.jpg",
    label: "Nibnote",
  },
};

/* Experiments are previews only, switched on in the address bar, for example
 * /?hero=marks, /?hero=ink, or both: /?hero=marks,ink. Peek (approved 2026-12-30) is
 * always on; /?hero=none shows the hero without it. */
type Exp = "peek" | "marks" | "ink";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } },
};
const word = {
  hidden: { y: "110%" },
  visible: { y: 0, transition: { duration: 0.7, ease } },
};

export default function V2Hero() {
  const reduced = useReducedMotionSafe();
  const box = useRef<HTMLElement>(null);
  const [exp, setExp] = useState<Set<Exp>>(new Set());
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("hero") ?? "";
    const all: Exp[] = ["peek", "marks", "ink"];
    // Peek is part of the approved hero; ?hero=none turns everything off to compare.
    const picked =
      q === "all"
        ? all
        : (q.split(",").filter((x) => (all as string[]).includes(x)) as Exp[]);
    setExp(new Set(q === "none" ? [] : ["peek", ...picked]));
  }, []);

  // The peek picture follows the pointer with a little lag.
  const [peek, setPeek] = useState<PeekId | null>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 300, damping: 30 });
  const sy = useSpring(py, { stiffness: 300, damping: 30 });
  const follow = (x: number, y: number) => {
    const b = box.current?.getBoundingClientRect();
    if (!b) return;
    px.set(x - b.left + 24);
    // Open above the pointer when there is no room below (the picture is about 270px tall).
    const below = y - b.top + 24;
    py.set(below + 290 > b.height ? y - b.top - 290 : below);
  };

  // Group the words so each peek phrase is one link.
  const groups: {
    peek?: PeekId;
    words: { w: string; mark?: MarkKind; i: number }[];
  }[] = [];
  HEADLINE.forEach((x, i) => {
    const last = groups[groups.length - 1];
    const key = exp.has("peek") ? x.peek : undefined;
    if (last && key && last.peek === key)
      last.words.push({ w: x.w, mark: x.mark, i });
    else groups.push({ peek: key, words: [{ w: x.w, mark: x.mark, i }] });
  });
  const wordEl = (
    x: { w: string; mark?: MarkKind; i: number },
    link = false,
  ) => (
    <span className="relative inline-block">
      <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
        <motion.span
          variants={word}
          className={`inline-block ${link ? "underline decoration-white/35 decoration-[0.06em] underline-offset-[0.12em] transition-[text-decoration-color] duration-300 group-hover/peek:decoration-white" : ""}`}
        >
          {x.w}
        </motion.span>
      </span>
      {/* On wide screens the handwritten note hangs off the end of the last word ("ships."),
          so it follows the word wherever the headline breaks. */}
      {x.i === HEADLINE.length - 1 && (
        <span className="pointer-events-none absolute left-full top-[42%] ml-[0.22em] hidden -rotate-3 lg:block">
          <HandNote reduced={reduced} className="h-auto w-[clamp(18rem,27vw,25rem)] max-w-none" />
        </span>
      )}
      {exp.has("marks") && x.mark && (
        <HandMark
          kind={x.mark}
          reduced={reduced}
          delay={x.mark === "underline" ? 1.2 : 1.7}
        />
      )}
    </span>
  );

  return (
    <div className="px-2 pt-2 md:px-3 md:pt-3">
      <section
        ref={box}
        onPointerMove={(e) => peek && follow(e.clientX, e.clientY)}
        className="relative flex min-h-[max(92svh,640px)] overflow-hidden rounded-[28px] bg-[#3631F5] md:rounded-[36px] lg:items-center"
      >
        {/* Depth: a lighter and a deeper purple drifting slowly, and a fine grain. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="hero-drift-a absolute left-[40%] top-[-20%] h-[56rem] w-[56rem] rounded-full blur-2xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(150,140,255,0.55), rgba(150,140,255,0.15) 55%, transparent)",
            }}
          />
          <div
            className="hero-drift-b absolute -left-[20%] bottom-[-45%] h-[50rem] w-[50rem] rounded-full blur-2xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(20,12,140,0.6), rgba(20,12,140,0.15) 60%, transparent)",
            }}
          />
          <div
            className="hero-drift-c absolute bottom-[-40%] right-[-10%] h-[40rem] w-[54rem] rounded-full blur-2xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(110,170,255,0.35), transparent)",
            }}
          />
          <div className="hero-grain absolute inset-0 opacity-[0.12] mix-blend-soft-light" />
        </div>
        {exp.has("ink") && <HeroInk area={box} />}

        <div className="relative z-10 mx-auto w-full max-w-[1000px] px-4 pb-20 pt-32 md:px-3 md:pt-40 lg:py-32">
          {/* Status pills */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="mb-8 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-[family-name:var(--font-inter)] text-xs text-white/85">
                Available for work
              </span>
            </span>
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-[family-name:var(--font-inter)] text-xs text-white/85 backdrop-blur">
              Based in Tampere
            </span>
            <ToolPill />
          </motion.div>

          <div className="relative">

            <motion.h1
              variants={container}
              initial="hidden"
              animate="visible"
              className="max-w-[14ch] font-[family-name:var(--font-inter)] font-semibold tracking-[-0.035em] text-white"
              style={{
                fontSize: "clamp(2.9rem, 7.4vw, 7rem)",
                lineHeight: 0.98,
              }}
            >
              {groups.map((g, gi) => (
                <span key={gi}>
                  {gi > 0 && " "}
                  {g.peek ? (
                    <Link
                      href={PEEKS[g.peek].href}
                      onPointerEnter={(e) => {
                        follow(e.clientX, e.clientY);
                        setPeek(g.peek!);
                      }}
                      onPointerLeave={() => setPeek(null)}
                      onFocus={(e) => {
                        const r = e.currentTarget.getBoundingClientRect();
                        follow(r.left, r.bottom);
                        setPeek(g.peek!);
                      }}
                      onBlur={() => setPeek(null)}
                      className="group/peek cursor-none rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      {g.words.map((x, k) => (
                        <span key={x.i}>
                          {k > 0 && " "}
                          {wordEl(x, true)}
                        </span>
                      ))}
                    </Link>
                  ) : (
                    wordEl(g.words[0])
                  )}
                </span>
              ))}
            </motion.h1>
          </div>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9, ease }}
              className="font-[family-name:var(--font-inter)] text-base text-white/75 md:text-lg"
            >
              UX designer at Valmet. Before that, LocalBitcoins.
            </motion.p>
            {/* On phones and tablets the note sits here, under the headline. */}
            <div className="pointer-events-none -rotate-3 pl-1.5 lg:hidden">
              <HandNote
                reduced={reduced}
                delay={1.3}
                className="h-auto w-72 max-w-full"
              />
            </div>
          </div>
        </div>

        {exp.has("peek") && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-20 w-[min(20rem,32vw)]"
            style={{ x: sx, y: sy }}
            initial={false}
            animate={{
              opacity: peek ? 1 : 0,
              scale: peek ? 1 : 0.85,
              rotate: peek ? -4 : -10,
            }}
            transition={{ duration: 0.25, ease }}
          >
            {(["lbc", "valmet", "nibnote"] as PeekId[]).map((id) => (
              <div
                key={id}
                className={`${peek === id ? "block" : "hidden"} overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_24px_50px_-20px_rgba(10,5,60,.6)]`}
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl">
                  <Image
                    src={PEEKS[id].src}
                    alt=""
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                </div>
                <p className="px-2 pb-1 pt-2 font-[family-name:var(--font-inter)] text-xs font-medium text-[#0a0a0a]">
                  {PEEKS[id].label} case study →
                </p>
              </div>
            ))}
          </motion.div>
        )}

        {/* A quiet pointer to the work below. */}
        <motion.a
          href="#work"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.6 }}
          className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 font-[family-name:var(--font-inter)] text-xs text-white/60 transition-colors hover:text-white lg:flex"
        >
          Selected work
          <svg
            viewBox="0 0 16 16"
            width="14"
            height="14"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="motion-safe:animate-bounce"
          >
            <path d="M8 3v10M4 9l4 4 4-4" />
          </svg>
        </motion.a>
      </section>
    </div>
  );
}
