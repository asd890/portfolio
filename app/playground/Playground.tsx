"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import V2Nav from "@/components/v2/V2Nav";
import V2Contact from "@/components/v2/V2Contact";
import Pile from "./Pile";

const ACCENT = "#3631F5";
const FONT = "font-[family-name:var(--font-inter)]";
const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function Heading({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2
      className={`${FONT} font-semibold tracking-tight ${light ? "text-white" : "text-[#0a0a0a]"}`}
      style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", lineHeight: 1.1 }}
    >
      {children}
    </h2>
  );
}

function Text({ children, light = false, className = "" }: { children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <p
      className={`${FONT} leading-relaxed ${light ? "text-white/70" : "text-[#0a0a0a]/65"} ${className}`}
      style={{ fontSize: "clamp(1rem, 1.5vw, 1.15rem)" }}
    >
      {children}
    </p>
  );
}

/* ---------- Opening ---------- */

function Opening() {
  return (
    <section className="relative h-[clamp(640px,100svh,760px)] overflow-hidden md:h-[clamp(680px,100svh,960px)]">
      {/* Same grid as the homepage */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(to right, rgba(10,10,10,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,10,0.055) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="relative z-10 px-6 pt-28 text-center md:pt-[clamp(7rem,15svh,9.5rem)]">
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className={`${FONT} font-semibold tracking-[-0.045em] text-[#0a0a0a]`}
          style={{ fontSize: "clamp(3.5rem, 9.5vw, 9rem)", lineHeight: 1 }}
        >
          Playground
        </motion.h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.12 }}>
          <Text className="mx-auto mt-4 max-w-[34rem] text-balance">
            Illustration, photography, 3D and small web experiments. Pick a piece to see the work.
          </Text>
        </motion.div>
      </div>
      <Pile />
    </section>
  );
}

/* ---------- Truck art ---------- */

/* Real layers from the Illustrator file. `from` is the stage a layer arrives in. */
const STAGES = [
  { label: "The face", zoom: 1.9, alt: "A plain face with dark eyeliner and red lips, alone on a white page" },
  { label: "The headpiece", zoom: 1.24, alt: "The face wearing a flowered gold headpiece, beaded tassels and a necklace" },
  { label: "The garden", zoom: 1, alt: "The portrait on dark blue, surrounded by bright flowers and leaves" },
  { label: "The cover", zoom: 1, alt: "The finished cover with golden Punjabi lettering and a patterned red and yellow border" },
];
const LAYERS = [
  { id: "garden", from: 2, hidden: { opacity: 0, scale: 1.12 } },
  { id: "face", from: 0, hidden: { opacity: 1 } },
  { id: "headpiece", from: 1, hidden: { opacity: 0, y: "-6%" } },
  { id: "title", from: 3, hidden: { opacity: 0, y: "-3%" } },
  { id: "border", from: 3, hidden: { opacity: 0, scale: 1.1 } },
];

