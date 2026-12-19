"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import { INK_BOX, INK_PATHS, INK_POINTS } from "./nibnoteInk";

/* Nibnote case study.
 *
 * Same frame as LocalBitcoinsBody (cream, #eceae5 cards, portfolio blue for
 * structure, Inter) with Nibnote's navy and coral as the product accents.
 *
 * Facts come from the Nibnote spec, its git history and the accessibility audit.
 * Every screen is the real iPad app or web client with a demo notebook. sync.mp4 is
 * filmed on a desk: two parts, real speed, browser page straightened, last frame held.
 * Kept short on purpose: it shows how decisions were made, not every feature. */

const ACCENT = "#3631F5";
const NAVY = "#1b2a4a";
const CORAL = "#ff6b4a";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const inter = "font-[family-name:var(--font-inter)]";
const section = "mx-auto max-w-5xl px-6 py-14 md:py-20 border-t border-black/5";
const body = `${inter} text-base md:text-lg leading-relaxed text-[#0a0a0a]/70`;

/* Under prefers-reduced-motion everything is put in place at once, with no
 * movement or fade. */
const shown = {
  initial: "hidden" as const,
  animate: "visible" as const,
  variants: { hidden: { opacity: 0 }, visible: { opacity: 1, y: 0, transition: { duration: 0 } } },
};

function useReveal() {
  const reduced = useReducedMotionSafe();
  return reduced
    ? shown
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, margin: "-12%" },
        variants: fadeUp,
      };
}

function useStagger() {
  const reduced = useReducedMotionSafe();
  return (i: number, step = 0.08) =>
    reduced
      ? shown
      : {
          initial: "hidden" as const,
          whileInView: "visible" as const,
          viewport: { once: true, margin: "-8%" },
          variants: {
            hidden: { opacity: 0, y: 24 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.65, delay: i * step, ease } },
          },
        };
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-6">
      <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ backgroundColor: ACCENT }} />
      <span className={`${inter} text-xs tracking-widest uppercase text-[#0a0a0a]/45`}>{children}</span>
    </div>
  );
}

function Headline({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className={`${inter} font-semibold tracking-tight text-[#0a0a0a]`}
      style={{ fontSize: "clamp(2rem, 4.6vw, 3.2rem)", lineHeight: 1.1 }}
    >
      {children}
    </h2>
  );
}

/* A silent screen recording. It plays only while on screen, can be paused, and
 * stays a still picture for anyone who prefers reduced motion. */
