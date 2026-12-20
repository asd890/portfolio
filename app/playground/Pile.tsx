"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { Body, Constraint, Engine } from "matter-js";
import shapes from "./pieces.json";

/* A pile of stickers with real weight. They drop in, bump into each other and settle on the
 * section's bottom edge. A mouse can pick them up and throw them; a click or tap goes to the
 * section each one belongs to. The collision outlines in pieces.json are fractions of the width. */

type Shape = { w: number; h: number; parts: number[][][] };
type Piece = { id: keyof typeof shapes; to: string; label: string; wide: number; phone: number; x: number; turn: number; upright?: boolean };

/* In the order they fall. wide/phone: width in px on a 1440 and a 390 screen. x: where it drops, 0 to 1. */
const PIECES: Piece[] = [
  { id: "queen", to: "truck-art", label: "Truck art", wide: 360, phone: 158, x: 0.5, turn: -0.05, upright: true },
  { id: "concert", to: "photography", label: "Photography", wide: 215, phone: 88, x: 0.3, turn: 0.2, upright: true },
  { id: "nahida", to: "drawing", label: "Drawing", wide: 320, phone: 122, x: 0.7, turn: 0.08, upright: true },
  { id: "coin", to: "coin", label: "3D", wide: 185, phone: 76, x: 0.4, turn: -0.3 },
  { id: "boardwalk", to: "photography", label: "Photography", wide: 200, phone: 82, x: 0.84, turn: -0.25 },
  { id: "paisley-a", to: "truck-art", label: "Truck art", wide: 325, phone: 132, x: 0.2, turn: -0.5 },
  { id: "window", to: "saukha-sah", label: "Saukha Sah", wide: 150, phone: 62, x: 0.6, turn: 0.15 },
  { id: "nibnote", to: "nibnote", label: "Nibnote", wide: 150, phone: 66, x: 0.28, turn: 0.4 },
  { id: "daisies", to: "daisies", label: "Daisies", wide: 146, phone: 62, x: 0.76, turn: 0 },
  { id: "grid", to: "unused-ideas", label: "Unused ideas", wide: 140, phone: 60, x: 0.42, turn: 0.5 },
  { id: "paisley-b", to: "truck-art", label: "Truck art", wide: 175, phone: 72, x: 0.58, turn: 0.6 },
];

const STEP = 1000 / 120;
const MAX_THROW = 22;

type Item = { body: Body; el: HTMLAnchorElement; piece: Piece; width: number; ox: number; oy: number };

function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const lenis = (window as any).__lenis;
  if (lenis) lenis.scrollTo(el, { duration: 1.3 });
  else el.scrollIntoView();
}

