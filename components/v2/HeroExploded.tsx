"use client";

import { useEffect, useRef, useState } from "react";

/* Hero: an exploded view. One object per project floats apart in 3D into the layers it is
 * made of (the data, the rules, the states, and what people see), with small labels like an
 * engineering drawing.
 *
 * - LocalBitcoins: a bitcoin, taken apart.
 * - Valmet: a pump window.
 * - Nibnote: a notebook page.
 *
 * It opens, holds, closes, and then flips like a coin: edge-on, it becomes the next object,
 * and lands face up before opening again. The fourth object is my AI workflow: research and a
 * spec from me, a prototype built with AI, and my review on top. All content is made up in the style of the real work; the ship work stays in words only.
 * With less motion asked for, it shows one object, standing still. */

const ACCENT = "#3631F5";
const INK = "#23272d";
const RED = "#c81e3a";
const GREEN = "#2a9d4a";
const GOLD = "#f2a900";
const inter = "font-[family-name:var(--font-inter)]";
const GAP = 62;
/* One cycle: open, hold, close, change into the next object while closed, open again. */
const OPEN_FOR = 3800;
const CLOSE_FOR = 1000;
const FLIP_MS = 480;

type Product = "pump" | "trade" | "note" | "ai";
const ORDER: Product[] = ["pump", "trade", "note", "ai"];
/* Which words in the headline light up for each object. "ai" lights "design": the AI object is
 * about how I design. */
export type Group = "bitcoin" | "paper" | "ship" | "logo" | "ai";
const GROUP: Record<Product, Group> = { pump: "paper", trade: "bitcoin", note: "logo", ai: "ai" };
/* The shape of each object: width, height and corner radius. */
const DIM: Record<Product, { w: number; h: number; r: number }> = {
  pump: { w: 272, h: 188, r: 14 },
  trade: { w: 232, h: 232, r: 116 },
  note: { w: 206, h: 252, r: 12 },
  ai: { w: 280, h: 190, r: 12 },
};
const LAYERS = [0, 1, 2, 3] as const;
/* The name of each layer, from the bottom up, for each object, and a shorter one for phones. */
const NAMES: Record<Product, { long: string[]; short: string[] }> = {
  pump: { long: ["Live process data", "Layout rules", "Modes and alarms", "The faceplate"], short: ["Signals", "Layout", "Alarms", "Faceplate"] },
  trade: { long: ["Transactions", "Escrow rules", "Trade states", "The coin"], short: ["Ledger", "Escrow", "States", "Coin"] },
  note: { long: ["Ink strokes", "Page lines", "Selection and saving", "The page"], short: ["Strokes", "Lines", "Saving", "Page"] },
  ai: { long: ["Research and context", "The spec I write", "My review", "The working prototype"], short: ["Context", "Spec", "Review", "Prototype"] },
};

const mono = "font-mono text-[10px] leading-[1.75]";
const dash = { fill: "none", stroke: ACCENT, strokeWidth: 1, strokeDasharray: "4 3" } as const;
const box = { fill: `${ACCENT}10`, stroke: ACCENT, strokeWidth: 1 } as const;

/* ------------------------------------------------------------ the pump */

