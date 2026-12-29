"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

/* The brand book, kept small: a strip of thumbnails of the original 2022 pages and mockups.
 * Selecting one opens it full screen; arrow keys step through, Esc closes. */

const DIR = "/projects/lbc-brand/book";
const inter = "font-[family-name:var(--font-inter)]";

type Page = { src: string; label: string; alt: string };
const PAGES: Page[] = [
  { src: "cover", label: "Cover", alt: "Brand book cover: the white logo and the words Branding Guidelines on brand blue, with two framed black-and-white portraits" },
  { src: "ch-logo", label: "02 · The logo", alt: "Chapter opener for the logo, a large 02 on brand orange with part of the logo's sun rays" },
  { src: "logo-grid", label: "Logo versions", alt: "The full logo in colour and white on white, brand blue, cobalt and orange" },
  { src: "space", label: "Breathing space", alt: "Brand book page on the logo's breathing space, using the B from LocalBitcoins as the exclusion zone" },
  { src: "donts", label: "Incorrect usage", alt: "Brand book page listing incorrect uses of the logo, each shown next to its rule" },
  { src: "ch-colour", label: "03 · Colours", alt: "Chapter opener for colours, a large 03 on dark orange" },
  { src: "colours", label: "The palette", alt: "The colour page: brand blue, brand orange, cobalt blue, dark orange and peach with their hex values" },
  { src: "posters", label: "Street posters", alt: "Original mockup: three street posters on a red shutter, with framed portraits on orange, blue and peach" },
  { src: "cards", label: "Business cards", alt: "Original mockup: blue and orange business cards with the white logo, laid out in rows on orange" },
  { src: "stationery-blue", label: "Stationery", alt: "Original mockup: a letterhead, envelope, business cards and a round sticker on brand blue" },
  { src: "stationery-teal", label: "Notebooks", alt: "Original mockup: notebooks and folders in blue, orange and peach with the logo" },
  { src: "signage", label: "Digital signs", alt: "Original mockup: two freestanding digital signs on orange, one blue with the white logo, one with two framed portraits" },
  { src: "cups", label: "Cups", alt: "Original mockup: two white takeaway cups with orange lids and the logo, with a splash of coffee" },
];

export default function BrandBook() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + PAGES.length) % PAGES.length)), []);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const strip = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (open === null) return;
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
      returnTo.current?.focus();
    };
  }, [open, close, step]);

  const show = (i: number) => (e: React.MouseEvent<HTMLButtonElement>) => {
    returnTo.current = e.currentTarget;
    setOpen(i);
  };
  const slide = (d: number) => strip.current?.scrollBy({ left: d * strip.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <>
      <ul
        ref={strip}
        className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 pb-3 [scrollbar-width:thin] md:gap-4"
        aria-label="Pages from the original brand book"
      >
        {PAGES.map((p, i) => (
          <li key={p.src} className="w-[62vw] shrink-0 snap-start sm:w-[260px]">
            <button
              type="button"
              onClick={show(i)}
              className="group block w-full cursor-zoom-in overflow-hidden rounded-xl ring-1 ring-[#00375D]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006EB9]"
              aria-label={`Open "${p.label}" larger`}
            >
              <Image src={`${DIR}/${p.src}.jpg`} alt={p.alt} width={2400} height={1350} sizes="(max-width: 640px) 62vw, 260px" className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]" />
            </button>
            <p className={`${inter} mt-2 text-[12px] text-[#00375D]/55`}>{p.label}</p>
          </li>
        ))}
      </ul>
      <div className="mt-2 hidden justify-end gap-2 md:flex">
        <button type="button" onClick={() => slide(-1)} className="grid h-9 w-9 place-items-center rounded-full bg-black/5 text-sm transition hover:bg-black/10" aria-label="Scroll the pages left">←</button>
        <button type="button" onClick={() => slide(1)} className="grid h-9 w-9 place-items-center rounded-full bg-black/5 text-sm transition hover:bg-black/10" aria-label="Scroll the pages right">→</button>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Brand book, ${PAGES[open].label}`}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#020d17]/95 p-4 backdrop-blur-sm md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          >
            <motion.div
              key={open}
              className="relative w-full max-w-[min(92vw,calc(82vh*16/9))]"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={`${DIR}/${PAGES[open].src}.jpg`} alt={PAGES[open].alt} width={2400} height={1350} sizes="92vw" quality={90} className="block h-auto w-full rounded-lg" priority />
            </motion.div>
            <div className={`${inter} mt-5 flex items-center gap-3 text-sm text-white/75`} onClick={(e) => e.stopPropagation()}>
              <button type="button" onClick={() => step(-1)} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-white/20" aria-label="Previous page">←</button>
              <span className="min-w-[9rem] text-center tabular-nums">{PAGES[open].label} · {open + 1} / {PAGES.length}</span>
              <button type="button" onClick={() => step(1)} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-white/20" aria-label="Next page">→</button>
              <button ref={closeRef} type="button" onClick={close} className="ml-3 h-10 rounded-full bg-white px-4 font-medium text-[#00375D] transition hover:bg-white/90">Close</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
