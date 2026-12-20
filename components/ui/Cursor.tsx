"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { isDarkAt } from "./backdrop";

type CursorLabel = string | null;

const LABEL_MAP: Record<string, CursorLabel> = {
  view: "View →",
  open: "Open ↗",
};

export default function Cursor() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const [label, setLabel] = useState<CursorLabel>(null);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [dark, setDark] = useState(false);

  const dotX = useSpring(mouseX, { stiffness: 1200, damping: 60 });
  const dotY = useSpring(mouseY, { stiffness: 1200, damping: 60 });
  const ringX = useSpring(mouseX, { stiffness: 180, damping: 26 });
  const ringY = useSpring(mouseY, { stiffness: 180, damping: 26 });

  const posRef = useRef({ x: -200, y: -200 });

  // Looks again about 20 times a second, not only when the mouse moves, because the
  // page can change colour under a still cursor: scrolling, videos, hover fills.
  useEffect(() => {
    let rafId: number;
    let last = 0;
    const sample = (now: number) => {
      const { x, y } = posRef.current;
      if (x >= 0 && y >= 0 && now - last > 48) {
        last = now;
        setDark(isDarkAt(x, y));
      }
      rafId = requestAnimationFrame(sample);
    };
    rafId = requestAnimationFrame(sample);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement;
      const cursorEl = target.closest("[data-cursor]") as HTMLElement | null;
      const text = target.closest<HTMLElement>("[data-cursor-text]")?.dataset.cursorText;
      setLabel(text ? text : cursorEl ? (LABEL_MAP[cursorEl.dataset.cursor ?? ""] ?? null) : null);
      setHovering(!!target.closest("a, button, [data-cursor]"));
      setHidden(!!target.closest("[data-hide-cursor]") && !cursorEl);
    };

    const hide = () => setVisible(false);
    window.addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", hide);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", hide);
    };
  }, [mouseX, mouseY]);

  const isLabel = label !== null;
  const dotColor = dark ? "#f5f4f0" : "#0a0a0a";
  const ringBorder = dark ? "rgba(245,244,240,0.7)" : "rgba(10,10,10,0.45)";
  // A thin edge in the opposite colour. It disappears on a plain background and keeps
  // the cursor visible on photos, or when it sits across a dark and a light area.
  const edge = dark ? "rgba(10,10,10,0.45)" : "rgba(245,244,240,0.7)";

  return (
    <>
      {/* Dot */}
      <motion.div
        data-cursor-dot
        data-on={dark ? "dark" : "light"}
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{ x: dotX, y: dotY }}
        animate={{ opacity: visible && !isLabel && !hidden ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      >
        <motion.div
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
          animate={{ width: hovering ? 8 : 5, height: hovering ? 8 : 5, backgroundColor: dotColor, boxShadow: `0 0 0 1px ${edge}` }}
          transition={{ duration: 0.15, ease: "easeOut" }}
        />
      </motion.div>

      {/* Ring + label */}
      <motion.div
        data-cursor-ring
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
        style={{ x: ringX, y: ringY }}
        animate={{ opacity: visible && !hidden ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <AnimatePresence mode="wait">
          {isLabel ? (
            <motion.div
              key="label"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -translate-x-1/2 -translate-y-1/2 font-[family-name:var(--font-inter)] text-[10px] tracking-widest uppercase px-4 py-2 rounded-full whitespace-nowrap"
              style={{ backgroundColor: dotColor, color: dark ? "#0a0a0a" : "#f5f4f0", boxShadow: `0 0 0 1px ${edge}` }}
            >
              {label}
            </motion.div>
          ) : (
            <motion.div
              key="ring"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.25 }}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border"
              style={{
                width: hovering ? 52 : 36,
                height: hovering ? 52 : 36,
                borderColor: ringBorder,
                boxShadow: `0 0 0 1px ${edge}, inset 0 0 0 1px ${edge}`,
                transition: "width 0.35s cubic-bezier(0.22,1,0.36,1), height 0.35s cubic-bezier(0.22,1,0.36,1), border-color 0.15s ease, box-shadow 0.15s ease",
              }}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
