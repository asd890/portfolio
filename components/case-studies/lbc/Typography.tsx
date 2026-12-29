"use client";

import { Mulish } from "next/font/google";
import { useState } from "react";

/* The brand typeface, Mulish, as a specimen. The weights are the ones the original post
 * templates use: SemiBold for text, Bold to ExtraBlack for headlines. A slider sets the
 * specimen's weight; the range the brand used is marked on the track, and the weight rows
 * below jump the slider to that weight. */

const mulish = Mulish({ subsets: ["latin"], weight: "variable", display: "swap" });
const inter = "font-[family-name:var(--font-inter)]";

const WEIGHTS: { name: string; w: number; use: string }[] = [
  { name: "SemiBold", w: 600, use: "Text" },
  { name: "Bold", w: 700, use: "Subheads" },
  { name: "ExtraBold", w: 800, use: "Headlines" },
  { name: "Black", w: 900, use: "Headlines" },
  { name: "ExtraBlack", w: 1000, use: "Big moments" },
];
const MIN = 200, MAX = 1000;
const pct = (v: number) => ((v - MIN) / (MAX - MIN)) * 100;

export default function Typography() {
  const [w, setW] = useState(1000);
  const named = WEIGHTS.find((x) => x.w === w);
  const used = w >= 600;

  return (
    <div className={mulish.className}>
      {/* The specimen. */}
      <div className="relative overflow-hidden rounded-2xl bg-white px-6 pb-6 pt-8 md:px-10 md:pb-8 md:pt-10">
        <div className={`${inter} flex items-baseline justify-between gap-4 text-[11px] uppercase tracking-[0.14em] text-[#00375D]/55`}>
          <span>Brand typeface</span>
          <span className="tabular-nums">
            {named ? `${named.name} · ` : ""}Weight {w}
          </span>
        </div>
        <p aria-label="Mulish" className="mt-2 leading-[0.9] tracking-[-0.035em] text-[#00375D]" style={{ fontSize: "clamp(5rem, 21vw, 17rem)", fontWeight: w }}>
          Mulish
        </p>

        {/* The weight slider. The band marks the weights the brand used. */}
        <div className="mt-6">
          <div className="relative h-8">
            <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-[#00375D]/10" />
            <div className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-[#F5821F]/70" style={{ left: `${pct(600)}%`, right: 0 }} />
            {WEIGHTS.map((x) => (
              <span key={x.w} aria-hidden className="absolute top-1/2 h-3 w-[2px] -translate-x-1/2 -translate-y-1/2 rounded bg-white" style={{ left: `${pct(x.w)}%` }} />
            ))}
            <input
              type="range"
              min={MIN}
              max={MAX}
              step={10}
              value={w}
              onChange={(e) => setW(Number(e.target.value))}
              aria-label="Font weight"
              aria-valuetext={`${named ? named.name + ", " : ""}weight ${w}${used ? "" : ", not used by the brand"}`}
              className="type-slider absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent"
            />
          </div>
          <div className={`${inter} mt-1 flex justify-between text-[11px] text-[#00375D]/50`}>
            <span>Light 200</span>
            <span className={used ? "text-[#c25f0c]" : "text-[#c0392b]"}>{used ? "In the brand’s range: 600 to 1000" : "Lighter than the brand ever went"}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-[#00375D]/10 pt-5 md:flex-row md:items-end md:justify-between">
          <p className={`${inter} max-w-md text-sm leading-relaxed text-[#00375D]/70`}>
            A free sans-serif with round, open letters, from Google Fonts. One family, used in
            every weight from SemiBold to ExtraBlack.
          </p>
          <p className="text-[15px] tracking-wide text-[#00375D]/80 md:text-right" style={{ fontWeight: w }}>
            ABCDEFGHIJKLMNOPQRSTUVWXYZ
            <br />
            abcdefghijklmnopqrstuvwxyz 0123456789 € $ %
          </p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 md:mt-4 md:grid-cols-[1.35fr_1fr] md:gap-4">
        {/* The weights the brand used, each set in the tagline. */}
        <ul className="rounded-2xl bg-white px-6 py-2 md:px-8">
          {WEIGHTS.map((x) => (
            <li key={x.name} className="border-b border-[#00375D]/10 last:border-0">
              <button
                type="button"
                aria-pressed={w === x.w}
                onClick={() => setW(x.w)}
                className="group -mx-3 flex w-[calc(100%+1.5rem)] items-baseline justify-between gap-4 rounded-xl px-3 py-4 text-left transition hover:bg-[#DCEDFA]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#006EB9] aria-pressed:bg-[#DCEDFA]"
              >
                <span className="min-w-0 text-[clamp(1.1rem,2.1vw,1.6rem)] leading-tight text-[#00375D]" style={{ fontWeight: x.w }}>
                  Bringing Bitcoin Everywhere
                </span>
                <span className={`${inter} shrink-0 text-right text-[11px] leading-snug text-[#00375D]/55`}>
                  {x.name} {x.w}
                  <br />
                  <span className="text-[#00375D]/40">{x.use}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* The hierarchy, as the real "Did you know?" posts set it. */}
        <figure className="flex flex-col justify-between rounded-2xl bg-[#006EB9] p-7 text-white md:p-8">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-white/70">Crypto facts</p>
            <p className="mt-3 text-[clamp(2.2rem,4.4vw,3.4rem)] uppercase leading-[0.95] text-[#F5821F]" style={{ fontWeight: 900 }}>
              Did you
              <br />
              know?
            </p>
            <p className="mt-5 max-w-xs text-[17px] font-semibold leading-snug">
              LocalBitcoins was founded in Finland, Europe 10 years ago.
            </p>
          </div>
          <figcaption className={`${inter} mt-8 flex gap-5 border-t border-white/20 pt-4 text-[11px] text-white/65`}>
            <span>Label · Bold</span>
            <span>Headline · Black</span>
            <span>Text · SemiBold</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