function PumpData() {
  const rows = [["PMP-04.state", "RUN"], ["pressure", "3.21 bar"], ["flow", "18 %"], ["mode", "AUTO"], ["interlock.tank", "OK"], ["alarms", "0"]];
  return (
    <div className={`${mono} p-4`} style={{ color: ACCENT }}>
      {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-3"><span className="opacity-70">{k}</span><span>{v}</span></div>)}
    </div>
  );
}
function PumpRules() {
  return (
    <svg viewBox="0 0 272 188" className="h-full w-full">
      <rect x="1" y="1" width="270" height="34" {...box} />
      <rect x="12" y="46" width="248" height="20" rx="4" {...dash} />
      <rect x="12" y="76" width="86" height="64" rx="6" {...dash} />
      <rect x="108" y="76" width="152" height="64" rx="6" {...dash} />
      <rect x="12" y="150" width="120" height="26" rx="5" {...box} />
      <rect x="140" y="150" width="120" height="26" rx="5" {...dash} />
    </svg>
  );
}
function PumpStates() {
  return (
    <svg viewBox="0 0 272 188" className="h-full w-full">
      <rect x="14" y="48" width="80" height="16" rx="3" fill={INK} />
      <circle cx="55" cy="108" r="22" fill="none" stroke="#7b8ba0" strokeWidth="5" strokeDasharray="100 140" transform="rotate(-90 55 108)" />
      <path d="M240 86l9 15h-18z" fill={RED} />
      <rect x="196" y="112" width="52" height="16" rx="4" fill="#f6c945" />
    </svg>
  );
}
function PumpSurface() {
  return (
    <div className={`${inter} flex h-full flex-col text-[#15171a]`}>
      <div className="flex h-[35px] items-center justify-between bg-[#e9ebee] px-3.5">
        <span className="text-[12px] font-semibold">Water pump <span className="font-normal text-[#59606a]">PMP-04</span></span>
        <span className="text-[10px] text-[#59606a]">No active alarms</span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <div className="flex gap-0.5 rounded-md bg-[#eceef0] p-0.5 text-[10px]">
          <span className="flex-1 rounded bg-[#23272d] py-0.5 text-center text-white">Auto</span>
          <span className="flex-1 py-0.5 text-center text-[#59606a]">Manual</span>
          <span className="flex-1 py-0.5 text-center text-[#59606a]">Service</span>
        </div>
        <div className="flex flex-1 gap-2">
          <div className="flex w-[86px] items-center justify-center rounded-lg bg-[#f2f4f6]">
            <svg width="44" height="44" viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="none" stroke="#7b8ba0" strokeWidth="4" strokeDasharray="72 100" transform="rotate(-90 20 20)" /><circle cx="20" cy="20" r="11" fill="#fff" stroke={INK} strokeWidth="2" /></svg>
          </div>
          <div className="flex-1 text-[11px] leading-[1.55] text-[#59606a]">
            <b className="block text-[13px] font-semibold text-[#15171a]">Running</b>
            Pressure <b className="font-semibold text-[#15171a]">3.2</b> bar<br />Flow <b className="font-semibold text-[#15171a]">18</b> %
          </div>
        </div>
        <div className="flex gap-2 text-[11px]">
          <span className="flex-1 rounded-md bg-[#23272d] py-1.5 text-center text-white">Stop</span>
          <span className="flex-1 rounded-md bg-[#eceef0] py-1.5 text-center text-[#8b919a]">Start</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ the coin */

/* The bitcoin sign, drawn rather than typed, so it does not depend on the font. */
function BitcoinSign({ size, color }: { size: number; color: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 5h6a3.2 3.2 0 0 1 0 6.4H8m0 0h6.6a3.3 3.3 0 0 1 0 6.6H8zm0-6.4V5m0 0v13M10 2.6V5m3.4-2.4V5M10 18v2.4m3.4-2.4v2.4" />
    </svg>
  );
}
function CoinData() {
  const rows = ["tx 8f3a…c21  0.0042", "tx 1d9e…07b  0.0100", "tx c4a0…e5f  0.0031", "tx 77b2…a90  0.0250", "tx 0e6c…41d  0.0009", "tx 9a1f…3c2  0.0042", "tx 5b80…d17  0.0120"];
  return (
    <div className={`${mono} flex h-full flex-col items-center justify-center`} style={{ color: ACCENT }}>
      {rows.map((r) => <span key={r} className="whitespace-pre opacity-80">{r}</span>)}
    </div>
  );
}
function CoinRules() {
  return (
    <svg viewBox="0 0 232 232" className="h-full w-full">
      <circle cx="116" cy="116" r="100" {...dash} />
      <circle cx="116" cy="116" r="70" {...dash} />
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        /* Rounded, so the server and the browser draw exactly the same numbers. */
        const n = (v: number) => v.toFixed(2);
        return <path key={i} d={`M${n(116 + Math.cos(a) * 104)} ${n(116 + Math.sin(a) * 104)}L${n(116 + Math.cos(a) * 112)} ${n(116 + Math.sin(a) * 112)}`} stroke={ACCENT} strokeWidth="1" />;
      })}
      {/* The escrow lock: the coins are held until the buyer has paid. */}
      <rect x="98" y="112" width="36" height="28" rx="5" {...box} />
      <path d="M105 112v-8a11 11 0 0 1 22 0v8" fill="none" stroke={ACCENT} strokeWidth="1" />
    </svg>
  );
}
function CoinStates() {
  const arc = (from: number, to: number) => {
    const p = (t: number) => [(116 + Math.cos(t) * 92).toFixed(2), (116 + Math.sin(t) * 92).toFixed(2)];
    const [x1, y1] = p(from), [x2, y2] = p(to);
    return `M${x1} ${y1}A92 92 0 0 1 ${x2} ${y2}`;
  };
  const s = -Math.PI / 2, third = (Math.PI * 2) / 3, g = 0.08;
  return (
    <svg viewBox="0 0 232 232" className="h-full w-full" fill="none" strokeLinecap="round">
      <path d={arc(s + g, s + third - g)} stroke={ACCENT} strokeWidth="9" />
      <path d={arc(s + third + g, s + 2 * third - g)} stroke={ACCENT} strokeWidth="9" strokeOpacity=".55" />
      <path d={arc(s + 2 * third + g, s + 3 * third - g)} stroke={GREEN} strokeWidth="9" />
      <circle cx="116" cy="116" r="22" fill={GREEN} />
      <path d="m106 116 7 7 13-14" stroke="#fff" strokeWidth="3.2" strokeLinejoin="round" />
    </svg>
  );
}
function CoinSurface() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center" style={{ background: `radial-gradient(circle at 35% 30%, #ffd25a, ${GOLD} 55%, #d68f00)` }}>
      <span className="absolute inset-[14px] rounded-full" style={{ boxShadow: "inset 0 0 0 2px rgba(255,255,255,0.45)" }} />
      <BitcoinSign size={92} color="#fff" />
      <span className={`${inter} mt-1 text-[11px] font-semibold tracking-wide text-white/90`}>0.0042 BTC</span>
    </div>
  );
}

