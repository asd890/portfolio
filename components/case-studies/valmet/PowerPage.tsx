"use client";

import { useEffect, useRef } from "react";
import { BLUE, INK, inter, RED } from "./plates";
import { useReducedMotionSafe } from "../useReducedMotionSafe";

/* A ship's power page, redrawn in a general form: made-up names, made-up numbers, and
 * this site's own style. What is kept is the structure: generators on top, the balance
 * between them, the path of the power below, and the backup at the bottom. */

const STEEL = "#7b8ba0";
const LINE = "#aeb6c0";
const EDGE = "#dde0e4";
const GREY = "#59606a";
const W = 1240;
const H = 736;

export type Part = "all" | "generators" | "balance" | "path" | "backup";

/* x is where a phone should scroll to, as a share of the width. */
export const PARTS: { id: Part; t: string; q: string; b: string; x: number }[] = [
  { id: "all", t: "Whole page", q: "Is everything running well?", b: "Grey means yes. Read it from top to bottom, the same way the power moves.", x: 0 },
  { id: "generators", t: "Generators", q: "What is making power?", b: "Six cards that all look the same. If you can read one, you can read all of them.", x: 0 },
  { id: "balance", t: "Balance", q: "Is there enough?", b: "The totals sit in the middle, between the generators they come from.", x: 0.5 },
  { id: "path", t: "Path", q: "Where does it go?", b: "Follow the lines down, from each generator, through its switch, to everything that uses the power.", x: 0 },
  { id: "backup", t: "Backup", q: "What if it fails?", b: "The emergency generators have their own place at the bottom.", x: 0.12 },
];

const GENS = [16, 178, 340, 750, 912, 1074];
const GEN_W = 150;

function Text({ x, y, children, size = 11, bold = false, fill = GREY, anchor = "start" }: { x: number; y: number; children: React.ReactNode; size?: number; bold?: boolean; fill?: string; anchor?: "start" | "middle" | "end" }) {
  return <text x={x} y={y} fontSize={size} fontWeight={bold ? 600 : 400} fill={fill} textAnchor={anchor}>{children}</text>;
}

/* A value with its unit, lined up to the right. */
function Value({ x, y, t, v, u }: { x: number; y: number; t: string; v: string; u: string }) {
  return (
    <>
      <Text x={x} y={y}>{t}</Text>
      <Text x={x + 82} y={y} size={13} bold fill="#15171a" anchor="end">{v}</Text>
      <Text x={x + 87} y={y}>{u}</Text>
    </>
  );
}

