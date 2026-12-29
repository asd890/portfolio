"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* The logo rules from the LocalBitcoins brand book, drawn live with the real logo files
 * instead of shown as pictures of the brand book pages. The wording and the numbers
 * are the brand book's own. */

const P = "/projects/lbc-brand/parts";
const inter = "font-[family-name:var(--font-inter)]";
const LOGO_R = 1200 / 229; // full logo, width to height
const PIN_R = 554 / 737; // icon, width to height
const B_OF_LOGO = 0.49; // the B in "LocalBitcoins" is about half the logo's height
const OK = "#1ABC9C"; // from the brand's own UI colours
const NO = "#E74C3C";

/* Draws a fixed-size stage, scaled to the width it is given. */
function Stage({ W, H, children, className = "" }: { W: number; H: number; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setK(el.clientWidth / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, [W]);
  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${className}`} style={{ aspectRatio: `${W} / ${H}` }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${k})` }}>
        {children}
      </div>
    </div>
  );
}

function Logo({ w, white = false, style }: { w: number; white?: boolean; style?: React.CSSProperties }) {
  return (
    <div className="relative" style={{ width: w, height: w / LOGO_R, ...style }}>
      <Image src={`${P}/${white ? "wordmark-white" : "logo-colour"}.webp`} alt="" fill sizes="480px" className="object-contain" />
    </div>
  );
}

const Badge = ({ ok }: { ok: boolean }) => (
  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-white shadow-sm" style={{ backgroundColor: ok ? OK : NO }} aria-label={ok ? "Do" : "Don't"}>
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ok ? <path d="m5 12.5 4.5 4.5L19 7.5" /> : <path d="M6 6l12 12M18 6 6 18" />}
    </svg>
  </span>
);

