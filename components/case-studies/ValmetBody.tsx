"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import Guidelines from "./valmet/Guidelines";
import { AlarmLine, ArmPlate, BLUE, Fake, Icon, INK, Mark, type Mode, Plate, RED, TabBody, type TabId, TabPlate, TABS, YELLOW } from "./valmet/plates";
import { SectionShips, SectionSystem } from "./valmet/System";

/* Valmet case study: screens that help people see that everything runs well, find things
 * quickly, and act when something is wrong. Everything has to work together. Same frame as
 * the other case studies. Every screen is drawn in code, with made-up machines in this
 * site's own style, and the guidelines are shown in a general form. No real screens, and
 * nothing from unreleased work: the ship work is shown only as general knowledge and a
 * made-up drawing (valmet/System.tsx). The story and the decisions are real. */

/* Valmet's brand green, used only for this page's own controls: chosen buttons, play buttons,
 * hints and highlights. The made-up machine windows keep grey, with colour only for meaning. */
export const GREEN = "#0b771a";
const ACCENT = GREEN;

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const inter = "font-[family-name:var(--font-inter)]";
export const section = "mx-auto max-w-5xl px-6 py-14 md:py-20 border-t border-black/5";
export const body = `${inter} text-base md:text-lg leading-relaxed text-[#0a0a0a]/70`;
export const label = `${inter} text-xs text-[#0a0a0a]/60`;

const shown = {
  initial: "hidden" as const,
  animate: "visible" as const,
  variants: { hidden: { opacity: 0 }, visible: { opacity: 1, y: 0, transition: { duration: 0 } } },
};

export function useReveal() {
  const reduced = useReducedMotionSafe();
  return reduced
    ? shown
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, margin: "-12%" },
        variants: { hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } },
      };
}

export function Heading({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <>
      <div className="flex items-center gap-2 mb-6">
        <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ backgroundColor: ACCENT }} />
        <span className={`${inter} text-xs tracking-widest uppercase text-[#0a0a0a]/45`}>{eyebrow}</span>
      </div>
      <h2
        className={`${inter} font-semibold tracking-tight text-[#0a0a0a]`}
        style={{ fontSize: "clamp(2rem, 4.6vw, 3.2rem)", lineHeight: 1.1 }}
      >
        {children}
      </h2>
    </>
  );
}

/* A small "Try it" label above a demo's buttons, so nobody mistakes them for tags. */
function TryIt() {
  return (
    <p className={`${inter} mb-3 flex items-center gap-1.5 text-[13px] font-medium`} style={{ color: GREEN }}>
      <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-1a5.5 5.5 0 0 1-4.6-2.5L4.300 15.200a1.5 1.5 0 0 1 2.4-1.8L9 15.500" />
      </svg>
      Try it
    </p>
  );
}

/* A soft wave that spreads out from a button and fades, to show it can be pressed. It
 * follows the button's own shape. With less motion asked for, it is a still ring. */
export function Ping() {
  const reduced = useReducedMotionSafe();
  if (reduced) return <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ boxShadow: `0 0 0 1.5px ${GREEN}80` }} />;
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[inherit]"
      initial={{ boxShadow: `0 0 0 0px ${GREEN}00` }}
      animate={{ boxShadow: [`0 0 0 0px ${GREEN}73`, `0 0 0 10px ${GREEN}00`] }}
      transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.2, ease: "easeOut" }}
    />
  );
}

export function Pills<T extends string>({ name, items, value, onChange, hint = false, nudge }: { name: string; items: { id: T; t: string }[]; value: T; onChange: (id: T) => void; hint?: boolean; nudge?: T }) {
  return (
    <div>
      {hint && <TryIt />}
      <div role="group" aria-label={name} className="flex flex-wrap gap-2">
        {items.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={value === x.id}
            onClick={() => onChange(x.id)}
            className={`${inter} relative min-h-11 rounded-full px-4 text-sm transition-[color,box-shadow,background-color] ${value === x.id ? "text-white" : "bg-white text-[#0a0a0a]/80 shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/15 hover:text-[#0a0a0a] hover:ring-black/45"}`}
            style={value === x.id ? { backgroundColor: GREEN } : undefined}
          >
            {nudge === x.id && value !== x.id && <Ping />}
            {x.t}
          </button>
        ))}
      </div>
    </div>
  );
}

