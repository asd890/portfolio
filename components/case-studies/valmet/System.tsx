"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "../useReducedMotionSafe";
import { body, Choice, GREEN, Heading, label, Pills, section, useReveal } from "../ValmetBody";
import { AlarmLine, BLUE, Fake, Icon, INK, inter, Modes, Plate, RED } from "./plates";

/* Two sections that show the knowledge behind the windows, without showing any real work:
 * how a control system (DCS) connects a machine to the control room, and what makes ships
 * different. Everything here is general, public knowledge. The pump, the steps and the ship
 * are made up. */

const STEEL = "#8d99a8";

/* ---------------------------------------------------- 02 how it connects */

type Run = "ok" | "blocked" | "silent";
type PumpState = "stopped" | "starting" | "running" | "blocked" | "failed";
type At = 0 | 1 | 2 | 3;

const RUNS: { id: Run; t: string; b: string }[] = [
  { id: "ok", t: "Start the pump", b: "Everything goes well" },
  { id: "blocked", t: "The tank is empty", b: "The system says no" },
  { id: "silent", t: "The motor does not answer", b: "Nothing comes back" },
];

const STEPS: Record<Run, { at: At; pump: PumpState; t: string }[]> = {
  ok: [
    { at: 0, pump: "starting", t: "The operator presses Start. The window says Starting, not Running, because nothing has happened yet." },
    { at: 1, pump: "starting", t: "The command travels over the network to the controller." },
    { at: 2, pump: "starting", t: "The controller checks first: there is water in the tank, and no stop is pressed. Then it sends the command on." },
    { at: 3, pump: "starting", t: "The motor starts, and a feedback signal goes back to say that it is running." },
    { at: 0, pump: "running", t: "Only now does the window say Running. It shows what the machine did, not what someone asked it to do." },
  ],
  blocked: [
    { at: 0, pump: "starting", t: "The operator presses Start." },
    { at: 1, pump: "starting", t: "The command travels over the network to the controller." },
    { at: 2, pump: "blocked", t: "The controller checks the tank. It is nearly empty, and the pump would run dry, so the controller says no. This is called an interlock." },
    { at: 0, pump: "blocked", t: "The window says why the pump did not start. Without that, people press again, or call for help." },
  ],
  silent: [
    { at: 0, pump: "starting", t: "The operator presses Start." },
    { at: 1, pump: "starting", t: "The command travels over the network to the controller." },
    { at: 2, pump: "starting", t: "Everything is fine, so the controller sends the command to the motor." },
    { at: 3, pump: "starting", t: "No signal comes back. The motor has not started." },
    { at: 0, pump: "failed", t: "After a few seconds, the window shows an alarm. When nothing happens, the screen has to say so." },
  ],
};

const ROOM = <path d="M3 4.5h18v11.5H3zM8 20h8M12 16v4" />;
const NET = <path d="M12 7v5M5 16v-4h14v4M14 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM7 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM21 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" />;
const CAB = <path d="M6 3h12v18H6zM9 7h6M9 10h6M9 13h3M9 17h1" />;
const STATIONS: { t: string; b: string; icon: React.ReactNode | "pump" }[] = [
  { t: "Control room", b: "Where people watch and act", icon: ROOM },
  { t: "Network", b: "Carries every signal", icon: NET },
  { t: "Controller", b: "Checks, decides, acts", icon: CAB },
  { t: "Machine", b: "Does the work", icon: "pump" },
];

function Glyph({ icon }: { icon: React.ReactNode | "pump" }) {
  if (icon === "pump") return <Icon id="pump" size={26} />;
  return (
    <svg viewBox="0 0 24 24" width={26} height={26} aria-hidden="true" className="shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      {icon}
    </svg>
  );
}

