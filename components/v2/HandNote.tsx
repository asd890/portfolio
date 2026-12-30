"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import note from "@/lib/hand-note.json";

/* Ahmed's own handwritten note, written by him on the /scribble page (only in development)
 * and saved to lib/hand-note.json. It writes itself once, stroke by stroke, in about two
 * seconds. Until he has written it, a handwriting-style stand-in shows instead. */

type Note = { width: number; height: number; strokes: number[][][] };
const N = note as Note;

/* A smooth path through the points (midpoints joined by quadratic curves). */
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

/* How thick the line looks on screen, in pixels, whatever size the note is shown at. */
const LINE = 2.4;

export default function HandNote({ reduced, delay = 1.1, className = "" }: { reduced: boolean; delay?: number; className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setShown(el.clientWidth || el.getBoundingClientRect().width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // The line width in the note's own units that comes out as LINE pixels on screen.
  const width = shown ? (LINE * N.width) / shown : N.height / 60;

  if (!N.strokes.length) {
    // Stand-in until Ahmed writes the real note.
    return (
      <motion.span
        aria-hidden
        className={`inline-block whitespace-nowrap text-white ${className}`}
        style={{ fontFamily: "'Bradley Hand', 'Segoe Print', 'Comic Sans MS', cursive", fontSize: "clamp(1.4rem, 2.4vw, 2.1rem)" }}
        initial={reduced ? false : { clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 1.4, delay, ease: "easeInOut" }}
      >
        hi, I&rsquo;m Ahmed ↘
      </motion.span>
    );
  }

  // Each stroke draws in turn, its share of the time set by its length in points.
  const total = N.strokes.reduce((n, s) => n + s.length, 0);
  let start = 0;
  const DRAW = 2;
  return (
    <svg ref={svg} aria-hidden viewBox={`0 0 ${N.width} ${N.height}`} className={`overflow-visible ${className}`} fill="none" stroke="white" strokeLinecap="round" strokeLinejoin="round">
      {N.strokes.map((s, i) => {
        const share = (s.length / total) * DRAW;
        const at = start;
        start += share;
        return (
          <motion.path
            key={i}
            d={pathOf(s)}
            strokeWidth={width}
            initial={reduced ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ pathLength: { duration: share, delay: delay + at, ease: "linear" }, opacity: { duration: 0.01, delay: delay + at } }}
          />
        );
      })}
    </svg>
  );
}