function Triangle({ x, y, s = 20 }: { x: number; y: number; s?: number }) {
  return (
    <svg x={x} y={y} width={s} height={s} viewBox="0 0 16 16">
      <path d="M8 1.5 15 14H1z" fill={RED} stroke={RED} strokeLinejoin="round" />
      <path d="M8 6v4M8 12v.4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/* Closed: the line goes through. Open: the line is broken. */
function Switch({ x, y, open = false, flat = false }: { x: number; y: number; open?: boolean; flat?: boolean }) {
  return (
    <g>
      <rect x={x - 12} y={y - 12} width="24" height="24" rx="3" fill={open ? "#fff" : STEEL} stroke={open ? RED : INK} strokeWidth={open ? 2 : 1.5} />
      {open ? <path d={`M${x - 7} ${y}h14`} stroke={RED} strokeWidth="2.5" /> : <path d={flat ? `M${x - 9} ${y}h18` : `M${x} ${y - 9}v18`} stroke="#fff" strokeWidth="2.5" />}
    </g>
  );
}

function Dial({ x, y, r, load, stopped = false }: { x: number; y: number; r: number; load: number; stopped?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="none" stroke="#d9dde2" strokeWidth="6" />
      <circle cx={x} cy={y} r={r} fill="none" stroke={stopped ? RED : STEEL} strokeWidth="6" pathLength={100} strokeDasharray={`${stopped ? 100 : load} 100`} transform={`rotate(-90 ${x} ${y})`} style={{ transition: "stroke-dasharray .6s, stroke .3s" }} />
      <circle cx={x} cy={y} r={r - 8} fill={stopped ? "#fff" : STEEL} stroke={INK} strokeWidth="1.800" />
      <Text x={x} y={y + 5} size={14} bold fill={stopped ? INK : "#fff"} anchor="middle">G</Text>
    </g>
  );
}

function Generator({ i, x, stopped, load }: { i: number; x: number; stopped: boolean; load: number }) {
  const mid = x + GEN_W / 2;
  return (
    <g>
      <rect x={x} y="16" width={GEN_W} height="228" rx="9" fill="#fff" stroke={stopped ? RED : "none"} strokeWidth="2" />
      <Text x={mid} y={39} size={13} bold fill="#15171a" anchor="middle">Generator {i + 1}</Text>
      <Text x={mid} y={55} fill={stopped ? RED : GREY} bold={stopped} anchor="middle">{stopped ? "Stopped" : "Running"}</Text>
      <Dial x={mid} y={92} r={25} load={load} stopped={stopped} />
      {stopped && <Triangle x={mid - 44} y={96} s={22} />}
      <rect x={x + 14} y="130" width={GEN_W - 28} height="66" rx="6" fill="#f2f4f6" />
      <Value x={x + 22} y={149} t="Load" v={stopped ? "0" : String(load)} u="%" />
      <Value x={x + 22} y={168} t="Power" v={stopped ? "0.0" : (load / 10).toFixed(1)} u="MW" />
      <Value x={x + 22} y={187} t="Limit" v="100" u="%" />
      <Text x={x + 14} y={222}>Starts</Text>
      <rect x={x + 54} y="207" width={GEN_W - 68} height="23" rx="5" fill="#fff" stroke={EDGE} />
      <Text x={x + 54 + (GEN_W - 68) / 2} y={222.500} bold fill="#15171a" anchor="middle">{["1st", "3rd", "5th", "2nd", "4th", "6th"][i]}</Text>
    </g>
  );
}

function Balance({ fault }: { fault: boolean }) {
  const rows: [string, string, string, string][] = fault
    ? [["Can make", "20.0", "30.0", "MW"], ["In use", "14.4", "21.6", "MW"], ["To spare", "5.6", "8.4", "MW"], ["Load", "72", "72", "%"]]
    : [["Can make", "30.0", "30.0", "MW"], ["In use", "18.0", "18.0", "MW"], ["To spare", "12.0", "12.0", "MW"], ["Load", "60", "60", "%"]];
  return (
    <g>
      <rect x="502" y="16" width="236" height="228" rx="9" fill="#fff" />
      <Text x={518} y={39} size={13} bold fill="#15171a">Balance</Text>
      <Text x={637} y={39} anchor="end">Left</Text>
      <Text x={698} y={39} anchor="end">Right</Text>
      {rows.map(([t, l, r, u], i) => (
        <g key={t}>
          <rect x="590" y={50 + i * 29} width="53" height="23" rx="4" fill="#f2f4f6" />
          <rect x="651" y={50 + i * 29} width="53" height="23" rx="4" fill="#f2f4f6" />
          <Text x={518} y={66 + i * 29}>{t}</Text>
          <Text x={637} y={66 + i * 29} size={13} bold fill="#15171a" anchor="end">{l}</Text>
          <Text x={698} y={66 + i * 29} size={13} bold fill="#15171a" anchor="end">{r}</Text>
          <Text x={709} y={66 + i * 29}>{u}</Text>
        </g>
      ))}
      <path d="M518 174h204" stroke={EDGE} />
      {[["Ship is", "At sea"], ["Sharing the load", "Balanced"]].map(([t, v], i) => (
        <g key={t}>
          <Text x={518} y={195 + i * 27}>{t}</Text>
          <rect x="620" y={180 + i * 27} width="102" height="22" rx="5" fill="#fff" stroke={EDGE} />
          <Text x={671} y={195 + i * 27} bold fill="#15171a" anchor="middle">{v}</Text>
        </g>
      ))}
    </g>
  );
}

const Drawn = ({ d }: { d: string }) => <path d={d} fill="none" stroke={LINE} strokeWidth="3" />;

function Board({ x, w, y, t, v = "6 600 V" }: { x: number; w: number; y: number; t: string; v?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="28" rx="4" fill="#d9dde2" />
      <Text x={x + 12} y={y + 18} bold fill={INK}>{t}</Text>
      {w > 300 && <><Text x={x + w - 130} y={y + 18}>{v}</Text><Text x={x + w - 12} y={y + 18} anchor="end">60.0 Hz</Text></>}
    </g>
  );
}

/* Everything that uses the power. The numbers add up to what the generators make. */
type User = { x: number; t: string; v: string; big?: boolean };
const LEFT: User[] = [{ x: 56, t: "Thruster", v: "0.5" }, { x: 138, t: "Cooling", v: "2.0" }, { x: 220, t: "Propulsion", v: "9.0", big: true }, { x: 302, t: "Cabins", v: "2.5" }, { x: 384, t: "Pumps", v: "0.6" }];
const MIDDLE: User[] = [{ x: 580, t: "Kitchens", v: "2.0" }, { x: 660, t: "Cargo", v: "4.0" }];
const RIGHT: User[] = LEFT.map((u) => ({ ...u, x: W - u.x }));
const BUS = 312;

function Uses({ u }: { u: User }) {
  const r = u.big ? 24 : 17;
  return (
    <g>
      <Drawn d={`M${u.x} ${BUS + 28}v${u.big ? 72 : 78}`} />
      <Switch x={u.x} y={BUS + 56} />
      <circle cx={u.x} cy={BUS + 78 + 17} r={r} fill="#fff" stroke={INK} strokeWidth="1.800" />
      <g transform={`translate(${u.x} ${BUS + 95}) scale(${u.big ? 1 : 0.7})`} fill={STEEL}>
        {u.big ? [0, 90, 180, 270].map((a) => <path key={a} d="M0 0C-9 -5 -8 -17 0 -18 5 -13 4 -5 0 0Z" transform={`rotate(${a})`} />) : <path d="M-4 -14 8 -14 2 -3 9 -3 -5 15 -1 1 -8 1Z" />}
      </g>
      <Text x={u.x} y={BUS + 137} anchor="middle">{u.t}</Text>
      <Text x={u.x} y={BUS + 153} bold size={12} fill="#15171a" anchor="middle">{u.v} MW</Text>
    </g>
  );
}

/* One side of the backup: a small board, and its own generator. */
function Backup({ x, side }: { x: number; side: string }) {
  return (
    <g>
      <rect x={x} y="528" width="262" height="112" rx="9" fill="#fff" />
      <Dial x={x + 44} y={588} r={25} load={0} />
      <Text x={x + 88} y={552} size={13} bold fill="#15171a">Emergency generator</Text>
      <Text x={x + 88} y={568}>Ready to start</Text>
      <rect x={x + 88} y="580" width="158" height="46" rx="6" fill="#f2f4f6" />
      <Text x={x + 98} y={598}>Starts</Text><Text x={x + 236} y={598} bold fill="#15171a" anchor="end">By itself</Text>
      <Text x={x + 98} y={616}>Power</Text><Text x={x + 236} y={616} bold fill="#15171a" anchor="end">0.0 MW</Text>
      <Drawn d={`M${x + 131} 640v52`} />
      <Switch x={x + 131} y={664} open={false} />
      <Board x={x - 60} w={382} y={692} t={`Emergency board, ${side}`} v="440 V" />
    </g>
  );
}

export default function PowerPage({ part, fault }: { part: Part; fault: boolean }) {
  const scroller = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const load = fault ? 72 : 60;

  /* On a phone the page is wider than the screen, so bring the chosen part into view. */
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const at = PARTS.find((p) => p.id === part)!.x;
    const room = el.scrollWidth - el.clientWidth;
    if (room > 0) el.scrollTo({ left: at * room, behavior: reduced ? "auto" : "smooth" });
  }, [part, reduced]);

  const group = (id: Part) => ({
    "data-part": id,
    style: { opacity: part === "all" || part === id ? 1 : 0.16, transition: "opacity .35s" },
  });
  return (
    <div
      ref={scroller}
      tabIndex={0}
      role="group"
      aria-label="The redrawn power page. It scrolls sideways on small screens."
      className="overflow-x-auto rounded-2xl bg-[#eceef0] focus-visible:outline focus-visible:outline-2"
      style={{ outlineColor: BLUE }}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className={`${inter} block w-full min-w-[900px]`}
        role="img"
        aria-label={`Six generators in a row with the power balance between them. Below them, three main boards feed propulsion, cooling, cabins and more. Two emergency generators sit at the bottom. ${fault ? "Generator 2 has stopped and is marked in red." : "Everything is running normally."}`}
      >
        <g {...group("path")}>
          {GENS.map((x, i) => {
            const mid = x + GEN_W / 2;
            return <g key={x}><Drawn d={`M${mid} 244v68`} /><Switch x={mid} y={278} open={fault && i === 1} /></g>;
          })}
          <Drawn d={`M490 ${BUS + 14}h40M710 ${BUS + 14}h40`} />
          <Board x={16} w={474} y={BUS} t="Main board, left" />
          <Board x={530} w={180} y={BUS} t="Main board, middle" />
          <Board x={750} w={474} y={BUS} t="Main board, right" />
          <Switch x={510} y={BUS + 14} flat /><Switch x={730} y={BUS + 14} flat />
          {[...LEFT, ...MIDDLE, ...RIGHT].map((u) => <Uses key={u.x} u={u} />)}
          {/* down to the emergency boards */}
          <Drawn d={`M458 ${BUS + 28}V692M${W - 458} ${BUS + 28}V692`} />
          <Switch x={458} y={BUS + 56} /><Switch x={W - 458} y={BUS + 56} />
          <Text x={448} y={498} anchor="end">To the emergency board, 0.4 MW</Text>
          <Text x={W - 448} y={498}>To the emergency board, 0.4 MW</Text>
        </g>
        <g {...group("backup")}>
          <Drawn d={`M${496} 706H${W - 496}`} />
          <Switch x={W / 2} y={706} flat />
          <Backup x={174} side="left" />
          <Backup x={W - 174 - 262} side="right" />
        </g>
        <g {...group("balance")}><Balance fault={fault} /></g>
        <g {...group("generators")}>
          {GENS.map((x, i) => <Generator key={x} i={i} x={x} stopped={fault && i === 1} load={load} />)}
        </g>
      </svg>
    </div>
  );
}
