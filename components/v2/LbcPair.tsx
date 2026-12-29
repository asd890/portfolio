"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import BrandBoard from "./BrandBoard";

/* The two LocalBitcoins studies as two separate cards, held together by one brand-blue
 * panel. Pointing at a card moves a soft light over it and quiets the other card, so it is clear there are two studies from one job. */

const ACCENT = "#3631F5";
const inter = "font-[family-name:var(--font-inter)]";
type Side = "product" | "brand" | null;

function Card({
  project,
  side,
  heading,
  discipline,
  active,
  setActive,
  eager,
}: {
  project: Project;
  side: Exclude<Side, null>;
  heading: string;
  discipline: string;
  active: Side;
  setActive: (s: Side) => void;
  eager: boolean;
}) {
  const quiet = active !== null && active !== side;
  return (
    <Link
      href={`/projects/${project.slug}`}
      onMouseEnter={() => setActive(side)}
      onMouseLeave={() => setActive(null)}
      onFocus={() => setActive(side)}
      onBlur={() => setActive(null)}
      className={`group relative block cursor-none rounded-3xl bg-white p-3 shadow-[0_18px_40px_-20px_rgba(0,30,60,.6)] transition-[opacity,transform] duration-500 ease-out hover:-translate-y-1 ${
        quiet ? "md:opacity-70" : "opacity-100"
      }`}
    >
      <div className="relative w-full overflow-hidden rounded-2xl" style={{ aspectRatio: "4 / 3", backgroundColor: project.accentColor }}>
        {side === "brand" ? (
          <BrandBoard />
        ) : (
          project.image && (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 480px"
              priority={eager}
              className="object-cover transition-transform duration-[800ms] ease-out group-hover:scale-[1.06]"
            />
          )
        )}
        <div
          className="absolute right-3 top-3 flex h-10 w-10 translate-y-2 scale-90 items-center justify-center rounded-full opacity-0 transition-all duration-400 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100"
          style={{ backgroundColor: ACCENT }}
        >
          <span className="text-base leading-none text-white">↗</span>
        </div>
      </div>

      <div className="px-1.5 pb-2 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`${inter} rounded-full bg-[#DCEDFA] px-2.5 py-1 text-[11px] font-medium text-[#00375D]`}>{discipline}</span>
          <span className={`${inter} rounded-full bg-[#0a0a0a] px-2.5 py-1 text-[11px] text-white`}>{project.year}</span>
        </div>
        <h3 className={`${inter} mt-3 text-[17px] leading-snug tracking-tight text-[#0a0a0a]`}>
          <span className="font-semibold">{heading}:</span> <span className="text-[#0a0a0a]/70">{project.description}</span>
        </h3>
        <span className={`${inter} mt-4 flex items-center gap-1.5 text-sm font-medium`} style={{ color: ACCENT }}>
          View project <span className="leading-none transition-transform duration-300 group-hover:translate-x-0.5">→</span>
        </span>
      </div>
    </Link>
  );
}

export default function LbcPair({ product, brand, eager = false }: { product: Project; brand: Project; eager?: boolean }) {
  const [active, setActive] = useState<Side>(null);
  // Where the light sits: over the middle, or over the card being pointed at.
  const glow = active === "product" ? 75 : active === "brand" ? 25 : 50;

  return (
    <div
      className="relative overflow-hidden rounded-[28px] p-3 md:p-4"
      style={{ background: "linear-gradient(160deg, #0a78c6 0%, #006EB9 35%, #00375D 100%)" }}
    >
      {/* A soft light that drifts toward the card being pointed at. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-[background-position] duration-700 ease-out"
        style={{
          backgroundImage: "radial-gradient(45% 70% at 50% 0%, rgba(120,200,255,.45), transparent 70%)",
          backgroundSize: "200% 100%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: `${glow}% 0`,
        }}
      />

      {/* What ties the two cards together. */}
      <div className={`${inter} relative flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-2 pb-4 pt-2 text-white md:px-3`}>
        <span className="flex items-center gap-2.5">
          <Image src="/projects/lbc-brand/parts/pin-white.webp" alt="" width={180} height={240} sizes="18px" className="h-5 w-auto" />
          <span className="text-[15px] font-semibold tracking-tight">LocalBitcoins</span>
          <span className="text-[13px] text-white/60">Featured</span>
        </span>
        <span className="text-[13px] text-white/75">Two case studies from one job: the product and the brand</span>
      </div>

      <div className="relative grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
        <Card project={product} side="product" heading="The product" discipline="UX / UI design" active={active} setActive={setActive} eager={eager} />
        <Card project={brand} side="brand" heading="The brand" discipline="Visual design" active={active} setActive={setActive} eager={eager} />
      </div>
    </div>
  );
}
