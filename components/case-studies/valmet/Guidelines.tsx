"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "../useReducedMotionSafe";
import { AlarmLine, BeltPlate, BLUE, FanPlate, Fake, type Grade, HeatPlate, Icon, INK, inter, LevelPlate, Lit, Mark, Modes, PLATE_H, PumpPlate, Step, type ZoneId } from "./plates";

/* The centre of the page: six rules for designing a faceplate, each with a demo. */

const onDark = `${inter} text-base md:text-lg leading-relaxed text-white/75`;
const small = `${inter} text-sm leading-relaxed text-white/75 md:text-base`;

function RuleHead({ n, t, children }: { n: number; t: string; children: React.ReactNode }) {
  return (
    <div className="max-w-3xl">
      <p className={`${inter} text-sm font-medium text-[#f6c945]`}>Rule {n}</p>
      <h3 className={`${inter} mt-3 font-semibold tracking-tight text-white`} style={{ fontSize: "clamp(1.6rem, 3.2vw, 2.4rem)", lineHeight: 1.15 }}>{t}</h3>
      <p className={`${onDark} mt-4`}>{children}</p>
    </div>
  );
}

/* ------------------------------------------------- rule 1: five layouts */

const ZONES: Record<ZoneId, { t: string; h: number }> = {
  header: { t: "Name", h: 50 },
  mode: { t: "Mode", h: 34 },
  alarm: { t: "Alarm", h: 28 },
  part: { t: "The part", h: 0 },
  details: { t: "Details", h: 0 },
  more: { t: "Extra controls", h: 60 },
  main: { t: "Main controls", h: 58 },
  chart: { t: "Chart", h: 0 },
};
const LAYOUTS: { id: string; t: string; b: string; rows: ZoneId[][]; plate: React.ReactNode }[] = [
  { id: "status", t: "Only a status", b: "For parts that people read but never control, like a sensor.", rows: [["alarm"], ["part"]], plate: <LevelPlate /> },
  { id: "controls", t: "With controls", b: "For simple parts that start and stop.", rows: [["mode"], ["alarm"], ["part"], ["main"]], plate: <FanPlate /> },
  { id: "details", t: "With details", b: "When one value is not enough to decide what to do.", rows: [["mode"], ["alarm"], ["part", "details"], ["main"]], plate: <BeltPlate /> },
  { id: "two", t: "Two sets of controls", b: "When people both run the part and adjust how it runs.", rows: [["mode"], ["alarm"], ["part", "details"], ["more"], ["main"]], plate: <PumpPlate /> },
  { id: "chart", t: "With a chart", b: "When the change over time says more than the symbol.", rows: [["alarm"], ["chart"], ["main"]], plate: <HeatPlate /> },
];

function Blueprint({ rows, mini = false }: { rows: ZoneId[][]; mini?: boolean }) {
  const k = mini ? 0.2 : 1;
  const box = mini ? "rounded-[2px] bg-current opacity-70" : `${inter} flex items-center justify-center rounded-md border border-dashed border-white/45 text-sm text-white/85`;
  return (
    <div className={`flex w-full flex-col ${mini ? "gap-[3px] rounded-[5px] p-[4px] ring-1 ring-current" : "gap-2 rounded-xl p-3 ring-1 ring-white/25"}`} style={{ height: PLATE_H * k }}>
      {[["header"] as ZoneId[], ...rows].map((row, i) => (
        <div key={i} className={`flex ${mini ? "gap-[3px]" : "gap-3"} ${ZONES[row[0]].h ? "shrink-0" : "min-h-0 flex-1"}`} style={{ height: ZONES[row[0]].h * k || undefined }}>
          {row.map((z) => <div key={z} className={`flex-1 ${box}`}>{!mini && ZONES[z].t}</div>)}
        </div>
      ))}
    </div>
  );
}