/* A small, made-up window for one pump. Manual mode, because a person is starting it. */
function PumpWindow({ s }: { s: PumpState }) {
  const word = s === "starting" ? "Starting" : s === "running" ? "Running" : "Stopped";
  const ring = s === "running" ? INK : s === "failed" ? RED : s === "starting" ? BLUE : "#d9dde2";
  return (
    <Plate name="Water pump" tag="PMP-04" height="auto">
      <Modes mode="manual" />
      {s === "blocked" ? (
        <AlarmLine grade="info">Start blocked: tank level low</AlarmLine>
      ) : s === "failed" ? (
        <AlarmLine grade="alarm">Did not start</AlarmLine>
      ) : (
        <AlarmLine />
      )}
      <div className="flex items-center gap-4 rounded-lg bg-[#f2f4f6] px-4 py-4">
        <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white" style={{ boxShadow: `inset 0 0 0 2px ${INK}` }}>
          <span
            aria-hidden
            className={`absolute -inset-1.5 rounded-full border-[3px] transition-colors duration-300 ${s === "starting" ? "border-dashed motion-safe:animate-[spin_3s_linear_infinite]" : ""}`}
            style={{ borderColor: ring }}
          />
          <Icon id="pump" size={28} />
        </span>
        <span className="leading-tight">
          <span className="block text-[11px] text-[#59606a]">Pump</span>
          <span className="text-lg font-semibold" style={s === "failed" ? { color: RED } : undefined}>{word}</span>
        </span>
      </div>
      <div className="flex gap-2">
        <Fake on={s === "starting"} off={s === "running"}>Start</Fake>
        <Fake off={s !== "running"}>Stop</Fake>
      </div>
    </Plate>
  );
}

