"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* The visual language, taken apart. The composition builds itself layer by layer as it
 * scrolls into view, and is complete by the time it reaches the middle of the screen, so
 * nobody has to wait for it. Pointing at a layer in the list shows that layer on its own.
 *
 * Rebuilt for this portfolio from the original brand assets (logo, colours, models). */

const P = "/projects/lbc-brand/parts";
const inter = "font-[family-name:var(--font-inter)]";
const W = 1600, H = 1000, U = H / 24;

const LAYERS = [
  { t: "Brand blue", d: "The ground everything sits on." },
  { t: "The grid", d: "A fine unit grid, drawn faintly behind everything." },
  { t: "Sun rays", d: "The rays of the logo's sun, used as a shape of their own." },
  { t: "Framed portraits", d: "Black-and-white people in orange and white frames." },
  { t: "Logo and tagline", d: "Small and top left. The rest already says who it is." },
];

function Layer({ p, i, iso, children, from }: { p: MotionValue<number>; i: number; iso: number | null; children: ReactNode; from?: "up" | "left" | "spin" }) {
  const a = i / LAYERS.length, b = a + 0.16;
  const opacity = useTransform(p, [a, b], [0, 1]);
  const y = useTransform(p, [a, b + 0.06], from === "up" ? [60, 0] : [0, 0]);
  const clip = useTransform(p, [a, b + 0.08], from === "left" ? ["inset(0 100% 0 0)", "inset(0 0% 0 0)"] : ["inset(0 0% 0 0)", "inset(0 0% 0 0)"]);
  const rotate = useTransform(p, [a, b + 0.1], from === "spin" ? [-50, 0] : [0, 0]);
  return (
    <div className="absolute inset-0 transition-opacity duration-300" style={{ opacity: iso === null || iso === i ? 1 : 0.08 }}>
      <motion.div className="absolute inset-0" style={{ opacity, y, clipPath: clip }}>
        {from === "spin" ? (
          <motion.div className="absolute inset-0" style={{ rotate, transformOrigin: `0px ${H}px` }}>
            {children}
          </motion.div>
        ) : (
          children
        )}
      </motion.div>
    </div>
  );
}

export default function Language() {
  const ref = useRef<HTMLDivElement>(null);
  const fit = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  const [iso, setIso] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: fit, offset: ["start end", "center center"] });
  const done = useTransform(scrollYProgress, () => 1);
  const p = reduce ? done : scrollYProgress;
  const [step, setStep] = useState(reduce ? LAYERS.length : 0);
  useEffect(() => p.on("change", (v) => setStep(Math.min(LAYERS.length, Math.floor(v * LAYERS.length + 0.6)))), [p]);
  useEffect(() => {
    const el = fit.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setK(el.clientWidth / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_260px] md:gap-6">
      <div ref={fit} className="relative w-full overflow-hidden rounded-3xl bg-[#0b1d2e]" style={{ aspectRatio: `${W} / ${H}` }}>
        <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${k})` }}>
          <Layer p={p} i={0} iso={iso}>
            <div className="absolute inset-0" style={{ background: "radial-gradient(110% 110% at 62% 34%, #3fa6ef 0%, #0a78c6 32%, #00598f 70%, #00375D 100%)" }} />
          </Layer>
          <Layer p={p} i={1} iso={iso} from="left">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: [
                  "linear-gradient(to right, rgba(255,255,255,.17) 3px, transparent 3px)",
                  "linear-gradient(to bottom, rgba(255,255,255,.17) 3px, transparent 3px)",
                  "linear-gradient(to right, rgba(255,255,255,.08) 1.6px, transparent 1.6px)",
                  "linear-gradient(to bottom, rgba(255,255,255,.08) 1.6px, transparent 1.6px)",
                ].join(", "),
                backgroundSize: `${U * 4}px ${U * 4}px, ${U * 4}px ${U * 4}px, ${U}px ${U}px, ${U}px ${U}px`,
                backgroundPosition: `${U * 2}px ${U * 2}px`,
              }}
            />
          </Layer>
          <Layer p={p} i={2} iso={iso} from="spin">
            <svg width={W} height={H} className="absolute inset-0" aria-hidden="true">
              <circle cx={0} cy={H} r={540} fill="none" stroke="rgba(255,255,255,.2)" strokeWidth={170} strokeDasharray="150 58" />
              <circle cx={0} cy={H} r={380} fill="rgba(255,255,255,.14)" />
            </svg>
          </Layer>
          <Layer p={p} i={3} iso={iso} from="up">
            <div className="absolute" style={{ left: 1010, top: 110, width: 410, height: 410 * (1013 / 900), filter: "drop-shadow(0 30px 40px rgba(0,25,50,.35))" }}>
              <Image src={`${P}/man.webp`} alt="" fill sizes="(max-width: 768px) 30vw, 300px" className="object-contain" />
            </div>
            <div className="absolute" style={{ left: 690, top: 360, width: 440, height: 440 * (990 / 900), filter: "drop-shadow(0 30px 40px rgba(0,25,50,.4))" }}>
              <Image src={`${P}/woman.webp`} alt="" fill sizes="(max-width: 768px) 30vw, 320px" className="object-contain" />
            </div>
          </Layer>
          <Layer p={p} i={4} iso={iso} from="up">
            <div className="absolute" style={{ left: U * 3, top: U * 3, width: 330, height: 330 / (1200 / 229) }}>
              <Image src={`${P}/wordmark-white.webp`} alt="" fill sizes="240px" className="object-contain object-left" />
            </div>
            <p className={`${inter} absolute font-semibold leading-[1.04] tracking-tight text-white`} style={{ left: U * 3, top: U * 6, width: 560, fontSize: 84 }}>
              Bringing Bitcoin Everywhere
            </p>
          </Layer>
        </div>
      </div>
      <ol className="grid grid-cols-1 content-center gap-1" onMouseLeave={() => setIso(null)} aria-label="Layers of the visual language">
        {LAYERS.map((l, i) => {
          const live = i < step;
          return (
            <li key={l.t}>
              <button
                type="button"
                aria-pressed={iso === i}
                onMouseEnter={() => setIso(i)}
                onFocus={() => setIso(i)}
                onBlur={() => setIso(null)}
                onClick={() => setIso((v) => (v === i ? null : i))}
                className={`${inter} flex w-full gap-3 rounded-2xl px-3 py-2.5 text-left outline-none transition-[background-color,opacity] duration-300 focus-visible:ring-2 focus-visible:ring-[#006eb9]/40 ${iso === i ? "bg-white shadow-[0_6px_20px_rgba(0,0,0,.06)]" : "hover:bg-white/60"}`}
                style={{ opacity: live ? 1 : 0.35 }}
              >
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] tabular-nums text-white transition-colors duration-300" style={{ backgroundColor: live ? "#006eb9" : "#b9bec5" }}>
                  {i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-[#00375D]">{l.t}</span>
                  <span className="block text-[13px] leading-snug text-[#00375D]/60">{l.d}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