function TruckArt() {
  const [stage, setStage] = useState(0);
  const [played, setPlayed] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const inView = useInView(frame, { amount: 0.6 });
  const reduce = useReducedMotion();

  // Builds itself once when you arrive, until you pick a stage.
  useEffect(() => {
    if (!inView || played) return;
    const t = setTimeout(
      () => {
        if (reduce) setStage(STAGES.length - 1);
        else setStage((s) => Math.min(s + 1, STAGES.length - 1));
        if (reduce || stage >= STAGES.length - 2) setPlayed(true);
      },
      reduce ? 0 : 1500,
    );
    return () => clearTimeout(t);
  }, [inView, played, reduce, stage]);

  const pick = (i: number) => {
    setPlayed(true);
    setStage(i);
  };

  return (
    <section id="truck-art" className="bg-[#1f3767] py-20 md:py-28">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 md:grid-cols-[1fr_1.05fr] md:gap-16">
        <div>
          <FadeUp>
            <Heading light>Truck art book cover</Heading>
            <p className={`${FONT} mt-6 max-w-md leading-relaxed text-white/80`} style={{ fontSize: "clamp(1rem, 1.5vw, 1.15rem)" }}>
              A cover for a book about Cleopatra, in the style of Pakistani truck art. It was a university project, and I took it much further than I had to. Drawn in Illustrator.
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="mt-10 flex flex-col" role="group" aria-label="Stages of the cover">
              {STAGES.map((s, i) => {
                const on = i === stage;
                return (
                  <button
                    key={s.label}
                    type="button"
                    aria-pressed={on}
                    onClick={() => pick(i)}
                    onMouseEnter={() => pick(i)}
                    className={`${FONT} flex items-center gap-4 border-t border-white/20 py-3.5 text-left text-lg tracking-tight outline-none transition-colors duration-200 last:border-b focus-visible:bg-white/15 ${on ? "font-semibold text-white" : "text-white/70"}`}
                  >
                    <span className={`h-2.5 w-2.5 rounded-full transition-transform duration-300 ${on ? "scale-100 bg-[#ffb733]" : "scale-50 bg-white/45"}`} />
                    {s.label}
                  </button>
                );
              })}
            </div>
          </FadeUp>
        </div>
        <FadeUp delay={0.08}>
          <motion.div
            ref={frame}
            role="img"
            aria-label={STAGES[stage].alt}
            className="relative mx-auto w-full max-w-[460px] overflow-hidden rounded-xl shadow-[0_40px_80px_-30px_rgba(4,10,28,0.7)]"
            style={{ aspectRatio: "1788 / 2529" }}
            initial={false}
            animate={{ backgroundColor: stage < 2 ? "#ffffff" : "#0e1c37" }}
            transition={{ duration: reduce ? 0 : 0.7, ease }}
          >
            <motion.div
              className="absolute inset-0"
              initial={false}
              animate={{ scale: STAGES[stage].zoom }}
              transition={{ duration: reduce ? 0 : 0.9, ease }}
            >
              {LAYERS.map((l) => (
                <motion.div
                  key={l.id}
                  className="absolute inset-0"
                  initial={false}
                  animate={stage >= l.from ? { opacity: 1, scale: 1, y: "0%" } : l.hidden}
                  transition={{ duration: reduce ? 0 : 0.7, ease }}
                >
                  <Image quality={90} src={`/playground/layer-${l.id}.webp`} alt="" fill sizes={l.id === "face" || l.id === "headpiece" ? "900px" : "(max-width: 508px) 100vw, 460px"} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ---------- Fan art, drag to colour ---------- */

function Drawing() {
  const [pos, setPos] = useState(48);
  return (
    <section id="drawing" className="mx-auto max-w-5xl px-6 py-20 md:py-28">
      <FadeUp>
        <div className="grid gap-5 md:grid-cols-2 md:gap-16">
          <Heading>From lines to colour</Heading>
          <Text>
            Fan art of Nahida from Genshin Impact, drawn on my iPad from a reference. Drag the handle to see the line work and the finished drawing. Character by HoYoverse.
          </Text>
        </div>
      </FadeUp>
      <FadeUp delay={0.08}>
        <div
          className="group relative mx-auto mt-10 touch-pan-y select-none overflow-hidden rounded-3xl bg-white has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-[#3631F5]/40"
          style={{ aspectRatio: "1584 / 1472", width: "min(100%, 84vh)" }}
        >
          <Image quality={90} src="/playground/drawing-lines.jpg" alt="The drawing as line art, with only the hair and eyes coloured" fill sizes="(max-width: 1024px) 100vw, 976px" className="object-cover" draggable={false} />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <Image quality={90} src="/playground/drawing-colour.jpg" alt="The same drawing finished in full colour" fill sizes="(max-width: 1024px) 100vw, 976px" className="object-cover" draggable={false} />
          </div>
          <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.25)]" style={{ left: `${pos}%` }}>
            <span className={`${FONT} absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white shadow-lg transition-transform duration-200 group-hover:scale-110`} style={{ backgroundColor: ACCENT }}>
              <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M6 1 1 6l5 5M16 1l5 5-5 5" />
              </svg>
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={0.1}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Drag between line art and finished drawing"
            className="absolute inset-0 h-full w-full opacity-0"
          />
        </div>
      </FadeUp>
    </section>
  );
}

/* ---------- Photography ---------- */

function Photo({ src, alt, caption, className = "", delay = 0, sizes = "(max-width: 768px) 50vw, 330px" }: { src: string; alt: string; caption: string; className?: string; delay?: number; sizes?: string }) {
  return (
    <FadeUp delay={delay} className={className}>
      <figure>
        <div className="relative overflow-hidden rounded-xl" style={{ aspectRatio: "3 / 4" }}>
          <Image quality={90} src={`/playground/${src}.jpg`} alt={alt} fill sizes={sizes} className="object-cover" />
        </div>
        <figcaption className={`${FONT} mt-3 text-sm text-white/55`}>{caption}</figcaption>
      </figure>
    </FadeUp>
  );
}

function Light() {
  return (
    <section id="photography" className="bg-black py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-x-5 gap-y-10 md:grid-cols-12">
          <Photo className="md:col-span-7" src="concert-rays" alt="A singer in silhouette with beams of stage light fanning out over the crowd" caption="Ethel Cain, Stockholm" sizes="(max-width: 768px) 100vw, 570px" />
          <div className="flex flex-col justify-between gap-12 md:col-span-5 md:pl-6">
            <FadeUp>
              <Heading light>Photography</Heading>
              <Text light className="mt-6">
                A few favourites from concerts, trips and evenings outside. Most of them started with the light.
              </Text>
            </FadeUp>
            <Photo className="w-4/5 md:ml-auto" src="concert-blue" alt="The same singer behind a wooden cross-shaped stand, in blue and violet haze" caption="Ethel Cain, Stockholm" />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-5">
          <Photo src="boardwalk-sunset" alt="A wooden boardwalk running through reeds towards a sunset" caption="Boardwalk at sunset" />
          <Photo className="md:mt-16" delay={0.06} src="stained-glass" alt="A tall stained glass window glowing in a dark room" caption="Stained glass" />
          <Photo delay={0.12} src="sailing-ship" alt="A three-masted sailing ship on the sea under layered clouds" caption="Sailing ship" />
          <Photo src="neon-street" alt="A wet cobbled street at night, lit by restaurant signs" caption="Istanbul" />
          <Photo className="md:mt-16" delay={0.06} src="northern-lights" alt="Green northern lights reflected in a lake" caption="Northern lights" />
          <Photo delay={0.12} src="autumn-path" alt="A tree-lined path covered in leaves, glowing orange at the far end" caption="Autumn" />
        </div>

        <FadeUp className="mt-12 md:mt-28">
          <figure>
            <div className="relative overflow-hidden rounded-xl" style={{ aspectRatio: "2 / 0.95" }}>
              <Image quality={90} src="/playground/tallinn.jpg" alt="Red rooftops and a white church tower in Tallinn old town, with the sea behind" fill sizes="(max-width: 1024px) 100vw, 976px" className="object-cover" />
            </div>
            <figcaption className={`${FONT} mt-3 text-sm text-white/55`}>Tallinn</figcaption>
          </figure>
        </FadeUp>
      </div>
    </section>
  );
}

/* ---------- Saukha Sah ---------- */

/* Recorded from the real pages. Each clip plays its entrance once, then repeats from `again` (seconds). */
const MOODS = [
  { id: "arch", again: 0, label: "Window", alt: "A warm brown wall with a glowing arched window, a tree shadow and a small bird" },
  { id: "sky", again: 4, label: "Sky", alt: "A soft blue sky with the name in white Gurmukhi letters" },
  { id: "dawn", again: 4, label: "Dawn", alt: "A pink and blue morning sky with the name in wide thin letters" },
  { id: "sand", again: 6, label: "Sand", alt: "A pale sand background with small rings above the name" },
  { id: "night", again: 4, label: "Night", alt: "A dark blue night with the name glowing softly in the middle" },
];

function MoodClip({ mood, on }: { mood: (typeof MOODS)[number]; on: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  const play = on && inView && !reduce;

  // Picking a version always starts it from its entrance.
  useEffect(() => {
    if (on && ref.current) ref.current.currentTime = 0;
  }, [on]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (play) {
      v.play().catch(() => {});
      return;
    }
    // Let the old one fade out before it stops.
    const t = setTimeout(() => v.pause(), 600);
    return () => clearTimeout(t);
  }, [play]);

  return (
    <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: on ? 1 : 0 }} aria-hidden={!on}>
      <video
        ref={ref}
        src={`/playground/saukha-${mood.id}.mp4`}
        poster={`/playground/saukha-${mood.id}-start.jpg`}
        aria-label={mood.alt}
        muted
        playsInline
        preload={on ? "auto" : "none"}
        onEnded={(e) => {
          e.currentTarget.currentTime = mood.again;
          e.currentTarget.play().catch(() => {});
        }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* With motion turned off, the finished picture instead */}
      <Image quality={90} src={`/playground/saukha-${mood.id}.jpg`} alt="" fill sizes="(max-width: 1024px) 100vw, 976px" className="hidden object-cover motion-reduce:block" />
    </div>
  );
}

function SaukhaSah() {
  const [mood, setMood] = useState(0);
  return (
    <section id="saukha-sah" className="mx-auto max-w-5xl px-6 py-20 md:py-28">
      <FadeUp>
        <div className="grid gap-5 md:grid-cols-2 md:gap-16">
          <Heading>One page, five moods</Heading>
          <Text>
            Saukha Sah means a sigh of relief in Punjabi. It is a charity page I am designing, and each version looks for that feeling in a different way. I drew the window illustration.
          </Text>
        </div>
      </FadeUp>
      <FadeUp delay={0.08}>
        <div className="relative mt-10 overflow-hidden rounded-3xl bg-[#a27f58]" style={{ aspectRatio: "1440 / 1000" }}>
          {MOODS.map((m, i) => (
            <MoodClip key={m.id} mood={m} on={i === mood} />
          ))}
        </div>
        <div className="mt-6 flex justify-center gap-3 sm:gap-5" role="group" aria-label="Versions of Saukha Sah">
          {MOODS.map((m, i) => {
            const on = i === mood;
            return (
              <button key={m.id} type="button" aria-pressed={on} onClick={() => setMood(i)} className={`${FONT} group flex w-14 flex-col items-center gap-2 text-sm outline-none sm:w-16 ${on ? "text-[#0a0a0a]" : "text-[#0a0a0a]/60"}`}>
                {/* Arches, like the window. */}
                <span className={`relative block aspect-[3/4] w-full overflow-hidden rounded-b-md rounded-t-full ring-offset-4 ring-offset-[#f1f0ec] transition-shadow duration-200 group-focus-visible:ring-2 group-focus-visible:ring-[#3631F5] ${on ? "ring-2 ring-[#0a0a0a]" : "group-hover:ring-2 group-hover:ring-black/25"}`}>
                  <Image src={`/playground/saukha-${m.id}.jpg`} alt="" fill sizes="200px" className="object-cover" />
                </span>
                {m.label}
              </button>
            );
          })}
        </div>
      </FadeUp>
    </section>
  );
}

/* ---------- Other dropped ideas ---------- */

function Card({ children, caption, className = "", delay = 0 }: { children: React.ReactNode; caption: string; className?: string; delay?: number }) {
  return (
    <FadeUp delay={delay} className={className}>
      <figure>
        <div className="relative h-[300px] overflow-hidden rounded-3xl md:h-[340px]">{children}</div>
        <figcaption className={`${FONT} mt-3 text-[15px] leading-relaxed text-[#0a0a0a]/65`}>{caption}</figcaption>
      </figure>
    </FadeUp>
  );
}

function Dropped() {
  const reduce = useReducedMotion();
  const breathe = { duration: 10, times: [0, 0.45, 0.55, 1], repeat: Infinity, ease: "easeInOut" as const };
  return (
    <div className="mt-14 grid gap-x-5 gap-y-10 md:grid-cols-12">
      <Card className="md:col-span-5" caption="A breathing circle for Saukha Sah">
        <div className="grid h-full place-items-center bg-[linear-gradient(#cdbda6,#ecd9a3)]">
          <motion.div
            className="absolute h-60 w-60 rounded-full"
            style={{ background: "radial-gradient(circle, #fbf0d2 0%, #efcb8b 42%, rgba(217,154,94,0.35) 62%, transparent 72%)" }}
            initial={{ scale: 0.75 }}
            animate={reduce ? {} : { scale: [0.75, 1.2, 1.2, 0.75] }}
            transition={breathe}
          />
          <span className="relative grid place-items-center text-lg text-[#7a4326]">
            <motion.span className="col-start-1 row-start-1" initial={{ opacity: 1 }} animate={reduce ? {} : { opacity: [0, 1, 0, 0, 0, 0] }} transition={{ ...breathe, times: [0, 0.15, 0.45, 0.6, 0.8, 1] }}>
              breathe in
            </motion.span>
            <motion.span className="col-start-1 row-start-1" initial={{ opacity: 0 }} animate={reduce ? {} : { opacity: [0, 0, 1, 0] }} transition={{ ...breathe, times: [0, 0.55, 0.72, 1] }}>
              breathe out
            </motion.span>
          </span>
        </div>
      </Card>
      <Card className="md:col-span-7" delay={0.06} caption="The book title in white and in pink, before I chose gold">
        <div className="grid h-full grid-cols-2 gap-2 bg-[#f1f0ec]">
          {["white", "pink"].map((c) => (
            <div key={c} className="relative overflow-hidden rounded-xl">
              <Image quality={90} src={`/playground/title-${c}.jpg`} alt={`The Cleopatra cover with its title in ${c}`} fill sizes="(max-width: 768px) 50vw, 290px" className="object-cover object-top" />
            </div>
          ))}
        </div>
      </Card>
      <Card className="md:col-span-7" caption="The first name for my note app. Too many apps already had it.">
        <div className={`${FONT} flex h-full flex-col items-center justify-center gap-1 bg-[#3631F5] font-semibold tracking-tight text-white`}>
          <span className="relative text-[clamp(2.4rem,6vw,4.2rem)] leading-tight text-white/55">
            InkNotes
            <motion.svg aria-hidden viewBox="0 0 300 40" preserveAspectRatio="none" className="absolute -left-[4%] top-[34%] h-[40%] w-[108%]" fill="none" stroke="#ffcf3f" strokeWidth="5" strokeLinecap="round">
              <motion.path d="M4 24C50 12 92 30 140 19S230 12 296 20" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.8 }} transition={reduce ? { duration: 0 } : { duration: 0.8, delay: 0.5, ease }} />
            </motion.svg>
          </span>
          <span className="text-[clamp(2.4rem,6vw,4.2rem)] leading-tight">Nibnote</span>
        </div>
      </Card>
      <Card className="md:col-span-5" delay={0.06} caption="The Nahida poster on green. The final one is yellow.">
        <Image quality={90} src="/playground/poster-on-green.jpg" alt="The Nahida drawing with painted flowers on a deep green background" fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover object-top" />
      </Card>
    </div>
  );
}

