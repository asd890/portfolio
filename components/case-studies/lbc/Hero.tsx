"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/* The LocalBitcoins identity hero, drawn live so it stays sharp on any screen: the
 * background and sun rays are drawn in code, and the three pictures (the phone and two
 * framed portraits) are never shown larger than their own resolution. The group is
 * centred in the space between the menu and the title. The parts rise into place once
 * when the page opens, and drift at slightly different depths as you scroll.
 *
 * Made for this portfolio from the original brand assets (logo, colours, models, phone). */

const P = "/projects/lbc-brand/parts/hero";
type Part = { src: string; x: number; y: number; w: number; h: number; r: number; z: number; depth: number; float?: number };

const RATIO: Record<string, number> = { "phone-tilt": 1600 / 773, woman: 1405 / 1277, man: 1458 / 1295 };

function layout(W: number, H: number, titleTop: number) {
  const portrait = W / H < 0.9;
  // The cluster's centre and the phone's height set everything else.
  const cx = portrait ? W * 0.55 : W * 0.68;
  const cy = portrait ? H * 0.31 : H * 0.4;
  const ph = portrait ? Math.min(H * 0.38, W * 0.92) : Math.min(H * 0.6, W * 0.4);
  const pw = ph / RATIO["phone-tilt"];
  const box = (src: string, w: number, x: number, y: number, r: number, z: number, depth: number, float?: number): Part => ({ src, w, h: w * RATIO[src], x, y, r, z, depth, float });
  const woman = ph * 0.5, man = ph * 0.44;
  const parts: Part[] = [
    box("man", man, cx + pw * 0.22, cy - ph * 0.5, 4, 2, 0.1),
    box("woman", woman, cx - pw * 0.5 - woman * 0.78, cy - ph * 0.06, -4, 3, 0.14),
    box("phone-tilt", pw, cx - pw / 2, cy - ph / 2, 0, 4, 0.2),
  ];
  // Fit the group into the space between the menu and the title, and centre it in that
  // space from top to bottom, and centre it across, above the centred title.
  const top = 92, bottom = Math.max(top + 160, titleTop - Math.min(H * 0.05, 40));
  const bx0 = Math.min(...parts.map((q) => q.x)), bx1 = Math.max(...parts.map((q) => q.x + q.w));
  const by0 = Math.min(...parts.map((q) => q.y)), by1 = Math.max(...parts.map((q) => q.y + q.h));
  const k = Math.min(1.3, (bottom - top) / (by1 - by0), (W * 0.92) / (bx1 - bx0));
  const gx = W / 2;
  const ox = gx - ((bx0 + bx1) / 2) * k, oy = (top + bottom) / 2 - ((by0 + by1) / 2) * k;
  for (const q of parts) { q.x = q.x * k + ox; q.y = q.y * k + oy; q.w *= k; q.h *= k; }
  return { parts, u: Math.min(W, H) / 24, rays: Math.min(W, H) * 0.62 };
}

export default function LbcHero() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ W: number; H: number; T: number } | null>(null);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // The title block lives in the same hero section; measure where it starts.
    const title = el.closest("section")?.querySelector("h1")?.parentElement ?? null;
    const measure = () => {
      const H = el.clientHeight;
      const T = title ? title.offsetTop : H * 0.7;
      setSize({ W: el.clientWidth, H, T: Math.min(T, H * 0.8) });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (title) ro.observe(title);
    return () => ro.disconnect();
  }, []);
  const L = size ? layout(size.W, size.H, size.T) : null;
  // The rays rise from the bottom middle, behind the title, like a sunrise.
  const rx = (size?.W ?? 0) / 2, ry = (size?.H ?? 0) * 1.04;

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" style={{ background: "radial-gradient(110% 110% at 50% 30%, #45adf5 0%, #0a78c6 30%, #00598f 66%, #00375D 100%)" }}>
      {L && (
        <>
          {/* The sun rays, rising from the bottom middle. */}
          <motion.svg
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0, rotate: -18 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 1.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: `${rx}px ${ry}px` }}
          >
            <circle cx={rx} cy={ry} r={L.rays} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth={L.rays * 0.26} strokeDasharray={`${L.rays * 0.28} ${L.rays * 0.107}`} />
            <circle cx={rx} cy={ry} r={L.rays * 0.7} fill="rgba(255,255,255,.07)" />
          </motion.svg>
          {L.parts.map((p, i) => (
            <Piece key={p.src} p={p} i={i} reduce={!!reduce} scrollY={scrollY} />
          ))}
        </>
      )}
    </div>
  );
}

function Piece({ p, i, reduce, scrollY }: { p: Part; i: number; reduce: boolean; scrollY: ReturnType<typeof useScroll>["scrollY"] }) {
  // Nearer things move a little faster as the page scrolls, which gives the cluster depth.
  const y = useTransform(scrollY, [0, 1000], [0, reduce ? 0 : -p.depth * 420]);
  return (
    <motion.div className="absolute" style={{ left: p.x, top: p.y, width: p.w, height: p.h, zIndex: p.z, y }}>
      <motion.div
        className="relative h-full w-full"
        initial={reduce ? false : { opacity: 0, y: 46, scale: 0.94, rotate: p.r - 6 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: p.r }}
        transition={{ duration: 1, delay: 0.85 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
        style={{ filter: "drop-shadow(0 24px 34px rgba(0,25,55,.42))" }}
      >
        <motion.div
          className="relative h-full w-full"
          animate={reduce || !p.float ? undefined : { y: [0, -9 * p.float, 0] }}
          transition={{ duration: 5.5 + i * 0.4, repeat: Infinity, ease: "easeInOut", delay: 2.2 }}
        >
          <Image src={`${P}/${p.src}.webp`} alt="" fill priority={i < 3} sizes={`${Math.ceil(p.w)}px`} quality={90} className="object-contain" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
