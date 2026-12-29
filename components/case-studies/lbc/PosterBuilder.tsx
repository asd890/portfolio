"use client";

import Image from "next/image";
import { Mulish } from "next/font/google";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

/* A small poster builder: pick a person, a background and a message, and the poster
 * sets itself. It only offers combinations that work: a portrait's frame never sits on
 * its own colour, and the headline colour is picked by contrast, with the ratio shown
 * live. Made for this portfolio from the original portraits, logo and colours. */

const mulish = Mulish({ subsets: ["latin"], weight: "variable", display: "swap" });
const inter = "font-[family-name:var(--font-inter)]";
const P = "/projects/lbc-brand/parts";

type Bg = "blue" | "cobalt" | "orange";
type Person = "woman" | "man" | "none";

const BG: Record<Bg, { name: string; hex: string }> = {
  blue: { name: "Brand blue", hex: "#006EB9" },
  cobalt: { name: "Cobalt", hex: "#00375D" },
  orange: { name: "Orange", hex: "#F5821F" },
};
// Each portrait comes in its own brand frame; that colour can't also be the background.
const PEOPLE: Record<Exclude<Person, "none">, { label: string; frame: Bg; w: number; h: number }> = {
  woman: { label: "Woman", frame: "orange", w: 1277, h: 1405 },
  man: { label: "Man", frame: "blue", w: 1295, h: 1458 },
};
const HEADLINES = ["Bringing Bitcoin Everywhere", "Freedom", "Courage", "Integrity", "Inclusivity", "None"] as const;
type Headline = (typeof HEADLINES)[number];

// The headline ink for each background: the most readable of the brand's own colours.
const INK: Record<Bg, { hex: string; name: string }> = {
  blue: { hex: "#FFFFFF", name: "White" },
  cobalt: { hex: "#F5821F", name: "Orange" },
  orange: { hex: "#00375D", name: "Cobalt" },
};