/* ------------------------------------------------------------ the page */

function NoteData() {
  const rows = [["stroke", "214"], ["points", "38"], ["width", "2.2"], ["colour", "ink"], ["page", "3 of 12"], ["edited", "10:42"], ["saved", "yes"]];
  return (
    <div className={`${mono} p-4`} style={{ color: ACCENT }}>
      {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-3"><span className="opacity-70">{k}</span><span>{v}</span></div>)}
    </div>
  );
}
function NoteRules() {
  return (
    <svg viewBox="0 0 206 252" className="h-full w-full">
      <rect x="12" y="12" width="182" height="20" rx="4" {...dash} />
      <path d="M34 44V240" stroke={RED} strokeOpacity=".45" strokeWidth="1" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M12 ${62 + i * 21}H194`} stroke={ACCENT} strokeOpacity=".35" strokeWidth="1" />)}
    </svg>
  );
}
function NoteStates() {
  return (
    <svg viewBox="0 0 206 252" className="h-full w-full" fill="none">
      <path d="M40 58c40-12 110-8 140 6 8 30-6 50-30 54-40 6-104 4-112-14-6-14-6-34 2-46z" stroke={ACCENT} strokeWidth="1.5" strokeDasharray="5 4" />
      <circle cx="184" cy="22" r="5" fill={GREEN} />
      <rect x="128" y="222" width="62" height="18" rx="9" fill={`${ACCENT}25`} />
    </svg>
  );
}
function NoteSurface() {
  return (
    <div className={`${inter} flex h-full flex-col p-4 text-[#15171a]`}>
      <div className="flex items-center justify-between text-[11px] text-[#59606a]">
        <span>Lecture notes</span>
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: GREEN }} />Saved</span>
      </div>
      <svg viewBox="0 0 174 200" className="mt-3 block w-full flex-1" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 22c10-14 18 10 28-2s14-6 20 2 12-10 22-2 14 8 24-2M14 50c16-6 30 4 44-2s20-6 30 0 16 4 26-2M14 78c12-10 26 6 40-2s14-4 22 0" stroke={INK} strokeWidth="2.2" />
        <circle cx="128" cy="134" r="26" stroke={ACCENT} strokeWidth="2.2" />
        <path d="M116 134l8 8 16-16" stroke={ACCENT} strokeWidth="2.2" />
        <path d="M14 172c20-8 40 6 60-2" stroke={INK} strokeWidth="2.2" />
      </svg>
    </div>
  );
}

