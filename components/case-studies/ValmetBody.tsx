"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import Guidelines from "./valmet/Guidelines";
import { AlarmLine, ArmPlate, BLUE, Fake, Icon, INK, Mark, type Mode, Plate, PLATE_H, RED, TabBody, type TabId, TabPlate, TABS, YELLOW } from "./valmet/plates";

/* Valmet case study. Same frame as the other case studies. Every screen is drawn in
 * code, with made-up machines in this site's own style. The story and the design
 * decisions are real. */

const ACCENT = "#3631F5";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const inter = "font-[family-name:var(--font-inter)]";
const section = "mx-auto max-w-5xl px-6 py-14 md:py-20 border-t border-black/5";
const body = `${inter} text-base md:text-lg leading-relaxed text-[#0a0a0a]/70`;
const label = `${inter} text-xs text-[#0a0a0a]/60`;

const shown = {
  initial: "hidden" as const,
  animate: "visible" as const,
  variants: { hidden: { opacity: 0 }, visible: { opacity: 1, y: 0, transition: { duration: 0 } } },
};

function useReveal() {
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

function Heading({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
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

function Pills<T extends string>({ name, items, value, onChange }: { name: string; items: { id: T; t: string }[]; value: T; onChange: (id: T) => void }) {
  return (
    <div role="group" aria-label={name} className="flex flex-wrap gap-2">
      {items.map((x) => (
        <button
          key={x.id}
          type="button"
          aria-pressed={value === x.id}
          onClick={() => onChange(x.id)}
          className={`${inter} min-h-11 rounded-full px-4 text-sm transition-colors ${value === x.id ? "text-white" : "bg-white text-[#0a0a0a]/75 ring-1 ring-black/[0.06] hover:text-[#0a0a0a]"}`}
          style={value === x.id ? { backgroundColor: INK } : undefined}
        >
          {x.t}
        </button>
      ))}
    </div>
  );
}

/* ----------------------------------------------------------- 01 the window */

/* A long machine: pressing, two rows of drying cylinders, winding. Made up, and drawn
 * from simple shapes. It is not a drawing of a real one. */
function MachineLine() {
  const line = "#b4bcc6";
  const drums = Array.from({ length: 22 }, (_, i) => ({ x: 292 + i * 22, y: i % 2 ? 112 : 84 }));
  return (
    <svg viewBox="0 0 1000 210" className="block w-full min-w-[860px]" aria-hidden="true" fill="none" stroke={line} strokeWidth="1.5">
      <path d="M10 176h980M10 186h980" />
      {Array.from({ length: 25 }, (_, i) => <path key={i} d={`M${20 + i * 40} 186v20M${20 + i * 40} 176v-18`} />)}
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={28 + i * 80} y="188" width="64" height="18" fill={i % 3 ? "none" : "#eceff2"} />)}
      {/* pressing */}
      <path d="M24 158V92h212v66M24 118h212M60 92V66h120v26" />
      {[50, 92, 134, 176, 214].map((x, i) => <g key={x}><circle cx={x} cy="104" r="17" fill="#e6eaee" /><circle cx={x} cy="138" r="17" fill="#f2f4f6" /><circle cx={x} cy="104" r="4" /><circle cx={x} cy="138" r="4" />{i < 4 && <path d={`M${x + 17} 121h8`} />}</g>)}
      {[76, 100, 124, 148].map((x) => <circle key={x} cx={x} cy="76" r="6" fill="#fff" />)}
      {/* drying */}
      <path d="M262 158V52h526v106M262 64h526" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${286 + i * 44} 52V36h26v16M${299 + i * 44} 36V22`} />)}
      <path d="M262 22h526" strokeWidth="4" stroke="#d5dae0" />
      <path d={`M236 121 ${drums.map((d) => `L${d.x} ${d.y + (d.y > 100 ? 15 : -15)}`).join(" ")} L830 98`} stroke={BLUE} opacity=".45" />
      {drums.map((d) => <g key={d.x}><circle cx={d.x} cy={d.y} r="14" fill="#d8dee6" stroke="#8d99a8" /><circle cx={d.x} cy={d.y} r="3" fill="#8d99a8" stroke="none" /></g>)}
      {Array.from({ length: 11 }, (_, i) => <circle key={i} cx={303 + i * 44} cy="142" r="6" fill="#fff" />)}
      {/* winding */}
      <path d="M812 158V70h60l30 24h74v64M812 92h60M902 94v64" />
      <circle cx="846" cy="122" r="24" fill="#e6eaee" /><circle cx="846" cy="122" r="6" />
      <circle cx="930" cy="124" r="34" fill="#f2f4f6" /><circle cx="930" cy="124" r="24" /><circle cx="930" cy="124" r="14" /><circle cx="930" cy="124" r="5" fill="#8d99a8" stroke="none" />
      <path d="M846 98 930 90" stroke={BLUE} opacity=".45" /><path d="M872 70 892 48l20 10M892 48V30" />
    </svg>
  );
}

const OVERVIEW: { t: string; link?: boolean; rows: { mark: "alarm" | "ok"; t: string; v: string; red?: boolean }[] }[] = [
  { t: "Safety system", rows: [{ mark: "ok", t: "System", v: "Working" }, { mark: "alarm", t: "Emergency stop", v: "Pressed", red: true }, { mark: "ok", t: "Start-up lock", v: "On" }] },
  { t: "Stop buttons", rows: [{ mark: "alarm", t: "Pressed", v: "1 of 9", red: true }, { mark: "ok", t: "Not answering", v: "None" }, { mark: "ok", t: "Signal faults", v: "None" }] },
  { t: "Active alarms", link: true, rows: [{ mark: "alarm", t: "10:28, STOP-05", v: "Stop pressed", red: true }] },
  { t: "Active faults", link: true, rows: [] },
];
const STOPS = [6, 17, 29, 41, 50, 61, 73, 84.500, 94];

function SectionWindow() {
  const reveal = useReveal();
  const reduced = useReducedMotionSafe();
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Heading eyebrow="01 · The window">Something happens, and this opens</Heading>
        <p className={`${body} mt-6 max-w-3xl`}>
          Large machines are run from a screen. Every important part has a symbol, and selecting one
          opens a small window, called a faceplate. Here someone has pressed an emergency stop. The
          window says which one, when it happened, and where it is.
        </p>
      </motion.div>
      <motion.figure {...reveal} className="mt-10 rounded-3xl bg-[#e6e7e8] p-3 md:p-5 lg:-mx-14">
        <div
          role="img"
          aria-label="An overview of the safety system, with a drawing of a long machine and nine emergency stops on it. One is red. A small window above it says: stop pressed, 4 minutes ago, by the dryers on the left side."
          className={`${inter} overflow-hidden rounded-2xl bg-[#f2f4f6] text-[#15171a]`}
        >
          <div className="hidden grid-cols-4 gap-2 p-2 md:grid">
            {OVERVIEW.map((c) => (
              <div key={c.t} className="min-h-[150px] rounded-lg bg-white p-4">
                <p className="flex justify-between text-sm font-semibold">{c.t}{c.link && <Icon id="open" size={15} className="text-[#3d4beb]" />}</p>
                {c.rows.map((r) => (
                  <div key={r.t} className="mt-2 flex items-center gap-2.5">
                    {r.mark === "alarm" ? <Mark size={16} /> : <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" className="shrink-0"><path d="m2.5 8.500 3.5 3.500 7.500-8" fill="none" stroke="#7b8ba0" strokeWidth="2.200" /></svg>}
                    <span className="leading-tight"><span className="block text-[11px] text-[#59606a]">{r.t}</span><span className="text-sm font-semibold" style={r.red ? { color: RED } : undefined}>{r.v}</span></span>
                  </div>
                ))}
                {!c.rows.length && <p className="mt-9 text-center text-xs text-[#59606a]">No active faults</p>}
              </div>
            ))}
          </div>
          <div className="flex items-end justify-between gap-2 px-2 pt-2 md:pt-0">
            <div className="flex gap-1 text-[11px]">
              {["Left side", "Right side", "List"].map((t, i) => <span key={t} className={`flex items-center gap-1.5 rounded-t-md px-3 py-2 ${i ? "bg-[#e1e5e9] text-[#59606a]" : "bg-white font-medium"}`}>{t}{i !== 1 && <Mark size={11} />}</span>)}
            </div>
            <span className="mb-1.5 hidden items-center gap-3 rounded-md bg-white px-3 py-1 text-[11px] text-[#59606a] md:flex"><span>-</span>100 %<span>+</span></span>
          </div>
          <div className="relative flex flex-col items-center overflow-hidden bg-white px-4 pb-8 pt-8 md:pb-10">
            <motion.div
              className="relative z-10 w-[262px] rounded-xl"
              {...(reduced ? {} : { initial: { opacity: 0, scale: 0.9, y: 16 }, whileInView: { opacity: 1, scale: 1, y: 0 }, viewport: { once: true, margin: "-25%" }, transition: { duration: 0.5, delay: 0.35, ease } })}
              style={{ transformOrigin: "50% 100%", boxShadow: `0 0 0 2px ${BLUE}, 0 14px 44px rgba(0,0,0,.18)` }}
            >
              <Plate name="Dryers, left side" tag="STOP-05" height="auto">
                <AlarmLine grade="alarm">Stop pressed</AlarmLine>
                <div className="flex flex-col items-center rounded-lg bg-[#f2f4f6] py-3 text-[11px] text-[#59606a]">
                  Pressed
                  <span className="relative mt-1.5 flex h-[66px] w-[66px] items-center justify-center rounded-full" style={{ background: `repeating-conic-gradient(${YELLOW} 0 15deg, ${INK} 15deg 30deg)` }}>
                    <span className="flex h-[50px] w-[50px] items-center justify-center rounded-full text-white" style={{ backgroundColor: RED }}><Icon id="stop" size={34} /></span>
                    <span className="absolute -right-2 -top-1"><Mark size={22} /></span>
                  </span>
                  <span className="mt-2 rounded-md bg-white px-3 py-1 ring-1 ring-[#dde0e4]"><b className="text-[13px] font-semibold text-[#15171a]">4</b> min ago</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] leading-[18px] text-[#59606a]">
                  <p><b className="block text-xs font-semibold text-[#15171a]">Pressed before</b>Yesterday, 16:51</p>
                  <p><b className="block text-xs font-semibold text-[#15171a]">Location</b>Door 3, floor 1</p>
                </div>
                <div className="flex"><Fake icon="pin">Show on the machine</Fake></div>
              </Plate>
            </motion.div>
            <span aria-hidden className="relative z-10 -mb-[38px] h-[58px] w-0.5" style={{ backgroundColor: BLUE }} />
            <div className="flex w-full justify-center">
              <div className="relative w-full min-w-[860px]">
                <MachineLine />
                {STOPS.map((x, i) => (
                  <span key={x} className="absolute flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full" style={{ left: `${x}%`, top: i === 4 ? "17%" : i % 2 ? "60%" : "26%", ...(i === 4 ? { backgroundColor: RED, color: "#fff", boxShadow: `0 0 0 4px ${YELLOW}, 0 0 0 5.500px ${INK}` } : { backgroundColor: "#fff", color: INK, boxShadow: `inset 0 0 0 1.500px ${INK}` }) }}>
                    <Icon id="stop" size={18} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <figcaption className={`${label} px-1 pb-1 pt-4 md:px-2`}>
          The screens on this page are redrawn, and the machines are made up. The decisions are the real ones.
        </figcaption>
      </motion.figure>
      <motion.p {...reveal} className={`${body} mt-8 max-w-3xl`}>
        That one is simple, because a stop button is either pressed or it is not. Most parts of a
        machine have far more to say, and they get the same small window.
      </motion.p>
    </section>
  );
}

/* ---------------------------------------------------------- 02 the problem */

const PILE: TabId[] = ["hand", "pressure", "limits", "service"];
function Pile() {
  return (
    <div className="relative mx-auto w-[340px]" style={{ zoom: 0.72 }}>
      <div className="overflow-hidden rounded-xl shadow-[0_14px_56px_rgba(0,0,0,0.16)]">
        <ArmPlate />
        <div className={`${inter} relative bg-[#f7f8f9] text-[#15171a]`}>
          {PILE.map((id) => <div key={id} className="border-b border-black/10 px-3.5 py-4"><TabBody id={id} /></div>)}
          <div className="absolute inset-0" style={{ backgroundColor: RED, opacity: 0.08 }} />
        </div>
      </div>
      <div className="absolute -left-10 -right-10 border-t-[3px] border-dashed" style={{ top: PLATE_H, borderColor: RED }} />
    </div>
  );
}

function SectionProblem() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Heading eyebrow="02 · The problem">Everything in one place sounds helpful</Heading>
      </motion.div>
      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.05fr] md:gap-14">
        <div className="flex flex-col gap-5 md:sticky md:top-32 md:self-start">
          <motion.p {...reveal} className={body}>
            One machine part I designed for had a lot to show: modes, positions, pressures, limits and
            service settings, for both sides of the machine.
          </motion.p>
          <motion.p {...reveal} className={body}>
            The first request was to put all of it on the front, so nobody would have to look for
            anything. It is a fair wish. But the window ends at the red line.
          </motion.p>
          <motion.div {...reveal} className="mt-3 border-l-2 pl-5" style={{ borderColor: RED }}>
            <p className={`${inter} text-2xl font-semibold leading-tight tracking-tight text-[#0a0a0a] md:text-3xl`}>
              Show everything, and people stop seeing it
            </p>
            <p className={`${inter} mt-3 text-sm leading-relaxed text-[#0a0a0a]/70 md:text-base`}>
              Space is only half of the problem. When every option is in front of people at the same
              time, they get confused, and go blind to the one they need.
            </p>
          </motion.div>
        </div>
        <motion.figure {...reveal} className="overflow-hidden rounded-3xl bg-[#e6e7e8] px-6 py-8 md:py-10">
          <div role="img" aria-label="The front of a faceplate with every other setting added below it. A dashed red line shows where the window ends, well before the settings do.">
            <div aria-hidden="true">
              <Pile />
            </div>
          </div>
          <figcaption className={`${label} mt-6 text-center`}>One window, with every setting added to it.</figcaption>
        </motion.figure>
      </div>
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
      <Pills name="How soon people need it" items={LEVELS} value={level.id} onChange={(id) => go(LEVELS.find((x) => x.id === id)!.open)} />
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
                  <motion.span aria-hidden className="absolute inset-x-0.5 inset-y-1 rounded-md border-2" style={{ borderColor: BLUE }} animate={{ opacity: [0, 0.9, 0] }} transition={{ duration: 2.2, repeat: Infinity }} />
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
        <Heading eyebrow="03 · The decision">What comes first, second and third?</Heading>
        <p className={`${body} mt-6 max-w-3xl`}>
          So I sorted the settings into groups, and moved most of them to tabs that open beside the
          window. The tabs were the easy part. The real work was deciding what people must see
          immediately, and what can wait.
        </p>
      </motion.div>
      <motion.div {...reveal} className="mt-10">
        <Explorer />
      </motion.div>
      <motion.div {...reveal} className="mt-10 max-w-3xl border-l-2 pl-5 md:pl-6" style={{ borderColor: INK }}>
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
  { id: "manual", t: "Manual", notes: ["The mode turns yellow at the top.", "A yellow M sits beside the symbol."] },
  { id: "service", t: "Service", notes: ["The ring around the symbol turns into warning stripes.", "Only Brake still works. The other buttons turn grey.", "A small “i” shows where there is more to read."] },
  { id: "alarm", t: "Alarm", notes: ["The alarm appears where “No active alarms” was.", "The ring turns red, and a mark sits right beside the value that has the problem.", "Balance assist has switched itself off, so it gets a small “i”."] },
];

function SectionStates() {
  const reveal = useReveal();
  const [state, setState] = useState<State>("manual");
  const now = STATES.find((x) => x.id === state)!;
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Heading eyebrow="04 · When things change">Nothing moves, only the marks change</Heading>
        <p className={`${body} mt-6 max-w-3xl`}>
          The same window has to work on a quiet day and on a bad one. Switch between the three and
          watch what stays still: every value and every button keeps its place.
        </p>
      </motion.div>
      <motion.div {...reveal} className="mt-10 grid grid-cols-1 gap-8 rounded-3xl bg-[#e6e7e8] p-4 md:grid-cols-[1fr_340px] md:gap-12 md:p-10">
        <div className="md:self-center">
          <Pills name="State of the machine" items={STATES} value={state} onChange={setState} />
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
  { t: "Safety", b: "Emergency stops, start-up prevention and other safety components." },
  { t: "Helping developers", b: "Answering questions while a design is being built, so it ends up the way it was meant." },
];

function SectionAlso() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Heading eyebrow="06 · The rest of the job">Many machines at the same time</Heading>
        <p className={`${body} mt-6 max-w-3xl`}>
          Nobody here works on one thing at a time. I have also made concepts for energy management and
          for ships. Work that has not been released is not shown on this page.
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

export default function ValmetBody({ closing }: { closing?: string }) {
  const reveal = useReveal();
  return (
    <>
      <SectionWindow />
      <SectionProblem />
      <SectionDecision />
      <SectionStates />
      <Guidelines reveal={reveal} />
      <SectionAlso />
      <SectionClose closing={closing} />
    </>
  );
}
