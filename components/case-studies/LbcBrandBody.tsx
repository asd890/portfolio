"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import LogoRules from "./lbc/Mark";
import Language from "./lbc/Language";
import { StickyBoard, Worksheets } from "./lbc/Workshop";
import BrandBook from "./lbc/BrandBook";
import Typography from "./lbc/Typography";
import Motion from "./lbc/Motion";
import StoreStrip from "./lbc/StoreStrip";
import PosterBuilder from "./lbc/PosterBuilder";

/* LocalBitcoins identity: a short, image-led case study for visual design roles.
 *
 * The facts, in Ahmed's words: the logo was designed just before he joined. He designed the
 * brand identity around it, and made the brand book, the logo usage rules and everything else.
 * So this page never credits him with the logo. All images come from his brand book. */

const ACCENT = "#F5821F"; // brand orange
const LBC = "#006eb9";
const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const inter = "font-[family-name:var(--font-inter)]";
const section = "mx-auto max-w-5xl px-6 py-14 md:py-20 border-t border-[#00375D]/[0.08]";
const body = `${inter} text-base md:text-lg leading-relaxed text-[#00375D]/75`;
const caption = `${inter} mt-3 text-xs text-[#00375D]/45`;
const IMG = "/projects/lbc-brand";

function useReveal() {
  const reduced = useReducedMotionSafe();
  return reduced
    ? { initial: "hidden" as const, animate: "visible" as const, variants: { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0 } } } }
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, margin: "-10%" },
        variants: { hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } },
      };
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-2">
      <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: ACCENT }} />
      <span className={`${inter} text-xs uppercase tracking-widest text-[#00375D]/45`}>{children}</span>
    </div>
  );
}

function Headline({ children }: { children: React.ReactNode }) {
  return (
    <h2 className={`${inter} font-semibold tracking-tight text-[#00375D]`} style={{ fontSize: "clamp(2rem, 4.6vw, 3.2rem)", lineHeight: 1.1 }}>
      {children}
    </h2>
  );
}

function Shot({ src, alt, w, h, className = "", sizes = "(max-width: 768px) 100vw, 1024px" }: { src: string; alt: string; w: number; h: number; className?: string; sizes?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-[#E3EEF8] ${className}`}>
      <Image src={src.startsWith("/") ? src : `${IMG}/${src}`} alt={alt} width={w} height={h} sizes={sizes} quality={90} className="block h-full w-full object-cover" />
    </div>
  );
}

/* ---------------------------------------------------------------- 01 brief */

const MY_PART = [
  "The brand identity around the existing logo",
  "The brand book",
  "The logo usage rules",
  "Colours and visual language",
  "Applications, from stationery to billboards",
];

function SectionBrief() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <motion.div {...reveal}>
          <Eyebrow>01 · The brief</Eyebrow>
          <Headline>Around a logo that already existed</Headline>
          <p className={`${body} mt-6`}>
            LocalBitcoins had a new logo, designed just before I joined. My job was to build the brand
            identity around it: the colours, the visual language, the rules for using the logo, and a
            brand book that put all of it in one place, so everyone used the brand the same way.
          </p>
        </motion.div>
        <motion.div {...reveal} className="self-start rounded-3xl bg-white p-7 ring-1 ring-[#00375D]/[0.06]">
          <p className={`${inter} mb-5 text-[10px] uppercase tracking-widest text-[#00375D]/35`}>My part</p>
          <ul className="flex flex-col gap-3.5">
            {MY_PART.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-[0.55rem] inline-block h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: ACCENT }} />
                <span className={`${inter} text-sm leading-relaxed text-[#00375D]/75`}>{item}</span>
              </li>
            ))}
          </ul>
          <p className={`${inter} mt-6 text-xs text-[#00375D]/45`}>The logo itself was designed before I joined.</p>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ the brand book */