/* A larger button for demos where a click starts or shows something. */
export type ChoiceIcon = "play" | "replay" | "ask";
export function Choice({ on, icon, t, b, onClick, progress, nudge = false }: { on: boolean; icon: ChoiceIcon; t: string; b?: string; onClick: () => void; progress?: number; nudge?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`${inter} group relative flex items-center gap-3 overflow-hidden rounded-2xl p-3 text-left transition-[color,box-shadow,background-color] md:p-4 ${on ? "text-white" : "bg-white text-[#0a0a0a] shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/15 hover:ring-black/45"}`}
      style={on ? { backgroundColor: GREEN } : undefined}
    >
      <span
        className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform group-hover:scale-105"
        style={on ? { backgroundColor: "#fff", color: GREEN } : { backgroundColor: GREEN, color: "#fff" }}
      >
        {icon === "replay" ? (
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" /></svg>
        ) : icon === "ask" ? (
          <svg viewBox="5 4 14 17" width="15" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M9.2 9a3 3 0 0 1 5.8 1c0 2-3 2.600-3 4.500M12 18.500v.1" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" className="ml-0.5"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></svg>
        )}
        {nudge && !on && <Ping />}
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block text-sm font-semibold md:text-[15px]">{t}</span>
        {b && <span className={`mt-0.5 block text-xs md:text-sm ${on ? "text-white/70" : "text-[#0a0a0a]/55"}`}>{b}</span>}
      </span>
      {on && progress !== undefined && (
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-white/15">
          <span className="block h-full transition-[width] duration-700 ease-out" style={{ width: `${progress * 100}%`, backgroundColor: "#fff" }} />
        </span>
      )}
    </button>
  );
}

/* ----------------------------------------------------------- 01 the window */

/* A long machine: pressing, two rows of drying cylinders, winding. Made up, and drawn
 * from simple shapes. It is not a drawing of a real one. */
/* A line across a roller, so you can see it turn. Rollers next to each other turn opposite ways. */
function Spoke({ x, y, r, on, back = false, color = "#b4bcc6" }: { x: number; y: number; r: number; on: boolean; back?: boolean; color?: string }) {
  return (
    <path
      d={`M${x - r} ${y}H${x + r}M${x} ${y - r}V${y + r}`}
      stroke={color}
      className={on ? `animate-[spin_3.2s_linear_infinite] ${back ? "[animation-direction:reverse]" : ""}` : ""}
      style={{ transformBox: "fill-box", transformOrigin: "center" }}
    />
  );
}