/* -------------------------------------------- the AI workflow: a prototype */

/* Made up, but true to how Nibnote was made: I research and write the spec, AI writes the
 * code, and I review and decide. */
function AiData() {
  const rows = ["research", "my notes", "constraints", "earlier decisions", "what to avoid"];
  return (
    <div className={`${mono} p-4`} style={{ color: ACCENT }}>
      <div className="mb-1 opacity-70">context</div>
      {rows.map((r) => <div key={r} className="flex items-center gap-2"><span className="inline-block h-1.5 w-1.5 rounded-sm" style={{ backgroundColor: ACCENT }} />{r}</div>)}
    </div>
  );
}
function AiRules() {
  return (
    <svg viewBox="0 0 280 190" className="h-full w-full">
      <text x="16" y="26" fill={ACCENT} fontSize="11" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"># Spec: the toolbar</text>
      {[44, 60, 76, 100, 116, 140, 156].map((y, i) => (
        <g key={y}>
          <rect x="16" y={y - 6} width="7" height="7" rx="1.5" fill="none" stroke={ACCENT} strokeWidth="1" />
          <rect x="30" y={y - 5} width={[170, 140, 190, 120, 160, 150, 100][i]} height="5" rx="2" fill={`${ACCENT}26`} />
        </g>
      ))}
    </svg>
  );
}
function AiStates() {
  return (
    <svg viewBox="0 0 280 190" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="40" cy="60" r="11" fill={GREEN} />
      <path d="m35 60 4 4 7-8" stroke="#fff" strokeWidth="2.2" />
      <circle cx="40" cy="120" r="11" fill={GREEN} />
      <path d="m35 120 4 4 7-8" stroke="#fff" strokeWidth="2.2" />
      <circle cx="236" cy="80" r="11" fill={RED} />
      <path d="m232 76 8 8m0-8-8 8" stroke="#fff" strokeWidth="2.2" />
      <rect x="150" y="98" width="110" height="26" rx="8" fill="#fff" stroke={ACCENT} strokeWidth="1" />
      <text x="160" y="115" fill={INK} fontSize="10" fontFamily="Inter, system-ui, sans-serif">Calmer, please</text>
    </svg>
  );
}
function AiSurface() {
  return (
    <div className={`${inter} flex h-full flex-col bg-[#15171a] text-white`}>
      <div className="flex h-7 items-center gap-1.5 px-3">
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} className="h-2 w-2 rounded-full" style={{ backgroundColor: c }} />)}
        <span className="ml-2 text-[10px] text-white/55">prototype</span>
      </div>
      <div className="mx-3 flex flex-1 gap-2 rounded-md bg-white p-2.5">
        <div className="flex w-6 flex-col gap-1.5 pt-1">
          {[0, 1, 2, 3].map((i) => <span key={i} className="h-3.5 w-3.5 rounded" style={{ backgroundColor: i === 0 ? ACCENT : "#e6e8ec" }} />)}
        </div>
        <svg viewBox="0 0 180 70" className="block flex-1" fill="none" strokeLinecap="round">
          <path d="M6 16c10-12 16 8 26-2s12-6 18 2 12-10 22-2M6 38c16-6 28 4 40-2s18-6 26 0M6 60c12-8 22 4 34-2" stroke={INK} strokeWidth="2" />
        </svg>
      </div>
      <div className="m-3 flex h-8 items-center gap-2 rounded-lg bg-white/10 px-2.5 text-[11px]">
        <span className="rounded px-1.5 py-0.5 text-[9px] font-semibold" style={{ backgroundColor: ACCENT }}>AI</span>
        <span className="truncate text-white/80">Hide the toolbar while I write</span>
      </div>
    </div>
  );
}

