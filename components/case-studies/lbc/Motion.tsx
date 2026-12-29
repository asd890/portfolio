"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "../useReducedMotionSafe";

/* Ahmed's two original promo videos (2022), staged the way the rest of the page stages the
 * brand: the hero blue with the sun rays, and each video as a post on a phone. The setting is
 * made for this portfolio; the videos are untouched. They have no sound. They play muted and
 * looping while the scene is on screen, stop when it leaves, and never play by themselves
 * for people who ask for reduced motion. A button pauses and plays both. */

const inter = "font-[family-name:var(--font-inter)]";
const M = "/projects/lbc-brand/motion";

const POSTS = [
  {
    id: "app",
    src: `${M}/app-promo.mp4`,
    poster: `${M}/app-promo-cover.jpg`,
    text: "Get it now and start trading instantly!",
    alt: "The app promo: phones slide in with the headlines Trade Faster, Secure Trades and Global, then the app store buttons",
    place: "left-[27%] sm:left-[35%] -rotate-3",
  },
  {
    id: "web",
    src: `${M}/web-promo.mp4`,
    poster: `${M}/web-promo-poster.jpg`,
    text: "LocalBitcoins’ new website is out now!",
    alt: "The new website promo: a laptop opens on the new LocalBitcoins site while localbitcoins.com is typed into a search bar",
    place: "left-[73%] sm:left-[65%] rotate-3",
  },
];

const STORIES: { bg: string; img?: string }[] = [
  { bg: "#006EB9", img: "/projects/lbc-brand/parts/pin-white.webp" },
  { bg: "#F5821F", img: "/projects/lbc-brand/parts/woman.webp" },
  { bg: "#006EB9", img: "/projects/lbc-brand/parts/man.webp" },
  { bg: "#00375D" },
  { bg: "#E26C60" },
];

