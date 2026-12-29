"use client";

import Image from "next/image";
import { Mulish } from "next/font/google";

/* The homepage card image for the LocalBitcoins identity study. Instead of a photo it is a
 * small brand board, built live from the original assets: a poster, the typeface, the logo
 * and the colours. On hover the pieces move a little, and the "Aa" changes weight, the way
 * the weight slider on the case study does. Sizes are in container units, so it scales with
 * the card. */

const mulish = Mulish({ subsets: ["latin"], weight: "variable", display: "swap" });
const P = "/projects/lbc-brand/parts";

const SWATCHES = [
  { c: "#006EB9", f: 2, name: "Brand blue" },
  { c: "#F5821F", f: 2, name: "Brand orange" },
  { c: "#00375D", f: 1, name: "Cobalt" },
  { c: "#D35400", f: 1, name: "Dark orange" },
  { c: "#E26C60", f: 1, name: "Peach" },
];

const move = "transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none";

export default function BrandBoard() {
  return (
    <div
      className={`${mulish.className} absolute inset-0 bg-[#DCEDFA]`}
      style={{ containerType: "inline-size" }}
      role="img"
      aria-label="A brand board: a poster with a black-and-white portrait in a blue frame, the letters Aa in the Mulish typeface, the white LocalBitcoins logo on brand blue, and the five brand colours"
    >
      <div className="absolute inset-0 grid grid-cols-[1.08fr_1fr_1fr] grid-rows-[1fr_0.6fr] gap-[2.6cqw] p-[4.4cqw]">
        {/* A poster, as the brand set them. */}
        <div className={`${move} relative row-span-2 overflow-hidden rounded-[2.4cqw] bg-[#00375D] shadow-[0_2cqw_4cqw_-1.5cqw_rgba(0,55,93,.45)] group-hover:-translate-y-[1cqw] group-hover:-rotate-2`}>
          <Image src={`${P}/wordmark-white.webp`} alt="" width={1200} height={229} sizes="120px" className="absolute left-[2.6cqw] top-[2.8cqw] w-[15cqw]" />
          <p className="absolute left-[2.6cqw] right-[2cqw] top-[7cqw] text-[3.4cqw] uppercase leading-[0.95] tracking-[-0.01em] text-[#F5821F]" style={{ fontWeight: 1000 }}>
            Bringing Bitcoin Everywhere
          </p>
          <Image
            src={`${P}/hero/man.webp`}
            alt=""
            width={1295}
            height={1458}
            sizes="240px"
            className="absolute -bottom-[2cqw] left-1/2 w-[28cqw] max-w-none -translate-x-1/2"
          />
        </div>

        {/* The typeface. */}
        <div className={`${move} relative flex flex-col justify-between rounded-[2.4cqw] bg-white p-[2.4cqw] group-hover:-translate-y-[0.8cqw]`}>
          <span className="text-[1.9cqw] font-bold uppercase tracking-[0.14em] text-[#00375D]/50">Mulish</span>
          <span
            className="block text-[15cqw] leading-[0.8] tracking-[-0.04em] text-[#00375D] transition-[font-weight] duration-700 ease-[cubic-bezier(.22,1,.36,1)] [font-weight:900] group-hover:[font-weight:300] motion-reduce:transition-none"
          >
            Aa
          </span>
        </div>

        {/* The logo. */}
        <div className={`${move} relative flex items-center justify-center rounded-[2.4cqw] bg-[#006EB9] group-hover:translate-x-[0.8cqw] group-hover:-translate-y-[0.8cqw]`}>
          <Image
            src={`${P}/pin-white.webp`}
            alt=""
            width={180}
            height={240}
            sizes="90px"
            className={`${move} w-[9cqw] group-hover:scale-110`}
          />
        </div>

        {/* The colours. */}
        <div className={`${move} col-span-2 flex gap-[1.2cqw] group-hover:translate-y-[0.6cqw]`}>
          {SWATCHES.map((s) => (
            <span
              key={s.c}
              title={s.name}
              className="block h-full rounded-[2cqw] transition-[flex-grow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none"
              style={{ backgroundColor: s.c, flexGrow: s.f, flexBasis: 0 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
