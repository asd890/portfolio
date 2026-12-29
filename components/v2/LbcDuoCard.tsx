"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import BrandBoard from "./BrandBoard";

/* One featured card for LocalBitcoins with two doors: the product study and the brand
 * identity study. A switch (or pointing at either link) swaps the picture and the text.
 * Both links are always visible, so someone skimming still sees both studies. */

const ACCENT = "#3631F5";
const inter = "font-[family-name:var(--font-inter)]";
type Side = "product" | "brand";

export default function LbcDuoCard({ product, brand, eager = false }: { product: Project; brand: Project; eager?: boolean }) {
  const [side, setSide] = useState<Side>("product");
  const p = side === "product" ? product : brand;
  const doors: { id: Side; label: string; link: string; project: Project }[] = [
    { id: "product", label: "Product", link: "Product study", project: product },
    { id: "brand", label: "Brand", link: "Brand identity", project: brand },
  ];

  return (
    <div className="rounded-3xl bg-[#eceae5] p-3 md:grid md:grid-cols-2 md:items-stretch md:gap-2">
      {/* The picture: the product image or the brand board, cross-fading. */}
      <Link
        href={`/projects/${p.slug}`}
        aria-label={`Open the ${side === "product" ? "product" : "brand identity"} case study`}
        className="group relative block w-full cursor-none overflow-hidden rounded-2xl"
        style={{ aspectRatio: "3 / 2", backgroundColor: product.accentColor }}
      >
        <div className={`absolute inset-0 transition-opacity duration-500 ${side === "product" ? "opacity-100" : "opacity-0"}`} aria-hidden={side !== "product"}>
          {product.image && (
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 100vw, 600px"
              priority={eager}
              className="object-cover transition-transform duration-[800ms] ease-out group-hover:scale-[1.06]"
            />
          )}
        </div>
        <div className={`absolute inset-0 transition-opacity duration-500 ${side === "brand" ? "opacity-100" : "opacity-0"}`} aria-hidden={side !== "brand"}>
          <BrandBoard />
        </div>
        <div
          className="absolute right-3 top-3 flex h-10 w-10 translate-y-2 scale-90 items-center justify-center rounded-full opacity-0 transition-all duration-400 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100"
          style={{ backgroundColor: ACCENT }}
        >
          <span className="text-base leading-none text-white">↗</span>
        </div>
      </Link>

      {/* The words. */}
      <div className="flex flex-col justify-between px-2.5 pb-2 pt-4 md:px-7 md:py-6">
        <div>
          <span className={`${inter} text-[11px] uppercase tracking-widest text-[#0a0a0a]/35`}>Featured</span>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <h3 className={`${inter} font-semibold tracking-tight text-[#0a0a0a]`} style={{ fontSize: "clamp(1.4rem, 2.4vw, 2rem)", lineHeight: 1.12 }}>
              LocalBitcoins
            </h3>
            {/* The switch. */}
            <div role="group" aria-label="Which side of the work to show" className="flex rounded-full bg-white p-1 ring-1 ring-black/10">
              {doors.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={side === d.id}
                  onClick={() => setSide(d.id)}
                  className={`${inter} min-h-9 cursor-none rounded-full px-4 text-sm font-medium transition-colors duration-300 ${
                    side === d.id ? "bg-[#0a0a0a] text-white" : "text-[#0a0a0a]/60 hover:text-[#0a0a0a]"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
          <p className={`${inter} mt-3 max-w-md text-sm leading-relaxed text-[#0a0a0a]/60`} aria-live="polite">
            {p.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className={`${inter} rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#0a0a0a] ring-1 ring-black/10`}>
              {p.category.split(" · ")[0]}
            </span>
            <span className={`${inter} rounded-full bg-[#0a0a0a] px-2.5 py-1 text-[11px] text-white`}>{p.year}</span>
            <span className={`${inter} rounded-full border border-black/10 bg-white px-2.5 py-1 text-[11px] text-[#0a0a0a]/70`}>{p.industry}</span>
          </div>
        </div>

        {/* Both doors, always visible. Pointing at one previews it. */}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-black/10 pt-4">
          {doors.map((d) => (
            <Link
              key={d.id}
              href={`/projects/${d.project.slug}`}
              onMouseEnter={() => setSide(d.id)}
              onFocus={() => setSide(d.id)}
              className={`${inter} group/door flex cursor-none items-center gap-1.5 whitespace-nowrap text-sm font-medium transition-colors duration-300`}
              style={{ color: side === d.id ? ACCENT : "rgba(10,10,10,.55)" }}
            >
              {d.link}
              <span className="leading-none transition-transform duration-300 group-hover/door:translate-x-0.5">→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