function Card({ n, title, text, children, className = "" }: { n: string; title: string; text: string; children: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col rounded-3xl bg-white p-4 ring-1 ring-[#00375D]/[0.06] md:p-6 ${className}`}>
      <div className="flex items-baseline gap-3">
        <span className={`${inter} text-xs tabular-nums text-[#00375D]/35`}>{n}</span>
        <h3 className={`${inter} text-base font-semibold tracking-tight text-[#00375D] md:text-lg`}>{title}</h3>
      </div>
      <p className={`${inter} mt-1.5 max-w-xl text-sm leading-relaxed text-[#00375D]/65`}>{text}</p>
      <div className="mt-5 flex-1">{children}</div>
    </div>
  );
}

/* 01: the clear space grows out from the logo when it comes into view. A text label can
 * be dragged (or moved with the arrow keys) towards the logo: the zone turns red when the
 * label enters it, and pushes the label back out to its edge when it is let go. */
function Space() {
  const ref = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const W = 720, H = 330, lw = 440, lh = lw / LOGO_R, c = lh * B_OF_LOGO;
  const x = (W - lw) / 2, y = (H - lh) / 2;
  const zone = seen ? c : 0;
  const t = "all .9s cubic-bezier(.22,1,.36,1)";
  // The draggable label, in stage units.
  const cw = 276, ch = 54, pad = 10;
  const Z = { x: x - c, y: y - c, w: lw + 2 * c, h: lh + 2 * c };
  const [pos, setPos] = useState({ x: W - cw - 18, y: H - ch - 14 });
  const [drag, setDrag] = useState(false);
  const [used, setUsed] = useState(false);
  const [pushed, setPushed] = useState(false);
  const start = useRef({ px: 0, py: 0, x: 0, y: 0, k: 1 });
  const inside = (p: { x: number; y: number }) => !(p.x + cw <= Z.x || p.x >= Z.x + Z.w || p.y + ch <= Z.y || p.y >= Z.y + Z.h);
  const clamp = (p: { x: number; y: number }) => ({ x: Math.max(pad, Math.min(W - cw - pad, p.x)), y: Math.max(pad, Math.min(H - ch - pad, p.y)) });
  const pushOut = (p: { x: number; y: number }) => {
    if (!inside(p)) return p;
    const options = [
      { x: Z.x - cw, y: p.y }, { x: Z.x + Z.w, y: p.y },
      { x: p.x, y: Z.y - ch }, { x: p.x, y: Z.y + Z.h },
    ].map(clamp).filter((q) => !inside(q));
    options.sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y));
    return options[0] ?? { x: W - cw - 18, y: H - ch - 14 };
  };
  const hit = seen && inside(pos);
  const settle = (p: { x: number; y: number }) => {
    const out = pushOut(p);
    setPushed(out.x !== p.x || out.y !== p.y);
    setPos(out);
  };
  const onDown = (e: React.PointerEvent) => {
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* some browsers refuse; the drag still works */ }
    const k = (stage.current?.clientWidth ?? W) / W;
    start.current = { px: e.clientX, py: e.clientY, x: pos.x, y: pos.y, k };
    setDrag(true);
    setUsed(true);
    setPushed(false);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag) return;
    const s = start.current;
    setPos(clamp({ x: s.x + (e.clientX - s.px) / s.k, y: s.y + (e.clientY - s.py) / s.k }));
  };
  const onUp = () => {
    if (!drag) return;
    setDrag(false);
    settle(pos);
  };
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (idle.current) clearTimeout(idle.current); }, []);
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.shiftKey ? 40 : 14;
    const m: Record<string, [number, number]> = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] };
    if (!m[e.key]) return;
    e.preventDefault();
    setUsed(true);
    setPushed(false);
    const next = clamp({ x: pos.x + m[e.key][0], y: pos.y + m[e.key][1] });
    setPos(next);
    // Push back out once the keys have been still for a moment, so the warning is seen.
    if (idle.current) clearTimeout(idle.current);
    idle.current = setTimeout(() => settle(next), 900);
  };
  const status = hit
    ? "Too close: nothing enters one B of space around the logo."
    : pushed
      ? "Pushed back to the edge of the clear space."
      : used
        ? "Outside the clear space, so this is fine."
        : "Drag the text towards the logo.";
  const zoneColour = hit ? NO : "#006EB9";
  const mark = (l: number, tp: number, d: number) => (
    <div
      className="absolute grid place-items-center rounded-[3px] border border-dashed font-[family-name:var(--font-inter)] text-[15px] font-semibold"
      style={{ left: l, top: tp, width: c, height: c, borderColor: zoneColour, color: zoneColour, background: hit ? "rgba(231,76,60,.10)" : "rgba(0,110,185,.08)", opacity: seen ? 1 : 0, transform: seen ? "none" : "scale(.6)", transition: `opacity .4s ${0.5 + d}s, transform .6s cubic-bezier(.22,1,.36,1) ${0.5 + d}s, color .25s, border-color .25s, background .25s` }}
    >
      B
    </div>
  );
  return (
    <div ref={ref}>
      <div className="grid h-full min-h-[180px] place-items-center overflow-hidden rounded-2xl bg-[#F6F9FC]">
        <div ref={stage} className="w-full">
          <Stage W={W} H={H}>
            <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(to right, rgba(0,55,93,.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,55,93,.06) 1px, transparent 1px)", backgroundSize: `${c}px ${c}px`, backgroundPosition: `${x}px ${y}px` }} />
            <div className="absolute rounded-md border-2 border-dashed" style={{ left: x - zone, top: y - zone, width: lw + 2 * zone, height: lh + 2 * zone, borderColor: zoneColour, background: hit ? "rgba(231,76,60,.08)" : "rgba(0,110,185,.05)", transition: `${t}, border-color .25s, background-color .25s` }} />
            <Logo w={lw} style={{ position: "absolute", left: x, top: y }} />
            {mark(x - c, y + (lh - c) / 2, 0)}
            {mark(x + lw, y + (lh - c) / 2, 0.06)}
            {mark(x + lw * 0.55, y - c, 0.12)}
            {mark(x + lw * 0.55, y + lh, 0.18)}
            <button
              type="button"
              aria-label="Text label. Move it with the arrow keys to test the clear space."
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onKeyDown={onKey}
              className={`absolute flex touch-none select-none items-center gap-3 whitespace-nowrap rounded-full bg-white px-6 font-[family-name:var(--font-inter)] text-[22px] font-semibold text-[#00375D]/75 shadow-[0_10px_24px_-8px_rgba(0,30,60,.35)] ring-1 ring-black/10 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#006EB9] ${drag ? "cursor-grabbing" : "cursor-grab"}`}
              style={{ left: pos.x, top: pos.y, width: cw, height: ch, transition: drag ? "none" : "left .45s cubic-bezier(.34,1.56,.64,1), top .45s cubic-bezier(.34,1.56,.64,1)" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0 opacity-40"><circle cx="9" cy="6" r="1.8" /><circle cx="15" cy="6" r="1.8" /><circle cx="9" cy="12" r="1.8" /><circle cx="15" cy="12" r="1.8" /><circle cx="9" cy="18" r="1.8" /><circle cx="15" cy="18" r="1.8" /></svg>
              Join the live event
              {!used && seen && <span aria-hidden className="pointer-events-none absolute inset-0 animate-ping rounded-full ring-2 ring-[#006EB9]/50 [animation-iteration-count:3]" />}
            </button>
          </Stage>
        </div>
      </div>
      <p aria-live="polite" className={`${inter} mt-3 flex items-center gap-2 text-[13px] ${hit ? "text-[#c0392b]" : "text-[#00375D]/55"}`}>
        <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: hit ? NO : used ? OK : "#006EB9" }} />
        {status}
      </p>
    </div>
  );
}