function Layouts() {
  const [id, setId] = useState("two");
  const reduced = useReducedMotionSafe();
  const now = LAYOUTS.find((x) => x.id === id)!;
  return (
    <div className="mt-10 rounded-3xl bg-white/[0.05] p-4 ring-1 ring-white/10 md:p-8">
      <div role="group" aria-label="Layouts" className="grid grid-cols-2 gap-2 sm:grid-cols-5 md:gap-3">
        {LAYOUTS.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={x.id === id}
            onClick={() => setId(x.id)}
            className={`${inter} flex items-center gap-3 rounded-2xl p-3 text-left text-sm leading-snug transition-colors sm:flex-col sm:items-start sm:p-4 ${x.id === id ? "bg-white text-[#15171a]" : "bg-white/[0.06] text-white/80 hover:bg-white/[0.12]"}`}
          >
            <span className="block w-[66px] shrink-0" aria-hidden="true"><Blueprint rows={x.rows} mini /></span>
            {x.t}
          </button>
        ))}
      </div>
      <div className="mt-8 grid grid-cols-1 items-center gap-8 md:mt-10 lg:grid-cols-[1fr_340px_340px] lg:gap-10">
        <div aria-live="polite">
          <p className={`${inter} text-xl font-semibold tracking-tight text-white md:text-2xl`}>{now.t}</p>
          <p className={`${small} mt-3 max-w-md`}>{now.b}</p>
        </div>
        <div className="grid grid-cols-1 justify-center gap-8 sm:grid-cols-[repeat(2,minmax(0,340px))] lg:contents">
          <figure className="mx-auto w-full max-w-[340px]">
            <figcaption className={`${inter} mb-3 text-sm text-white/65`}>The plan</figcaption>
            <Blueprint rows={now.rows} />
          </figure>
          <figure className="mx-auto w-full max-w-[340px]">
            <figcaption className={`${inter} mb-3 text-sm text-white/65`}>The plan in use</figcaption>
            <motion.div key={id} initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>{now.plate}</motion.div>
          </figure>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------- rule 2: what the front is for */

const PARTS: { id: ZoneId; q: string; t: string }[] = [
  { id: "header", q: "What am I looking at?", t: "Name and number" },
  { id: "mode", q: "Who is in control, me or the machine?", t: "Mode" },
  { id: "alarm", q: "Is something wrong?", t: "Alarm" },
  { id: "part", q: "What is it doing right now?", t: "The part" },
  { id: "details", q: "What else should I know first?", t: "Details" },
  { id: "more", q: "What can I adjust?", t: "Extra controls" },
  { id: "main", q: "What can I do about it?", t: "Main controls" },
];

