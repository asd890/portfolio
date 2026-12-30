"use client";

import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import BrandBoard from "./BrandBoard";

/* The two LocalBitcoins studies side by side in one neutral panel, the same grey as the
 * other project cards, so the colour comes only from the work. Kept calm on purpose: at rest the pictures sit on grey with the work in full colour; on
 * hover the background colour fades back in, the picture eases in a little and the arrow nudges. */

const ACCENT = "#3631F5";
const inter = "font-[family-name:var(--font-inter)]";
type Side = "product" | "brand";

function Card({
  project,
  side,
  heading,
  discipline,
  eager,
}: {
  project: Project;
  side: Side;
  heading: string;
  discipline: string;
  eager: boolean;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative block cursor-none rounded-2xl"
    >
      <div
        className="relative w-full overflow-hidden rounded-2xl"
        style={{ aspectRatio: "4 / 3", backgroundColor: project.accentColor }}
      >
        {side === "brand" ? (
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none">
            <BrandBoard />
          </div>
        ) : (
          project.image && (
            <>
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 480px"
                priority={eager}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
              />
              {/* On hover the background colour fades back in and the picture eases in a little.
            At rest the background is grey; the work itself keeps its colours. */}
              {project.hoverImage && (
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 motion-reduce:transition-none">
                  <Image
                    src={project.hoverImage}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
                  />
                </div>
              )}
            </>
          )
        )}
      </div>

      <div className="px-1.5 pb-2 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`${inter} rounded-full bg-[#DCEDFA] px-2.5 py-1 text-[11px] font-medium text-[#00375D]`}
          >
            {discipline}
          </span>
          <span
            className={`${inter} rounded-full bg-[#0a0a0a] px-2.5 py-1 text-[11px] text-white`}
          >
            {project.year}
          </span>
        </div>
        <h3
          className={`${inter} mt-3 text-[17px] leading-snug tracking-tight text-[#0a0a0a]`}
        >
          <span className="font-semibold">{heading}:</span>{" "}
          <span className="text-[#0a0a0a]/70">{project.description}</span>
        </h3>
        <span
          className={`${inter} mt-4 flex items-center gap-1.5 text-sm font-medium`}
          style={{ color: ACCENT }}
        >
          View project{" "}
          <span className="leading-none transition-transform duration-300 group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

export default function LbcPair({
  product,
  brand,
  eager = false,
}: {
  product: Project;
  brand: Project;
  eager?: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#eceae5] p-3">
      {/* What ties the two cards together. */}
      <div
        className={`${inter} relative flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-1.5 pb-3 pt-1 text-[#0a0a0a]`}
      >
        <span className="flex items-center gap-2.5">
          <Image
            src="/projects/lbc-brand/parts/pin-colour.webp"
            alt=""
            width={226}
            height={300}
            sizes="18px"
            className="h-5 w-auto"
          />
          <span className="text-[15px] font-semibold tracking-tight">
            LocalBitcoins
          </span>
        </span>
        <span className="text-[13px] text-[#0a0a0a]/55">Two case studies</span>
      </div>

      <div className="relative grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
        <Card
          project={product}
          side="product"
          heading="The product"
          discipline="UX / UI design"
          eager={eager}
        />
        <Card
          project={brand}
          side="brand"
          heading="The brand"
          discipline="Visual design"
          eager={eager}
        />
      </div>
    </div>
  );
}