/* 02: which version goes where. */
function Correct() {
  const pane = (bg: string, child: ReactNode, label: string) => (
    <div className="relative grid place-items-center overflow-hidden rounded-2xl" style={{ backgroundColor: bg, aspectRatio: "16 / 7" }}>
      {child}
      <span className="absolute left-3 top-3"><Badge ok /></span>
      <span className={`${inter} absolute bottom-2.5 right-3 text-[11px]`} style={{ color: bg === "#F6F9FC" ? "rgba(0,0,0,.45)" : "rgba(255,255,255,.75)" }}>{label}</span>
    </div>
  );
  return (
    <div className="grid h-full grid-cols-1 gap-2.5">
      {pane("#F6F9FC", <div className="flex items-center gap-5"><div className="w-[44%] min-w-[130px]"><LogoFluid /></div><div className="h-10"><PinFluid /></div></div>, "Coloured logo, light background")}
      {pane("#006EB9", <div className="flex items-center gap-5"><div className="w-[44%] min-w-[130px]"><LogoFluid white /></div><div className="h-10"><PinFluid white /></div></div>, "White logo, brand blue")}
      {pane("#F5821F", <div className="flex items-center gap-5"><div className="w-[44%] min-w-[130px]"><LogoFluid white /></div><div className="h-10"><PinFluid white /></div></div>, "White logo, brand orange")}
    </div>
  );
}
const LogoFluid = ({ white = false }: { white?: boolean }) => (
  <div className="relative w-full" style={{ aspectRatio: `${LOGO_R}` }}>
    <Image src={`${P}/${white ? "wordmark-white" : "logo-colour"}.webp`} alt="" fill sizes="240px" className="object-contain" />
  </div>
);
const PinFluid = ({ white = false }: { white?: boolean }) => (
  <div className="relative h-full" style={{ aspectRatio: `${PIN_R}` }}>
    <Image src={`${P}/${white ? "pin-white" : "pin-colour"}.webp`} alt="" fill sizes="60px" className="object-contain" />
  </div>
);