function Anatomy() {
  const [lit, setLit] = useState<ZoneId | null>("alarm");
  return (
    <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-[1fr_340px] md:gap-14 lg:gap-24">
      <ul className="order-2 md:order-1">
        {PARTS.map((p) => (
          <li key={p.id} className="border-t border-white/15 last:border-b">
            <button
              type="button"
              aria-pressed={lit === p.id}
              onClick={() => setLit(lit === p.id ? null : p.id)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setLit(p.id)}
              className={`${inter} flex min-h-[60px] w-full items-center justify-between gap-4 py-3 text-left transition-colors ${lit === p.id ? "text-white" : "text-white/65 hover:text-white"}`}
            >
              <span className="text-base font-medium tracking-tight md:text-xl">{p.q}</span>
              <span className="shrink-0 text-xs md:text-sm" style={lit === p.id ? { color: "#f6c945" } : undefined}>{p.t}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="order-1 mx-auto w-full max-w-[340px] md:order-2 md:self-center">
        <Lit.Provider value={lit}><PumpPlate /></Lit.Provider>
      </div>
    </div>
  );
}

/* --------------------------------------------------- rules 3 to 6: demos */

function Card({ n, t, b, children }: { n: number; t: string; b: string; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col rounded-3xl bg-white/[0.05] p-5 ring-1 ring-white/10 md:p-8">
      <p className={`${inter} text-sm font-medium text-[#f6c945]`}>Rule {n}</p>
      <h3 className={`${inter} mt-2 text-xl font-semibold leading-snug tracking-tight text-white md:text-2xl`}>{t}</h3>
      <p className={`${small} mb-7 mt-3`}>{b}</p>
      <div className={`${inter} mt-auto flex min-h-[264px] flex-col justify-center rounded-2xl bg-white p-5 text-[#15171a]`}>{children}</div>
    </div>
  );
}

const PIECES: [string, React.ReactNode][] = [
  ["Choose a mode", <Modes key="m" mode="auto" items={["auto", "manual"]} />],
  ["See an alarm", <AlarmLine key="a" grade="alarm">High pressure</AlarmLine>],
  ["Change a value", <Step key="s" v="3.2 bar" />],
  ["Do something", <span key="d" className="flex gap-2"><Fake>Stop</Fake><Fake off>Start</Fake></span>],
  ["Go somewhere else", <span key="g" className="flex items-center gap-1.5 text-xs font-medium text-[#3d4beb]"><Icon id="pin" size={15} /><span className="underline underline-offset-2">Show on the map</span></span>],
];
const Pieces = () => (
  <div className="flex flex-col gap-3">
    {PIECES.map(([t, el]) => (
      <div key={t} className="grid grid-cols-[92px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[130px_minmax(0,1fr)]">
        <span className="text-xs text-[#59606a]">{t}</span>{el}
      </div>
    ))}
  </div>
);

const key = "flex h-11 flex-1 items-center justify-center gap-1.5 rounded-md text-sm font-medium";

function Delay() {
  const reduced = useReducedMotionSafe();
  const [on, setOn] = useState(false);
  const [left, setLeft] = useState(0);
  useEffect(() => {
    if (!left) return;
    const id = setTimeout(() => {
      if (left === 1) setOn((v) => !v);
      setLeft(left - 1);
    }, 1000);
    return () => clearTimeout(id);
  }, [left]);
  const busy = left > 0;
  const button = (start: boolean) => {
    const target = start !== on;
    const working = busy && target;
    const off = !target || busy;
    return (
      <button type="button" aria-disabled={off} onClick={() => !off && setLeft(4)} className={`${key} relative overflow-hidden`} style={working ? { backgroundColor: BLUE, color: "#fff" } : off ? { backgroundColor: "#eceef0", color: "#6f7680", cursor: "default" } : { backgroundColor: INK, color: "#fff" }}>
        {working && (
          <motion.span
            aria-hidden
            className="absolute inset-y-0 -left-10 right-0"
            style={{ background: "repeating-linear-gradient(115deg, rgba(255,255,255,.2) 0 10px, transparent 10px 20px)" }}
            animate={reduced ? undefined : { x: [0, 22.07] }}
            transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
          />
        )}
        <span className="relative">{start ? "Start" : "Stop"}</span>
      </button>
    );
  };
  return (
    <>
      <div className="flex items-center gap-4">
        <motion.span animate={on && !reduced ? { rotate: 360 } : { rotate: 0 }} transition={on && !reduced ? { duration: 1.6, repeat: Infinity, ease: "linear" } : { duration: 0.3 }} className="flex h-16 w-16 items-center justify-center rounded-full ring-2 ring-[#23272d]">
          <Icon id="fan" size={38} />
        </motion.span>
        <div aria-live="polite">
          <p className="text-sm font-semibold">Cooling fan</p>
          <p className="mt-0.5 text-sm text-[#59606a]">{busy ? `${on ? "Stopping" : "Starting"}, ${left} s` : on ? "Running" : "Stopped"}</p>
        </div>
      </div>
      <div className="mt-6 flex gap-2">{button(false)}{button(true)}</div>
      <p className="mt-4 text-xs text-[#59606a]">Try it: press {on ? "Stop" : "Start"}.</p>
    </>
  );
}

function Tip({ show, id, children }: { show: boolean; id: string; children: React.ReactNode }) {
  return (
    <span id={id} role="status" className={`mt-2 flex min-h-[44px] items-center gap-2 rounded-md px-3 py-2 text-xs leading-snug transition-opacity duration-200 ${show ? "opacity-100" : "opacity-0"}`} style={{ backgroundColor: "#fff9e6", boxShadow: "inset 0 0 0 1.5px #a87b00" }}>
      {show && <><Mark grade="info" size={15} />{children}</>}
    </span>
  );
}

function Explain() {
  /* Shown from the start, so the card explains itself before anyone touches it. */
  const [locked, setLocked] = useState(true);
  const [v, setV] = useState(99);
  const [over, setOver] = useState(false);
  const step = (d: number) => {
    setOver(v + d > 100);
    setV(Math.min(100, Math.max(0, v + d)));
  };
  return (
    <div className="grid gap-5">
      <div>
        <button
          type="button"
          aria-disabled="true"
          aria-describedby="valmet-why"
          onClick={() => setLocked(true)}
          onPointerEnter={(e) => e.pointerType === "mouse" && setLocked(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setLocked(false)}
          onBlur={() => setLocked(false)}
          className={`${key} w-full`}
          style={{ backgroundColor: "#eceef0", color: "#6f7680" }}
        >
          Raise
        </button>
        <Tip id="valmet-why" show={locked}>The arm is in service. Switch to Manual to raise it.</Tip>
      </div>
      <div>
        <div className="flex overflow-hidden rounded-md ring-1 ring-[#dde0e4]">
          <button type="button" aria-label="Lower the speed" onClick={() => step(-1)} className="flex h-11 w-12 items-center justify-center text-white" style={{ backgroundColor: INK }}><Icon id="down" /></button>
          <span className="flex flex-1 items-center justify-center text-sm tabular-nums">Speed: {v} %</span>
          <button type="button" aria-label="Raise the speed" onClick={() => step(1)} className="flex h-11 w-12 items-center justify-center text-white" style={{ backgroundColor: INK }}><Icon id="up" /></button>
        </div>
        <Tip id="valmet-over" show={over}>100 % is the highest speed.</Tip>
      </div>
      <p className="text-xs text-[#59606a]">Try it: take the speed above 100.</p>
    </div>
  );
}

const TROUBLE: { grade: Grade; t: string }[] = [
  { grade: "info", t: "Service is due in 12 days" },
  { grade: "warning", t: "Filter is nearly full" },
  { grade: "alarm", t: "Pressure is too high" },
];
function Alarms() {
  const [on, setOn] = useState<Grade[]>(["info", "warning"]);
  const worst = [...TROUBLE].reverse().find((x) => on.includes(x.grade));
  return (
    <>
      <div className="rounded-lg p-3 ring-1 ring-[#dde0e4]" aria-live="polite">
        <Modes mode="auto" />
        <div className="mt-2"><AlarmLine grade={worst?.grade}>{worst?.t}</AlarmLine></div>
      </div>
      <div role="group" aria-label="Problems" className="mt-5 flex flex-col gap-1">
        {TROUBLE.map((x) => {
          const is = on.includes(x.grade);
          return (
            <button key={x.grade} type="button" aria-pressed={is} onClick={() => setOn(is ? on.filter((g) => g !== x.grade) : [...on, x.grade])} className="flex min-h-9 items-center gap-2.5 rounded-md px-2 text-left text-sm hover:bg-[#f2f4f6]">
              <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded text-[11px] text-white" style={is ? { backgroundColor: INK } : { boxShadow: `inset 0 0 0 1.5px #8b919a` }}>{is && "✓"}</span>
              <Mark grade={x.grade} /> {x.t}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-[#59606a]">Try it: turn the problems on and off.</p>
    </>
  );
}

/* ---------------------------------------------------------------- section */

export default function Guidelines({ reveal }: { reveal: object }) {
  return (
    <section className="py-20 md:py-28" style={{ backgroundColor: INK }}>
      <div className="mx-auto max-w-6xl px-6">
        <motion.div {...reveal}>
          <p className={`${inter} text-xs uppercase tracking-widest text-white/60`}>05 · The guidelines</p>
          <h2 className={`${inter} mt-6 max-w-4xl font-semibold tracking-tight text-white`} style={{ fontSize: "clamp(2.4rem, 6vw, 4.5rem)", lineHeight: 1.04 }}>Six rules for every window</h2>
          <p className={`${onDark} mt-7 max-w-3xl md:text-xl`}>
            One good window does not help much if the next one works differently. A basic faceplate
            design already existed. I reviewed it, fixed the problems I found, and turned it into
            guidelines that people use in their projects.
          </p>
        </motion.div>

        <motion.div {...reveal} className="mt-20 md:mt-28">
          <RuleHead n={1} t="Start from a layout people already know">
            Most machine parts fit one of five layouts. The areas always come in the same order, so
            someone who has learned one window knows where to look in the next.
          </RuleHead>
          <Layouts />
        </motion.div>

        <motion.div {...reveal} className="mt-20 md:mt-28">
          <RuleHead n={2} t="Keep the front for what people came to do">
            People open a window with a question. The front should answer the most common ones without
            opening anything else. What people need less often goes to the tabs.
          </RuleHead>
          <Anatomy />
        </motion.div>

        <div className="mt-20 grid grid-cols-1 gap-5 md:mt-28 md:grid-cols-2 md:gap-6">
          <motion.div {...reveal} className="grid min-w-0"><Card n={3} t="The same job always looks the same" b="One way to do each thing, in every window. A link never looks like a button, because they do different things."><Pieces /></Card></motion.div>
          <motion.div {...reveal} className="grid min-w-0"><Card n={4} t="Show that something is happening" b="Big machines are slow to react. If nothing moves on the screen, people do not know if their press was received."><Delay /></Card></motion.div>
          <motion.div {...reveal} className="grid min-w-0"><Card n={5} t="Explain what is not obvious" b="A grey button should say why it is grey. A value that is not allowed should say what is."><Explain /></Card></motion.div>
          <motion.div {...reveal} className="grid min-w-0"><Card n={6} t="One place for alarms" b="Always at the top, right under the mode. If several things are wrong, the most serious one is shown."><Alarms /></Card></motion.div>
        </div>
      </div>
    </section>
  );
}
