"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

/* Nibnote case study.
 *
 * Same frame as LocalBitcoinsBody (cream, #eceae5 cards, portfolio blue for
 * structure, Inter) with Nibnote's navy and coral as the product accents.
 *
 * Facts come from the Nibnote spec, its git history and the accessibility audit. */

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

function useReveal() {
  const reduced = useReducedMotion();
  return reduced
    ? {}
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, margin: "-12%" },
        variants: fadeUp,
      };
}

function useStagger() {
  const reduced = useReducedMotion();
  return (i: number, step = 0.08) =>
    reduced
      ? {}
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

function Shot({ src, w, h, alt, caption }: { src: string; w: number; h: number; alt: string; caption?: string }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-3xl bg-[#eceae5] p-3 md:p-4">
        <Image
          src={src}
          alt={alt}
          width={w}
          height={h}
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="block w-full h-auto rounded-2xl"
        />
      </div>
      {caption && <figcaption className={`${inter} mt-3 text-xs text-[#0a0a0a]/45`}>{caption}</figcaption>}
    </figure>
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
            I need them at work, on a Windows laptop where I cannot install anything. Every note
            app I tried made me pick a side: great Pencil support locked inside Apple, or a browser
            app that treats handwriting as an afterthought.
          </p>
          <p className={body}>
            So the brief was personal, not a market gap: write on the iPad, open the same page in
            any browser a second later, and keep editing it there.
          </p>
        </motion.div>
        <motion.div {...reveal} className="rounded-3xl bg-[#eceae5] p-6 md:p-8 self-start">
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
      <motion.div {...reveal} className="mt-12">
        <Shot
          src="/projects/nibnote/cross-device.jpg"
          w={2300}
          h={930}
          alt="Illustration: handwriting on an iPad appears on a laptop and a phone"
          caption="The promise in one picture, from the nibnote.app front page."
        />
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------- 02 the spec */

const DECISIONS = [
  {
    title: "A neutral stroke format, not Apple’s",
    body: "PencilKit saves ink as an opaque Apple blob. I had every stroke stored as plain points with pressure, tilt and timing instead, before the web client existed. It cost a converter on the iPad. It is the only reason a browser can draw the same ink at all.",
  },
  {
    title: "Nine paper colours, none of them dark",
    body: "Dark paper looks great in a mockup and breaks the moment you write on it: black ink and default black text vanish. So the palette stops at light tones, and dark mode changes everything around the page while the page stays paper.",
  },
  {
    title: "Selection in pen blue, in both themes",
    body: "On paper that never goes dark, the brand’s periwinkle would disappear in dark mode and navy would be mistaken for ink. Frames, handles and ticks use the design system’s pen blue everywhere, so a selection never looks like something you wrote.",
  },
  {
    title: "Handwriting as one layer, not hundreds",
    body: "The first layers list showed a row per stroke. A single word is many strokes, so the list was useless. Strokes written close together now collapse into one Handwriting layer per run of writing, while shapes keep a row each.",
  },
];

const TYPES = [
  { name: "Stroke", holds: "Points, pressure, tilt", folded: "Shapes", how: "pen strokes tracing a clean outline" },
  { name: "Text box", holds: "Rich text, fixed width", folded: "Emoji", how: "tiny text boxes, enlarged" },
  { name: "Image", holds: "A stored picture", folded: null, how: null },
];

function ObjectModel() {
  const stagger = useStagger();
  return (
    <div className="rounded-3xl bg-[#eceae5] p-6 md:p-10">
      <p className={`${inter} text-[10px] tracking-widest uppercase text-[#0a0a0a]/40`}>
        The rule underneath: do not add object types
      </p>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {TYPES.map((t, i) => (
          <motion.div key={t.name} {...stagger(i)} className="flex flex-col gap-3">
            <div className="rounded-2xl bg-white p-5 ring-1 ring-black/[0.05]">
              <p className={`${inter} text-base font-medium`} style={{ color: NAVY }}>
                {t.name}
              </p>
              <p className={`${inter} mt-1 text-xs text-[#0a0a0a]/50`}>{t.holds}</p>
            </div>
            {t.folded ? (
              <div className="flex items-start gap-3 pl-5">
                <span className={`${inter} text-sm leading-none mt-0.5`} style={{ color: CORAL }}>
                  ↳
                </span>
                <p className={`${inter} text-sm text-[#0a0a0a]/65 leading-snug`}>
                  <span className="font-medium text-[#0a0a0a]">{t.folded}</span> are {t.how}
                </p>
              </div>
            ) : (
              <p className={`${inter} pl-5 text-sm text-[#0a0a0a]/35`}>Nothing folded in yet</p>
            )}
          </motion.div>
        ))}
      </div>
      <p className={`${inter} mt-8 max-w-2xl text-sm leading-relaxed text-[#0a0a0a]/55`}>
        Every new object type would need drawing, moving, resizing, erasing, syncing and layering,
        twice, once per client. Folding new features into the three that exist meant shapes and
        emoji worked everywhere on the day they shipped.
      </p>
    </div>
  );
}

function SectionSpec() {
  const reveal = useReveal();
  const stagger = useStagger();
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Eyebrow>02 · The spec is the design</Eyebrow>
        <Headline>When anything can be built, deciding is the work</Headline>
        <p className={`${body} mt-6 max-w-3xl`}>
          There are no wireframes for Nibnote. The design artifact is a 260-line specification: the
          data model, the sync rules, the toolbar, the stacking order, every decision with its
          reason. Four of them carried the most weight.
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
        {DECISIONS.map((d, i) => (
          <motion.div key={d.title} {...stagger(i, 0.06)}>
            <p className={`${inter} text-lg md:text-xl font-medium tracking-tight text-[#0a0a0a]`}>
              {d.title}
            </p>
            <p className={`${inter} mt-3 text-sm md:text-base leading-relaxed text-[#0a0a0a]/70`}>{d.body}</p>
          </motion.div>
        ))}
      </div>

      <motion.div {...reveal} className="mt-14">
        <ObjectModel />
      </motion.div>

      <motion.div {...reveal} className="mt-14">
        <Shot
          src="/projects/nibnote/app-web.jpg"
          w={2244}
          h={940}
          alt="Nibnote in a browser: pages and layers in the sidebar beside a page mixing typed notes, handwriting and a hand-drawn flow"
          caption="The web client: typed text, ink and shapes on one page, with the layers list on the left."
        />
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------ 03 the speed */

const DAYS = [
  { day: "Oct 11", commits: 20, note: "Ink canvas, text, sync and a working web client" },
  { day: "Oct 12", commits: 41, note: "Covers, shapes, emoji, layers, search, undo, account deletion" },
  { day: "Oct 13", commits: 6, note: "A public front page" },
  { day: "Oct 14", commits: 3, note: "The design system, on both clients" },
];
const MAX_COMMITS = Math.max(...DAYS.map((d) => d.commits));

function SectionSpeed() {
  const reveal = useReveal();
  const stagger = useStagger();
  const reduced = useReducedMotion();
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Eyebrow>03 · Four days</Eyebrow>
        <Headline>Seventy commits from template to live</Headline>
        <p className={`${body} mt-6 max-w-3xl`}>
          From an empty Xcode template to an iPad app and a web client at nibnote.app, in sync,
          took four days. The interesting part is not the speed. It is what the speed let me do
          with my mind.
        </p>
      </motion.div>

      <motion.div {...reveal} className="mt-10 rounded-3xl bg-[#eceae5] p-6 md:p-10">
        <div className="flex flex-col gap-5">
          {DAYS.map((d, i) => (
            <div key={d.day} className="grid grid-cols-[64px_1fr] md:grid-cols-[80px_1fr_1.2fr] gap-x-4 gap-y-1 items-center">
              <span className={`${inter} text-sm text-[#0a0a0a]/50 tabular-nums`}>{d.day}</span>
              <div className="h-7 rounded-full bg-white/70 overflow-hidden">
                <motion.div
                  className="h-full rounded-full flex items-center justify-end pr-3"
                  style={{ backgroundColor: NAVY, width: `${Math.max(12, (d.commits / MAX_COMMITS) * 100)}%`, originX: 0 }}
                  initial={reduced ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.1, ease }}
                >
                  <span className={`${inter} text-xs text-white tabular-nums`}>{d.commits}</span>
                </motion.div>
              </div>
              <span className={`${inter} col-start-2 md:col-start-3 text-sm text-[#0a0a0a]/65`}>{d.note}</span>
            </div>
          ))}
        </div>
        <p className={`${inter} mt-6 text-xs text-[#0a0a0a]/40`}>Commits per day, from the project’s git history.</p>
      </motion.div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
        {[
          {
            t: "Trying was cheap, so I tried",
            b: "Paper textures, grain, canvas and laid paper, were built and removed on the same day. Seeing them on a real page settled a debate a mockup would have dragged out.",
          },
          {
            t: "Fixing the real problem first",
            b: "The marketing front page exists because my work laptop’s web filter blocked the bare sign-in form as phishing. The filter blocked it on October 13, and the front page was live that same day.",
          },
          {
            t: "Renaming without fear",
            b: "InkNotes became Nibnote on day two, because the App Store already had several InkNote apps. Name, domain and both clients changed in the same day’s work.",
          },
        ].map((x, i) => (
          <motion.div key={x.t} {...stagger(i, 0.06)}>
            <p className={`${inter} text-base md:text-lg font-medium tracking-tight text-[#0a0a0a]`}>{x.t}</p>
            <p className={`${inter} mt-3 text-sm md:text-base leading-relaxed text-[#0a0a0a]/65`}>{x.b}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- 04 the cost */

const ISSUES = [
  { what: "Heading order jumps from H1 to H4: the decorative app mockup’s sidebar is announced as real structure", rule: "WCAG 1.3.1", fix: true },
  { what: "The headline’s last word rotates every 2.6 seconds with nothing telling a screen reader", rule: "WCAG 4.1.2", fix: true },
  { what: "7 of 15 illustrations neither labelled nor hidden from assistive tech", rule: "WCAG 1.1.1", fix: false },
  { what: "“Log in” is a 43 × 23 px target", rule: "WCAG 2.5.8", fix: false },
  { what: "No skip link past the navigation", rule: "WCAG 2.4.1", fix: false },
];

function SectionCost() {
  const reveal = useReveal();
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Eyebrow>04 · What it cost</Eyebrow>
        <Headline>Speed moves the bottleneck to review</Headline>
        <p className={`${body} mt-6 max-w-3xl`}>
          Code arrives faster than anyone can check it. So I audited my own product the way I would
          audit a client’s: Nielsen’s heuristics with severity ratings, plus WCAG 2.2 AA. The front
          page passes colour contrast with zero failures. It also had problems I had walked straight
          past.
        </p>
      </motion.div>

      <motion.div {...reveal} className="mt-10 rounded-3xl bg-[#eceae5] p-2 md:p-3">
        <ul className="flex flex-col">
          {ISSUES.map((x) => (
            <li
              key={x.rule + x.what}
              className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-1 md:gap-6 px-4 md:px-6 py-4 border-b border-black/[0.06] last:border-b-0"
            >
              <span className={`${inter} text-sm md:text-base text-[#0a0a0a]/80`}>{x.what}</span>
              <span className={`${inter} text-xs md:text-sm tabular-nums whitespace-nowrap`} style={{ color: x.fix ? CORAL : "rgba(10,10,10,0.45)" }}>
                {x.rule}
                {x.fix ? " · fix first" : ""}
              </span>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.p {...reveal} className={`${inter} mt-10 max-w-3xl text-sm md:text-base leading-relaxed text-[#0a0a0a]/55`}>
        Two things are written in the spec as untested and stay that way until I check them by hand:
        shapes drawn on the iPad may come out tiny, and account deletion has never run against a
        real account. Shipping fast is only honest if you keep a list like this.
      </motion.p>
    </section>
  );
}

/* --------------------------------------------------------- 05 differently */

function SectionNext() {
  const reveal = useReveal();
  const stagger = useStagger();
  const items = [
    {
      t: "Talk to people before building, not after",
      b: "Everything here was designed for one user: me. Interviews with people who sketch on an iPad and work on someone else’s laptop are next, and I expect them to overturn at least one decision on this page.",
    },
    {
      t: "Test on real hardware",
      b: "A simulator cannot test Pencil pressure, palm rejection or hover. The parts of the app that matter most are the parts I have checked least.",
    },
    {
      t: "Answer the open question",
      b: "Is an installable web app enough on Windows, or does it need a real installer? The spec leaves it open on purpose until I have used it long enough to know.",
    },
  ];
  return (
    <section className={section}>
      <motion.div {...reveal}>
        <Eyebrow>05 · What I’d do differently</Eyebrow>
        <Headline>Fast is not the same as validated</Headline>
      </motion.div>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
        {items.map((x, i) => (
          <motion.div key={x.t} {...stagger(i, 0.06)}>
            <p className={`${inter} text-base md:text-lg font-medium tracking-tight text-[#0a0a0a]`}>{x.t}</p>
            <p className={`${inter} mt-3 text-sm md:text-base leading-relaxed text-[#0a0a0a]/65`}>{x.b}</p>
          </motion.div>
        ))}
      </div>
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
          {closing ?? "When implementation costs almost nothing, judgment becomes the constraint."}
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
      <SectionSpec />
      <SectionSpeed />
      <SectionCost />
      <SectionNext />
      <SectionClose closing={closing} />
    </>
  );
}
