"use client";

import Image from "next/image";
import { Mulish } from "next/font/google";

/* The homepage card image for the LocalBitcoins identity study. Instead of a photo it is a
 * small brand board of three pieces, built live from the original assets: a poster, the
 * typeface and the logo. At rest it sits on grey with a white logo tile; on hover its pale
 * brand blue comes back and the logo tile turns brand blue. Sizes are in container units,
 * so it scales with the card. */

const mulish = Mulish({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});
const P = "/projects/lbc-brand/parts";

const move =
  "transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none";

export default function BrandBoard() {
  return (
    <div
      className={`${mulish.className} absolute inset-0 bg-[#f9f8f5] transition-colors duration-700 ease-out group-hover:bg-[#DCEDFA] motion-reduce:transition-none`}
      style={{ containerType: "inline-size" }}
      role="img"
      aria-label="A brand board: a poster with a black-and-white portrait in a blue frame, the letters Aa in the Mulish typeface, and the LocalBitcoins logo"
    >
      <div className="absolute inset-0 grid grid-cols-[1fr_1fr] grid-rows-[1fr_1fr] gap-[3cqw] p-[6cqw]">
        {/* A poster, as the brand set them. */}
        <div
          className={`${move} relative row-span-2 overflow-hidden rounded-[2.4cqw] bg-[#00375D] shadow-[0_2cqw_4cqw_-1.5cqw_rgba(0,55,93,.45)]`}
        >
          <Image
            src={`${P}/wordmark-white.webp`}
            alt=""
            width={1200}
            height={229}
            sizes="120px"
            className="absolute left-[2.6cqw] top-[2.8cqw] w-[15cqw]"
          />
          <p
            className="absolute left-[2.6cqw] right-[2cqw] top-[7cqw] text-[3.4cqw] uppercase leading-[0.95] tracking-[-0.01em] text-[#F5821F]"
            style={{ fontWeight: 1000 }}
          >
            Bringing Bitcoin Everywhere
          </p>
          <Image
            src={`${P}/hero/man.webp`}
            alt=""
            width={1295}
            height={1458}
            sizes="240px"
            className="absolute -bottom-[2cqw] left-1/2 w-[34cqw] max-w-none -translate-x-1/2"
          />
        </div>

        {/* The typeface. */}
        <div
          className={`${move} relative flex flex-col justify-between rounded-[2.4cqw] bg-white p-[2.4cqw] shadow-[0_0_0_1px_rgba(0,0,0,.05),0_1.4cqw_3cqw_-1.6cqw_rgba(0,30,60,.25)]`}
        >
          <span className="text-[1.9cqw] font-bold uppercase tracking-[0.14em] text-[#00375D]/50">
            Mulish
          </span>
          <span className="block text-[15cqw] leading-[0.8] tracking-[-0.04em] text-[#00375D] [font-weight:900]">
            Aa
          </span>
        </div>

        {/* The logo: white with the colour pin at rest; the original brand-blue tile on hover. */}
        <div
          className={`${move} relative flex items-center justify-center rounded-[2.4cqw] bg-white shadow-[0_0_0_1px_rgba(0,0,0,.05),0_1.4cqw_3cqw_-1.6cqw_rgba(0,30,60,.25)]`}
        >
          <Image
            src={`${P}/pin-colour.webp`}
            alt=""
            width={226}
            height={300}
            sizes="90px"
            className="w-[9cqw]"
          />
          <div
            aria-hidden
            className="absolute inset-0 rounded-[2.4cqw] opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100 motion-reduce:transition-none flex items-center justify-center bg-[#006EB9]"
          >
            <Image
              src={`${P}/pin-white.webp`}
              alt=""
              width={180}
              height={240}
              sizes="90px"
              className="w-[9cqw]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
