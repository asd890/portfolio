"use client";

import Image from "next/image";
import { useRef, useState } from "react";

/* The original App Store screenshots, side by side as the store shows them. They were
 * designed as one continuous scene: the phone and the portrait run across two screenshots
 * each. "Join into one scene" closes the gaps so you can see that. */

const DIR = "/projects/lbc-brand/store";
const inter = "font-[family-name:var(--font-inter)]";

const SHOTS = [
  "The LocalBitcoins logo and a tilted phone showing the buy list, running on into the next screenshot",
  "The rest of the tilted phone, with the headline Trade Faster",
  "Secure Trades, over the trade chat with payment, confirmed and released all ticked",
  "Trade Anywhere, over the filters screen with a country list",
  "Easy & Secure, over the list of offers",
  "A colour portrait of a woman looking up, running on into the next screenshot",
  "The rest of the portrait, with a large coin behind her",
].map((alt, i) => ({ src: `${DIR}/${i + 1}.jpg`, alt }));

export default function StoreStrip() {
  const [joined, setJoined] = useState(false);
  const strip = useRef<HTMLUListElement>(null);
  const slide = (d: number) => strip.current?.scrollBy({ left: d * strip.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <div className="rounded-3xl bg-[#DCEDFA] py-5 md:py-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-5 md:px-7">
        <p className={`${inter} text-sm text-[#00375D]/70`}>The App Store screenshots</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-pressed={joined}
            onClick={() => setJoined((j) => !j)}
            className={`${inter} min-h-11 cursor-none rounded-full px-4 text-sm font-medium transition-colors duration-300 ${
              joined ? "bg-[#00375D] text-white" : "bg-white text-[#00375D] ring-1 ring-[#00375D]/15 hover:ring-[#00375D]/40"
            }`}
          >
            {joined ? "Show as the store does" : "Join into one scene"}
          </button>
          <button type="button" aria-label="Scroll back" onClick={() => slide(-1)} className="hidden h-11 w-11 cursor-none items-center justify-center rounded-full bg-white text-[#00375D] ring-1 ring-[#00375D]/15 hover:ring-[#00375D]/40 md:flex">
            ←
          </button>
          <button type="button" aria-label="Scroll on" onClick={() => slide(1)} className="hidden h-11 w-11 cursor-none items-center justify-center rounded-full bg-white text-[#00375D] ring-1 ring-[#00375D]/15 hover:ring-[#00375D]/40 md:flex">
            →
          </button>
        </div>
      </div>
      <ul
        ref={strip}
        aria-label="The seven App Store screenshots"
        className="flex snap-x snap-mandatory scroll-px-5 overflow-x-auto px-5 pb-2 transition-[gap] duration-700 ease-[cubic-bezier(.22,1,.36,1)] [scrollbar-width:thin] md:scroll-px-7 md:px-7"
        style={{ gap: joined ? 0 : 12 }}
      >
        {SHOTS.map((s, i) => (
          <li
            key={s.src}
            className={`w-[44vw] shrink-0 snap-start overflow-hidden transition-[border-radius,box-shadow] duration-700 sm:w-[210px] md:w-[230px] ${joined ? "" : "shadow-[0_10px_24px_-12px_rgba(0,55,93,.45)]"}`}
            style={{ borderRadius: joined ? (i === 0 ? "16px 0 0 16px" : i === SHOTS.length - 1 ? "0 16px 16px 0" : 0) : 16, marginLeft: joined && i > 0 ? -1 : 0 }}
          >
            <Image src={s.src} alt={s.alt} width={720} height={1280} sizes="(max-width: 640px) 44vw, 230px" className="block h-auto w-full" />
          </li>
        ))}
      </ul>
    </div>
  );
}