/* ---------- Grid playground ---------- */

const MODES = ["Ripple", "Trail", "Spotlight", "Neighbours"] as const;
type Mode = (typeof MODES)[number];
const CELL = 40;

function GridPlay() {
  const [mode, setMode] = useState<Mode>("Ripple");
  const modeRef = useRef<Mode>(mode);
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const inView = useInView(wrap);
  const reduce = useReducedMotion();

  useEffect(() => { modeRef.current = mode; }, [mode]);

  useEffect(() => {
    const el = wrap.current, cv = canvas.current, ctx = cv?.getContext("2d");
    if (!el || !cv || !ctx || !inView) return;
    let raf = 0, w = 0, h = 0, last = performance.now(), lastCell = "", auto = 0;
    let touched = false;
    const heat = new Map<string, number>();
    let ripples: { x: number; y: number; t: number }[] = [];
    const mouse = { x: -999, y: -999 };

    const size = () => {
      const r = el.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height;
      cv.width = w * d; cv.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(el);

    const enter = (x: number, y: number) => {
      mouse.x = x; mouse.y = y;
      const key = `${Math.floor(x / CELL)},${Math.floor(y / CELL)}`;
      if (key === lastCell) return;
      lastCell = key;
      heat.set(key, 1);
      if (modeRef.current === "Ripple" && (!ripples.length || performance.now() - ripples[ripples.length - 1].t > 260))
        ripples = [...ripples.slice(-5), { x, y, t: performance.now() }];
    };
    const move = (e: PointerEvent) => {
      touched = true;
      const r = el.getBoundingClientRect();
      enter(e.clientX - r.left, e.clientY - r.top);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", move);

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // Until someone touches it, wander about so the idea is visible.
      if (!touched && !reduce) {
        auto += dt;
        enter(w * (0.5 + 0.36 * Math.sin(auto * 0.9)), h * (0.5 + 0.34 * Math.sin(auto * 1.45)));
      }
      ctx.clearRect(0, 0, w, h);
      const m = modeRef.current;
      const mc = Math.floor(mouse.x / CELL), mr = Math.floor(mouse.y / CELL);
      heat.forEach((v, k) => { const n = v - dt * 0.9; if (n <= 0) heat.delete(k); else heat.set(k, n); });
      ripples = ripples.filter((r) => now - r.t < 1800);
      for (let r = 0; r * CELL < h; r++)
        for (let c = 0; c * CELL < w; c++) {
          const cx = (c + 0.5) * CELL, cy = (r + 0.5) * CELL;
          let a = 0;
          if (m === "Trail") a = heat.get(`${c},${r}`) ?? 0;
          else if (m === "Spotlight") a = Math.max(0, 1 - Math.hypot(cx - mouse.x, cy - mouse.y) / 170) ** 1.5;
          else if (m === "Neighbours") {
            const d = Math.abs(c - mc) + Math.abs(r - mr);
            a = d === 0 ? 1 : d === 1 ? 0.4 : d === 2 ? 0.12 : 0;
          } else
            for (const p of ripples) {
              const age = (now - p.t) / 1800, ring = age * 420;
              a = Math.max(a, Math.max(0, 1 - Math.abs(Math.hypot(cx - p.x, cy - p.y) - ring) / 46) * (1 - age) * 0.9);
            }
          if (a > 0.01) {
            ctx.globalAlpha = a;
            ctx.fillStyle = ACCENT;
            ctx.fillRect(c * CELL + 1, r * CELL + 1, CELL - 1, CELL - 1);
          }
        }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", move);
    };
  }, [inView, reduce]);

  return (
    <section id="unused-ideas" className="scroll-mt-20 mx-auto max-w-5xl px-6 pb-20 pt-4 md:pb-28">
      <FadeUp>
        <div className="grid gap-5 md:grid-cols-2 md:gap-16">
          <Heading>Unused ideas</Heading>
          <Text>
            Four mouse effects I tried for the grid on my homepage. I kept the homepage still in the end. Pick one and move your mouse over the grid.
          </Text>
        </div>
      </FadeUp>
      <FadeUp delay={0.08}>
        <div
          ref={wrap}
          className="relative mt-10 h-[320px] overflow-hidden rounded-3xl bg-[#e9e7e1] md:h-[400px]"
          style={{
            backgroundImage: "linear-gradient(to right, rgba(10,10,10,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,10,0.08) 1px, transparent 1px)",
            backgroundSize: `${CELL}px ${CELL}px`,
          }}
        >
          <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />
        </div>
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Grid effect">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={m === mode}
              onClick={() => setMode(m)}
              className={`${FONT} rounded-full border px-5 py-2.5 text-sm outline-none transition-colors duration-200 focus-visible:ring-4 focus-visible:ring-[#3631F5]/30 ${m === mode ? "border-transparent bg-[#3631F5] text-white" : "border-black/10 bg-white text-[#0a0a0a]/70 hover:border-[#3631F5] hover:text-[#3631F5]"}`}
            >
              {m}
            </button>
          ))}
        </div>
      </FadeUp>
      <Dropped />
    </section>
  );
}