function MachineLine({ running }: { running: boolean }) {
  const reduced = useReducedMotionSafe();
  const turning = running && !reduced;
  const line = "#b4bcc6";
  const drums = Array.from({ length: 22 }, (_, i) => ({ x: 292 + i * 22, y: i % 2 ? 112 : 84 }));
  return (
    <svg viewBox="0 0 1000 210" className="block w-full min-w-[860px]" aria-hidden="true" fill="none" stroke={line} strokeWidth="1.5">
      <path d="M10 176h980M10 186h980" />
      {Array.from({ length: 25 }, (_, i) => <path key={i} d={`M${20 + i * 40} 186v20M${20 + i * 40} 176v-18`} />)}
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={28 + i * 80} y="188" width="64" height="18" fill={i % 3 ? "none" : "#eceff2"} />)}
      {/* pressing */}
      <path d="M24 158V92h212v66M24 118h212M60 92V66h120v26" />
      {[50, 92, 134, 176, 214].map((x, i) => <g key={x}><circle cx={x} cy="104" r="17" fill="#e6eaee" /><circle cx={x} cy="138" r="17" fill="#f2f4f6" /><Spoke x={x} y={104} r={13} on={turning} /><Spoke x={x} y={138} r={13} on={turning} back /><circle cx={x} cy="104" r="4" fill="#e6eaee" /><circle cx={x} cy="138" r="4" fill="#f2f4f6" />{i < 4 && <path d={`M${x + 17} 121h8`} />}</g>)}
      {[76, 100, 124, 148].map((x) => <circle key={x} cx={x} cy="76" r="6" fill="#fff" />)}
      {/* drying */}
      <path d="M262 158V52h526v106M262 64h526" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${286 + i * 44} 52V36h26v16M${299 + i * 44} 36V22`} />)}
      <path d="M262 22h526" strokeWidth="4" stroke="#d5dae0" />
      <motion.path d={`M236 121 ${drums.map((d) => `L${d.x} ${d.y + (d.y > 100 ? 15 : -15)}`).join(" ")} L830 98`} stroke={BLUE} opacity=".6" strokeDasharray="10 5" animate={{ strokeDashoffset: running && !reduced ? [0, -60] : 0 }} transition={running && !reduced ? { duration: 2.4, repeat: Infinity, ease: "linear" } : { duration: 0.2 }} />
      {drums.map((d) => <g key={d.x}><circle cx={d.x} cy={d.y} r="14" fill="#d8dee6" stroke="#8d99a8" /><Spoke x={d.x} y={d.y} r={11} on={turning} back={d.y > 100} color="#8d99a8" /><circle cx={d.x} cy={d.y} r="3" fill="#8d99a8" stroke="none" /></g>)}
      {Array.from({ length: 11 }, (_, i) => <circle key={i} cx={303 + i * 44} cy="142" r="6" fill="#fff" />)}
      {/* winding */}
      <path d="M812 158V70h60l30 24h74v64M812 92h60M902 94v64" />
      <circle cx="846" cy="122" r="24" fill="#e6eaee" /><circle cx="846" cy="122" r="6" />
      <circle cx="930" cy="124" r="34" fill="#f2f4f6" /><circle cx="930" cy="124" r="24" /><circle cx="930" cy="124" r="14" /><circle cx="930" cy="124" r="5" fill="#8d99a8" stroke="none" />
      <path d="M846 98 930 90" stroke={BLUE} opacity=".45" /><path d="M872 70 892 48l20 10M892 48V30" />
    </svg>
  );
}

type Day = "normal" | "stop";
type Row = { alarm?: boolean; t: string; v: string };
const DAYS: { id: Day; t: string }[] = [{ id: "normal", t: "A normal day" }, { id: "stop", t: "Someone presses stop" }];
/* The same four cards on both days, with the same rows in the same places. */
const OVERVIEW: Record<Day, { t: string; link?: boolean; rows: Row[]; none?: string }[]> = {
  normal: [
    { t: "Machine", rows: [{ t: "State", v: "Running" }, { t: "Speed", v: "1 250 m/min" }, { t: "Drying", v: "Steady" }] },
    { t: "Safety system", rows: [{ t: "System", v: "Working" }, { t: "Emergency stop", v: "Not pressed" }, { t: "Start-up lock", v: "Off" }] },
    { t: "Stop buttons", rows: [{ t: "Pressed", v: "None of 9" }, { t: "Not answering", v: "None" }, { t: "Signal faults", v: "None" }] },
    { t: "Active alarms", link: true, rows: [], none: "No active alarms" },
  ],
  stop: [
    { t: "Machine", rows: [{ alarm: true, t: "State", v: "Stopped" }, { t: "Speed", v: "0 m/min" }, { t: "Drying", v: "Cooling down" }] },
    { t: "Safety system", rows: [{ t: "System", v: "Working" }, { alarm: true, t: "Emergency stop", v: "Pressed" }, { t: "Start-up lock", v: "On" }] },
    { t: "Stop buttons", rows: [{ alarm: true, t: "Pressed", v: "1 of 9" }, { t: "Not answering", v: "None" }, { t: "Signal faults", v: "None" }] },
    { t: "Active alarms", link: true, rows: [{ alarm: true, t: "10:28, STOP-05", v: "Stop pressed" }] },
  ],
};
const STOPS = [6, 17, 29, 41, 50, 61, 73, 84.500, 94];

function SectionWindow() {
  const reveal = useReveal();
  const [day, setDay] = useState<Day>("normal");
  /* The stop button pulses until someone has tried it, so it is clear it can be pressed. If
   * nobody has clicked 3 seconds after the machine comes into view, the stop is pressed for
   * them, once. */
  const [touched, setTouched] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const seen = useInView(scene, { once: true, amount: 0.2 });
  const stop = day === "stop";
  const reduced = useReducedMotionSafe();
  useEffect(() => {
    if (!seen || touched || reduced) return;
    const t = setTimeout(() => {
      setDay("stop");
      setTouched(true);
    }, 3000);
    return () => clearTimeout(t);
  }, [seen, touched, reduced]);
  const pickDay = (d: Day) => {
    setTouched(true);
    setDay(d);
  };
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Heading eyebrow="01 · The job">Most days, nothing is wrong</Heading>
        <p className={`${body} mt-6 max-w-3xl`}>
          Large machines are run from a screen. Most of the time, people look at it to see that
          everything is running well, or to find one thing quickly and get on with their work.
        </p>
        <p className={`${body} mt-5 max-w-3xl`}>
          Then there is the other day. Somebody next to the machine presses an emergency stop, and the
          same screen can matter for someone&apos;s life. It has to work for both. I designed the
          safety components for these screens, and the small windows that go with them. For that
          work, I interviewed 10 people.
        </p>
      </motion.div>
      <motion.figure {...reveal} id="valmet-day" className="mt-10 rounded-3xl bg-[#e6e7e8] p-3 md:p-5 lg:-mx-14">
        <div className="flex flex-col gap-4 px-1 pb-4 md:flex-row md:items-center md:gap-8 md:px-2">
          <div className="shrink-0"><Pills name="Kind of day" items={DAYS} value={day} onChange={pickDay} hint nudge={touched ? undefined : "stop"} /></div>
          <p aria-live="polite" className={`${inter} flex min-h-[4.5rem] items-center text-sm leading-relaxed text-[#0a0a0a]/75 lg:min-h-[3rem]`}>
            {stop
              ? "Nothing has moved. Red shows up in the places people already know, and the window says which stop it was, when, and where."
              : "Everything is grey, and that is the good news. One look is enough to know that the machine is running well."}
          </p>
        </div>
        <div
          role="img"
          aria-label={`An overview of a long machine with nine emergency stops. ${stop ? "One stop is red, and the machine has stopped. A small window says it was pressed just now, by the dryers on the left side." : "Everything is running normally. A small window shows that the stop by the dryers is ready."}`}
          className={`${inter} overflow-hidden rounded-2xl bg-[#f2f4f6] text-[#15171a]`}
        >
          <div className="hidden grid-cols-4 gap-2 p-2 md:grid">
            {OVERVIEW[day].map((c) => (
              <div key={c.t} className="min-h-[150px] rounded-lg bg-white p-4">
                <p className="flex justify-between text-sm font-semibold">{c.t}{c.link && <Icon id="open" size={15} className="text-[#3d4beb]" />}</p>
                {c.rows.map((r) => (
                  <div key={r.t} className="mt-2 flex items-center gap-2.5">
                    {r.alarm ? <Mark size={16} /> : <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" className="shrink-0"><path d="m2.5 8.500 3.5 3.500 7.500-8" fill="none" stroke="#7b8ba0" strokeWidth="2.200" /></svg>}
                    <span className="leading-tight"><span className="block text-[11px] text-[#59606a]">{r.t}</span><span className="text-sm font-semibold" style={r.alarm ? { color: RED } : undefined}>{r.v}</span></span>
                  </div>
                ))}
                {!c.rows.length && <p className="mt-9 text-center text-xs text-[#59606a]">{c.none}</p>}
              </div>
            ))}
          </div>
          <div className="flex items-end justify-between gap-2 px-2 pt-2 md:pt-0">
            <div className="flex gap-1 text-[11px]">
              {["Left side", "Right side", "List"].map((t, i) => <span key={t} className={`flex items-center gap-1.5 rounded-t-md px-3 py-2 ${i ? "bg-[#e1e5e9] text-[#59606a]" : "bg-white font-medium"}`}>{t}{stop && i !== 1 && <Mark size={11} />}</span>)}
            </div>
            <span className="mb-1.5 hidden items-center gap-3 rounded-md bg-white px-3 py-1 text-[11px] text-[#59606a] md:flex"><span>-</span>100 %<span>+</span></span>
          </div>
          <div className="relative flex flex-col items-center overflow-hidden bg-white px-4 pb-8 pt-8 md:pb-10">
            <motion.div
              className="relative z-10 w-[262px] rounded-xl"
              {...(reduced ? {} : { initial: { opacity: 0, scale: 0.9, y: 16 }, whileInView: { opacity: 1, scale: 1, y: 0 }, viewport: { once: true, margin: "-25%" }, transition: { duration: 0.5, delay: 0.35, ease } })}
              style={{ transformOrigin: "50% 100%", boxShadow: `0 0 0 2px ${GREEN}, 0 14px 44px rgba(0,0,0,.18)` }}
            >
              <Plate name="Dryers, left side" tag="STOP-05" height="auto">
                <AlarmLine grade={stop ? "alarm" : undefined}>Stop pressed</AlarmLine>
                <div className="flex flex-col items-center rounded-lg bg-[#f2f4f6] py-3 text-[11px] text-[#59606a]">
                  {stop ? "Pressed" : "Ready"}
                  <span className="relative mt-1.5 flex h-[66px] w-[66px] items-center justify-center rounded-full" style={{ background: stop ? `repeating-conic-gradient(${YELLOW} 0 15deg, ${INK} 15deg 30deg)` : "#d9dde2" }}>
                    <span className="flex h-[50px] w-[50px] items-center justify-center rounded-full transition-colors duration-300" style={stop ? { backgroundColor: RED, color: "#fff" } : { backgroundColor: "#fff", color: INK, boxShadow: `inset 0 0 0 2px ${INK}` }}><Icon id="stop" size={34} /></span>
                    {stop && <span className="absolute -right-2 -top-1"><Mark size={22} /></span>}
                  </span>
                  <span className="mt-2 rounded-md bg-white px-3 py-1 ring-1 ring-[#dde0e4]">{stop ? <b className="text-[13px] font-semibold text-[#15171a]">Just now</b> : <b className="text-[13px] font-semibold text-[#15171a]">Not pressed</b>}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] leading-[18px] text-[#59606a]">
                  <p><b className="block text-xs font-semibold text-[#15171a]">Last pressed</b>{stop ? "Today, 10:28" : "Yesterday, 16:51"}</p>
                  <p><b className="block text-xs font-semibold text-[#15171a]">Location</b>Door 3, floor 1</p>
                </div>
                <div className="flex"><Fake icon="pin">Show on the machine</Fake></div>
              </Plate>
            </motion.div>
            <span aria-hidden className="relative z-10 -mb-[38px] h-[58px] w-0.5" style={{ backgroundColor: GREEN }} />
            <div className="flex w-full justify-center">
              <div ref={scene} className="relative w-full min-w-[860px]">
                <MachineLine running={!stop} />
                {STOPS.map((x, i) => (
                  <span key={x} className="absolute flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full" style={{ left: `${x}%`, top: i === 4 ? "17%" : i % 2 ? "60%" : "26%", ...(stop && i === 4 ? { backgroundColor: RED, color: "#fff", boxShadow: `0 0 0 4px ${YELLOW}, 0 0 0 5.500px ${INK}` } : { backgroundColor: "#fff", color: INK, boxShadow: `inset 0 0 0 1.500px ${INK}` }) }}>
                    {stop && i === 4 && !reduced && (
                      <>
                        {[0, 0.5].map((delay) => (
                          <motion.span
                            key={delay}
                            aria-hidden
                            className="absolute inset-0 rounded-full"
                            style={{ boxShadow: `0 0 0 2px ${RED}` }}
                            initial={{ scale: 1, opacity: 0.8 }}
                            animate={{ scale: 3.2, opacity: 0 }}
                            transition={{ duration: 1.4, delay, repeat: 2, ease: "easeOut" }}
                          />
                        ))}
                      </>
                    )}
                    <Icon id="stop" size={18} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <figcaption className={`${label} px-1 pb-1 pt-4 md:px-2`}>
          This screen is redrawn and the machine is made up. The decisions are the real ones.
        </figcaption>
      </motion.figure>
      <motion.p {...reveal} className={`${body} mt-8 max-w-3xl`}>
        These small windows are called faceplates, and every important part of a machine has one. I
        design them, together with the symbols, pages and rules around them. A stop button is the
        simple case. Most parts have far more to say.
      </motion.p>
    </section>
  );
}

/* ------------------------------------------------------- 02 the complexity */

const FACTS: TabId[] = ["hand", "pressure", "trend", "limits", "service", "alarms"];

/* One machine part with everything open, and four ordinary questions about it. */
type Spot = TabId | "arm";
const ASK: { id: string; t: string; at: Spot; a: string }[] = [
  { id: "well", t: "Is it running well?", at: "arm", a: "Not quite. The left side is 64 mm higher than the right." },
  { id: "limit", t: "How high can it go?", at: "limits", a: "900 mm on both sides. It is set under Limits." },
  { id: "service", t: "Is service coming up?", at: "service", a: "Yes. The load sensor should be calibrated within 12 days." },
  { id: "shift", t: "What did the last shift say?", at: "notes", a: "A locking pin was slow this morning. They cleaned it, and it works now." },
];

function Everything() {
  const [ask, setAsk] = useState("");
  const now = ASK.find((x) => x.id === ask);
  /* The answer lights up. On a phone it also moves to the top, so nobody has to scroll to it. */
  const look = (at: Spot) => ({
    className: `rounded-xl bg-white transition-[opacity,box-shadow] duration-500 ${!now ? "" : now.at === at ? "max-sm:order-first" : "opacity-20"}`,
    style: now?.at === at ? { boxShadow: `0 0 0 2.5px ${GREEN}` } : undefined,
  });
  const title = (id: TabId) => <p className="mb-2 text-[11px] text-[#59606a]">{TABS.find((t) => t.id === id)!.t}</p>;
  return (
    <div className="rounded-3xl bg-[#e6e7e8] p-4 md:p-8">
      <div role="group" aria-label="Questions" className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
        {ASK.map((x) => (
          <Choice key={x.id} on={ask === x.id} icon="ask" t={x.t} b={ask === x.id ? "Click again to hide" : "Show me where"} onClick={() => setAsk(x.id === ask ? "" : x.id)} />
        ))}
      </div>
      <p aria-live="polite" className={`${inter} mt-5 min-h-[3rem] max-w-2xl text-sm leading-relaxed text-[#0a0a0a]/75 md:min-h-[1.75rem] md:text-base`}>
        {now ? now.a : "Try to find an answer yourself first. Then pick the question to see where it was."}
      </p>
      <div
        id="valmet-everything"
        role="img"
        aria-label="The window of a lifting arm, surrounded by panels of settings, values, notes and history."
        className="mt-4 grid grid-cols-1 items-start gap-3 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-4 lg:[zoom:0.75]"
      >
        <div className="flex min-w-0 flex-col gap-3 self-stretch max-sm:contents sm:row-span-2 lg:col-start-3 lg:row-start-1">
          <div {...look("arm")} className={`${look("arm").className} [&>div]:max-w-none`}><ArmPlate alarm /></div>
          <div {...look("notes")} className={`${look("notes").className} ${inter} relative flex-1 text-[#15171a]`}>
            <div className="overflow-hidden rounded-xl p-3.5 sm:absolute sm:inset-0">{title("notes")}<TabBody id="notes" /></div>
          </div>
        </div>
        {FACTS.map((id) => (
          <div key={id} {...look(id)} className={`${look(id).className} ${inter} min-w-0 self-stretch overflow-hidden p-3.5 text-[#15171a]`}>
            {title(id)}
            <TabBody id={id} alarm />
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionComplexity() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Heading eyebrow="03 · Finding things">Every number is there for a reason</Heading>
        <p className={`${body} mt-6 max-w-3xl`}>
          One machine part I designed for had modes, positions, pressures, limits and service settings,
          for both sides of the machine. Somebody needs each of them, so none can simply be removed.
          The first request was to show all of it at once, so nobody would have to look for anything.
        </p>
      </motion.div>
      <motion.div {...reveal} className="mt-10">
        <Everything />
      </motion.div>
      <motion.div {...reveal} className="mt-10 max-w-3xl border-l-2 pl-5 md:pl-6" style={{ borderColor: RED }}>
        <p className={`${inter} text-2xl font-semibold leading-tight tracking-tight text-[#0a0a0a] md:text-3xl`}>
          Show everything, and people stop seeing it
        </p>
        <p className={`${body} mt-3`}>
          When every option is in front of people at the same time, they get confused, and go blind to
          the one they need. On a normal day that costs them time. On a bad day it can cost much more.
        </p>
      </motion.div>
    </section>
  );
}

/* --------------------------------------------------------- 03 the decision */

type Level = "first" | "second" | "third";
const LEVELS: { id: Level; t: string; lead: string; b: string; open: TabId | null }[] = [
  { id: "first", t: "First", lead: "Seen at once.", b: "What it is doing, whether something is wrong, and the few actions people use most.", open: null },
  { id: "second", t: "Second", lead: "One click away.", b: "What people use while they work: moving it by hand, pressures, the trend and past alarms.", open: "hand" },
  { id: "third", t: "Third", lead: "There when it is needed.", b: "Limits, service settings, notes and links. They matter, but few people need them, and rarely in a hurry.", open: "limits" },
];
const SECOND: TabId[] = ["hand", "pressure", "trend", "alarms"];

function Explorer() {
  const [tab, setTab] = useState<TabId | null>(null);
  /* Keeps the last tab drawn while the panel closes. */
  const [last, setLast] = useState<TabId>("hand");
  const [mode, setMode] = useState<Mode>("auto");
  const reduced = useReducedMotionSafe();
  const open = tab !== null;
  const level = LEVELS.find((x) => x.id === (tab ? (SECOND.includes(tab) ? "second" : "third") : "first"))!;
  const go = (id: TabId | null) => {
    setTab(id);
    if (id) setLast(id);
  };
  return (
    <div className="rounded-3xl bg-[#e6e7e8] p-4 md:p-8">
      <Pills hint name="How soon people need it" items={LEVELS} value={level.id} onChange={(id) => go(LEVELS.find((x) => x.id === id)!.open)} />
      <p aria-live="polite" className={`${inter} mt-5 min-h-[4.5rem] max-w-2xl text-sm leading-relaxed text-[#0a0a0a]/75 md:min-h-[3.25rem] md:text-base`}>
        <span className="font-medium text-[#0a0a0a]">{level.lead}</span> {level.b}
        {open && <span className="text-[#0a0a0a]"> Open now: {TABS.find((t) => t.id === tab)!.t}.</span>}
      </p>
      <div id="valmet-plates" className="mt-4 flex flex-col items-center md:h-[452px] md:flex-row md:justify-center">
        <div className="relative z-10 w-full max-w-[340px] shrink-0 rounded-xl shadow-[0_6px_30px_rgba(0,0,0,0.14)]">
          <ArmPlate
            mode={mode}
            onMode={setMode}
            corner={
              <button
                type="button"
                onClick={() => go(open ? null : "hand")}
                aria-expanded={open}
                aria-label={open ? "Close the tabs" : "Open the tabs"}
                className="relative flex h-11 w-9 items-center justify-center rounded-md text-[#15171a] hover:bg-black/5"
              >
                {!open && !reduced && (
                  <motion.span aria-hidden className="absolute inset-x-0.5 inset-y-1 rounded-md border-2" style={{ borderColor: GREEN }} animate={{ opacity: [0, 0.9, 0] }} transition={{ duration: 2.2, repeat: Infinity }} />
                )}
                <Icon id="next" size={18} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
              </button>
            }
          />
        </div>
        {/* Phones open it downwards, wider screens to the side. */}
        <div
          inert={!open}
          className={`grid w-full max-w-[340px] overflow-hidden ${reduced ? "" : "transition-[grid-template-rows,width,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"} ${open ? "grid-rows-[1fr] opacity-100 md:w-[348px] md:max-w-[348px]" : "grid-rows-[0fr] opacity-0 md:w-0"}`}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="w-full pt-2 md:w-[348px] md:pl-2 md:pt-0"><TabPlate id={last} mode={mode} onTab={go} /></div>
          </div>
        </div>
      </div>
      <p className={`${label} mt-5`}>Try it: open the tabs, then switch the arm from Auto to Manual and see what unlocks.</p>
    </div>
  );
}

function SectionDecision() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Heading eyebrow="04 · The decision">What comes first, second and third?</Heading>
        <p className={`${body} mt-6 max-w-3xl`}>
          So I sorted everything by how quickly someone needs it, and moved most of the settings to
          tabs that open beside the window. The tabs were the easy part. The hard part was deciding
          what people must see immediately, and what can wait.
        </p>
      </motion.div>
      <motion.div {...reveal} className="mt-10">
        <Explorer />
      </motion.div>
      <motion.div {...reveal} className="mt-10 max-w-3xl border-l-2 pl-5 md:pl-6" style={{ borderColor: GREEN }}>
        <p className={`${inter} text-lg font-medium leading-snug tracking-tight text-[#0a0a0a] md:text-xl`}>It worked</p>
        <p className={`${body} mt-2`}>
          Tabs are not a new invention. But sorting the settings this way helped everyone who uses the
          faceplates, because the front went back to showing only what matters right now.
        </p>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------- 04 states */

type State = "manual" | "service" | "alarm";
const STATES: { id: State; t: string; notes: string[] }[] = [
  { id: "manual", t: "Manual", notes: ["The window shows that a person is in control now, not the machine.", "The mark is the same in every window, so nobody has to learn it twice."] },
  { id: "service", t: "Service", notes: ["The window shows clearly that the part is being serviced.", "Buttons that cannot be used turn grey, but stay where they were.", "Where something is not obvious, there is more to read."] },
  { id: "alarm", t: "Alarm", notes: ["The problem appears in the one place for problems.", "A mark sits right beside the value that has the problem.", "Anything that switched itself off says so."] },
];

function SectionStates() {
  const reveal = useReveal();
  const [state, setState] = useState<State>("manual");
  const now = STATES.find((x) => x.id === state)!;
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Heading eyebrow="05 · When things change">Nothing moves, only the marks change</Heading>
        <p className={`${body} mt-6 max-w-3xl`}>
          The same window has to work on a quiet day and on a bad one. In a hurry, nobody should have
          to look for a button that has moved. Switch between the three and watch what stays still:
          every value and every button keeps its place.
        </p>
      </motion.div>
      <motion.div {...reveal} className="mt-10 grid grid-cols-1 gap-8 rounded-3xl bg-[#e6e7e8] p-4 md:grid-cols-[1fr_340px] md:gap-12 md:p-10">
        <div className="md:self-center">
          <Pills hint name="State of the machine" items={STATES} value={state} onChange={setState} />
          <ul aria-live="polite" className="mt-8 flex min-h-[15rem] flex-col">
            {now.notes.map((x) => (
              <li key={x} className={`${inter} border-t border-black/10 py-3.5 text-base leading-relaxed text-[#0a0a0a]/80 md:text-lg`}>
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div id="valmet-state" className="mx-auto w-full max-w-[340px] rounded-xl shadow-[0_6px_30px_rgba(0,0,0,0.14)]">
          <ArmPlate mode={state === "alarm" ? "auto" : state} alarm={state === "alarm"} />
        </div>
      </motion.div>
    </section>
  );
}

/* --------------------------------------------------------------- 06 rest */

const ALSO = [
  { t: "Machine controls", b: "Faceplates, symbols and full pages for paper and tissue machines." },
  { t: "Process controls", b: "Faceplates for motors, valves and the other parts that keep a plant running." },
  { t: "Safety", b: "I designed the component and the faceplate for all the safety components, such as emergency stops and start-up prevention." },
  { t: "Ships", b: "Power management, HVAC and other ship systems. This work is not released yet, so it is not shown here." },
  { t: "Research", b: "For my thesis, I visited a mill and interviewed people there. The thesis is public." },
  { t: "Helping developers", b: "Answering questions while a design is being built, so it ends up the way it was meant." },
];

function SectionAlso() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Heading eyebrow="08 · The rest of the job">Everything has to work together</Heading>
        <p className={`${body} mt-6 max-w-3xl`}>
          A good window is not enough if the symbol, the page or the alarm around it works differently.
          So I work on many of these parts at the same time. Work that has not been released is left
          out, and everything shown here is redrawn in a general form.
        </p>
      </motion.div>
      <dl className="mt-10 grid grid-cols-1 gap-x-12 sm:grid-cols-2">
        {ALSO.map((x) => (
          <motion.div key={x.t} {...reveal} className="border-t border-black/10 py-5">
            <dt className={`${inter} text-base font-medium text-[#0a0a0a]`}>{x.t}</dt>
            <dd className={`${inter} mt-1.5 text-sm leading-relaxed text-[#0a0a0a]/70`}>{x.b}</dd>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}

function SectionClose({ closing }: { closing?: string }) {
  const reveal = useReveal();
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20 md:pb-28">
      <motion.div {...reveal} className="rounded-3xl p-8 md:p-14" style={{ backgroundColor: INK }}>
        <p className={`${inter} text-[10px] tracking-widest uppercase text-white/60 mb-5`}>The takeaway</p>
        <p className={`${inter} font-semibold tracking-tight text-white max-w-3xl`} style={{ fontSize: "clamp(1.6rem, 3.4vw, 2.5rem)", lineHeight: 1.15 }}>
          {closing}
        </p>
      </motion.div>
    </section>
  );
}

/* -------------------------------------------------------------- at a glance */

/* For people who only skim: what I own, in four lines. Every line is Ahmed's own fact. */
const GLANCE = [
  { n: "10+", t: "Teams use my faceplate guidelines", b: "Every automation team, plus project people and customers who work with faceplates." },
  { n: "All", t: "Safety components", b: "I designed the component and the faceplate for every one of them." },
  { n: "10", t: "People interviewed", b: "For the safety components. For my thesis, I also visited a mill to interview people there." },
  { n: "Now", t: "Ship systems", b: "Power management, HVAC and other systems for ships." },
];

function SectionGlance() {
  const reveal = useReveal();
  return (
    <section className="mx-auto max-w-5xl px-6 pb-4 pt-14 md:pt-20">
      <motion.div {...reveal}>
        <p className={`${inter} text-xs tracking-widest uppercase text-[#0a0a0a]/45`}>At a glance</p>
        <ul className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {GLANCE.map((x) => (
            <li key={x.t} className="border-t border-black/10 py-5">
              <p className={`${inter} text-3xl font-semibold tracking-tight text-[#0a0a0a] md:text-4xl`}>{x.n}</p>
              <p className={`${inter} mt-2 text-base font-medium text-[#0a0a0a]`}>{x.t}</p>
              <p className={`${inter} mt-1.5 text-sm leading-relaxed text-[#0a0a0a]/65`}>{x.b}</p>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}

export default function ValmetBody({ closing }: { closing?: string }) {
  const reveal = useReveal();
  return (
    <>
      <SectionGlance />
      <SectionWindow />
      <SectionSystem />
      <SectionComplexity />
      <SectionDecision />
      <SectionStates />
      <Guidelines reveal={reveal} />
      <SectionShips />
      <SectionAlso />
      <SectionClose closing={closing} />
    </>
  );
}