export default function Pile() {
  const box = useRef<HTMLDivElement>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const dragged = useRef(false);

  useEffect(() => {
    const area = box.current;
    if (!area) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ends: (() => void)[] = [];
    let gone = false;

    const start = async () => {
      const images = links.current.map((a) => a?.querySelector("img")?.decode().catch(() => {}));
      const [matter] = await Promise.all([
        import("matter-js"),
        Promise.race([Promise.all(images), new Promise((r) => setTimeout(r, 2500))]),
      ]);
      if (gone) return;
      const M = matter.default ?? matter;

      let engine: Engine;
      let items: Item[] = [];
      let width = 0;
      let height = 0;
      let grab: Constraint | null = null;
      let held: Item | null = null;
      let frame = 0;
      let last = 0;
      let owed = 0;
      let still = 0;
      let seen = true;

      const build = () => {
        width = area.clientWidth;
        height = area.clientHeight;
        engine = M.Engine.create({ positionIterations: 10, velocityIterations: 8 });
        const wall = { isStatic: true, friction: 0.8 };
        const T = 400;
        M.Composite.add(engine.world, [
          M.Bodies.rectangle(width / 2, height + T / 2, width + T * 4, T, wall),
          M.Bodies.rectangle(-T / 2, 0, T, height * 12, wall),
          M.Bodies.rectangle(width + T / 2, 0, T, height * 12, wall),
        ]);
        const phone = width < 768;
        const scale = phone ? width / 390 : Math.sqrt((width * height) / (1440 * 900)); // same fullness on every screen
        let drop = 0;
        items = PIECES.map((piece, i) => {
          const shape = shapes[piece.id] as Shape;
          const w = (phone ? piece.phone : piece.wide) * scale;
          const h = (w * shape.h) / shape.w;
          const parts = shape.parts.map((p) => {
            const points = p.map(([x, y]) => ({ x: x * w, y: y * w }));
            return M.Body.create({ position: M.Vertices.centre(points), vertices: points });
          });
          const body = parts.length > 1 ? M.Body.create({ parts }) : parts[0];
          // Where the image's corner is, measured from the centre of mass.
          const ox = body.position.x;
          const oy = body.position.y;
          for (const part of body.parts) {
            part.friction = 0.6;
            part.frictionStatic = 0.9;
            part.restitution = 0.22;
          }
          body.frictionAir = 0.012;
          if (piece.upright) M.Body.setInertia(body, body.inertia * 2.5);
          drop += h * (phone ? 0.9 : 0.75);
          M.Body.setPosition(body, { x: Math.min(width - w / 2, Math.max(w / 2, piece.x * width)), y: -drop });
          M.Body.setAngle(body, piece.turn);
          const el = links.current[i]!;
          el.style.width = `${w}px`;
          el.style.height = `${h}px`;
          el.style.transformOrigin = `${ox}px ${oy}px`;
          return { body, el, piece, width: w, ox, oy };
        });
        M.Composite.add(engine.world, items.map((i) => i.body));
      };

      const step = () => {
        for (const it of items) {
          // People lean back towards upright, so nobody ends on their head.
          if (it.piece.upright && it !== held) {
            const a = Math.atan2(Math.sin(it.body.angle), Math.cos(it.body.angle));
            if (Math.abs(a) > 0.12) it.body.torque -= a * it.body.inertia * 0.0000045;
          }
        }
        M.Engine.update(engine, STEP);
      };

      const draw = () => {
        for (const { body, el, ox, oy } of items) {
          el.style.transform = `translate3d(${body.position.x - ox}px, ${body.position.y - oy}px, 0) rotate(${body.angle}rad)`;
          el.style.visibility = "visible";
        }
      };

      const settle = () => {
        for (let i = 0; i < 1100; i++) step();
        draw();
      };

      const tick = (now: number) => {
        frame = 0;
        owed += Math.min(50, last ? now - last : STEP);
        last = now;
        while (owed >= STEP) {
          step();
          owed -= STEP;
        }
        draw();
        const calm = !held && items.every(({ body }) => body.speed < 0.25 && Math.abs(body.angularVelocity) < 0.005);
        still = calm ? still + 1 : 0;
        if (still < 40) run();
      };

      const run = () => {
        if (!frame && seen && !reduce) frame = requestAnimationFrame(tick);
      };
      const wake = () => {
        still = 0;
        if (!frame) last = 0;
        run();
      };

      build();
      if (reduce) settle();
      else run();

      /* Mouse only, so a finger on the pile still scrolls the page. */
      const at = (e: PointerEvent) => {
        const r = area.getBoundingClientRect();
        return { x: Math.min(width - 4, Math.max(4, e.clientX - r.left)), y: Math.min(height - 4, Math.max(4, e.clientY - r.top)) };
      };
      let from = { x: 0, y: 0 };
      const down = (e: PointerEvent) => {
        dragged.current = false;
        if (e.pointerType !== "mouse" || e.button !== 0 || reduce) return;
        const link = (e.target as Element).closest("a");
        held = items.find((i) => i.el === link) ?? null;
        if (!held) return;
        from = { x: e.clientX, y: e.clientY };
        const p = at(e);
        const { body } = held;
        grab = M.Constraint.create({ pointA: p, bodyB: body, pointB: { x: p.x - body.position.x, y: p.y - body.position.y }, length: 0, stiffness: 0.12, damping: 0.12 });
        M.Composite.add(engine.world, grab);
        for (const i of items) i.el.style.zIndex = i === held ? "2" : "1";
        wake();
      };
      const move = (e: PointerEvent) => {
        if (!grab) return;
        if (Math.hypot(e.clientX - from.x, e.clientY - from.y) > 6) dragged.current = true;
        grab.pointA = at(e);
        wake();
      };
      const up = () => {
        if (!grab || !held) return;
        M.Composite.remove(engine.world, grab);
        const { body } = held;
        const speed = Math.hypot(body.velocity.x, body.velocity.y);
        if (speed > MAX_THROW) M.Body.setVelocity(body, { x: (body.velocity.x / speed) * MAX_THROW, y: (body.velocity.y / speed) * MAX_THROW });
        grab = null;
        held = null;
        wake();
      };
      area.addEventListener("pointerdown", down);
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);

      const watch = new IntersectionObserver(([e]) => {
        seen = e.isIntersecting;
        if (seen) wake();
        else if (frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      });
      watch.observe(area);

      /* A new window size gets a new pile, already settled. */
      let timer = 0;
      const size = new ResizeObserver(() => {
        if (area.clientWidth === width && area.clientHeight === height) return;
        clearTimeout(timer);
        timer = window.setTimeout(() => {
          grab = null;
          held = null;
          build();
          settle();
        }, 120);
      });
      size.observe(area);

      ends.push(() => {
        cancelAnimationFrame(frame);
        clearTimeout(timer);
        watch.disconnect();
        size.disconnect();
        area.removeEventListener("pointerdown", down);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
      });
    };
    start();

    return () => {
      gone = true;
      ends.forEach((end) => end());
    };
  }, []);

  return (
    <div ref={box} className="pointer-events-none absolute inset-0 z-20 select-none">
      {PIECES.map((p, i) => {
        const shape = shapes[p.id] as Shape;
        return (
          <a
            key={p.id}
            ref={(el) => {
              links.current[i] = el;
            }}
            href={`#${p.to}`}
            aria-label={`Go to ${p.label}`}
            data-cursor-text={p.label}
            draggable={false}
            onClick={(e) => {
              e.preventDefault();
              if (!dragged.current) goTo(p.to);
              dragged.current = false;
            }}
            className="invisible absolute left-0 top-0 rounded-2xl outline-offset-2 will-change-transform focus-visible:outline-2 focus-visible:outline-[#3631F5]"
            style={{ zIndex: 1 }}
          >
            <Image quality={90} src={`/playground/st-${p.id}.webp`} alt="" width={shape.w} height={shape.h} sizes={`(max-width: 767px) ${p.phone}px, ${p.wide}px`} loading="eager" draggable={false} className="h-full w-full" />
            {/* Only the sticker itself can be pressed, not its empty corners */}
            <svg aria-hidden viewBox={`0 0 1 ${shape.h / shape.w}`} className="absolute inset-0 h-full w-full">
              {shape.parts.map((part, n) => (
                <polygon key={n} points={part.map((q) => q.join(",")).join(" ")} fill="transparent" className="pointer-events-auto" />
              ))}
            </svg>
          </a>
        );
      })}
    </div>
  );
}