function Clip({ name, w, h, label, className = "" }: { name: string; w: number; h: number; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotionSafe();
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const playing = choice ? choice === "play" : !reduced;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (playing && inView) video.play().catch(() => {});
    else video.pause();
  }, [playing, inView]);

  return (
    <div className={`relative overflow-hidden rounded-2xl ring-1 ring-black/[0.06] ${className}`}>
      <video
        ref={ref}
        src={`/projects/nibnote/${name}.mp4`}
        poster={`/projects/nibnote/${name}.jpg`}
        width={w}
        height={h}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        className="block h-auto w-full"
      />
      <button
        type="button"
        onClick={() => setChoice(playing ? "pause" : "play")}
        aria-label={playing ? "Pause the recording" : "Play the recording"}
        className="group absolute bottom-0 right-0 flex h-11 w-11 items-center justify-center md:bottom-2 md:right-2"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0a0a0a]/55 text-white transition-colors group-hover:bg-[#0a0a0a]/80 md:h-9 md:w-9">
          <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" /> : <path d="M4 2l9.5 6L4 14z" />}
          </svg>
        </span>
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ 01 why */

function SectionWhy() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Eyebrow>01 · Why it exists</Eyebrow>
        <Headline>An iPad at home, a locked-down laptop at work</Headline>
      </motion.div>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-10 md:gap-16">
        <motion.div {...reveal} className="flex flex-col gap-5">
          <p className={body}>
            I think with a pencil. My notes start on the iPad, as handwriting and sketches, and then
            I need them at work, on a Windows laptop where I cannot install anything.
          </p>
          <p className={body}>
            Apps that sync across devices already existed, but each one fell short. When I tried
            Goodnotes, my iPad notes did not carry over to Windows, even on the Pro plan. OneNote
            opens in a browser, but sketching in it felt laggy, and it gave me few options for
            pressure and sensitivity.
          </p>
          <p className={body}>
            So the brief was personal: write on the iPad, open the same page in any browser, and keep
            working on it there. Free, with no ads and no trackers. I did not know yet whether anyone
            else needed that.
          </p>
        </motion.div>
        <div className="flex flex-col gap-8 self-start">
        {/* Ahmed's own words, from the note he wrote before the project began. */}
        <motion.figure {...reveal} className="border-l-2 pl-5 md:pl-6" style={{ borderColor: CORAL }}>
          <blockquote className={`${inter} text-lg md:text-xl font-medium leading-snug tracking-tight`} style={{ color: NAVY }}>
            “Applications that provide cross-platform syncing are quite limited in what kind of
            functionality they provide.”
          </blockquote>
          <figcaption className={`${inter} mt-3 text-sm text-[#0a0a0a]/50`}>
            From my problem statement, written before I started
          </figcaption>
        </motion.figure>
        <motion.div {...reveal} className="rounded-3xl bg-[#eceae5] p-6 md:p-8">
          <p className={`${inter} text-[10px] tracking-widest uppercase text-[#0a0a0a]/40 mb-4`}>
            How it was built
          </p>
          <p className={`${inter} text-sm md:text-base leading-relaxed text-[#0a0a0a]/80`}>
            Every product decision here is mine. The Swift and TypeScript were written by AI working
            to my specification, and I reviewed, rejected and redirected throughout.
          </p>
          <p className={`${inter} mt-4 text-sm leading-relaxed text-[#0a0a0a]/50`}>
            I worked the way a design lead works with an engineering team: specify, decide, review,
            push back. The loop was minutes instead of sprints.
          </p>
        </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- 02 research */

/* About eight open conversations, held after the first version was built and
 * without mentioning it. Nothing was recorded: the quote is rebuilt from memory
 * and says so, and the findings are paraphrases. The conclusions are analysis and
 * are labelled as such. */

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const ICONS = {
  sketch: <path d="M11 6h18a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3zM13 24c3-9 6-9 7-3s4 4 7-5" {...stroke} />,
  export: <path d="M14 17h-3v16h18V17h-3M20 25V7M14.5 12.5 20 7l5.5 5.5" {...stroke} />,
  app: <path d="M9 8h22a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2zM7 14h26M12 20h16M12 25h10" {...stroke} />,
  compile: <path d="M8 8h11v11H8zM23 8h9v7h-9zM23 19h9v13h-9zM8 23h11v9H8z" {...stroke} />,
  laptop: <path d="M11 9h18a2 2 0 0 1 2 2v15H9V11a2 2 0 0 1 2-2zM5 31h30M14 20c2-6 5-6 6-2s3 3 6-3" {...stroke} />,
};

type Step = { icon: keyof typeof ICONS; text: string; manual?: boolean } | null;

const DETOUR: Step[] = [
  { icon: "sketch", text: "Sketch on the iPad" },
  { icon: "export", text: "Export the sketches", manual: true },
  { icon: "app", text: "Open a different notes app", manual: true },
  { icon: "compile", text: "Compile everything there", manual: true },
];
const DIRECT: Step[] = [
  { icon: "sketch", text: "Sketch on the iPad" },
  null,
  null,
  { icon: "laptop", text: "Open the same page on the laptop" },
];

/* A row of steps on one line; on phones the line runs down instead. */
function Track({ title, steps, manual = false }: { title: string; steps: Step[]; manual?: boolean }) {
  const color = manual ? CORAL : NAVY;
  return (
    <div>
      <p className={`${inter} text-sm font-medium text-[#0a0a0a]/80`}>{title}</p>
      <ol className="relative mt-5 grid grid-cols-1 gap-5 md:grid-cols-4 md:gap-0">
        <span
          aria-hidden="true"
          className={`absolute bottom-7 left-7 top-7 border-l-2 md:bottom-auto md:left-[12.5%] md:right-[12.5%] md:border-l-0 md:border-t-2 ${manual ? "border-dashed" : "border-solid"}`}
          style={{ borderColor: color }}
        />
        {steps.map((x, i) =>
          x ? (
            <li
              key={x.text}
              className="relative flex items-center gap-4 md:flex-col md:gap-3 md:text-center"
            >
              <span
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white ring-1 ring-black/[0.06]"
                style={{ color: x.manual ? CORAL : NAVY }}
              >
                <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
                  {ICONS[x.icon]}
                </svg>
              </span>
              <span className={`${inter} max-w-[11rem] text-sm leading-snug text-[#0a0a0a]/80`}>{x.text}</span>
            </li>
          ) : (
            <li key={i} aria-hidden="true" className="hidden md:block" />
          ),
        )}
      </ol>
    </div>
  );
}

const FINDINGS = [
  { t: "Subscriptions", b: "Most apps need one, and together they add up." },
  { t: "Cross-platform", b: "Features are missing on the other device, or do not work well there." },
  { t: "Drawing", b: "They want one place for notes and drawings, not two apps." },
  { t: "Sync", b: "It has to be fast, and they have to be able to rely on it." },
];

const CONCLUSIONS = [
  {
    t: "People are doing the syncing themselves",
    b: "Exporting a sketch and rebuilding the page in another app is sync, done by hand. Fast sync only helps once those steps are gone.",
    from: ["Sync", "Cross-platform"],
    so: "Zero exports between devices is the first measure. Then speed: my target is under a second. In the recording below, typed text takes about one and a half.",
  },
  {
    t: "A sketch is part of the note",
    b: "For someone studying medicine, the drawing is the study material. Keeping it in a second app is more work, and can mean one more thing to pay for.",
    from: ["Drawing", "Subscriptions"],
    so: "Replace an app, do not add one, and keep it free. Text and ink already share a page, but a pencil for shading is missing.",
  },
  {
    t: "Different life, same two devices",
    b: "I built this for an iPad and a locked-down work laptop. A student with an iPad and a college Windows laptop is stuck in the same place.",
    from: ["Cross-platform"],
    so: "I stopped thinking of it as a tool for my job. Students may be the main audience, and the browser cannot be the lesser version.",
  },
];

function SectionResearch() {
  const reveal = useReveal();
  const stagger = useStagger();
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Eyebrow>02 · What I heard</Eyebrow>
        <Headline>I asked about notes, not my app</Headline>
        <p className={`${body} mt-6 max-w-3xl`}>
          With a first version built, I talked to about eight people about what frustrates them when
          they take notes. Most were students, mainly in medicine. I did not tell them I had built
          anything, so nobody was being polite about it.
        </p>
      </motion.div>

      <motion.div {...reveal} className="mt-10 rounded-3xl bg-[#eceae5] p-6 md:p-12">
        <figure>
          <blockquote
            className={`${inter} max-w-4xl font-medium tracking-tight text-[#0a0a0a]`}
            style={{ fontSize: "clamp(1.3rem, 2.7vw, 2rem)", lineHeight: 1.3 }}
          >
            “The worst part is syncing my medical sketches from my iPad to my college Windows laptop. I
            always have to export them and use a different notes app to compile everything in one
            place.”
          </blockquote>
          <figcaption className={`${inter} mt-4 text-sm text-[#0a0a0a]/60`}>
            A medical student, retold from memory rather than word for word
          </figcaption>
        </figure>
        <div className="mt-10 flex flex-col gap-10 border-t border-black/10 pt-8 md:mt-12 md:pt-10">
          <Track title="What that looks like today" steps={DETOUR} manual />
          <Track title="What it should look like" steps={DIRECT} />
        </div>
      </motion.div>

      <motion.div {...reveal} className="mt-14">
        <h3 className={`${inter} text-xl md:text-2xl font-medium tracking-tight text-[#0a0a0a]`}>Four frustrations came up</h3>
        <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 md:grid-cols-4">
          {FINDINGS.map((x) => (
            <div key={x.t} className="border-t-2 pt-4" style={{ borderColor: NAVY }}>
              <dt className={`${inter} text-base font-medium text-[#0a0a0a]`}>{x.t}</dt>
              <dd className={`${inter} mt-2 text-sm leading-relaxed text-[#0a0a0a]/70`}>{x.b}</dd>
            </div>
          ))}
        </dl>
      </motion.div>

      <div className="mt-16">
        <motion.div {...reveal}>
          <h3 className={`${inter} text-xl md:text-2xl font-medium tracking-tight text-[#0a0a0a]`}>What I conclude from it</h3>
          <p className={`${inter} mt-2 text-sm md:text-base leading-relaxed text-[#0a0a0a]/65`}>
            Nobody said these in so many words. This is my reading of the four together.
          </p>
        </motion.div>
        <ol className="mt-6">
          {CONCLUSIONS.map((x, i) => (
            <motion.li
              key={x.t}
              {...stagger(i, 0.05)}
              className="grid grid-cols-1 gap-5 border-t border-black/10 py-7 md:grid-cols-[1.35fr_1fr] md:gap-14 md:py-8"
            >
              <div>
                <p className={`${inter} text-lg md:text-xl font-medium leading-snug tracking-tight`} style={{ color: NAVY }}>
                  {x.t}
                </p>
                <p className={`${inter} mt-2 text-sm md:text-base leading-relaxed text-[#0a0a0a]/70`}>{x.b}</p>
                <p className={`${inter} mt-3 text-xs text-[#0a0a0a]/60`}>From: {x.from.join(", ").toLowerCase()}</p>
              </div>
              <div>
                <p className={`${inter} text-xs text-[#0a0a0a]/60`}>What it means for Nibnote</p>
                <p className={`${inter} mt-2 text-sm md:text-base leading-relaxed text-[#0a0a0a]/85`}>{x.so}</p>
              </div>
            </motion.li>
          ))}
        </ol>
        <motion.p {...reveal} className={`${inter} max-w-3xl border-t border-black/10 pt-6 text-sm leading-relaxed text-[#0a0a0a]/60`}>
          The limits: a small group of people I already knew, unstructured and not recorded. That is
          enough to choose a direction, not to prove one.
        </motion.p>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- 03 decisions */

function DecisionText({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="max-w-2xl">
      <h3 className={`${inter} text-xl md:text-2xl font-medium tracking-tight text-[#0a0a0a]`}>{title}</h3>
      <p className={`${inter} mt-3 text-sm md:text-base leading-relaxed text-[#0a0a0a]/70`}>{children}</p>
    </div>
  );
}

const label = `${inter} text-xs text-[#0a0a0a]/60`;

/* The same words three ways: the points that are saved, then each app's drawing of them. */
function StrokeFormat() {
  const reduced = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const show = reduced || seen;
  return (
    <div ref={ref} className="rounded-3xl bg-[#eceae5] p-5 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-5 md:gap-6">
        <figure className="flex flex-col">
          <div className="flex flex-1 items-center rounded-2xl bg-white p-5 md:p-8 ring-1 ring-black/[0.05]">
            <svg viewBox={`0 0 ${INK_BOX[0]} ${INK_BOX[1]}`} className="block w-full" role="img" aria-label="The handwritten words left ventricle, shown as the points that make up each stroke">
              {INK_PATHS.map((d, i) => (
                <motion.path
                  key={i}
                  d={d}
                  fill="none"
                  stroke={NAVY}
                  strokeOpacity={0.16}
                  strokeWidth={3.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={false}
                  animate={{ pathLength: show ? 1 : 0, opacity: show ? 1 : 0 }}
                  transition={reduced ? { duration: 0 } : { duration: 0.35, delay: 0.2 + i * 0.09, ease: "easeOut" }}
                />
              ))}
              {INK_POINTS.map(([x, y], i) => (
                <motion.circle
                  key={i}
                  cx={x}
                  cy={y}
                  r={0.62}
                  fill={CORAL}
                  initial={false}
                  animate={{ opacity: show ? 1 : 0 }}
                  transition={reduced ? { duration: 0 } : { duration: 0.2, delay: 0.25 + i * 0.009 }}
                />
              ))}
            </svg>
          </div>
          <figcaption className={`${label} mt-3`}>What is saved: {INK_POINTS.length} points in {INK_PATHS.length} strokes</figcaption>
        </figure>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-1">
          {[
            { src: "word-ipad2", name: "What the iPad draws" },
            { src: "word-web2", name: "What the browser draws" },
          ].map((x) => (
            <figure key={x.src}>
              <Image
                src={`/projects/nibnote/${x.src}.jpg`}
                alt={`${x.name}: the words left ventricle, circled in coral`}
                width={978}
                height={456}
                sizes="(max-width: 768px) 45vw, 360px"
                className="block w-full h-auto rounded-2xl ring-1 ring-black/[0.05]"
              />
              <figcaption className={`${label} mt-2`}>{x.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className={`${label} mr-1`}>Each point keeps its</span>
        {["position", "pressure", "tilt", "direction", "time", "width"].map((x) => (
          <span key={x} className={`${inter} rounded-full bg-white px-3 py-1 text-xs text-[#0a0a0a]/75 ring-1 ring-black/[0.05]`}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

/* The real thing, filmed: ink going one way, typed text coming back the other. */
function SyncClip() {
  return (
    <figure className="rounded-3xl bg-[#eceae5] p-3 md:p-5">
      <Clip
        name="sync"
        w={1600}
        h={1000}
        label="Filmed on a desk, with the iPad on the left and the browser on the right. The words from lungs are written on the iPad with a Pencil and appear in the browser. Then a reminder is typed in the browser and appears on the iPad."
      />
      <figcaption className={`${label} px-1 pb-1 pt-4 md:px-2`}>
        Filmed on my desk at real speed. First I write on the iPad, then I type in the browser.
      </figcaption>
    </figure>
  );
}

/* A choice and what it was chosen over. */
function Rejected({ items }: { items: { what: string; why: string }[] }) {
  return (
    <dl className="max-w-2xl">
      {items.map((x) => (
        <div key={x.what} className="grid grid-cols-1 gap-1 border-t border-black/10 py-3 sm:grid-cols-[13rem_1fr] sm:gap-6">
          <dt className={`${inter} text-sm text-[#0a0a0a]/60`}>
            Not <span className="text-[#0a0a0a]/85">{x.what}</span>
          </dt>
          <dd className={`${inter} text-sm leading-relaxed text-[#0a0a0a]/75`}>{x.why}</dd>
        </div>
      ))}
    </dl>
  );
}

/* What the conversations say about a decision that was already made. Nobody has
 * tested these, so this must never read as validation. */
function Verdict({ children }: { children: React.ReactNode }) {
  return (
    <p className={`${inter} max-w-2xl border-l-2 pl-4 text-sm leading-relaxed text-[#0a0a0a]/75`} style={{ borderColor: CORAL }}>
      <span className="font-medium text-[#0a0a0a]">What I heard since: </span>
      {children}
    </p>
  );
}

function SectionDecisions() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Eyebrow>03 · Three decisions</Eyebrow>
        <Headline>No exporting, no second app</Headline>
        <p className={`${body} mt-6 max-w-3xl`}>
          I made these for myself, before the conversations, and nobody has tested them yet. So each
          one ends with what I have heard since, including where it falls short.
        </p>
      </motion.div>

      <div className="mt-12 flex flex-col gap-16 md:gap-20">
        <motion.div {...reveal} className="flex flex-col gap-6">
          <DecisionText title="Open it in a browser, with nothing to install">
            The laptop in this story usually belongs to someone else: an employer, or a college. So the
            laptop half of Nibnote is a web page you can write on, not only read.
          </DecisionText>
          <SyncClip />
          <Rejected
            items={[
              { what: "a Windows app", why: "It cannot be installed on a locked-down laptop, which was the whole problem." },
              { what: "a read-only viewer", why: "You could see the sketch, but you would still need a second app to work with it." },
            ]}
          />
          <Verdict>
            an iPad and a college Windows laptop is the same pair of devices. The direction looks
            right. Whether it feels easier than exporting is untested.
          </Verdict>
        </motion.div>

        <motion.div {...reveal} className="flex flex-col gap-6">
          <DecisionText title="Save the strokes, not a picture of them">
            An exported sketch is finished: you can look at it, but not carry on drawing. Nibnote saves
            the points of every stroke, so each device can draw the line again and keep it editable.
          </DecisionText>
          <StrokeFormat />
          <Rejected
            items={[
              { what: "Apple’s own ink format", why: "The easy choice on the iPad, but only Apple devices can open it. This one cost extra work there." },
            ]}
          />
          <Verdict>
            people are tired of features that work less well on the other device. Mine has that flaw
            too: the browser draws thin lines heavier than the iPad does.
          </Verdict>
        </motion.div>

        <motion.div {...reveal} className="flex flex-col gap-6">
          <DecisionText title="Let sketches and text share one page">
            Handwriting, drawings and typed text sit together, and any of it can be picked up, moved or
            resized. A label can move next to the thing it explains.
          </DecisionText>
          <div className="rounded-3xl bg-[#eceae5] p-3 md:p-5">
            <Clip
              name="web-move2"
              w={1920}
              h={1200}
              label="The web client: a handwritten note beside a sketch of the heart is circled, moved up beside the typed notes and made larger"
            />
          </div>
          <Verdict>
            one place for notes and drawings is what people asked for. For real drawing, a pencil for
            shading is still missing.
          </Verdict>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 04 next */

/* "Before" is what was left of the original roadmap in the spec (M8 and M9). */
const BEFORE = ["Search your handwriting", "Turn handwriting into text", "Release in the App Store"];
const AFTER = [
  { t: "Make the browser and the iPad equal", b: "The same line weight, the same tidy shapes, and working offline on both.", isNew: true },
  { t: "Add a pencil for shading", b: "So a sketch does not need a drawing app.", isNew: true },
  { t: "Search your handwriting", b: "Still useful, but nobody asked for it.", isNew: false },
];

function SectionNext() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Eyebrow>04 · What it changes</Eyebrow>
        <Headline>The conversations reordered my list</Headline>
      </motion.div>
      <motion.div {...reveal} className="mt-10 grid grid-cols-1 gap-8 rounded-3xl bg-[#eceae5] p-6 md:grid-cols-[1fr_1.7fr] md:gap-14 md:p-10">
        <div>
          <h3 className={`${inter} text-sm font-medium text-[#0a0a0a]/65`}>What I planned next</h3>
          <ol className="mt-4">
            {BEFORE.map((x, i) => (
              <li key={x} className={`${inter} flex gap-4 border-t border-black/10 py-3 text-sm md:text-base text-[#0a0a0a]/60`}>
                <span className="tabular-nums">{i + 1}</span>
                {x}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className={`${inter} text-sm font-medium text-[#0a0a0a]`}>What comes next now</h3>
          <ol className="mt-4">
            {AFTER.map((x, i) => (
              <li key={x.t} className={`${inter} flex gap-4 border-t border-black/10 py-3 text-base md:text-lg text-[#0a0a0a]`}>
                <span className="tabular-nums" style={{ color: NAVY }}>
                  {i + 1}
                </span>
                <span className="flex-1">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-medium">
                    {x.t}
                    {x.isNew && (
                      <span className="rounded-full px-2 py-0.5 text-xs font-medium" style={{ backgroundColor: CORAL, color: NAVY }}>
                        New
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#0a0a0a]/70">{x.b}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </motion.div>
      <motion.p {...reveal} className={`${body} mt-8 max-w-3xl`}>
        Before building any of it, I want to watch a few students sketch on the iPad, then find and
        finish that page on a Windows laptop. If they reach for export, I have not solved it.
      </motion.p>
      <motion.p {...reveal} className={`${body} mt-5 max-w-3xl`}>
        At LocalBitcoins, fifty interviews came before the redesign. Here the conversations came
        second, and they still changed the plan. Next time, they come first.
      </motion.p>
    </section>
  );
}

/* ------------------------------------------------------------------- close */

function SectionClose({ closing }: { closing?: string }) {
  const reveal = useReveal();
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20 md:pb-28">
      <motion.div {...reveal} className="rounded-3xl p-8 md:p-14" style={{ backgroundColor: NAVY }}>
        <p className={`${inter} text-[10px] tracking-widest uppercase text-white/50 mb-5`}>The takeaway</p>
        <p
          className={`${inter} font-semibold tracking-tight text-white max-w-3xl`}
          style={{ fontSize: "clamp(1.6rem, 3.4vw, 2.5rem)", lineHeight: 1.15 }}
        >
          {closing ?? "Building it took four days. Finding out who it was for took talking to people."}
        </p>
        <a
          href="https://nibnote.app"
          target="_blank"
          rel="noopener noreferrer"
          className={`${inter} mt-8 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium`}
          style={{ backgroundColor: CORAL, color: NAVY }}
        >
          Try Nibnote <span aria-hidden>↗</span>
        </a>
      </motion.div>
    </section>
  );
}

export default function NibnoteBody({ closing }: { closing?: string }) {
  return (
    <>
      <SectionWhy />
      <SectionResearch />
      <SectionDecisions />
      <SectionNext />
      <SectionClose closing={closing} />
    </>
  );
}