const lum = (hex: string) => {
  const c = [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

function Chip({ on, disabled, onClick, children, title }: { on: boolean; disabled?: boolean; onClick: () => void; children: React.ReactNode; title?: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      disabled={disabled}
      title={title}
      onClick={onClick}
      className={`${inter} h-9 rounded-full px-3.5 text-[13px] transition ${
        on ? "bg-[#00375D] text-white" : "bg-white text-[#00375D] ring-1 ring-[#00375D]/15 hover:ring-[#00375D]/40"
      } disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006EB9]`}
    >
      {children}
    </button>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className={`${inter} mb-2.5 text-[11px] uppercase tracking-[0.14em] text-[#00375D]/50`}>{children}</p>;
}

export default function PosterBuilder() {
  const [person, setPerson] = useState<Person>("woman");
  const [bg, setBg] = useState<Bg>("blue");
  const [headline, setHeadline] = useState<Headline>("Bringing Bitcoin Everywhere");
  const reduce = useReducedMotion();

  const blocked: Bg | null = person === "none" ? null : PEOPLE[person].frame;
  const choosePerson = (p: Person) => {
    setPerson(p);
    if (p !== "none" && PEOPLE[p].frame === bg) setBg(bg === "blue" ? "cobalt" : "blue");
    if (p === "none" && headline === "None") setHeadline("Freedom");
  };
  const shuffle = () => {
    const ps: Person[] = ["woman", "man", "none"];
    const p = ps[Math.floor(Math.random() * ps.length)];
    const bgs = (Object.keys(BG) as Bg[]).filter((b) => p === "none" || PEOPLE[p].frame !== b);
    const hs = HEADLINES.filter((h) => !(p === "none" && h === "None"));
    setPerson(p);
    setBg(bgs[Math.floor(Math.random() * bgs.length)]);
    setHeadline(hs[Math.floor(Math.random() * hs.length)]);
  };

  const ink = INK[bg];
  const r = ratio(ink.hex, BG[bg].hex);
  const isTag = headline === "Bringing Bitcoin Everywhere";
  const word = headline !== "None" && !isTag;
  // Single words are set as large as fits the poster's width.
  const wordSize = word ? Math.min(24, 84 / (headline.length * 0.6)) : 0;
  const fade = reduce ? { initial: false as const } : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8 }, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } };

  return (
    <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-[#DCEDFA] p-5 md:grid-cols-[minmax(0,380px)_1fr] md:gap-14 md:p-10">
      {/* The poster */}
      <div className={`${mulish.className} mx-auto w-full max-w-[380px]`}>
        <div
          className="relative aspect-[2/3] w-full overflow-hidden rounded-md shadow-[0_30px_60px_-25px_rgba(0,30,60,.45)] transition-colors duration-500"
          style={{ backgroundColor: BG[bg].hex, containerType: "inline-size" }}
          role="img"
          aria-label={`Poster on ${BG[bg].name.toLowerCase()}${person !== "none" ? `, with the ${person}'s portrait` : ""}${headline !== "None" ? `, headline: ${headline}` : ""}`}
        >
          <Image src={`${P}/wordmark-white.webp`} alt="" width={1200} height={229} className="absolute left-[8cqw] top-[8cqw] w-[40cqw]" />
          <AnimatePresence mode="popLayout">
            {headline !== "None" && (
              <motion.p
                key={`${headline}-${person === "none"}`}
                {...fade}
                className="absolute left-[8cqw] right-[6cqw] font-black leading-[0.92] tracking-[-0.03em]"
                style={{
                  color: ink.hex,
                  fontWeight: 1000,
                  fontSize: isTag ? "13cqw" : `${wordSize}cqw`,
                  top: person === "none" ? (isTag ? "40cqw" : "58cqw") : "24cqw",
                  transition: "color .5s",
                }}
              >
                {isTag ? (<>Bringing<br />Bitcoin<br />Everywhere</>) : headline}
              </motion.p>
            )}
          </AnimatePresence>
          <AnimatePresence mode="popLayout">
            {person !== "none" && (
              <motion.div
                key={person}
                {...fade}
                className="absolute"
                style={
                  headline === "None"
                    ? { left: "8cqw", right: "8cqw", bottom: "8cqw" }
                    : { left: isTag ? "18cqw" : "14cqw", right: "6cqw", bottom: "5cqw" }
                }
              >
                <Image src={`${P}/hero/${person}.webp`} alt="" width={PEOPLE[person].w} height={PEOPLE[person].h} sizes="380px" className="block h-auto w-full drop-shadow-[0_8px_14px_rgba(0,20,45,.25)]" />
              </motion.div>
            )}
          </AnimatePresence>
          {person === "none" && word && (
            <p className="absolute bottom-[8cqw] left-[8cqw] text-[4.4cqw] font-extrabold text-white/90">Bringing Bitcoin Everywhere</p>
          )}
        </div>
      </div>

      {/* The controls */}
      <div>
        <h3 className={`${inter} text-xl font-semibold tracking-tight text-[#00375D] md:text-2xl`}>Make a poster</h3>
        <p className={`${inter} mt-2 max-w-md text-sm leading-relaxed text-[#00375D]/70`}>
          Pick a person, a colour and a message. The builder only allows combinations that work.
        </p>

        <div className="mt-7 flex flex-col gap-6">
          <div>
            <Label>Person</Label>
            <div className="flex flex-wrap gap-2">
              {(["woman", "man", "none"] as Person[]).map((p) => (
                <Chip key={p} on={person === p} onClick={() => choosePerson(p)}>
                  {p === "none" ? "No portrait" : PEOPLE[p].label}
                </Chip>
              ))}
            </div>
          </div>

          <div>
            <Label>Background</Label>
            <div className="flex flex-wrap gap-2.5">
              {(Object.keys(BG) as Bg[]).map((b) => {
                const off = blocked === b;
                return (
                  <button
                    key={b}
                    type="button"
                    aria-pressed={bg === b}
                    aria-label={`${BG[b].name}${off ? ", not available with this portrait" : ""}`}
                    disabled={off}
                    onClick={() => setBg(b)}
                    title={off ? "Not with this portrait: its frame is the same colour" : BG[b].name}
                    className={`relative h-10 w-10 rounded-full transition disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006EB9] ${
                      bg === b ? "ring-2 ring-[#00375D] ring-offset-2 ring-offset-[#DCEDFA]" : "ring-1 ring-black/10"
                    } ${off ? "opacity-30" : "hover:scale-105"}`}
                    style={{ backgroundColor: BG[b].hex }}
                  >
                    {off && <span aria-hidden className="absolute left-1/2 top-1/2 h-[2px] w-[130%] -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-[#00375D]" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <Label>Message</Label>
            <div className="flex flex-wrap gap-2">
              {HEADLINES.map((h) => (
                <Chip key={h} on={headline === h} disabled={h === "None" && person === "none"} onClick={() => setHeadline(h)}>
                  {h === "Bringing Bitcoin Everywhere" ? "Tagline" : h === "None" ? "No headline" : h}
                </Chip>
              ))}
            </div>
          </div>
        </div>

        {/* What the builder did, live */}
        <ul className={`${inter} mt-8 flex flex-col gap-2 border-t border-[#00375D]/10 pt-5 text-[13px] text-[#00375D]/75`}>
          <li className="flex gap-2.5">
            <span className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5821F]" />
            <span>
              {headline === "None" ? "No headline, so the portrait gets the space." : (
                <>Headline in {ink.name.toLowerCase()} on {BG[bg].name.toLowerCase()}: contrast {r.toFixed(1)}:1, {r >= 4.5 ? "passes AA" : r >= 3 ? "passes AA for large text" : "too low"}.</>
              )}
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5821F]" />
            <span>{blocked ? `${BG[blocked].name} is off: the ${person}'s frame is ${BG[blocked].name.toLowerCase()}, so it would disappear.` : "No portrait, so every background is open."}</span>
          </li>
          <li className="flex gap-2.5">
            <span className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5821F]" />
            <span>White logo, top left, on every colour.</span>
          </li>
        </ul>

        <button type="button" onClick={shuffle} className={`${inter} mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-[#00375D] px-5 text-sm font-medium text-white transition hover:bg-[#004a7c]`}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" /></svg>
          Shuffle
        </button>
      </div>
    </div>
  );
}