/* ---------- Video that only plays in view ---------- */

function Loop({ src, poster, label, className = "", style }: { src: string; poster?: string; label: string; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView && !reduce) v.play().catch(() => {});
    else v.pause();
  }, [inView, reduce]);
  return <video ref={ref} src={src} poster={poster} aria-label={label} muted loop playsInline preload="metadata" className={className} style={style} />;
}

/* ---------- Coin ---------- */

const COIN = [
  { src: "coin-still", label: "Original image", alt: "The first coin, a flat orange picture" },
  { src: "coin-wire", label: "Wireframe", alt: "Thin lines showing the round coin and the blue B that cuts into it" },
  { src: "coin-clay", label: "Model", alt: "The same coin in plain grey, with the B pressed into it" },
  { src: "coin-colour", label: "Material and light", alt: "The coin in textured orange with warm light" },
];

function Coin() {
  return (
    <section id="coin" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <FadeUp>
          <div className="grid gap-5 md:grid-cols-2 md:gap-16">
            <Heading>A coin in 3D</Heading>
            <Text>
              The coin in my LocalBitcoins case study began as a flat image. To make it turn, I had it rebuilt in Blender with a script written by AI, then put the scene together in After Effects.
            </Text>
          </div>
        </FadeUp>
        <ol className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-5">
          {COIN.map((c, i) => (
            <li key={c.src}>
              <FadeUp delay={i * 0.06}>
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#f1f0ec]">
                  <Image quality={90} src={`/playground/${c.src}.webp`} alt={c.alt} fill sizes="(max-width: 768px) 50vw, 230px" className="object-contain p-[6%]" />
                </div>
                <p className={`${FONT} mt-3 text-[15px] text-[#0a0a0a]/65`}>{c.label}</p>
              </FadeUp>
            </li>
          ))}
        </ol>
        <FadeUp className="mt-10">
          <div className="overflow-hidden rounded-3xl bg-[#0f6fb8]" style={{ aspectRatio: "16 / 9" }}>
            <Loop src="/projects/lbc-hero-desktop.mp4" poster="/projects/lbc-hero-desktop.jpg" label="The finished coin turning behind a phone" className="h-full w-full object-cover" />
          </div>
          <p className={`${FONT} mt-3 text-[15px] text-[#0a0a0a]/65`}>Final scene</p>
        </FadeUp>
      </div>
    </section>
  );
}

