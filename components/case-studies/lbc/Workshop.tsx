"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useReducedMotionSafe } from "../useReducedMotionSafe";

/* The branding workshop, from the real material: the six worksheets people filled in by hand
 * (photos from the workshop board), and the real sticky notes from the same board. The notes
 * start scattered and group themselves into themes, the way an affinity map works. Spelling is
 * lightly corrected; no names are shown. */

const inter = "font-[family-name:var(--font-inter)]";

/* ---------------------------------------------------------- the worksheets */

const SHEETS = [1, 2, 3, 4, 5, 6].map((n) => `/projects/lbc-brand/workshop/sheet-${n}.jpg`);

export function Worksheets() {
  const [at, setAt] = useState(2);
  const reduced = useReducedMotionSafe();
  const n = SHEETS.length;
  return (
    <div className="rounded-3xl bg-[#DCEDFA] p-4 md:p-8">
      <div className="relative mx-auto w-full overflow-hidden" style={{ aspectRatio: "16 / 10" }}>
        {SHEETS.map((src, i) => {
          /* The chosen sheet sits in front; the others fan out behind it, like papers on a table. */
          const d = i - at;
          const front = d === 0;
          const x = 50 + d * 13;
          const rot = front ? 0 : d * 4 + (i % 2 ? 2 : -2);
          const scale = front ? 1 : 0.78 - Math.min(Math.abs(d), 3) * 0.04;
          return (
            <button
              key={src}
              type="button"
              onClick={() => setAt(i)}
              aria-label={`Worksheet ${i + 1} of ${n}${front ? ", shown in front" : ""}`}
              aria-pressed={front}
              className="absolute top-1/2 w-[62%] overflow-hidden rounded-lg bg-white"
              style={{
                left: `${x}%`,
                transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${scale})`,
                zIndex: 10 - Math.abs(d),
                boxShadow: front ? "0 30px 60px rgba(40,30,10,.35)" : "0 12px 26px rgba(40,30,10,.25)",
                transition: reduced ? "none" : "left .6s cubic-bezier(.22,1,.36,1), transform .6s cubic-bezier(.22,1,.36,1), box-shadow .6s",
                aspectRatio: "4 / 3",
              }}
            >
              <Image src={src} alt={front ? "A worksheet filled in by hand: what the company does, how, and why it exists" : ""} fill sizes="(max-width: 768px) 70vw, 640px" quality={90} className="object-cover" />
              {!front && <span className="absolute inset-0 bg-white/20" />}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className={`${inter} text-sm text-[#00375D]/65`}>Six of the worksheets, filled in by hand. Pick one to read it.</p>
        <div className="flex gap-2">
          {[-1, 1].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setAt((a) => (a + s + n) % n)}
              aria-label={s < 0 ? "Previous worksheet" : "Next worksheet"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white ring-1 ring-[#00375D]/15 hover:ring-[#00375D]/45"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={s < 0 ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- the sticky notes */

const GROUPS = [
  {
    t: "How people feel when they use us",
    c: "#DCEDFA",
    notes: [
      "Safety, relief, excitement",
      "Belong to the movement that is changing the world for the better",
      "Get wealthy while possibly contributing to the world",
      "Financial freedom, opportunity, security",
      "Safety, novelty, rebelness, hope, opportunity",
      "Be trendy, be with the times",
    ],
  },
  {
    t: "What makes us different",
    c: "#FFE2C7",
    notes: [
      "“The craigslist of crypto”",
      "We were the first ones",
      "Everyone is here (global)",
      "LBC is always the first option when a new market emerges",
      "Lots of customers in every single country",
      "Get BTC your way: your currency, your payment methods",
    ],
  },
  {
    t: "The market around us",
    c: "#FFFFFF",
    notes: [
      "Everyone knows of crypto, but no one knows about crypto",
      "FOMO: people want to jump on the train",
      "The world situation is pushing people to look for financial alternatives",
      "The bitcoin price affects most people’s decisions",
      "Fast-paced, constantly evolving, unpredictable, exciting",
      "Getting kids and the elderly into the industry",
    ],
  },
  {
    t: "What we offer",
    c: "#FADAD6",
    notes: [
      "Pooling liquidity (buyers and sellers)",
      "Offer security (escrow)",
      "Store value (wallet)",
      "On and off ramp between fiat and crypto",
      "Secure exchange, global reach",
      "Reliable, trustworthy. Easy, secure, fast",
    ],
  },
];

/* A fixed shuffle, so the scattered board looks the same on the server and in the browser. */
function seeded(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export function StickyBoard() {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  const [grouped, setGrouped] = useState(false);
  const [all, setAll] = useState(false);
  const reduced = useReducedMotionSafe();
  const seen = useInView(box, { once: true, amount: 0.15 });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  /* Group the notes as soon as the board comes into view. */
  useEffect(() => {
    if (!seen) return;
    const t = window.setTimeout(() => setGrouped(true), reduced ? 0 : 350);
    return () => clearTimeout(t);
  }, [seen, reduced]);

  const cols = w >= 760 ? 2 : 1;
  const gap = 16;
  const head = 34;
  const groupW = (w - gap * (cols - 1)) / cols;
  /* Three notes to a row, or two on a narrow phone, so the longer notes still fit. */
  const per = groupW < 420 ? 2 : 3;
  const noteW = Math.floor((groupW - 8 * (per - 1)) / per);
  const noteH = Math.max(110, Math.round(noteW * (per === 2 ? 0.74 : 0.95)));
  // One row per theme to start; all six notes per theme when opened.
  const shown = all ? 6 : per;
  const lines = Math.ceil(shown / per);
  const groupH = head + lines * noteH + (lines - 1) * 8;
  const rows = Math.ceil(GROUPS.length / cols);
  const H = rows * groupH + (rows - 1) * gap;

  return (
    <div className="rounded-3xl bg-white p-4 ring-1 ring-[#00375D]/[0.06] md:p-8" style={{ backgroundImage: "radial-gradient(rgba(0,55,93,.12) 1px, transparent 1px)", backgroundSize: "18px 18px" }}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className={`${inter} text-sm text-[#00375D]/65`}>Real notes from the workshop board.</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setGrouped((g) => !g)}
            className={`${inter} min-h-11 rounded-full bg-white px-4 text-sm text-[#00375D] ring-1 ring-[#00375D]/15 hover:ring-[#00375D]/45`}
          >
            {grouped ? "Mix them up again" : "Group them by theme"}
          </button>
          <button
            type="button"
            aria-expanded={all}
            onClick={() => setAll((a) => !a)}
            className={`${inter} min-h-11 rounded-full bg-[#00375D] px-4 text-sm text-white transition hover:bg-[#004a7c]`}
          >
            {all ? "Show fewer" : `Show all ${GROUPS.reduce((n, g) => n + g.notes.length, 0)} notes`}
          </button>
        </div>
      </div>
      <div ref={box} className="relative w-full transition-[height] duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style={{ height: w ? H : 420 }}>
        {w > 0 &&
          GROUPS.map((g, gi) => {
            const gx = (gi % cols) * (groupW + gap);
            const gy = Math.floor(gi / cols) * (groupH + gap);
            return (
              <div key={g.t}>
                <p
                  className={`${inter} absolute text-sm font-semibold text-[#00375D] transition-opacity duration-500`}
                  style={{ left: gx, top: gy, opacity: grouped ? 1 : 0 }}
                >
                  {g.t}
                </p>
                {g.notes.slice(0, shown).map((t, ni) => {
                  const k = gi * 6 + ni;
                  const gxN = gx + (ni % per) * (noteW + 8);
                  const gyN = gy + head + Math.floor(ni / per) * (noteH + 8);
                  const sx = seeded(k + 1) * (w - noteW);
                  const sy = seeded(k + 51) * (H - noteH);
                  const rot = grouped ? (seeded(k + 99) - 0.5) * 3 : (seeded(k + 99) - 0.5) * 18;
                  return (
                    <div
                      key={t}
                      className={`${inter} absolute flex items-start p-3 text-[13px] leading-snug text-[#00375D] md:text-sm`}
                      style={{
                        width: noteW,
                        height: noteH,
                        left: grouped ? gxN : sx,
                        top: grouped ? gyN : sy,
                        transform: `rotate(${rot}deg)`,
                        backgroundColor: g.c,
                        boxShadow: "0 0 0 1px rgba(0,55,93,.06), 0 1px 1px rgba(0,55,93,.06), 0 8px 18px -6px rgba(0,55,93,.18)",
                        zIndex: grouped ? 1 : 1 + Math.round(seeded(k + 7) * 20),
                        transition: reduced ? "none" : `opacity .4s, left .9s cubic-bezier(.22,1,.36,1) ${k * 18}ms, top .9s cubic-bezier(.22,1,.36,1) ${k * 18}ms, transform .9s cubic-bezier(.22,1,.36,1) ${k * 18}ms`,
                      }}
                    >
                      {t}
                    </div>
                  );
                })}
              </div>
            );
          })}
      </div>
      <p className={`${inter} mt-4 text-xs text-[#00375D]/45`}>Grouped here by theme. Spelling lightly corrected.</p>
    </div>
  );
}

