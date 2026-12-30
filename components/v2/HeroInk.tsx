"use client";

import { useEffect, useRef } from "react";

/* Experiment "ink": with a mouse or trackpad, moving over the hero leaves a thin white
 * ink line that fades within about a second, a small nod to Nibnote. Nothing happens on
 * touch screens (so the page scrolls normally) or for people who ask for reduced motion. */

const FADE = 1100; // ms until a bit of line has gone
const LINE = 2.4;

type P = { x: number; y: number; t: number; gap: boolean };

export default function HeroInk({ area }: { area: React.RefObject<HTMLElement | null> }) {
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = area.current;
    const c = cv.current;
    if (!host || !c) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const g = c.getContext("2d")!;
    let pts: P[] = [];
    let raf = 0;
    let gap = true;

    const fit = () => {
      const r = window.devicePixelRatio || 1;
      c.width = c.clientWidth * r;
      c.height = c.clientHeight * r;
      g.setTransform(r, 0, 0, r, 0, 0);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(c);

    const frame = () => {
      const now = performance.now();
      pts = pts.filter((p) => now - p.t < FADE);
      g.clearRect(0, 0, c.clientWidth, c.clientHeight);
      g.lineCap = "round";
      g.lineJoin = "round";
      g.strokeStyle = "#fff";
      // Draw piece by piece, each piece as faint as it is old.
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i];
        if (b.gap) continue;
        const life = 1 - (now - b.t) / FADE;
        g.globalAlpha = Math.max(0, life) * 0.9;
        g.lineWidth = LINE * (0.5 + life * 0.5);
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.stroke();
      }
      g.globalAlpha = 1;
      raf = pts.length ? requestAnimationFrame(frame) : 0;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const b = c.getBoundingClientRect();
      const list = e.getCoalescedEvents?.() ?? [];
      for (const p of list.length ? list : [e]) {
        pts.push({ x: p.clientX - b.left, y: p.clientY - b.top, t: performance.now(), gap });
        gap = false;
      }
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const leave = () => {
      gap = true;
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [area]);

  return <canvas ref={cv} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
