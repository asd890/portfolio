"use client";

import { motion } from "framer-motion";
import marks from "@/lib/hand-marks.json";

/* Experiment "marks": Ahmed's own pen marks on the headline, drawn on the /scribble page
 * (an underline under "complex", a circle around "ships") and saved to lib/hand-marks.json.
 * Each mark is stretched over its word and draws itself once. Until he has drawn one, a
 * plain stand-in shape shows, so the layout can be judged. */

type Mark = { width: number; height: number; strokes: number[][][] };
export type MarkKind = "underline" | "circle";
const M = marks as Partial<Record<MarkKind, Mark>>;

function pathOf(pts: number[][]) {
  if (pts.length === 1) return `M${pts[0][0]} ${pts[0][1]}l0.01 0`;
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${pts[i][0]} ${pts[i][1]} ${mx} ${my}`;
  }
  const last = pts[pts.length - 1];
  return `${d}L${last[0]} ${last[1]}`;
}

/* Stand-ins, only until his own marks exist. */
const STAND_IN: Record<MarkKind, Mark> = {
  underline: { width: 100, height: 12, strokes: [[[2, 8], [30, 5], [60, 6], [98, 3]]] },
  circle: { width: 100, height: 60, strokes: [[[60, 4], [20, 6], [3, 30], [25, 56], [75, 55], [97, 30], [80, 6], [45, 3]]] },
};

export default function HandMark({ kind, reduced, delay }: { kind: MarkKind; reduced: boolean; delay: number }) {
  const m = M[kind]?.strokes.length ? M[kind]! : STAND_IN[kind];
  const total = m.strokes.reduce((n, s) => n + s.length, 0);
  let at = 0;
  // Where the mark sits around its word.
  const place =
    kind === "underline"
      ? "left-[-2%] top-[88%] h-[0.22em] w-[104%]"
      : "left-[-12%] top-[-14%] h-[128%] w-[124%]";
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${m.width} ${m.height}`}
      preserveAspectRatio="none"
      className={`pointer-events-none absolute overflow-visible ${place}`}
      fill="none"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {m.strokes.map((s, i) => {
        const share = (s.length / total) * 0.9;
        const start = at;
        at += share;
        return (
          <motion.path
            key={i}
            d={pathOf(s)}
            vectorEffect="non-scaling-stroke"
            strokeWidth={3}
            initial={reduced ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ pathLength: { duration: share, delay: delay + start, ease: "easeInOut" }, opacity: { duration: 0.01, delay: delay + start } }}
          />
        );
      })}
    </svg>
  );
}