function Icon({ d }: { d: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-[7cqw] w-[7cqw]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

function Phone({ p, setRef }: { p: (typeof POSTS)[number]; setRef: (el: HTMLVideoElement | null) => void }) {
  return (
    <div className={`absolute top-1/2 w-[42cqw] -translate-x-1/2 -translate-y-1/2 sm:w-[24cqw] ${p.place}`}>
      {/* The phone body. Everything inside is sized to the phone. */}
      <div
        className="rounded-[13%/6%] bg-[#0d1b2a] p-[3.2%] shadow-[0_3cqw_6cqw_-1cqw_rgba(0,25,50,.55)]"
        style={{ containerType: "inline-size" }}
      >
        <div className={`${inter} relative overflow-hidden rounded-[10.5%/4.9%] bg-white text-[#0d1b2a]`} style={{ aspectRatio: "9 / 19" }}>
          {/* Status bar and notch */}
          <div className="flex items-center justify-between px-[8cqw] pt-[3.5cqw] text-[3.6cqw] font-semibold">
            <span>9:41</span>
            <span className="absolute left-1/2 top-[2.4cqw] h-[6cqw] w-[28cqw] -translate-x-1/2 rounded-full bg-[#0d1b2a]" />
            <span className="h-[2.6cqw] w-[5cqw] rounded-[0.6cqw] border border-current" />
          </div>
          {/* Top bar and stories */}
          <div className="mt-[5cqw] flex items-center justify-between px-[4cqw]">
            <span className="text-[5.4cqw] font-bold tracking-tight">Home</span>
            <span className="flex gap-[3cqw] text-[#0d1b2a]">
              <Icon d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
              <Icon d="M21 4 10 14M21 4l-7 17-4-7-7-4 18-6Z" />
            </span>
          </div>
          <div className="mt-[3.5cqw] flex gap-[3cqw] overflow-hidden px-[4cqw] pb-[3cqw]">
            {STORIES.map((st, k) => (
              <span key={k} className="flex shrink-0 flex-col items-center gap-[1.2cqw]">
                <span className="rounded-full p-[0.7cqw]" style={{ background: "linear-gradient(135deg,#F5821F,#006EB9)" }}>
                  <span className="block h-[13cqw] w-[13cqw] overflow-hidden rounded-full border-[0.8cqw] border-white" style={{ background: st.bg }}>
                    {st.img && <Image src={st.img} alt="" width={120} height={120} sizes="40px" className="h-full w-full object-cover object-top" />}
                  </span>
                </span>
                <span className="h-[1.4cqw] w-[9cqw] rounded-full bg-[#0d1b2a]/10" />
              </span>
            ))}
          </div>
          {/* The post */}
          <div className="mt-[1cqw] flex items-center gap-[2.5cqw] border-t border-[#0d1b2a]/[0.06] px-[4cqw] pt-[3cqw]">
            <span className="flex h-[9cqw] w-[9cqw] items-center justify-center rounded-full bg-[#006EB9]">
              <Image src="/projects/lbc-brand/parts/pin-white.webp" alt="" width={180} height={240} sizes="24px" className="h-[5.6cqw] w-auto" />
            </span>
            <span className="text-[3.9cqw] font-semibold">localbitcoins</span>
            <span className="ml-auto text-[5cqw] leading-none text-[#0d1b2a]/50">···</span>
          </div>
          <div className="relative mt-[3cqw] aspect-square w-full bg-[#eef2f6]">
            <video
              ref={setRef}
              src={p.src}
              poster={p.poster}
              muted
              loop
              playsInline
              preload="none"
              aria-label={p.alt}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center gap-[3.5cqw] px-[4cqw] pt-[3cqw] text-[#0d1b2a]">
            <Icon d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
            <Icon d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4A8 8 0 1 1 20 12Z" />
            <Icon d="M21 4 10 14M21 4l-7 17-4-7-7-4 18-6Z" />
          </div>
          <p className="px-[4cqw] pt-[2.5cqw] text-[3.6cqw] leading-snug">
            <span className="font-semibold">localbitcoins</span> {p.text}
          </p>
          {/* The start of the next post */}
          <div className="mt-[5cqw] flex items-center gap-[2.5cqw] px-[4cqw]">
            <span className="h-[9cqw] w-[9cqw] rounded-full bg-[#F5821F]" />
            <span className="h-[2.2cqw] w-[24cqw] rounded-full bg-[#0d1b2a]/12" />
          </div>
          <div className="mt-[3cqw] h-[40cqw] w-full bg-[#DCEDFA]" />
        </div>
      </div>
    </div>
  );
}

export default function Motion() {
  const box = useRef<HTMLDivElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const reduce = useReducedMotionSafe();
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  // Play only while the scene is on screen.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // People who ask for reduced motion start paused; they can still press play.
  useEffect(() => {
    if (reduce) setPaused(true);
  }, [reduce]);
  useEffect(() => {
    vids.current.forEach((v) => {
      if (!v) return;
      if (inView && !paused) void v.play().catch(() => {});
      else v.pause();
    });
  }, [inView, paused]);

  return (
    <div
      ref={box}
      className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl sm:aspect-[16/10]"
      style={{ containerType: "inline-size", background: "radial-gradient(110% 110% at 50% 30%, #45adf5 0%, #0a78c6 30%, #00598f 66%, #00375D 100%)" }}
    >
      {/* The sun rays, rising from the bottom middle, as in the hero. */}
      <svg aria-hidden viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <circle cx="500" cy="1040" r="620" fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="161" strokeDasharray="174 66" />
        <circle cx="500" cy="1040" r="434" fill="rgba(255,255,255,.07)" />
      </svg>

      {POSTS.map((p, i) => (
        <Phone key={p.id} p={p} setRef={(el) => { vids.current[i] = el; }} />
      ))}

      <button
        type="button"
        onClick={() => setPaused((x) => !x)}
        aria-label={paused ? "Play the videos" : "Pause the videos"}
        className={`${inter} absolute bottom-3 right-3 flex min-h-11 cursor-none items-center gap-2 rounded-full bg-white/90 px-4 text-sm font-medium text-[#00375D] shadow-md backdrop-blur transition hover:bg-white md:bottom-4 md:right-4`}
      >
        {paused ? (
          <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" /></svg>
        ) : (
          <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
        )}
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
