"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Group } from "./HeroExploded";

/* The hero's right side: a desk with real pieces of Ahmed's work and art on it. Prints of a
 * Valmet screen (the made-up one used on the site), a LocalBitcoins poster and one of his
 * photos, plus stickers of the bitcoin coin, Nibnote, his truck art queen and a paisley.
 * They drop onto the desk once (well under three seconds), then stay still. With a mouse
 * they can be moved around; a click (not a drag) opens the project. On touch they are
 * plain links, so the page still scrolls. Pointing at a piece lights its words in the
 * headline. */

const inter = "font-[family-name:var(--font-inter)]";

type Piece = {
  id: string;
  href: string;
  label: string;
  group?: Group;
  /* Position and size on the desk, in % of the desk and cqw of its width. */
  x: number;
  y: number;
  w: number;
  rot: number;
  kind: "print" | "sticker" | "poster" | "photo";
  src?: string;
  ratio?: string;
};

const PIECES: Piece[] = [
  { id: "valmet", href: "/projects/valmet", label: "Valmet · UX design", group: "paper", x: 0, y: 8, w: 60, rot: -5, kind: "print", src: "/projects/valmet/thumb4.jpg", ratio: "3 / 2" },
  { id: "poster", href: "/projects/localbitcoins-identity", label: "LocalBitcoins · Brand identity", x: 62, y: 0, w: 36, rot: 6, kind: "poster" },
  { id: "queen", href: "/playground", label: "Truck art · Illustrator", x: 30, y: 44, w: 30, rot: 4, kind: "sticker", src: "/playground/st-queen.webp", ratio: "832 / 1060" },
  { id: "nibnote", href: "/projects/nibnote", label: "Nibnote · Product design", group: "ai", x: 4, y: 52, w: 23, rot: -9, kind: "sticker", src: "/playground/st-nibnote.webp", ratio: "370 / 413" },
  { id: "coin", href: "/projects/localbitcoins", label: "LocalBitcoins · Product", group: "bitcoin", x: 62, y: 46, w: 25, rot: 0, kind: "sticker", src: "/playground/st-coin.webp", ratio: "447 / 425" },
  { id: "photo", href: "/playground", label: "Photography", x: 64, y: 66, w: 30, rot: -6, kind: "photo", src: "/playground/northern-lights.jpg" },
  { id: "paisley", href: "/playground", label: "Truck art · Illustrator", x: 0, y: 84, w: 30, rot: -10, kind: "sticker", src: "/playground/st-paisley-a.webp", ratio: "755 / 429" },
];

function Face({ p }: { p: Piece }) {
  if (p.kind === "print")
    return (
      <div className="rounded-[0.6cqw] bg-white p-[1.4cqw] shadow-[0_1.6cqw_3.6cqw_-1cqw_rgba(20,20,40,.35)]">
        <div className="relative w-full overflow-hidden rounded-[0.3cqw]" style={{ aspectRatio: p.ratio }}>
          <Image src={p.src!} alt="" fill sizes="320px" draggable={false} className="object-cover" />
        </div>
      </div>
    );
  if (p.kind === "photo")
    return (
      <div className="bg-white p-[1.3cqw] pb-[5cqw] shadow-[0_1.6cqw_3.6cqw_-1cqw_rgba(20,20,40,.35)]">
        <div className="relative aspect-square w-full overflow-hidden">
          <Image src={p.src!} alt="" fill sizes="180px" draggable={false} className="object-cover" />
        </div>
      </div>
    );
  if (p.kind === "poster")
    return (
      <div
        className="relative overflow-hidden rounded-[0.6cqw] bg-[#00375D] shadow-[0_1.6cqw_3.6cqw_-1cqw_rgba(20,20,40,.4)]"
        style={{ aspectRatio: "3 / 4.2", containerType: "inline-size" }}
      >
        <Image src="/projects/lbc-brand/parts/wordmark-white.webp" alt="" width={1200} height={229} sizes="120px" draggable={false} className="absolute left-[9cqw] top-[8cqw] h-auto w-[48cqw]" />
        <p className={`${inter} absolute left-[9cqw] top-[20cqw] text-[10cqw] font-black uppercase leading-[0.95] text-[#F5821F]`}>
          Bringing
          <br />
          Bitcoin
          <br />
          Everywhere
        </p>
        <Image src="/projects/lbc-brand/parts/man.webp" alt="" width={900} height={1013} sizes="160px" draggable={false} className="absolute -right-[6cqw] bottom-0 h-auto w-[86cqw]" />
      </div>
    );
  return (
    <div className="relative w-full drop-shadow-[0_1.2cqw_1.4cqw_rgba(20,20,40,.3)]" style={{ aspectRatio: p.ratio }}>
      <Image src={p.src!} alt="" fill sizes="200px" draggable={false} className="object-contain" />
    </div>
  );
}

export default function HeroDesk({ reduced, onLight }: { reduced: boolean; onLight: (g: Group | null) => void }) {
  const desk = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState(PIECES.map((p) => p.id));
  const [canDrag, setCanDrag] = useState(false);
  const dragged = useRef(false);

  // Moving pieces is for a mouse or trackpad; on touch screens they stay simple links.
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const set = () => setCanDrag(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  const toTop = (id: string) => setOrder((o) => [...o.filter((x) => x !== id), id]);

  return (
    <div>
      <div ref={desk} className="relative aspect-square w-full" style={{ containerType: "inline-size" }}>
        {PIECES.map((p, i) => (
          <motion.div
            key={p.id}
            className="absolute"
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}cqw`, zIndex: order.indexOf(p.id) + 1 }}
            initial={reduced ? false : { opacity: 0, y: -60, rotate: p.rot - 14, scale: 1.08 }}
            animate={{ opacity: 1, y: 0, rotate: p.rot, scale: 1 }}
            transition={reduced ? undefined : { type: "spring", stiffness: 260, damping: 22, delay: 0.35 + i * 0.09 }}
            drag={canDrag}
            dragConstraints={desk}
            dragElastic={0.15}
            dragMomentum={false}
            whileHover={canDrag ? { scale: 1.04 } : undefined}
            whileDrag={{ scale: 1.08, rotate: p.rot * 0.4 }}
            onPointerDown={() => toTop(p.id)}
            onDragStart={() => { dragged.current = true; }}
            onHoverStart={() => onLight(p.group ?? null)}
            onHoverEnd={() => onLight(null)}
          >
            <Link
              href={p.href}
              aria-label={`${p.label}: open`}
              draggable={false}
              onFocus={() => onLight(p.group ?? null)}
              onBlur={() => onLight(null)}
              onClick={(e) => {
                if (dragged.current) {
                  e.preventDefault();
                  dragged.current = false;
                }
              }}
              className={`group relative block ${canDrag ? "cursor-none" : ""} rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3631F5]`}
            >
              <Face p={p} />
              <span
                className={`${inter} pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0a0a0a] px-2.5 py-1 text-[11px] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100`}
                style={{ rotate: `${-p.rot}deg` }}
              >
                {p.label}
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
      <p className={`${inter} mt-4 text-center text-xs text-[#0a0a0a]/45`}>
        {canDrag ? "Move things around. Click one to open it." : "Tap a piece to open it."}
      </p>
    </div>
  );
}