function SectionBook() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <motion.div {...reveal} className="max-w-3xl">
        <Eyebrow>08 · The brand book</Eyebrow>
        <Headline>Where it all lived</Headline>
        <p className={`${body} mt-6`}>
          The original guidelines from 2022: the logo and its rules, the colours, and the brand on
          everyday things. Select a page to see it larger.
        </p>
      </motion.div>
      <motion.div {...reveal} className="mt-8">
        <BrandBook />
      </motion.div>
    </section>
  );
}

/* --------------------------------------------------------- 02 the workshop */

const VALUES = ["Inclusivity", "Integrity", "Courage", "Freedom"];
const TRAITS = ["For everyone", "Playful, but not goofy", "Human and kind", "A rebellious innovator", "Familiar and trustworthy"];

function SectionStart() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <motion.div {...reveal} className="max-w-3xl">
        <Eyebrow>02 · Where it started</Eyebrow>
        <Headline>A workshop, on paper and on the wall</Headline>
        <p className={`${body} mt-6`}>
          The direction came out of a branding workshop. People answered three questions by hand
          (what we do, how we do it, and why we exist) and put their thoughts on sticky notes on a
          shared board. Every choice after that was checked against what came out of it.
        </p>
      </motion.div>
      <motion.div {...reveal} className="mt-10">
        <Worksheets />
      </motion.div>
      <motion.div {...reveal} className="mt-6">
        <StickyBoard />
      </motion.div>
      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-[1fr_1fr] md:gap-12">
        <div>
          <motion.p {...reveal} className={`${inter} text-[10px] uppercase tracking-widest text-[#00375D]/35`}>What came out of it: values</motion.p>
          <ul className="mt-3">
            {VALUES.map((v) => (
              <motion.li key={v} {...reveal} className={`${inter} border-t border-[#00375D]/10 py-2 font-semibold tracking-tight`} style={{ fontSize: "clamp(2rem, 4.4vw, 3rem)", lineHeight: 1.1, color: LBC }}>
                {v}
              </motion.li>
            ))}
          </ul>
        </div>
        <div>
          <motion.p {...reveal} className={`${inter} text-[10px] uppercase tracking-widest text-[#00375D]/35`}>And a personality</motion.p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {TRAITS.map((t) => (
              <motion.li key={t} {...reveal} className={`${inter} rounded-full bg-white px-4 py-2 text-sm text-[#00375D]/80 ring-1 ring-[#00375D]/10`}>
                {t}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- 03 the mark */


function SectionMark() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <motion.div {...reveal} className="max-w-3xl">
        <Eyebrow>03 · The mark</Eyebrow>
        <Headline>The logo, and the rules around it</Headline>
        <p className={`${body} mt-6`}>
          I didn&apos;t design the logo. I designed how it lives: which version goes where, how much
          space it needs, and what never to do with it.
        </p>
      </motion.div>
      <motion.div {...reveal} className="mt-10">
        <LogoRules />
      </motion.div>
      <p className={caption}>The rules and numbers are from the brand book, shown here with the real logo files.</p>
    </section>
  );
}

/* ------------------------------------------------------------ 04 colour */

/* From the brand book's colour system. The tint steps are the real ones. */
type Colour = { name: string; hex: string; ink: string; role: string; note: string; steps?: [string, string][] };
const COLOURS: Colour[] = [
  { name: "Brand blue", hex: "#006EB9", ink: "#fff", role: "Primary", note: "The main brand colour.", steps: [["20", "#DCEDFA"], ["70", "#4D9ACE"], ["100", "#006EB9"], ["150", "#00375D"]] },
  { name: "Brand orange", hex: "#F5821F", ink: "#2a1500", role: "Primary", note: "The second main colour, next to blue.", steps: [["20", "#FFE2CA"], ["70", "#F79B4C"], ["100", "#F5821F"]] },
  { name: "Cobalt blue", hex: "#00375D", ink: "#fff", role: "Secondary", note: "Also the darkest step of brand blue." },
  { name: "Dark orange", hex: "#D35400", ink: "#fff", role: "Secondary", note: "A deeper orange for range." },
  { name: "Peach", hex: "#E26C60", ink: "#2a0d09", role: "Secondary", note: "A softer, warmer accent." },
];

const rgb = (hex: string) => [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16));
const lum = (hex: string) => {
  const [r, g, b] = rgb(hex).map((v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const grade = (r: number) => (r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA large" : "Decorative");

function CopyValue({ label, value, ink, live }: { label: string; value: string; ink: string; live: boolean }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      tabIndex={live ? 0 : -1}
      onClick={(e) => {
        e.stopPropagation();
        navigator.clipboard?.writeText(value).then(() => { setDone(true); setTimeout(() => setDone(false), 1400); }).catch(() => {});
      }}
      className="min-w-0 px-3 py-2.5 text-left outline-none transition-colors hover:bg-white/10 focus-visible:bg-white/15"
      style={{ color: ink }}
      aria-label={`Copy ${label} ${value}`}
    >
      <span className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] opacity-60">
        {done ? "Copied" : label}
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></svg>
      </span>
      <span className="mt-0.5 block truncate font-mono text-[13px]">{value}</span>
    </button>
  );
}

function SectionColour() {
  const reveal = useReveal();
  const [open, setOpen] = useState(0);
  return (
    <section className={section}>
      <motion.div {...reveal} className="max-w-3xl">
        <Eyebrow>04 · Colour</Eyebrow>
        <Headline>Blue and orange, and three to support them</Headline>
        <p className={`${body} mt-6`}>
          Two main colours carry the brand: a deep blue and a confident orange. Each comes with lighter
          and darker steps for screens. Three more give it range without changing how it feels. The
          white logo goes on colour, and the full-colour logo on light backgrounds.
        </p>
      </motion.div>
      <motion.div {...reveal} className="mt-10 flex h-[640px] flex-col gap-2 md:h-[440px] md:flex-row" role="group" aria-label="Brand colours">
        {COLOURS.map((c, i) => {
          const on = open === i;
          const vsWhite = contrast(c.hex, "#ffffff"), vsInk = contrast(c.hex, "#00375D");
          const best = vsWhite >= vsInk ? { ink: "#ffffff", r: vsWhite } : { ink: "#00375D", r: vsInk };
          const show = (d: number) => ({ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(10px)", transition: `opacity .45s ${on ? d : 0}s, transform .6s cubic-bezier(.22,1,.36,1) ${on ? d : 0}s` });
          return (
            <div
              key={c.hex}
              onMouseEnter={() => setOpen(i)}
              className="relative min-h-0 min-w-0 overflow-hidden rounded-2xl transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
              style={{ backgroundColor: c.hex, color: c.ink, flexGrow: on ? 5 : i < 2 ? 1.3 : 1, flexBasis: 0 }}
            >
              {/* A soft light that follows the open swatch, so the colour feels like a surface. */}
              <div className="pointer-events-none absolute inset-0 transition-opacity duration-700" style={{ opacity: on ? 1 : 0, background: "radial-gradient(120% 90% at 85% 0%, rgba(255,255,255,.22), rgba(255,255,255,0) 55%)" }} />
              <button
                type="button"
                aria-expanded={on}
                aria-label={`${c.name}, ${c.hex}`}
                onClick={() => setOpen(i)}
                className="absolute inset-0 z-0 outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white/60"
              />
              {/* Closed: the name, upright on wide screens. */}
              <span
                className={`${inter} pointer-events-none absolute bottom-4 left-4 text-sm font-semibold transition-opacity duration-300 md:[writing-mode:vertical-rl] md:rotate-180`}
                style={{ opacity: on ? 0 : 0.8 }}
              >
                {c.name}
              </span>
              {/* Open: role, logo, name, values, contrast and steps. */}
              <div className={`${inter} pointer-events-none absolute inset-0 flex flex-col justify-between p-5 md:p-6`} aria-hidden={!on}>
                <div className="flex items-start justify-between" style={show(0.1)}>
                  <span className="rounded-full border px-2.5 py-1 text-[11px] uppercase tracking-[0.14em]" style={{ borderColor: `${c.ink}40` }}>{c.role}</span>
                  <Image src="/projects/lbc-brand/parts/pin-white.webp" alt="" width={36} height={48} className="h-10 w-auto md:h-12" style={{ filter: c.ink === "#fff" ? "none" : "drop-shadow(0 2px 6px rgba(0,0,0,.18))" }} />
                </div>
                <div>
                  <div style={show(0.16)}>
                    <p className="text-2xl font-semibold tracking-tight md:text-3xl">{c.name}</p>
                    <p className="mt-1 text-sm opacity-75">{c.note}</p>
                  </div>
                  <div
                    className={`${on ? "pointer-events-auto" : ""} mt-4 grid grid-cols-3 overflow-hidden rounded-xl backdrop-blur-sm md:mt-5`}
                    style={{ ...show(0.22), boxShadow: `inset 0 0 0 1px ${c.ink}33`, backgroundColor: c.ink === "#fff" ? "rgba(255,255,255,.08)" : "rgba(255,255,255,.18)" }}
                  >
                    <CopyValue label="Hex" value={c.hex} ink={c.ink} live={on} />
                    <div style={{ boxShadow: `inset 1px 0 0 ${c.ink}33` }}><CopyValue label="RGB" value={rgb(c.hex).join(", ")} ink={c.ink} live={on} /></div>
                    <div className="flex min-w-0 items-center gap-2 px-3 py-2.5" style={{ boxShadow: `inset 1px 0 0 ${c.ink}33` }} title="Contrast with the text colour shown">
                      <span className="hidden h-8 w-8 shrink-0 place-items-center rounded-md text-sm font-semibold sm:grid" style={{ backgroundColor: c.hex, color: best.ink, boxShadow: `inset 0 0 0 1px ${c.ink}40` }}>Aa</span>
                      <span className="min-w-0">
                        <span className="block text-[10px] uppercase tracking-[0.14em] opacity-60">Contrast</span>
                        <span className="mt-0.5 block whitespace-nowrap font-mono text-[13px]">{best.r.toFixed(1)}:1 <span className="opacity-60">{grade(best.r)}</span></span>
                      </span>
                    </div>
                  </div>
                  {c.steps && (
                    <div className="mt-3 flex gap-1.5" style={show(0.28)}>
                      {c.steps.map(([n, h], k) => (
                        <div key={n} className="min-w-0 flex-1">
                          <div
                            className="h-9 rounded-md md:h-11"
                            style={{ backgroundColor: h, boxShadow: h === c.hex ? `0 0 0 2px ${c.ink}` : `inset 0 0 0 1px ${c.ink}26`, transform: on ? "none" : "scaleY(.4)", transformOrigin: "bottom", transition: `transform .6s cubic-bezier(.22,1,.36,1) ${on ? 0.3 + k * 0.05 : 0}s` }}
                          />
                          <span className="mt-1 block font-mono text-[10px] leading-snug opacity-70">{n}<span className="hidden sm:inline"> · </span><br className="sm:hidden" />{h}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </motion.div>
      <p className={caption}>Point at a colour, or tap it. Click a value to copy it. Contrast is worked out for the clearer of white or black text.</p>
    </section>
  );
}

/* ---------------------------------------------------- 05 visual language */

/* ---------------------------------------------------------- 06 typography */

function SectionType() {
  const reveal = useReveal();
  return (
    <section className="bg-[#DCEDFA] py-14 md:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div {...reveal} className="max-w-3xl">
          <Eyebrow>05 · Typography</Eyebrow>
          <Headline>One typeface, set heavy</Headline>
          <p className={`${body} mt-6`}>
            Mulish carries the whole brand, from social posts to street posters. Headlines run in
            the heavy weights, and text in SemiBold.
          </p>
        </motion.div>
        <motion.div {...reveal} className="mt-10">
          <Typography />
        </motion.div>
        <p className={caption}>The weights are the ones used in the original post templates. Set live in Mulish for this portfolio.</p>
      </div>
    </section>
  );
}

function SectionLanguage() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <motion.div {...reveal} className="max-w-3xl">
        <Eyebrow>06 · Visual language</Eyebrow>
        <Headline>People, framed in the brand colours</Headline>
        <p className={`${body} mt-6`}>
          Black-and-white portraits set in blue and orange frames, a fine grid behind them, and the
          rays of the logo&apos;s sun used as a shape of its own. Together they make the brand
          recognisable even when the logo is small. Point at a layer to see it on its own.
        </p>
      </motion.div>
      <div className="mt-10">
        <Language />
      </div>
      <motion.div {...reveal} className="mt-4">
        <Shot src="pattern-2.jpg" alt="A pattern of sun-ray rings in shades of the brand blue, with the white logo and tagline on a frosted card in the middle" w={2400} h={1500} />
      </motion.div>
      <p className={caption}>Both rebuilt for this portfolio from the original brand assets: the visual language, and the sun rays as a pattern.</p>
    </section>
  );
}

/* ------------------------------------------- 06 one layout, every format */

/* The applications, restaged for this portfolio from the original brand assets. */
const APPS: { src: string; alt: string; wide?: boolean }[] = [
  { src: "posters-2", wide: true, alt: "A wall of street posters: the tagline with a portrait in an orange frame, the word Freedom in orange on cobalt, and a portrait on orange" },
  { src: "stationery", alt: "A letterhead, envelope and three business cards in blue, orange and white, laid out on cobalt" },
  { src: "stickers-3", alt: "A close-up of a dark laptop lid covered in brand stickers: the logo, the tagline, the four brand values and two framed portraits" },
];

function SectionApplications() {
  const reveal = useReveal();
  return (
    <section className="border-t border-[#00375D]/[0.08] py-14 md:py-20">
      <motion.div {...reveal} className="mx-auto max-w-5xl px-6">
        <Eyebrow>07 · Applications</Eyebrow>
        <Headline>From business cards to street posters</Headline>
        <p className={`${body} mt-6 max-w-3xl`}>
          The brand book showed the identity on real things, so every team could see how it should
          look in print and on merchandise. Here they are restaged in a current style.
        </p>
      </motion.div>
      <div className="mx-auto mt-10 grid max-w-[1400px] grid-cols-1 gap-3 px-3 sm:grid-cols-2 md:mt-14 md:gap-4 md:px-6">
        {APPS.map((a) => (
          <motion.div key={a.src} {...reveal} className={a.wide ? "sm:col-span-2" : ""}>
            <div className="overflow-hidden rounded-2xl bg-[#E3EEF8]">
              <Image
                src={`${IMG}/apps/${a.src}.jpg`}
                alt={a.alt}
                width={2400}
                height={1500}
                sizes={a.wide ? "(max-width: 1440px) 100vw, 1400px" : "(max-width: 640px) 100vw, 700px"}
                quality={90}
                className="block h-auto w-full"
              />
            </div>
          </motion.div>
        ))}
      </div>
      <p className={`${caption} mx-auto max-w-5xl px-6`}>Made for this portfolio from the original brand assets. The original 2022 mockups are in the brand book below.</p>
      <motion.div {...reveal} className="mx-auto mt-14 max-w-5xl px-6 md:mt-20">
        <PosterBuilder />
        <p className={caption}>A poster builder made for this portfolio, using the original portraits, logo and colours.</p>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------- 07 the coin in 3D */

/* The real process from the Playground: the flat coin, rebuilt in Blender (with a script
 * written by AI) and put into a scene in After Effects. Pick a layer to see it large. */


/* -------------------------------------------------------- 07 in use */

function SectionWild() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <motion.div {...reveal} className="max-w-3xl">
        <Eyebrow>09 · In use</Eyebrow>
        <Headline>One identity, everywhere people met it</Headline>
        <p className={`${body} mt-6`}>
          The brand on social media, in motion, as an app, and in campaigns: the posts, videos and
          campaign artwork are the real ones, shown in new settings.
        </p>
      </motion.div>
      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
        <motion.div {...reveal} className="md:col-span-2"><Shot src="social-6.jpg" alt="A phone showing the brand's Instagram profile and feed, with four of the real posts set two on each side, on brand blue with the sun rays rising behind" w={2400} h={1500} /></motion.div>
        <motion.div {...reveal} className="md:col-span-2">
          <Motion />
          <p className={caption}>Two promo videos, motion and edit by me, 2022. The videos are the originals; the phone setting is made for this portfolio.</p>
        </motion.div>
        <motion.div {...reveal} className="md:col-span-2">
          <StoreStrip />
          <p className={caption}>The original App Store screenshots, 2022. Three headlines were still placeholders in the files, so I filled them in for this portfolio with lines from the app promo.</p>
        </motion.div>
        <motion.div {...reveal}><Shot src="app-icon-4.jpg" alt="The app icon large and at its smaller sizes, beside two modern phones: the launch screen and the buy screen" w={3200} h={2000} sizes="(max-width: 768px) 100vw, 500px" /></motion.div>
        <motion.div {...reveal}><Shot src="rewind-3.jpg" alt="The Rewind 2022 campaign in a dark setting: the glowing Rewind title over the cassette and the year-in-review newspaper, with the Spanish title Resumen del 2022" w={3200} h={2000} sizes="(max-width: 768px) 100vw, 500px" /></motion.div>
        <motion.div {...reveal} className="md:col-span-2"><Shot src="infographics-2.jpg" alt="The two El Salvador infographics printed as an open booklet on warm paper" w={3200} h={2000} /></motion.div>
      </div>
      <p className={caption}>New settings made for this portfolio. The logo, colours, models, posts and campaign artwork are the originals.</p>
    </section>
  );
}

/* ---------------------------------------------------- 07 into the product */

function SectionProduct() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1.2fr_1fr] md:gap-12">
        <motion.div {...reveal}>
          <Shot src="/projects/lbcBanner2.png" alt="LocalBitcoins campaign banner in the new identity" w={1600} h={900} sizes="(max-width: 768px) 100vw, 560px" />
        </motion.div>
        <motion.div {...reveal}>
          <Eyebrow>10 · Into the product</Eyebrow>
          <Headline>The same brand, on every screen</Headline>
          <p className={`${body} mt-6`}>
            The identity carried into the product too, where it had one job: make safety visible.
          </p>
          <Link
            href="/projects/localbitcoins"
            className={`${inter} mt-7 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90`}
            style={{ backgroundColor: "#00375D" }}
          >
            Read the product case study <span aria-hidden>→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function SectionClose({ closing }: { closing?: string }) {
  const reveal = useReveal();
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20 md:pb-28">
      <motion.div {...reveal} className="rounded-3xl p-8 md:p-14" style={{ backgroundColor: LBC }}>
        <p className={`${inter} mb-5 text-[10px] uppercase tracking-widest text-white/60`}>The takeaway</p>
        <p className={`${inter} max-w-3xl font-semibold tracking-tight text-white`} style={{ fontSize: "clamp(1.6rem, 3.4vw, 2.5rem)", lineHeight: 1.15 }}>
          {closing}
        </p>
      </motion.div>
    </section>
  );
}

export default function LbcBrandBody({ closing }: { closing?: string }) {
  return (
    <div className="bg-[#F6F9FC]">
      <SectionBrief />
      <SectionStart />
      <SectionMark />
      <SectionColour />
      <SectionType />
      <SectionLanguage />
      <SectionApplications />
      <SectionBook />
      <SectionWild />
      <SectionProduct />
      <SectionClose closing={closing} />
    </div>
  );
}