/* 03: where the logo goes on a post, on the brand book's 27 px grid. Hover to see the grid. */
function Post({ kind }: { kind: "logo" | "icon" }) {
  const [on, setOn] = useState(false);
  const S = 1080, g = 27;
  const area = kind === "logo" ? { x: S - g - 16 * g, y: S - g - 5 * g, w: 16 * g, h: 5 * g } : { x: g, y: g, w: 11 * g, h: 9 * g };
  const size = kind === "logo" ? { w: 365, h: 69.41 } : { w: 146, h: 194 };
  const at = kind === "logo" ? { x: area.x + area.w - size.w, y: area.y + area.h - size.h } : { x: area.x, y: area.y };
  return (
    <figure className="min-w-0" onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)}>
      <div className="overflow-hidden rounded-2xl ring-1 ring-[#00375D]/[0.06]">
        <Stage W={S} H={S}>
          <div className="absolute inset-0" style={{ background: "linear-gradient(160deg,#ffffff,#eef3f8)" }} />
          <div
            className="absolute inset-0 transition-opacity duration-500"
            style={{ opacity: on ? 1 : 0.6, backgroundImage: `linear-gradient(to right, rgba(0,55,93,.14) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(0,55,93,.14) 1.5px, transparent 1.5px)`, backgroundSize: `${g}px ${g}px` }}
          />
          <div className="absolute rounded-sm border-[3px] border-dashed transition-opacity duration-500" style={{ left: area.x, top: area.y, width: area.w, height: area.h, borderColor: "#006EB9", background: "rgba(0,110,185,.10)", opacity: on ? 1 : 0.6 }} />
          <div className="absolute" style={{ left: at.x, top: at.y, width: size.w, height: size.h }}>
            <Image src={`${P}/${kind === "logo" ? "logo-colour" : "pin-colour"}.webp`} alt="" fill sizes="300px" className="object-contain" />
          </div>
          <span
            className="absolute rounded-full bg-[#00375D] px-5 py-2 font-mono text-[30px] text-white transition-opacity duration-500"
            style={{ ...(kind === "logo" ? { left: area.x, top: area.y - 74 } : { left: area.x, top: area.y + area.h + 18 }), opacity: on ? 1 : 0 }}
          >
            {kind === "logo" ? "16 × 5 grid · 365 × 69 px" : "11 × 9 grid · 146 × 194 px"}
          </span>
        </Stage>
      </div>
      <figcaption className={`${inter} mt-2 text-[12px] leading-snug text-[#00375D]/65 md:text-[13px]`}>
        {kind === "logo" ? "Full logo: always the bottom right corner." : "Icon: a corner, preferably the top left."}
      </figcaption>
    </figure>
  );
}

export default function LogoRules() {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-5 md:gap-4">
      <motion.div className="md:col-span-3" initial={false}>
        <Card n="01" title="Breathing space" text="Use the B from “LocalBitcoins” to set the clear space around the logo. Nothing else enters it. Try dragging the text in." className="h-full">
          <Space />
        </Card>
      </motion.div>
      <Card n="02" title="Correct use" text="Coloured logo on light backgrounds. White logo on colour." className="md:col-span-2">
        <Correct />
      </Card>
      <Card n="03" title="Placement" text="Where the logo sits on a post, on a 27 px grid. Point at a post to see the area it may use." className="md:col-span-5">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-[1fr_1fr_1.1fr] md:gap-5">
          <Post kind="logo" />
          <Post kind="icon" />
          <dl className={`${inter} col-span-2 grid grid-cols-2 gap-x-5 gap-y-4 self-center text-sm md:col-span-1 md:grid-cols-1`}>
            {[
              ["Full logo", "Bottom right corner, in a 16 × 5 area of the grid. 365 × 69 px on Instagram and Facebook posts."],
              ["Icon", "A corner, preferably top left, in an 11 × 9 area. 146 × 194 px on Instagram and Facebook posts."],
              ["Always", "One grid square left clear between the logo and the edge."],
            ].map(([k, v]) => (
              <div key={k} className="border-t border-[#00375D]/10 pt-3 last:col-span-2 md:last:col-span-1">
                <dt className="text-[11px] uppercase tracking-[0.14em] text-[#00375D]/45">{k}</dt>
                <dd className="mt-1 leading-relaxed text-[#00375D]/75">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Card>
    </div>
  );
}
