"use client";

import { createContext, useContext } from "react";

/* The windows in the Valmet case study. The machines are made up and the style is this
 * site's own, on purpose.
 *
 * Grey is the normal state. Yellow, red and blue only appear when they mean something. */

export const INK = "#23272d";
export const BLUE = "#3d4beb";
export const RED = "#c81e3a";
export const YELLOW = "#f6c945";
const STEEL = "#7b8ba0";
const OFF = "#eceef0";
const LINE = "#dde0e4";
const muted = "text-[#59606a]";

export const inter = "font-[family-name:var(--font-inter)]";
export const PLATE_W = 340;
export const PLATE_H = 452;

/* ------------------------------------------------------------------ zones */

/* Every window is made of the same areas. The guidelines light one up at a time. */
export type ZoneId = "header" | "mode" | "alarm" | "part" | "details" | "more" | "main" | "chart";
export const Lit = createContext<ZoneId | ZoneId[] | null>(null);

function Z({ id, className = "", children }: { id: ZoneId; className?: string; children: React.ReactNode }) {
  const lit = useContext(Lit);
  const on = Array.isArray(lit) ? lit.includes(id) : lit === id;
  return (
    <div
      className={`${className} transition-opacity duration-300`}
      style={lit ? { opacity: on ? 1 : 0.2, outline: on ? `2px solid ${BLUE}` : undefined, outlineOffset: 3, borderRadius: 6 } : undefined}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ icons */

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;
export type IconId =
  | "arm" | "fan" | "belt" | "pump" | "level" | "stop"
  | "ack" | "close" | "next" | "up" | "down" | "pin" | "open"
  | "hand" | "gauge" | "trend" | "bell" | "limits" | "service" | "note" | "links";
const ICON: Record<IconId, React.ReactNode> = {
  arm: <path {...stroke} d="M6 20h9M10.5 20v-5L6.5 10l6-4.5M12.5 5.5c2.5-1.2 5 .2 5 2.8M12.5 5.5c0 2.8 1.6 4 4 4" />,
  fan: <path {...stroke} d="M12 12c-1-4 0-7 3-7s3 4-3 7Zm0 0c4-1 7 0 7 3s-4 3-7-3Zm0 0c1 4 0 7-3 7s-3-4 3-7Zm0 0c-4 1-7 0-7-3s4-3 7 3Z" />,
  belt: <><circle {...stroke} cx="6.5" cy="13" r="3.5" /><circle {...stroke} cx="17.5" cy="13" r="3.5" /><path {...stroke} d="M6.5 9.5h11M6.5 16.5h11" /></>,
  pump: <><circle {...stroke} cx="11" cy="13" r="6" /><path {...stroke} d="M11 7h9v3h-3.8M8.5 10.5 14 13l-5.5 2.5z" /></>,
  level: <path {...stroke} d="M6 4v16h12V4M6 12c2-1.6 4-1.6 6 0s4 1.6 6 0M9 16h6" />,
  stop: <path d="M6 11c0-3.4 2.4-5 6-5s6 1.6 6 5zM4.8 13h14.4v4.5H4.8z" fill="currentColor" />,
  ack: <path {...stroke} d="M12 4 21 19.5H3zM9 14.2l2.2 2.2 4-4.2" />,
  close: <path {...stroke} d="m6 6 12 12M18 6 6 18" />,
  next: <path {...stroke} d="m9 5 7 7-7 7" />,
  up: <path {...stroke} d="m6 15 6-6 6 6" />,
  down: <path {...stroke} d="m6 9 6 6 6-6" />,
  pin: <><path {...stroke} d="M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11Z" /><circle {...stroke} cx="12" cy="10" r="2.2" /></>,
  open: <path {...stroke} d="M10 5H5v14h14v-5M13.5 5H19v5.5M19 5l-8 8" />,
  hand: <path {...stroke} d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" />,
  gauge: <path {...stroke} d="M4 17a8.5 8.5 0 1 1 16 0M12 15l4-5M7 17h10" />,
  trend: <path {...stroke} d="M4 4v16h16M7 15l3.5-5 3.5 3 5-7" />,
  bell: <path {...stroke} d="M12 4 21 19.5H3zM12 10v4M12 16.7v.1" />,
  limits: <path {...stroke} d="M5 4h14M5 20h14M12 8v8M9.5 10 12 7.5l2.5 2.5M9.5 14l2.5 2.5 2.5-2.5" />,
  service: <path {...stroke} d="M14.5 6.5a4 4 0 0 1 5-2l-2.6 2.6 2 2L21.5 6.5a4 4 0 0 1-5.6 4.8L8 19.2a2.2 2.2 0 0 1-3.1-3.1l7.9-7.9a4 4 0 0 1 1.7-1.7Z" />,
  note: <path {...stroke} d="M5 4h14v11l-5 5H5zM14 20v-5h5M8.5 9h7M8.5 12.5h4" />,
  links: <path {...stroke} d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.300l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.700l1-1" />,
};
export function Icon({ id, size = 16, className = "" }: { id: IconId; size?: number; className?: string }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={`shrink-0 ${className}`}>{ICON[id]}</svg>;
}

export type Grade = "alarm" | "warning" | "info";
export function Mark({ grade = "alarm", size = 15 }: { grade?: Grade; size?: number }) {
  if (grade === "info")
    return (
      <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true" className="shrink-0">
        <circle cx="8" cy="8" r="7" fill="#fff" stroke={INK} strokeWidth="1.4" />
        <path d="M8 7.2v4M8 4.600v.2" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  const c = grade === "alarm" ? RED : YELLOW;
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true" className="shrink-0">
      <path d="M8 1.5 15 14H1z" fill={c} stroke={c} strokeLinejoin="round" />
      <path d="M8 6v4M8 12v.4" stroke={grade === "alarm" ? "#fff" : INK} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------ small parts */

/* Looks like a button, but it is part of a picture, so it is not one. */
export function Fake({ children, off = false, on = false, icon }: { children: React.ReactNode; off?: boolean; on?: boolean; icon?: IconId }) {
  return (
    <span
      className="flex h-8 min-w-0 flex-1 items-center justify-center gap-1 rounded-md text-xs font-medium transition-colors duration-300"
      style={on ? { backgroundColor: "#fff", color: BLUE, boxShadow: `inset 0 0 0 1.5px ${BLUE}` } : off ? { backgroundColor: OFF, color: "#8b919a" } : { backgroundColor: INK, color: "#fff" }}
    >
      {icon && <Icon id={icon} size={14} />}
      {children}
    </span>
  );
}

export type Mode = "auto" | "manual" | "service";
const MODE_NAME: Record<Mode, string> = { auto: "Auto", manual: "Manual", service: "Service" };

export function Modes({ mode, items = ["auto", "manual", "service"], onMode }: { mode: Mode; items?: Mode[]; onMode?: (m: Mode) => void }) {
  const look = (m: Mode) => ({
    className: "flex h-[30px] flex-1 items-center justify-center rounded-[5px] text-xs font-medium transition-colors duration-300",
    style: m === mode ? { backgroundColor: m === "auto" ? INK : YELLOW, color: m === "auto" ? "#fff" : "#15171a" } : { color: "#59606a" },
  });
  return (
    <div className="flex gap-0.5 rounded-md p-0.5" style={{ backgroundColor: OFF }} {...(onMode ? { role: "group", "aria-label": "Mode" } : {})}>
      {items.map((m) =>
        onMode ? (
          <button key={m} type="button" aria-pressed={m === mode} onClick={() => onMode(m)} {...look(m)}>{MODE_NAME[m]}</button>
        ) : (
          <span key={m} {...look(m)}>{MODE_NAME[m]}</span>
        ),
      )}
    </div>
  );
}

export function AlarmLine({ grade, children }: { grade?: Grade; children?: React.ReactNode }) {
  if (!grade) return <div className="flex h-7 items-center px-1 text-xs text-[#767d87]">No active alarms</div>;
  const c = grade === "alarm" ? RED : grade === "warning" ? "#a87b00" : "#59606a";
  return (
    <div className="flex h-7 items-center gap-2 rounded-md px-2 text-xs" style={{ boxShadow: `inset 0 0 0 1.5px ${c}`, backgroundColor: grade === "alarm" ? "#fdf0f2" : grade === "warning" ? "#fff9e6" : "#fff" }}>
      <Mark grade={grade} size={14} />
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <Icon id="open" size={13} className="text-[#3d4beb]" />
    </div>
  );
}

const Title = ({ children, link = false }: { children: React.ReactNode; link?: boolean }) => (
  <p className="flex items-center justify-between text-xs font-semibold leading-5">
    {children}
    {link && <Icon id="open" size={13} className="text-[#3d4beb]" />}
  </p>
);
const Rule = ({ tight = false }: { tight?: boolean }) => <div className={`${tight ? "my-2" : "my-2.5"} h-px`} style={{ backgroundColor: LINE }} />;

function Num({ t, v, u, mark }: { t?: string; v: string; u?: string; mark?: Grade }) {
  return (
    <p className={`flex items-baseline gap-1.5 text-[11px] leading-[19px] ${muted}`}>
      {t && <span className="w-10 shrink-0">{t}</span>}
      <span className="text-sm font-semibold tabular-nums text-[#15171a]">{v}</span>
      {u}
      {mark && <span className="self-center"><Mark grade={mark} size={13} /></span>}
    </p>
  );
}

export function Step({ t, v, off = false, chips }: { t?: string; v: string; off?: boolean; chips?: [string, string] }) {
  const key = "flex h-[26px] w-6 shrink-0 items-center justify-center";
  const keyLook = off ? { backgroundColor: OFF, color: "#8b919a" } : { backgroundColor: INK, color: "#fff" };
  return (
    <div className="min-w-0 flex-1">
      {t && <p className="text-[11px] font-medium leading-[18px]">{t}</p>}
      <div className="flex items-center gap-2">
        <span className="flex min-w-0 flex-1 overflow-hidden rounded-md bg-white" style={{ boxShadow: `inset 0 0 0 1px ${LINE}` }}>
          <span className={key} style={keyLook}><Icon id="down" size={13} /></span>
          <span className="flex min-w-0 flex-1 items-center justify-center text-xs tabular-nums">{v}</span>
          <span className={key} style={keyLook}><Icon id="up" size={13} /></span>
        </span>
        {chips && (
          <span className="flex gap-0.5">
            {chips.map((c, i) => (
              <span key={c} className="flex h-[22px] w-[22px] items-center justify-center rounded bg-white text-[11px] font-semibold" style={{ boxShadow: `inset 0 0 0 1px ${i ? LINE : INK}`, color: i ? "#8b919a" : "#15171a" }}>{c}</span>
            ))}
          </span>
        )}
      </div>
    </div>
  );
}

function Lamps({ on }: { on: [boolean, boolean, boolean, boolean] }) {
  return (
    <div className={`mt-1.5 flex justify-between text-[11px] ${muted}`}>
      {["L down", "R down", "L up", "R up"].map((t, i) => (
        <span key={t} className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full" style={{ backgroundColor: on[i] ? STEEL : "#fff", boxShadow: `inset 0 0 0 1.3px ${INK}` }} />
          {t}
        </span>
      ))}
    </div>
  );
}

/* The part itself: a symbol, how far along it is, the target, and who is in control. */
function Dial({ icon, state, level, target, mode, mark, values, size = 78 }: { icon: IconId; state: string; level: number; target?: number; mode?: Mode; mark?: Grade; values: [string, string, string][]; size?: number }) {
  const ring = mode === "service" ? YELLOW : mark === "alarm" ? RED : STEEL;
  return (
    <div className="flex h-full flex-col items-center justify-center rounded-lg px-2 py-2" style={{ backgroundColor: "#f2f4f6" }}>
      <p className={`text-[11px] leading-4 ${muted}`}>{state}</p>
      <div className="relative mt-1">
        <svg viewBox="0 0 96 96" width={size} height={size} aria-hidden="true">
          <circle cx="48" cy="48" r="41" fill="none" stroke={mode === "service" ? INK : "#d9dde2"} strokeWidth="9" />
          {mode === "service" ? (
            <circle cx="48" cy="48" r="41" fill="none" stroke={ring} strokeWidth="9" strokeDasharray="10.7 10.76" />
          ) : (
            <circle cx="48" cy="48" r="41" fill="none" stroke={ring} strokeWidth="9" pathLength={100} strokeDasharray={`${level} 100`} transform="rotate(-90 48 48)" />
          )}
          {target !== undefined && mode !== "service" && <path d="M48 0v15" stroke={INK} strokeWidth="2.5" transform={`rotate(${target * 3.6} 48 48)`} />}
          <circle cx="48" cy="48" r="31" fill="#fff" stroke={INK} strokeWidth="2.5" />
          <svg x="24" y="24" width="48" height="48" viewBox="0 0 24 24" color={INK}>{ICON[icon]}</svg>
        </svg>
        {mode && (
          <span className="absolute -right-4 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded text-[11px] font-semibold" style={{ backgroundColor: mode === "auto" ? "#fff" : YELLOW, boxShadow: "inset 0 0 0 1px rgba(0,0,0,.14)" }}>
            {MODE_NAME[mode][0]}
          </span>
        )}
        {mark && <span className="absolute -left-1 bottom-0 rounded-full bg-[#f2f4f6]"><Mark grade={mark} size={20} /></span>}
      </div>
      <div className="mt-2 w-full max-w-[150px] rounded-md bg-white px-2 py-0.5" style={{ boxShadow: `inset 0 0 0 1px ${LINE}` }}>
        {values.map(([t, v, u]) => (
          <p key={t} className={`flex items-baseline gap-1 text-[11px] leading-[19px] ${muted}`}>
            <span className="flex-1">{t}</span>
            <span className="text-[13px] font-semibold tabular-nums text-[#15171a]">{v}</span>
            <span className="w-6">{u}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- frames */

export function Plate({ name, tag, corner, children, height = PLATE_H }: { name: string; tag: string; corner?: React.ReactNode; children: React.ReactNode; height?: number | "auto" }) {
  return (
    <div className={`${inter} flex w-full max-w-[340px] flex-col overflow-hidden rounded-xl bg-white text-[#15171a]`} style={{ height }}>
      <Z id="header" className="shrink-0">
        <div className="flex h-[50px] items-center justify-between pl-3.5 pr-1.5" style={{ backgroundColor: "#e9ebee" }}>
          <div className="leading-tight">
            <p className="text-[13px] font-semibold">{name}</p>
            <p className={`text-[11px] ${muted}`}>{tag}</p>
          </div>
          <div className={`flex items-center gap-1.5 ${muted}`}>
            <Icon id="ack" size={17} />
            <span className="h-5 w-px bg-black/15" />
            <Icon id="close" size={16} />
            <span className="h-5 w-px bg-black/15" />
            {corner ?? <Icon id="next" size={16} className="mr-1.5" />}
          </div>
        </div>
      </Z>
      <div className="flex min-h-0 flex-1 flex-col gap-2 p-3">{children}</div>
    </div>
  );
}

const Status = ({ t, v }: { t: string; v: string }) => (
  <p className="mb-1 text-xs leading-5"><span className="font-semibold">{t}:</span> <span className={muted}>{v}</span></p>
);

/* -------------------------------------------------------------- the plates */

export function ArmPlate({ mode = "auto", alarm = false, corner, onMode }: { mode?: Mode; alarm?: boolean; corner?: React.ReactNode; onMode?: (m: Mode) => void }) {
  const service = mode === "service";
  return (
    <Plate name="Lifting arm" tag="ARM-01" corner={corner}>
      <Z id="mode"><Modes mode={mode} onMode={onMode} /></Z>
      <Z id="alarm"><AlarmLine grade={alarm ? "alarm" : undefined}>Left side is too high</AlarmLine></Z>
      <div className="grid min-h-0 flex-1 grid-cols-[148px_1fr] gap-3.5">
        <Z id="part">
          <Dial icon="arm" state={service ? "Stopped" : "Holding"} level={62} target={64} mode={mode} mark={alarm ? "alarm" : undefined} values={[["Now", alarm ? "652" : "620", "mm"], ["Target", "640", "mm"], ["Load", "1.2", "t"]]} />
        </Z>
        <Z id="details" className="flex flex-col justify-between">
          <div>
            <Title>Drive</Title>
            <p className={`flex items-center gap-1.5 text-xs leading-[18px] ${muted}`}>{service ? "Off" : "On"} {service && <Mark grade="info" size={14} />}</p>
          </div>
          <div>
            <Title link>Height</Title>
            <Num t="Left" v={alarm ? "684" : "620"} u="mm" mark={alarm ? "alarm" : undefined} />
            <Num t="Right" v="620" u="mm" />
          </div>
          <div>
            <Title link>Balance assist</Title>
            <p className={`flex items-center gap-1.5 text-xs leading-[18px] ${muted}`}>{alarm ? "Off" : "On"} {alarm && <Mark grade="info" size={14} />}</p>
            <p className={`text-xs leading-[18px] ${muted}`}>{alarm ? "Not engaged" : "Engaged"}</p>
          </div>
        </Z>
      </div>
      <Z id="main">
        <Status t="Lifting arm" v={service ? "Stopped for service" : "Holding"} />
        <div className="flex gap-2"><Fake off={service} icon="up">Raise</Fake><Fake off={service} icon="down">Lower</Fake></div>
        <Rule tight />
        <div className="flex gap-2"><Fake off={service}>Release</Fake><Fake>Brake</Fake></div>
      </Z>
    </Plate>
  );
}

export function LevelPlate() {
  return (
    <Plate name="Water level" tag="LVL-07">
      <Z id="alarm"><AlarmLine /></Z>
      <Z id="part" className="min-h-0 flex-1">
        <Dial icon="level" state="Normal" level={58} target={90} size={120} values={[["Now", "58", "%"], ["High", "90", "%"], ["Low", "20", "%"]]} />
      </Z>
    </Plate>
  );
}

export function FanPlate() {
  return (
    <Plate name="Cooling fan" tag="FAN-12">
      <Z id="mode"><Modes mode="manual" items={["auto", "manual"]} /></Z>
      <Z id="alarm"><AlarmLine /></Z>
      <Z id="part" className="min-h-0 flex-1">
        <Dial icon="fan" state="Running" level={72} target={75} mode="manual" size={104} values={[["Speed", "1 430", "rpm"], ["Target", "1 500", "rpm"], ["Power", "5.5", "kW"]]} />
      </Z>
      <Z id="main">
        <Status t="Cooling fan" v="Running" />
        <div className="flex gap-2"><Fake>Stop</Fake><Fake off>Start</Fake></div>
      </Z>
    </Plate>
  );
}

export function BeltPlate() {
  return (
    <Plate name="Belt tension" tag="BLT-03">
      <Z id="mode"><Modes mode="manual" /></Z>
      <Z id="alarm"><AlarmLine grade="warning">Tension is below the target</AlarmLine></Z>
      <div className="grid min-h-0 flex-1 grid-cols-[148px_1fr] gap-3.5">
        <Z id="part"><Dial icon="belt" state="Tightening" level={44} target={60} mode="manual" mark="warning" values={[["Now", "4.4", "kN"], ["Target", "6.0", "kN"]]} /></Z>
        <Z id="details" className="flex flex-col justify-between py-1">
          <Step t="Manual target" v="6.0 kN" />
          <div><Title>Running target</Title><Num v="7.5" u="kN" /></div>
          <div><Title>Resting target</Title><Num v="2.0" u="kN" /></div>
          <div><Title link>Motor</Title><p className={`text-xs ${muted}`}>On</p></div>
        </Z>
      </div>
      <Z id="main">
        <Status t="Belt" v="Tightening" />
        <div className="flex gap-2"><Fake>Loosen</Fake><Fake off>Tighten</Fake></div>
      </Z>
    </Plate>
  );
}

export function PumpPlate() {
  return (
    <Plate name="Water pump" tag="PMP-04">
      <Z id="mode"><Modes mode="auto" /></Z>
      <Z id="alarm"><AlarmLine grade="warning">Filter is nearly full</AlarmLine></Z>
      <div className="grid min-h-0 flex-1 grid-cols-[148px_1fr] gap-3.5">
        <Z id="part"><Dial icon="pump" state="Running" level={81} target={80} mode="auto" size={68} values={[["Now", "3.2", "bar"], ["Target", "3.2", "bar"]]} /></Z>
        <Z id="details" className="flex flex-col justify-center">
          {[["Inlet", "Open"], ["Outlet", "Open"], ["Bypass", "Closed"], ["Drain", "Closed"], ["Filter", "91 %"]].map(([t, v]) => (
            <p key={t} className="flex items-center gap-1.5 text-xs leading-[26px]">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: v === "Open" ? STEEL : "#fff", boxShadow: `inset 0 0 0 1.3px ${INK}` }} />
              <span className="font-medium">{t}</span>
              <span className={`flex-1 ${muted}`}>{v}</span>
              {t === "Filter" ? <Mark grade="warning" size={13} /> : <Icon id="open" size={12} className="text-[#3d4beb]" />}
            </p>
          ))}
        </Z>
      </div>
      <Z id="more">
        <p className="mb-1 text-xs font-semibold leading-5">Speed</p>
        <div className="flex gap-1.5"><Fake>Low</Fake><Fake on>Normal</Fake><Fake>High</Fake></div>
      </Z>
      <Z id="main">
        <Status t="Water pump" v="Running" />
        <div className="flex gap-2"><Fake>Stop</Fake><Fake off>Start</Fake></div>
      </Z>
    </Plate>
  );
}

const HEAT = [40, 41, 43, 47, 52, 55, 57, 60, 64, 66, 65, 67, 70, 69, 71, 72, 70, 72];
export function HeatPlate() {
  const x = (i: number) => 4 + i * 14.4;
  const y = (v: number) => 208 - v * 2;
  const line = HEAT.map((v, i) => `${i ? "L" : "M"}${x(i)} ${y(v)}`).join("");
  return (
    <Plate name="Oil temperature" tag="TMP-21">
      <Z id="alarm"><AlarmLine /></Z>
      <Z id="chart" className="min-h-0 flex-1">
        <Title>Last 30 minutes</Title>
        <svg viewBox="0 0 314 232" className="mt-1 w-full" aria-hidden="true" fontSize="11" fill="#59606a">
          <rect x="4" y="8" width="246" height="200" fill="#f2f4f6" />
          {[0, 25, 50, 75, 100].map((v) => <g key={v}><path d={`M4 ${y(v)}h246`} stroke="#d9dde2" /><text x="256" y={y(v) + 4}>{v}</text></g>)}
          <path d={`${line}L${x(HEAT.length - 1)} 208L4 208Z`} fill={STEEL} opacity=".28" />
          <path d={line} fill="none" stroke={STEEL} strokeWidth="2.5" strokeLinejoin="round" />
          <path d={`M4 ${y(75)}h246`} stroke={INK} strokeWidth="1.5" strokeDasharray="5 4" />
          <rect x="284" y="8" width="24" height="200" fill="#e4e7ea" /><rect x="284" y={y(72)} width="24" height={144} fill={STEEL} />
          <path d={`M280 ${y(75)}h32`} stroke={INK} strokeWidth="2.5" />
          <text x="4" y="226">10:00</text><text x="112" y="226">10:15</text><text x="222" y="226">10:30</text><text x="288" y="226">°C</text>
        </svg>
        <div className="mt-1 flex gap-6"><Num t="Now" v="72" u="°C" /><Num t="Target" v="75" u="°C" /></div>
      </Z>
      <Z id="main">
        <Status t="Heating" v="On" />
        <div className="flex gap-2"><Fake>Turn off</Fake><Fake off>Turn on</Fake></div>
      </Z>
    </Plate>
  );
}

/* ---------------------------------------------------------------- the tabs */

export type TabId = "hand" | "pressure" | "trend" | "alarms" | "limits" | "service" | "notes" | "links";
export const TABS: { id: TabId; t: string; icon: IconId }[] = [
  { id: "hand", t: "Move by hand", icon: "hand" },
  { id: "pressure", t: "Pressure", icon: "gauge" },
  { id: "trend", t: "Trend", icon: "trend" },
  { id: "alarms", t: "Alarm history", icon: "bell" },
  { id: "limits", t: "Limits", icon: "limits" },
  { id: "service", t: "Service", icon: "service" },
  { id: "notes", t: "Notes", icon: "note" },
  { id: "links", t: "Related", icon: "links" },
];

const Pair = ({ children }: { children: React.ReactNode }) => <div className="grid grid-cols-2 gap-4">{children}</div>;
const both = ["Left", "Right"];

function Trend({ alarm }: { alarm: boolean }) {
  const a = [30, 30, 31, 38, 48, 57, 62, 63, 62, 62, ...(alarm ? [63, 66, 68.4] : [61, 62, 62])];
  const b = [30, 30, 30, 34, 43, 52, 58, 62, 63, 62, 62, 62, 62];
  const path = (d: number[]) => d.map((v, i) => `${i ? "L" : "M"}${4 + i * 22} ${206 - v * 2}`).join("");
  return (
    <>
      <svg viewBox="0 0 314 226" className="w-full" aria-hidden="true" fontSize="11" fill="#59606a">
        <rect x="4" y="6" width="264" height="200" fill="#fff" />
        {[0, 25, 50, 75, 100].map((v) => <g key={v}><path d={`M4 ${206 - v * 2}h264`} stroke={LINE} /><text x="276" y={210 - v * 2}>{v * 10}</text></g>)}
        <path d="M4 78h264" stroke={INK} strokeWidth="1.5" strokeDasharray="5 4" />
        <path d={path(a)} fill="none" stroke={BLUE} strokeWidth="2.2" /><path d={path(b)} fill="none" stroke={STEEL} strokeWidth="2.2" />
        <text x="4" y="222">10:20</text><text x="122" y="222">10:25</text><text x="238" y="222">10:30</text>
      </svg>
      <Rule />
      {[[BLUE, "Height left", alarm ? "684" : "620", "mm"], [STEEL, "Height right", "620", "mm"], [INK, "Target", "640", "mm"]].map(([c, t, v, u]) => (
        <p key={t} className={`flex items-center gap-2 text-xs leading-6 ${muted}`}><span className="h-0.5 w-4" style={{ backgroundColor: c }} /><span className="flex-1">{t}</span><b className="font-semibold tabular-nums text-[#15171a]">{v}</b>{u}</p>
      ))}
    </>
  );
}

export function TabBody({ id, mode = "auto", alarm = false }: { id: TabId; mode?: Mode; alarm?: boolean }) {
  /* Moving by hand is locked while the machine runs itself. */
  const locked = mode === "auto";
  switch (id) {
    case "hand":
      return (
        <>
          <Title>Move the arm</Title>
          <div className="flex gap-2"><Fake off={locked}>Left</Fake><Fake off={locked}>Both</Fake><Fake off={locked}>Right</Fake></div>
          <Rule />
          <Title>Move the grip</Title>
          <div className="flex gap-2"><Fake off={locked}>Left</Fake><Fake off={locked}>Both</Fake><Fake off={locked}>Right</Fake></div>
          <Rule />
          <Title>Locking pins</Title>
          <div className="flex gap-2"><Fake off={locked} icon="down">Down</Fake><Fake off={locked} icon="up">Up</Fake></div>
          <Lamps on={[true, true, false, false]} />
          <Rule />
          <Title>Support legs</Title>
          <div className="flex gap-2"><Fake off={locked} icon="down">Down</Fake><Fake off={locked} icon="up">Up</Fake></div>
          <Lamps on={[false, false, true, true]} />
        </>
      );
    case "pressure":
      return (
        <>
          <Title link>Height target, left</Title><Step v="640 mm" chips={["A", "M"]} />
          <div className="h-2" />
          <Title link>Height target, right</Title><Step v="640 mm" chips={["A", "M"]} />
          <Rule />
          <Pair>{both.map((s) => <div key={s}><Title>Lift, {s.toLowerCase()}</Title><Num t="Now" v={s === "Left" ? "41.8" : "42.1"} u="bar" /><Num t="Target" v="42.0" u="bar" /></div>)}</Pair>
          <Rule />
          <Pair>{both.map((s) => <div key={s}><Title>Return, {s.toLowerCase()}</Title><Num t="Now" v={s === "Left" ? "6.1" : "6.0"} u="bar" /><Num t="Target" v="6.0" u="bar" /></div>)}</Pair>
          <Rule />
          <Pair>{both.map((s) => <div key={s}><Title>Oil flow, {s.toLowerCase()}</Title><Num t="Now" v="18" u="%" /></div>)}</Pair>
        </>
      );
    case "trend":
      return <Trend alarm={alarm} />;
    case "alarms":
      return (
        <>
          {([["alarm", "10:28", "Left side is too high", "Active"], ["warning", "10:21", "Oil pressure is low", "Over"], ["info", "09:54", "Mode changed to Auto", "Seen"], ["warning", "09:40", "Load is close to the limit", "Over"], ["alarm", "08:12", "Right pin did not lock", "Over"], ["info", "07:58", "Service is finished", "Seen"], ["info", "06:30", "Service has started", "Seen"]] as [Grade, string, string, string][]).map(([g, time, t, s]) => (
            <p key={time} className="flex items-center gap-2 border-b text-xs leading-10" style={{ borderColor: LINE }}>
              <Mark grade={g} size={14} /><span className={`tabular-nums ${muted}`}>{time}</span><span className="min-w-0 flex-1 truncate">{t}</span><span className={muted}>{s}</span>
            </p>
          ))}
        </>
      );
    case "limits":
      return (
        <>
          <Title>Height limits</Title>
          <Pair><Step t="Highest, left" v="900 mm" /><Step t="Highest, right" v="900 mm" /><Step t="Lowest, left" v="120 mm" /><Step t="Lowest, right" v="120 mm" /></Pair>
          <Rule />
          <Title>Speed limits</Title>
          <Pair><Step t="Raising" v="40 mm/s" /><Step t="Lowering" v="30 mm/s" /></Pair>
          <Rule />
          <Title>Warn me when</Title>
          <Pair><Step t="Load is over" v="2.5 t" /><Step t="Sides differ by" v="15 mm" /></Pair>
        </>
      );
    case "service":
      return (
        <>
          <Title>Sensors</Title>
          <div className="flex gap-2"><Fake off={locked}>Reset left</Fake><Fake off={locked}>Reset right</Fake></div>
          <div className="mt-2 flex gap-2"><Fake off={locked}>Calibrate left</Fake><Fake off={locked}>Calibrate right</Fake></div>
          <div className="h-2" />
          <Pair><Step off={locked} t="Release at, left" v="150 mm" /><Step off={locked} t="Release at, right" v="150 mm" /></Pair>
          <Rule />
          <Title>Status</Title>
          <div className="mt-1 text-[11px]">
            {[["Sensor", "Code", "Description"], ["Height L", "4012", "Reading normally"], ["Height R", "4012", "Reading normally"], ["Load", "4107", "Calibrate within 12 days"], ["Pins", "4012", "Reading normally"]].map((r, i) => (
              <p key={r[0]} className="grid grid-cols-[66px_44px_1fr] gap-1 rounded-sm px-2 leading-6" style={{ backgroundColor: i === 0 ? "#dde1e6" : i % 2 ? "#fff" : "transparent", fontWeight: i ? 400 : 600 }}>
                <span>{r[0]}</span><span className="tabular-nums">{r[1]}</span><span className="truncate">{r[2]}</span>
              </p>
            ))}
          </div>
        </>
      );
    case "notes":
      return (
        <>
          {[["Today, 06:40", "Left locking pin was slow this morning. Cleaned it, works now."], ["Yesterday, 21:15", "Load sensor reads 0.1 t too high. Calibrate at the next service."], ["Monday, 14:05", "New oil. Check the pressure after one day."]].map(([d, t]) => (
            <div key={d} className="mb-2 rounded-lg bg-white p-3" style={{ boxShadow: `inset 0 0 0 1px ${LINE}` }}>
              <p className={`text-[11px] ${muted}`}>{d}</p><p className="mt-1 text-xs leading-5">{t}</p>
            </div>
          ))}
          <div className="mt-3 flex"><Fake icon="note">Write a note</Fake></div>
        </>
      );
    case "links":
      return (
        <>
          {[["Oil pump", "PMP-02", "Running"], ["Motor, left", "MTR-11", "On"], ["Motor, right", "MTR-12", "On"], ["Balance assist", "BAL-01", "Engaged"], ["Emergency stop", "STOP-02", "Not pressed"], ["Lifting page", "Page 14", ""], ["User manual", "PDF", ""]].map(([t, g, s]) => (
            <p key={t} className="flex items-center gap-2 border-b text-xs leading-10" style={{ borderColor: LINE }}>
              <span className="font-medium">{t}</span><span className={`flex-1 ${muted}`}>{g}</span><span className={muted}>{s}</span><Icon id="open" size={13} className="text-[#3d4beb]" />
            </p>
          ))}
        </>
      );
  }
}

export function TabPlate({ id, mode = "auto", onTab }: { id: TabId; mode?: Mode; onTab?: (id: TabId) => void }) {
  return (
    <div className={`${inter} flex w-full flex-col overflow-hidden rounded-xl bg-[#f7f8f9] text-[#15171a]`} style={{ height: PLATE_H }}>
      <div className="flex h-[50px] shrink-0 px-1" style={{ backgroundColor: "#e9ebee" }} {...(onTab ? { role: "group", "aria-label": "Tabs" } : {})}>
        {TABS.map((t) => {
          const on = t.id === id;
          const className = `relative flex flex-1 items-center justify-center ${on ? "text-[#3d4beb]" : "text-[#59606a]"}`;
          const inner = (<><Icon id={t.icon} size={19} />{on && <span className="absolute inset-x-1.5 bottom-0 h-[3px] rounded-t" style={{ backgroundColor: BLUE }} />}</>);
          return onTab ? (
            <button key={t.id} type="button" aria-pressed={on} aria-label={t.t} title={t.t} onClick={() => onTab(t.id)} className={`${className} hover:text-[#15171a]`}>{inner}</button>
          ) : (
            <span key={t.id} className={className}>{inner}</span>
          );
        })}
      </div>
      <div className="min-h-0 flex-1 px-3.5 py-3">
        <p className={`mb-1.5 text-[11px] ${muted}`}>{TABS.find((t) => t.id === id)!.t}</p>
        <TabBody id={id} mode={mode} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- the hero */

const WALL: React.ReactNode[] = [<PumpPlate key="p" />, <FanPlate key="f" />, <HeatPlate key="h" />, <BeltPlate key="b" />, <LevelPlate key="l" />, <ArmPlate key="s" mode="service" />, <TabPlate key="t" id="service" />];

const HERO_AT = "absolute left-1/2 top-[92px] md:top-[112px]";
const HERO_ZOOM = "relative -left-[170px] md:-left-[190px] min-[1700px]:[zoom:1.25] [@media(max-height:780px)]:[zoom:0.8]";
const STEP_X = PLATE_W + 16;

/* Drawn live instead of as a picture, so it is sharp on every screen. The two open
 * windows sit above the fade, so nothing greys them out. */
export function ValmetHero() {
  const wall: React.ReactNode[] = [];
  for (let col = -3; col <= 3; col++)
    for (let row = -1; row <= 1; row++) {
      const middle = col === 0 || col === 1;
      if (middle && row === 0) continue;
      wall.push(
        <div
          key={`${col}.${row}`}
          className={`absolute opacity-20 ${Math.abs(col) > 1 ? "hidden md:block" : ""}`}
          style={{ width: PLATE_W, left: col * STEP_X, top: row * (PLATE_H + 16) + (middle ? 0 : col % 2 ? -150 : 110) }}
        >
          {WALL[(((col + 3) * 3 + row + 1) * 2) % WALL.length]}
        </div>,
      );
    }
  const front = "absolute top-0 rounded-xl shadow-[0_24px_70px_rgba(0,0,0,0.45)]";
  return (
    <div role="img" aria-label="A wall of small control windows for different machine parts. One is open in front, with an alarm and its pressure settings." className="absolute inset-0 overflow-hidden" style={{ backgroundColor: INK }}>
      <div aria-hidden="true">
        <div className={HERO_AT}><div className={HERO_ZOOM}>{wall}</div></div>
        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${INK} 8%, ${INK}d9 26%, ${INK}00 50%)` }} />
        <div className={HERO_AT}>
          <div className={HERO_ZOOM}>
            <div className={front} style={{ width: PLATE_W, left: 0 }}><ArmPlate alarm /></div>
            <div className={front} style={{ width: PLATE_W, left: STEP_X }}><TabPlate id="pressure" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