/* ---------- Train ---------- */

function Train() {
  return (
    <section id="nibnote" className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-20 md:grid-cols-[5fr_8fr] md:gap-14 md:py-28">
      <FadeUp>
        <Heading>Nibnote</Heading>
        <Text className="mt-6">
          A free note app for iPad and the web. I started it because I couldn&apos;t find one I liked. I design it, and AI writes the code.
        </Text>
      </FadeUp>
      <FadeUp delay={0.08}>
        <div className="relative overflow-hidden rounded-3xl" style={{ aspectRatio: "5 / 4" }}>
          <Image quality={90} src="/playground/train-canvas.jpg" alt="A laptop by a train window, with Nibnote screens, icon and colours laid out on a design canvas" fill sizes="(max-width: 768px) 100vw, 570px" className="object-cover" />
        </div>
      </FadeUp>
    </section>
  );
}

function Daisies() {
  return (
    <section id="daisies" className="scroll-mt-28 pb-20 md:pb-24">
      <FadeUp className="mx-auto max-w-5xl px-6">
        <div className="overflow-hidden rounded-3xl" style={{ aspectRatio: "9 / 4" }}>
          <Loop src="/playground/daisies.mp4" poster="/playground/daisies.jpg" label="A field of daisies moving in the wind" className="h-full w-full object-cover" />
        </div>
        <p className={`${FONT} mt-4 text-sm text-[#0a0a0a]/55`}>Daisies</p>
      </FadeUp>
    </section>
  );
}

export default function Playground() {
  return (
    <main className="relative min-h-screen" style={{ backgroundColor: "#f1f0ec" }}>
      <V2Nav />
      <Opening />
      <TruckArt />
      <Drawing />
      <Light />
      <SaukhaSah />
      <GridPlay />
      <Coin />
      <Train />
      <Daisies />
      <V2Contact />
    </main>
  );
}
