"use client";

import Image from "next/image";
import Link from "next/link";

const ACCENT = "#3631F5";

/* A small still pile of the Playground stickers, back to front. x and w are percentages of the
 * pile's width, y is how far the sticker stands above the card's bottom edge, also in percent. */
const STICKERS = [
  { id: "paisley-a", w: 27, h: 429 / 755, x: 7, y: 19.5, turn: -8 },
  { id: "daisies", w: 14, h: 1, x: 68, y: 17.5, turn: 6 },
  { id: "coin", w: 17, h: 425 / 447, x: 0, y: -1, turn: -14 },
  { id: "concert", w: 20, h: 662 / 513, x: 17, y: -3, turn: -5 },
  { id: "nibnote", w: 16, h: 413 / 370, x: 84, y: -2, turn: 9 },
  { id: "nahida", w: 30, h: 575 / 744, x: 59, y: -2, turn: 3 },
  { id: "queen", w: 33, h: 1060 / 832, x: 33, y: -5, turn: -2 },
];

export default function V2PlaygroundCard() {
  return (
    <Link
      href="/playground"
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-[#eceae5] cursor-none md:h-[300px] md:flex-row"
    >
      {/* The site's grid, fading towards the text */}
      <div
        aria-hidden
        className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent_20%,#000)] md:[mask-image:linear-gradient(to_right,transparent_25%,#000_70%)]"
        style={{
          backgroundImage: "linear-gradient(to right, rgba(10,10,10,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,10,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative flex flex-col justify-between px-[22px] pt-7 md:w-[38%] md:shrink-0 md:px-10 md:py-9">
        <div>
          <h3
            className="font-[family-name:var(--font-inter)] font-semibold tracking-tight text-[#0a0a0a]"
            style={{ fontSize: "clamp(1.4rem, 2.4vw, 2rem)", lineHeight: 1.12 }}
          >
            Playground
          </h3>
          <p className="mt-3 max-w-md font-[family-name:var(--font-inter)] text-sm leading-relaxed text-[#0a0a0a]/60">
            Illustration, photography, 3D and small web experiments.
          </p>
        </div>
        <span className="mt-5 flex items-center gap-1.5 font-[family-name:var(--font-inter)] text-sm font-medium" style={{ color: ACCENT }}>
          Take a look <span className="leading-none">→</span>
        </span>
      </div>

      <div aria-hidden className="relative mx-3 mt-6 aspect-[2/1] md:mx-0 md:mr-8 md:mt-0 md:flex-1 md:self-end">
        {STICKERS.map((s, i) => (
          <div
            key={s.id}
            className="absolute transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-translate-y-3 group-focus-visible:-translate-y-3"
            style={{ left: `${s.x}%`, bottom: `${s.y * 2}%`, width: `${s.w}%`, transitionDelay: `${i * 30}ms` }}
          >
            <Image
              src={`/playground/st-${s.id}.webp`}
              alt=""
              width={400}
              height={Math.round(400 * s.h)}
              sizes="(max-width: 768px) 33vw, 200px"
              className="h-auto w-full"
              style={{ transform: `rotate(${s.turn}deg)` }}
            />
          </div>
        ))}
      </div>
    </Link>
  );
}
