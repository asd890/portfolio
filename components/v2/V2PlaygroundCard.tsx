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
      className="group relative flex flex-col gap-2 rounded-3xl bg-[#eceae5] p-3 cursor-none md:h-[300px] md:flex-row"
    >
      <div className="relative flex flex-col justify-between px-2.5 pb-2 pt-4 md:w-[36%] md:shrink-0 md:px-7 md:py-6">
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

      {/* The picture panel: the same light warm white and faint grid as the project pictures. */}
      <div
        aria-hidden
        className="relative flex items-end justify-center overflow-hidden rounded-2xl pt-6 md:flex-1"
        style={{
          background: "linear-gradient(125deg,#fdfcfa 0%,#f9f8f5 55%,#f3f2ee 100%)",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "linear-gradient(rgba(0,0,0,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.045) 1px,transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative aspect-[2/1] w-[92%] md:w-[86%]">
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
      </div>
    </Link>
  );
}