/* The face of each layer, for each object: data, rules, states, what people see. */
const FACES: Record<Product, React.ReactNode[]> = {
  pump: [<PumpData key="d" />, <PumpRules key="r" />, <PumpStates key="s" />, <PumpSurface key="v" />],
  trade: [<CoinData key="d" />, <CoinRules key="r" />, <CoinStates key="s" />, <CoinSurface key="v" />],
  note: [<NoteData key="d" />, <NoteRules key="r" />, <NoteStates key="s" />, <NoteSurface key="v" />],
  ai: [<AiData key="d" />, <AiRules key="r" />, <AiStates key="s" />, <AiSurface key="v" />],
};
const LAYER_BG = ["#f7f7fb", "rgba(255,255,255,0.6)", "rgba(255,255,255,0.6)", "#fff"];

/* ----------------------------------------------------------------- scene */

export default function HeroExploded({ reduced, onShape }: { reduced: boolean; onShape?: (s: Group) => void }) {
  const [at, setAt] = useState(0);
  /* The flip between objects: turned edge-on, the object becomes the next one. */
  const [angle, setAngle] = useState(0);
  const [snap, setSnap] = useState(false);
  const [open, setOpen] = useState(reduced);
  const [scale, setScale] = useState(1);
  const wrap = useRef<HTMLDivElement>(null);
  const marks = useRef<(HTMLSpanElement | null)[]>([]);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const cb = useRef(onShape);
  useEffect(() => {
    cb.current = onShape;
  }, [onShape]);
  const product = ORDER[at];

  useEffect(() => {
    cb.current?.(GROUP[product]);
  }, [product]);

  /* Open, hold, close, change while closed, and open again. */
  useEffect(() => {
    if (reduced) return;
    const timers: number[] = [];
    const later = (ms: number, f: () => void) => timers.push(window.setTimeout(f, ms));
    const cycle = () => {
      setOpen(true);
      later(OPEN_FOR, () => setOpen(false));
      /* Closed: flip to edge-on, become the next object, and flip back face up. */
      later(OPEN_FOR + CLOSE_FOR, () => setAngle(90));
      later(OPEN_FOR + CLOSE_FOR + FLIP_MS, () => {
        setSnap(true);
        setAt((a) => (a + 1) % ORDER.length);
        setAngle(-90);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          setSnap(false);
          setAngle(0);
        }));
      });
      later(OPEN_FOR + CLOSE_FOR + FLIP_MS * 2 + 250, cycle);
    };
    later(600, cycle);
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  /* Fit the scene to its space. */
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(1, el.clientWidth / 430)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* Keep the labels in one column to the right of the stack, each line reaching its layer. */
  useEffect(() => {
    let raf = 0;
    const place = () => {
      const base = wrap.current?.getBoundingClientRect();
      if (base) {
        const rs = marks.current.map((m) => m?.getBoundingClientRect());
        /* The column sits right of the stack, but never so far that a label runs off the screen. */
        const widest = Math.max(...labels.current.map((l) => l?.scrollWidth ?? 0));
        const room = window.innerWidth - base.left - 10 - widest;
        const col = Math.min(room, Math.max(...marks.current.map((m) => m?.parentElement?.getBoundingClientRect().right ?? 0)) - base.left + 14);
        rs.forEach((r, i) => {
          const l = labels.current[i];
          if (!r || !l) return;
          const x = r.left - base.left;
          const lx = Math.min(x, col - 12);
          l.style.transform = `translate(${lx}px, ${r.top - base.top - 6}px)`;
          const line = l.firstElementChild as HTMLElement | null;
          if (line) line.style.width = `${Math.max(12, col - lx)}px`;
        });
      }
      raf = requestAnimationFrame(place);
    };
    raf = requestAnimationFrame(place);
    return () => cancelAnimationFrame(raf);
  }, []);

  const d = DIM[product];
  return (
    <div ref={wrap} aria-hidden="true" className="relative w-full select-none" style={{ height: 520 * scale }}>
      <div className="absolute left-1/2 top-1/2" style={{ transform: `translate(calc(-50% - ${scale < 1 ? 24 : 0}px), -50%) scale(${scale})`, width: 430, height: 520 }}>
        <div className="absolute inset-0" style={{ perspective: 1600 }}>
          <div className="absolute left-1/2 top-[69%] h-0 w-0" style={{ marginLeft: -30, transformStyle: "preserve-3d", transform: "rotateX(50deg) rotateZ(-34deg)" }}>
            {/* The drafting table: a grid floor in the same angle as the object, fading out, with
                a few small crosses where lines meet. */}
            <div
              className="absolute"
              style={{
                width: 760,
                height: 760,
                left: -380,
                top: -380,
                transform: "translateZ(-26px)",
                backgroundImage: `linear-gradient(to right, ${ACCENT}1f 1px, transparent 1px), linear-gradient(to bottom, ${ACCENT}1f 1px, transparent 1px)`,
                backgroundSize: "38px 38px",
                backgroundPosition: "center",
                maskImage: "radial-gradient(closest-side, #000 35%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(closest-side, #000 35%, transparent 100%)",
              }}
            >
              <svg viewBox="0 0 760 760" className="absolute inset-0 h-full w-full" fill="none" stroke={ACCENT} strokeOpacity=".55" strokeWidth="1.2">
                {[[228, 228], [532, 228], [228, 532], [532, 532], [380, 152], [608, 380], [152, 380], [380, 608]].map(([x, y]) => (
                  <path key={`${x}.${y}`} d={`M${x - 6} ${y}h12M${x} ${y - 6}v12`} />
                ))}
              </svg>
            </div>
           <div
            className="absolute left-0 top-0 h-0 w-0"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateY(${angle}deg)`,
              transition: snap ? "none" : `transform ${FLIP_MS}ms ${angle === 90 ? "cubic-bezier(.55,0,.9,.4)" : "cubic-bezier(.1,.6,.45,1)"}`,
            }}
           >
            {LAYERS.map((i) => {
              const top = i === 3;
              return (
                <div
                  key={i}
                  className="absolute overflow-hidden"
                  style={{
                    width: d.w,
                    height: d.h,
                    left: -d.w / 2,
                    top: -d.h / 2,
                    borderRadius: d.r,
                    transform: `translateZ(${open ? i * GAP : i * 2}px)`,
                    background: LAYER_BG[i],
                    boxShadow: top ? "0 30px 60px rgba(10,10,10,0.16), 0 0 0 1px rgba(10,10,10,0.04)" : `inset 0 0 0 1px ${ACCENT}${i === 0 ? "66" : "99"}`,
                    transition: `transform 1.5s cubic-bezier(.22,1,.36,1) ${i * 0.06}s`,
                  }}
                >
                  {/* Every object's face is here; only the current one shows. It changes halfway
                      through the shape change, so the two blend into one morph. */}
                  {ORDER.map((p) => (
                    <div
                      key={p}
                      className="absolute left-1/2 top-1/2"
                      style={{
                        width: DIM[p].w,
                        height: DIM[p].h,
                        marginLeft: -DIM[p].w / 2,
                        marginTop: -DIM[p].h / 2,
                        visibility: p === product ? "visible" : "hidden",
                      }}
                    >
                      {FACES[p][i]}
                    </div>
                  ))}
                  {/* A point at the middle of the layer's right edge, so its label can follow it. */}
                  <span ref={(el) => { marks.current[i] = el; }} className="absolute right-0 top-1/2 h-px w-px" />
                </div>
              );
            })}
           </div>
          </div>
        </div>
      </div>
      {LAYERS.map((i) => (
        <div
          key={i}
          ref={(el) => { labels.current[i] = el; }}
          className="pointer-events-none absolute left-0 top-0 flex items-center gap-2 transition-opacity duration-500"
          style={{ opacity: open ? 1 : 0, transitionDelay: open ? `${0.45 + i * 0.06}s` : "0s" }}
        >
          <span className="h-px w-8 shrink-0" style={{ backgroundColor: `${ACCENT}80` }} />
          <span className="whitespace-nowrap font-mono text-[11px]" style={{ color: i === 3 ? INK : ACCENT }}>
            {String(i + 1).padStart(2, "0")} · {NAMES[product][scale < 1 ? "short" : "long"][i]}
          </span>
        </div>
      ))}
    </div>
  );
}
