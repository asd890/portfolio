"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { projects, type Project } from "@/lib/projects";
import V2PlaygroundCard from "./V2PlaygroundCard";
import BrandBoard from "./BrandBoard";
import LbcPair from "./LbcPair";

const ACCENT = "#3631F5";
const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

/** Card image with a graceful fallback when the file is missing. */
function CardImage({
  project,
  eager,
  ratio = "4 / 3",
  sizes = "(max-width: 768px) 100vw, 480px",
}: {
  project: Project;
  eager: boolean;
  ratio?: string;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(false);
  const accent = project.accentColor ?? "#888";
  // The identity study shows a live brand board instead of a photo, so it reads as visual design.
  const board = project.slug === "localbitcoins-identity";

  return (
    <div
      className="group relative w-full overflow-hidden rounded-2xl"
      style={{ aspectRatio: ratio, backgroundColor: accent }}
    >
      {board ? (
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none">
          <BrandBoard />
        </div>
      ) : project.image && !failed ? (
        <>
          <Image
            src={project.image}
            alt={project.title}
            fill
            onError={() => setFailed(true)}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
            sizes={sizes}
            priority={eager}
          />
          {/* On hover the background colour fades back in and the picture eases in a little.
            At rest the background is grey; the work itself keeps its colours. */}
          {project.hoverImage && (
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 motion-reduce:transition-none">
              <Image
                src={project.hoverImage}
                alt=""
                fill
                sizes={sizes}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
              />
            </div>
          )}
        </>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center transition-transform duration-[800ms] ease-out group-hover:scale-[1.06]">
          <span
            className="font-[family-name:var(--font-inter)] font-medium tracking-tight select-none"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.4rem)",
              color: "rgba(255,255,255,0.92)",
            }}
          >
            {project.title}
          </span>
        </div>
      )}

      {/* Hover is kept calm: the full colour fades in, nothing moves (no tint, no badge). */}
    </div>
  );
}

function Chips({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="rounded-full bg-white px-2.5 py-1 font-[family-name:var(--font-inter)] text-[11px] font-medium text-[#0a0a0a] ring-1 ring-black/10">
        {project.category.split(" · ")[0]}
      </span>
      <span className="rounded-full bg-[#0a0a0a] px-2.5 py-1 font-[family-name:var(--font-inter)] text-[11px] text-white">
        {project.year}
      </span>
      <span className="rounded-full border border-black/10 bg-white px-2.5 py-1 font-[family-name:var(--font-inter)] text-[11px] text-[#0a0a0a]/70">
        {project.industry}
      </span>
    </div>
  );
}

/** Image and text side by side. Used for the first project, and for a second one
 *  that would otherwise sit alone in half a row. */
function WideCard({
  project,
  label,
  eager = false,
}: {
  project: Project;
  label?: string;
  eager?: boolean;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="block rounded-3xl bg-[#eceae5] p-3 cursor-none md:grid md:grid-cols-2 md:gap-2 md:items-stretch"
    >
      <CardImage
        project={project}
        eager={eager}
        ratio="3 / 2"
        sizes="(max-width: 768px) 100vw, 600px"
      />

      {/* Meta beside the image on desktop */}
      <div className="flex flex-col justify-between px-2.5 pt-4 pb-2 md:px-7 md:py-6">
        <div>
          {label && (
            <span className="font-[family-name:var(--font-inter)] text-[11px] tracking-widest uppercase text-[#0a0a0a]/35">
              {label}
            </span>
          )}
          <h3
            className="font-[family-name:var(--font-inter)] font-semibold tracking-tight text-[#0a0a0a] mt-3"
            style={{ fontSize: "clamp(1.4rem, 2.4vw, 2rem)", lineHeight: 1.12 }}
          >
            {project.title}
          </h3>
          <p className="font-[family-name:var(--font-inter)] text-sm text-[#0a0a0a]/60 mt-3 leading-relaxed max-w-md">
            {project.description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <Chips project={project} />
          <span
            className="flex shrink-0 items-center gap-1.5 whitespace-nowrap font-[family-name:var(--font-inter)] text-sm font-medium"
            style={{ color: ACCENT }}
          >
            View project <span className="leading-none">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function V2Projects() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  // The two LocalBitcoins studies sit together as a pair of cards in one brand panel.
  const brand = projects.find((p) => p.slug === "localbitcoins-identity");
  const [featured, ...others] = projects;
  const duo = featured.slug === "localbitcoins" && brand;
  const rest = duo ? others.filter((p) => p !== brand) : others;
  // With an odd number of cards in the two-column grid, the last one goes wide, so none sits alone.
  const wideLast = rest.length > 1 && rest.length % 2 === 1;

  return (
    <section
      id="work"
      ref={ref}
      className="mx-auto max-w-5xl scroll-mt-[90px] px-6 pt-24 pb-28 md:pt-32 md:pb-36"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease }}
        className="mb-10"
      >
        <h2 className="font-[family-name:var(--font-inter)] text-2xl md:text-3xl font-medium tracking-tight text-[#0a0a0a]">
          Selected projects
        </h2>
        <p className="font-[family-name:var(--font-inter)] text-sm text-[#0a0a0a]/45 mt-2 max-w-sm leading-relaxed">
          I look for the moment where people get stuck or worried, and design
          for that.
        </p>
      </motion.div>

      {/* Featured project */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease, delay: 0.1 }}
        className="mb-5"
      >
        {duo ? (
          <LbcPair product={featured} brand={brand} eager />
        ) : (
          <WideCard project={featured} label="Featured" eager />
        )}
      </motion.div>

      {/* Remaining projects grid */}
      <div
        className={`grid grid-cols-1 gap-5 ${rest.length > 1 ? "md:grid-cols-2" : ""}`}
      >
        {rest.map((p, i) => (
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, y: 36 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease, delay: 0.2 + i * 0.08 }}
            className={
              wideLast && i === rest.length - 1 ? "md:col-span-2" : undefined
            }
          >
            {rest.length === 1 || (wideLast && i === rest.length - 1) ? (
              <WideCard project={p} label={p.category} />
            ) : (
              <Link
                href={`/projects/${p.slug}`}
                className="block rounded-3xl bg-[#eceae5] p-3 cursor-none"
              >
                <CardImage project={p} eager={false} />

                <div className="px-1.5 pt-4 pb-2">
                  <div className="mb-3">
                    <Chips project={p} />
                  </div>
                  <h3 className="font-[family-name:var(--font-inter)] text-[17px] leading-snug tracking-tight text-[#0a0a0a]">
                    <span className="font-semibold">{p.title}:</span>{" "}
                    <span className="text-[#0a0a0a]/70">{p.description}</span>
                  </h3>
                </div>
              </Link>
            )}
          </motion.div>
        ))}
      </div>

      {/* Not a case study, so it gets its own lighter card */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease, delay: 0.3 }}
        className={rest.length ? "mt-5" : ""}
      >
        <V2PlaygroundCard />
      </motion.div>
    </section>
  );
}