function FollowClick() {
  const reduced = useReducedMotionSafe();
  const [run, setRun] = useState<Run | null>(null);
  const [i, setI] = useState(-1);
  const steps = run ? STEPS[run] : [];
  const step = i >= 0 ? steps[i] : null;
  const done = run !== null && i === steps.length - 1;

  useEffect(() => {
    if (!run || i >= STEPS[run].length - 1) return;
    const t = setTimeout(() => setI(i + 1), i < 0 ? 150 : reduced ? 1400 : 1900);
    return () => clearTimeout(t);
  }, [run, i, reduced]);

  const pick = (id: Run) => {
    setRun(id);
    setI(-1);
  };
  const stopped = step?.pump === "blocked" || step?.pump === "failed";
  /* The dot is the command on its way: it stops where the system said no, or where nothing came back. */
  const dotAt = step ? (run === "silent" && i === 3 ? 3 : step.at) : 0;

  return (
    <div className="rounded-3xl bg-[#e6e7e8] p-4 md:p-8">
      <div role="group" aria-label="What happens" className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
        {RUNS.map((x) => {
          const on = run === x.id;
          return (
            <Choice
              key={x.id}
              on={on}
              icon={on && done ? "replay" : "play"}
              t={x.t}
              b={on && done ? "Play it again" : x.b}
              onClick={() => pick(x.id)}
              nudge={run === null && x.id === "ok"}
              progress={on ? (i + 1) / STEPS[x.id].length : undefined}
            />
          );
        })}
      </div>
      <div id="valmet-click" className="mt-6 overflow-hidden rounded-2xl bg-white px-3 pb-6 pt-7 md:px-8">
        <div className="relative grid grid-cols-4">
          <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-7 h-0.5 bg-[#dde0e4]" />
          {step && (
            <motion.span
              aria-hidden
              className="absolute top-7 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
              initial={false}
              animate={{ left: `${12.5 + dotAt * 25}%`, backgroundColor: stopped ? RED : GREEN }}
              transition={reduced ? { duration: 0 } : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
          {STATIONS.map((x, n) => {
            const on = step?.at === n;
            return (
              <div key={x.t} className={`${inter} relative z-10 flex flex-col items-center text-center`}>
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-300"
                  style={on ? { backgroundColor: stopped && n === dotAt && n > 0 ? RED : GREEN, color: "#fff" } : { backgroundColor: "#f2f4f6", color: INK }}
                >
                  <Glyph icon={x.icon} />
                </span>
                <span className="mt-3 text-xs font-semibold text-[#15171a] md:text-sm">{x.t}</span>
                <span className="mt-0.5 hidden text-xs text-[#59606a] md:block">{x.b}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 items-start gap-6 md:grid-cols-[300px_1fr] md:gap-10">
        <div className="mx-auto w-full max-w-[300px] rounded-xl shadow-[0_6px_30px_rgba(0,0,0,0.12)]">
          <PumpWindow s={step?.pump ?? "stopped"} />
        </div>
        <div className="md:pt-2">
          {/* The steps are always there to read. Before anyone presses play, the first case is
            * shown in grey, so the space is never empty and the story can be read without a click. */}
          <p className={`${inter} mb-1 text-sm font-medium`} style={{ color: run ? INK : GREEN }}>
            {run ? RUNS.find((x) => x.id === run)!.t : "Press play to follow it step by step."}
          </p>
          <ol aria-live="polite" className="flex flex-col">
            {STEPS[run ?? "ok"].map((x, n) => (
              <li
                key={`${run}${n}`}
                className={`${inter} flex gap-3 border-t border-black/10 py-3 text-sm leading-relaxed transition-colors duration-300 md:text-base ${!run ? "text-[#0a0a0a]/55" : n === i ? "text-[#0a0a0a]" : n < i ? "text-[#0a0a0a]/60" : "text-[#0a0a0a]/25"}`}
              >
                <span className={`w-4 shrink-0 tabular-nums ${n === i ? "text-[#0a0a0a]/70" : "text-[#0a0a0a]/40"}`}>{n + 1}</span>
                {x.t}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

const PARTS = [
  { t: "The control room", b: "Operator stations with overviews, faceplates, alarms and trends. This is where people watch and act, and where my work is." },
  { t: "The network", b: "Connects the control room to every controller. It is usually redundant, which means doubled, so one broken cable does not stop anything." },
  { t: "The controllers", b: "Small, tough computers in cabinets near the machine. They run the process many times a second, and keep running even if every screen goes dark." },
  { t: "The machine", b: "Thousands of sensors, motors and valves. Every signal has a short name, called a tag, like PMP-04 in the window above." },
  { t: "The safety system", b: "Kept apart from the rest. An emergency stop acts on its own and never waits for a screen. The screen reports what happened." },
  { t: "The history", b: "A historian saves every value and alarm, so people can look back at a shift, or find out what led to a stop." },
];

export function SectionSystem() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Heading eyebrow="02 · How it connects">Behind every window is a whole system</Heading>
        <p className={`${body} mt-6 max-w-3xl`}>
          Paper mills, power plants and ships are run by a control system, often called a DCS. It
          connects thousands of sensors, motors and valves to a control room, which can be far from
          the machine. The people there cannot see the machine itself. They see what the system shows
          them.
        </p>
        <p className={`${body} mt-5 max-w-3xl`}>
          To design a good window, I need to know what happens behind it. Here is one click on its way
          through the system.
        </p>
      </motion.div>
      <motion.div {...reveal} className="mt-10">
        <FollowClick />
        <p className={`${label} mt-4`}>The pump and the steps are made up and simplified. The way a command travels is real.</p>
      </motion.div>
      <motion.div {...reveal} className="mt-10 max-w-3xl border-l-2 pl-5 md:pl-6" style={{ borderColor: GREEN }}>
        <p className={`${inter} text-lg font-medium leading-snug tracking-tight text-[#0a0a0a] md:text-xl`}>Why it matters for the design</p>
        <p className={`${body} mt-2`}>
          Every step takes time, and every step can say no. So a window has to show when something is
          still happening, and explain why a button cannot be used, for example which interlock is
          stopping it. Both come back in the guidelines below.
        </p>
      </motion.div>
      <dl className="mt-10 grid grid-cols-1 gap-x-12 sm:grid-cols-2">
        {PARTS.map((x) => (
          <motion.div key={x.t} {...reveal} className="border-t border-black/10 py-5">
            <dt className={`${inter} text-base font-medium text-[#0a0a0a]`}>{x.t}</dt>
            <dd className={`${inter} mt-1.5 text-sm leading-relaxed text-[#0a0a0a]/70`}>{x.b}</dd>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}

/* --------------------------------------------------------------- 07 ships */

type Spot = "bridge" | "ecr" | "engine" | "power" | "hvac" | "prop" | "thruster" | "tanks";
/* In the drawing's own units (1000 × 400). x, y: the part. lx, ly: its number, kept off the
 * ship like the labels on a technical drawing. */
const SPOTS: { id: Spot; t: string; b: string; x: number; y: number; lx: number; ly: number }[] = [
  { id: "bridge", t: "Bridge", b: "Where the ship is steered and watched. At night the screens dim right down, so the crew can still see out into the dark.", x: 246, y: 82, lx: 330, ly: 30 },
  { id: "ecr", t: "Engine control room", b: "Where the engineers watch the engines, the power and the tanks. On many ships nobody stays here at night, and alarms go to the engineer on duty instead.", x: 132, y: 184, lx: 40, ly: 110 },
  { id: "engine", t: "Main engine", b: "Turns the propeller through a long shaft. Hundreds of temperatures, pressures and speeds to keep an eye on.", x: 235, y: 280, lx: 260, ly: 376 },
  { id: "power", t: "Generators", b: "Make all the electricity on board. There is no grid to fall back on, so a power management system shares the load between them, and starts another one before the power runs out.", x: 309, y: 192, lx: 420, ly: 72 },
  { id: "hvac", t: "Air and ventilation", b: "HVAC keeps the air right in the cabins, on the bridge and in the engine room. The engines need a lot of fresh air too, and the fans use a lot of power.", x: 120, y: 150, lx: 40, ly: 52 },
  { id: "prop", t: "Propeller and rudder", b: "Push and steer the ship. They are controlled from the bridge, and watched from the engine control room.", x: 112, y: 300, lx: 112, ly: 376 },
  { id: "thruster", t: "Bow thruster", b: "A propeller in a tunnel through the front of the ship. It pushes the ship sideways in port.", x: 905, y: 290, lx: 905, ly: 376 },
  { id: "tanks", t: "Tanks", b: "Fuel, fresh water and ballast water. Pumping ballast in and out keeps the ship level as cargo comes on and off.", x: 600, y: 311, lx: 600, ly: 376 },
];

/* A made-up cargo ship, drawn like a simple side view from a technical drawing. Not a real
 * vessel and not to scale. */
function ShipDrawing({ on }: { on: Spot }) {
  const zone = (id: Spot) => (on === id ? { fill: `${GREEN}26`, stroke: GREEN, strokeWidth: 2 } : { fill: "transparent", stroke: "transparent" });
  return (
    <svg viewBox="0 0 1000 400" className="block w-full" aria-hidden="true" fill="none" stroke={STEEL} strokeWidth="1.4" strokeLinejoin="round">
      <defs>
        <pattern id="ship-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" stroke="#e5e8ec" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1000" height="400" fill="url(#ship-grid)" stroke="none" />
      <g transform="translate(0 30)">
        {/* hull */}
        <path d="M48 140H850V122H972L950 214Q976 232 958 262Q940 290 880 290H172Q150 290 142 246L74 222Z" fill="#fff" />
        {/* tank top, bulkheads and tanks */}
        <path d="M160 272H930" />
        {[340, 470, 600, 730, 850].map((x) => <path key={x} d={`M${x} 140V290`} />)}
        {[400, 535, 665, 790].map((x) => <path key={x} d={`M${x} 272V290`} strokeDasharray="3 3" />)}
        {/* cargo holds and hatch covers */}
        {[340, 470, 600, 730].map((x) => <path key={x} d={`M${x + 16} 140V128H${x + 114}V140`} fill="#f2f4f6" />)}
        {/* engine room flats */}
        <path d="M128 178H178M276 178H340" />
        {/* main engine and shaft */}
        <path d="M186 196H284V272H186Z" fill="#eef1f4" />
        {[0, 1, 2, 3, 4, 5].map((n) => <path key={n} d={`M${191 + n * 15} 196V185h11v11`} />)}
        <path d="M186 258H118" strokeWidth="3" />
        {/* generators */}
        {[0, 1, 2].map((n) => <g key={n}><path d={`M${280 + n * 20} 178v-18h17v18`} fill="#eef1f4" /><circle cx={288.5 + n * 20} cy="169" r="4" /></g>)}
        {/* engine control room */}
        <path d="M128 146H174V176H128Z" fill="#f2f4f6" />
        <path d="M134 154h14v9h-14zM152 154h14v9h-14z" />
        {/* propeller and rudder */}
        <ellipse cx="112" cy="248" rx="5" ry="10" fill="#fff" />
        <ellipse cx="112" cy="268" rx="5" ry="10" fill="#fff" />
        <circle cx="112" cy="258" r="4" fill={STEEL} stroke="none" />
        <path d="M76 232L94 236L92 282L78 282Z" fill="#fff" />
        {/* bow thruster */}
        <circle cx="905" cy="252" r="10" fill="#fff" />
        <path d="M895 252h20M905 242v20" opacity=".6" />
        {/* deckhouse, bridge, mast and funnel */}
        <path d="M118 140V64H232V140" fill="#fff" />
        {[84, 103, 122].map((y) => <path key={y} d={`M118 ${y}H232`} />)}
        {[0, 1, 2, 3, 4].map((n) => [74, 93, 112, 131].map((y) => <path key={`${n}${y}`} d={`M${130 + n * 20} ${y - 4}h8`} />))}
        <path d="M100 64V42H250V64Z" fill="#f2f4f6" />
        {[0, 1, 2, 3, 4, 5, 6].map((n) => <path key={n} d={`M${108 + n * 20} 49h12v7h-12z`} />)}
        <path d="M175 42V18M163 24H187" />
        <path d="M244 140L250 76H278L284 140" fill="#fff" />
        <path d="M250 84H278" />
        <path d="M930 122V96M922 102h16" />
        {/* waterline, drawn over the hull as on a real drawing */}
        <path d="M12 222H988" strokeDasharray="8 6" stroke={BLUE} opacity=".45" />
        <text x="14" y="240" fill={BLUE} opacity=".75" stroke="none" fontSize="11" className={inter}>Waterline</text>
        {/* frame marks under the keel */}
        {Array.from({ length: 40 }, (_, n) => 150 + n * 20).map((x) => <path key={x} d={`M${x} 294v${x % 100 === 50 ? 8 : 4}`} opacity=".7" />)}
        {[150, 350, 550, 750].map((x, n) => <text key={x} x={x} y="316" textAnchor="middle" fill={STEEL} stroke="none" fontSize="10" className={inter}>{n * 40}</text>)}
        {/* the part that is picked */}
        <path d="M100 64V42H250V64Z" {...zone("bridge")} />
        <path d="M128 146H174V176H128Z" {...zone("ecr")} />
        <path d="M182 183H288V274H182Z" {...zone("engine")} />
        <path d="M276 156H340V180H276Z" {...zone("power")} />
        <path d="M118 140V64H232V140Z" {...zone("hvac")} />
        <path d="M72 230H124V284H72Z" {...zone("prop")} />
        <circle cx="905" cy="252" r="16" {...zone("thruster")} />
        <path d="M160 272H930V290H160Z" {...zone("tanks")} />
      </g>
      {/* leader lines from each number to its part */}
      {SPOTS.map((x) => (
        <g key={x.id} stroke={on === x.id ? GREEN : INK} opacity={on === x.id ? 1 : 0.55}>
          <path d={`M${x.lx} ${x.ly}L${x.x} ${x.y}`} strokeWidth="1" />
          <circle cx={x.x} cy={x.y} r="2.5" fill={on === x.id ? GREEN : INK} stroke="none" />
        </g>
      ))}
    </svg>
  );
}

function ShipExplorer() {
  const [on, setOn] = useState<Spot>("ecr");
  const reduced = useReducedMotionSafe();
  const scroller = useRef<HTMLDivElement>(null);
  const now = SPOTS.find((x) => x.id === on)!;
  /* On a phone the drawing is wider than the screen, so it scrolls to the part that is picked. */
  useEffect(() => {
    const el = scroller.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo({ left: (now.x / 1000) * el.scrollWidth - el.clientWidth / 2, behavior: reduced ? "auto" : "smooth" });
  }, [now, reduced]);
  return (
    <div className="rounded-3xl bg-[#e6e7e8] p-4 md:p-8">
      <Pills hint name="Parts of the ship" items={SPOTS} value={on} onChange={setOn} />
      <figure
        id="valmet-ship"
        role="img"
        aria-label={`A simple side view of a made-up cargo ship, with the ${now.t.toLowerCase()} picked out.`}
        className="mt-6 overflow-hidden rounded-2xl bg-white"
      >
        <div ref={scroller} className="overflow-x-auto p-2 [scrollbar-width:none] md:p-4">
          <div className="relative min-w-[720px]">
            <ShipDrawing on={on} />
            {SPOTS.map((x, n) => (
              <button
                key={x.id}
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                onClick={() => setOn(x.id)}
                className={`${inter} absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xs font-semibold text-white transition-colors`}
                style={{ left: `${x.lx / 10}%`, top: `${(x.ly / 400) * 100}%`, backgroundColor: on === x.id ? GREEN : INK }}
              >
                {n + 1}
              </button>
            ))}
          </div>
        </div>
      </figure>
      <div aria-live="polite" className="mt-6 max-w-2xl">
        <p className={`${inter} text-lg font-semibold text-[#0a0a0a]`}>
          <span className="mr-2 tabular-nums text-[#0a0a0a]/45">{SPOTS.indexOf(now) + 1}</span>
          {now.t}
        </p>
        <p className={`${inter} mt-1.5 min-h-[4.5rem] text-sm leading-relaxed text-[#0a0a0a]/75 md:min-h-[3.5rem] md:text-base`}>{now.b}</p>
      </div>
    </div>
  );
}

const AT_SEA = [
  { t: "A small crew", b: "A handful of people look after every system on board. A screen has to make sense to someone who is not an expert in that one part." },
  { t: "Day and night", b: "Screens on the bridge are used in bright sun and in the dark. Colours and brightness have to work in both." },
  { t: "No help nearby", b: "At sea, the crew has to fix things themselves. The screen has to lead them to the cause, not only say that something is wrong." },
  { t: "Rules from outside", b: "Before a ship goes to sea, its systems are checked against the rules of a classification society." },
];

export function SectionShips() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Heading eyebrow="07 · Ships">A ship is a whole plant at sea</Heading>
        <p className={`${body} mt-6 max-w-3xl`}>
          Right now I am designing for ships: power management, HVAC and other systems like them. That
          work is not released, so I cannot show it. But I can show what makes ships different, and
          what that means for the screens.
        </p>
        <p className={`${body} mt-5 max-w-3xl`}>
          A ship carries its own power plant, its own control room, and a small crew who look after all
          of it, far from any help.
        </p>
      </motion.div>
      <motion.div {...reveal} className="mt-10">
        <ShipExplorer />
        <p className={`${label} mt-4`}>A made-up cargo ship, simplified and not to scale. It does not show any real ship or any of my work.</p>
      </motion.div>
      <dl className="mt-10 grid grid-cols-1 gap-x-12 sm:grid-cols-2">
        {AT_SEA.map((x) => (
          <motion.div key={x.t} {...reveal} className="border-t border-black/10 py-5">
            <dt className={`${inter} text-base font-medium text-[#0a0a0a]`}>{x.t}</dt>
            <dd className={`${inter} mt-1.5 text-sm leading-relaxed text-[#0a0a0a]/70`}>{x.b}</dd>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
