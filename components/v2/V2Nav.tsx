"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const ACCENT = "#3631F5";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const getLenis = () => (typeof window !== "undefined" ? (window as any).__lenis : undefined);

function scrollToId(id: string) {
  const el = document.querySelector(id);
  if (!el) return;
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(el as HTMLElement, { duration: 1.1 }); // the sections carry their own scroll margin
  else el.scrollIntoView({ behavior: "smooth" });
}

function scrollTop() {
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(0, { duration: 1.1 });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

const scrollItems = [
  { label: "Home", target: "#top" },
  { label: "Work", target: "#work" },
];

const pageItems = [
  { label: "Playground", href: "/playground" },
  { label: "About", href: "/about" },
];

const phoneLink =
  "block rounded-[20px] px-5 py-3.5 font-[family-name:var(--font-inter)] text-lg font-medium tracking-tight text-[#0a0a0a] active:bg-black/5";

export default function V2Nav() {
  const [hovered, setHovered] = useState<number | null>(null);
  const pathname = usePathname();
  const onHome = pathname === "/";

  /* Phone menu. It remembers the page it was opened on, so it closes by itself when the page changes. */
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);
  const bar = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onPress = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpenOn(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenOn(null);
      menuButton.current?.focus();
    };
    document.addEventListener("pointerdown", onPress);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPress);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleScroll = (e: React.MouseEvent, target: string) => {
    close();
    if (!onHome) return; // let the anchor navigate to "/#..."
    e.preventDefault();
    if (target === "#top") scrollTop();
    else scrollToId(target);
  };

  const handleContact = (e: React.MouseEvent) => {
    close();
    if (!onHome) return;
    e.preventDefault();
    scrollToId("#contact");
  };

  return (
    <div ref={bar} className="fixed top-6 left-0 right-0 z-50 px-6 md:top-7">
      <nav className="mx-auto max-w-[976px] flex items-center justify-between gap-4 rounded-full border border-black/5 bg-white/80 backdrop-blur-md pl-5 pr-2 py-2 shadow-[0_6px_24px_-12px_rgba(0,0,0,0.25)]">
        {/* Logo */}
        <Link
          href="/"
          onClick={(e) => { close(); if (onHome) { e.preventDefault(); scrollTop(); } }}
          className="flex items-center gap-2 cursor-none"
        >
          {/* Same mark as the browser tab icon: app/favicon.ico, icon.png and apple-icon.png */}
          <svg viewBox="0 0 64 64" aria-hidden="true" className="h-6 w-6 shrink-0">
            <rect width="64" height="64" rx="14" fill={ACCENT} />
            <text x="9.2" y="47.3" fontSize="56.3" fontWeight="600" letterSpacing="-2.25" fill="#fff" className="font-[family-name:var(--font-inter)]">a.</text>
          </svg>
          <span className="font-[family-name:var(--font-inter)] font-semibold tracking-tight text-[#0a0a0a]">
            ahmed.
          </span>
        </Link>

        {/* Links + CTA */}
        <div className="flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
          {scrollItems.map((it, i) => (
            <a
              key={it.label}
              href={onHome ? it.target : `/${it.target}`}
              onClick={(e) => handleScroll(e, it.target)}
              onMouseEnter={() => setHovered(i)}
              className="relative px-4 py-2 cursor-none hidden sm:block"
            >
              {hovered === i && (
                <motion.span
                  layoutId="v2-nav-pill"
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: ACCENT + "14" }}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span
                className="relative z-10 font-[family-name:var(--font-inter)] text-sm transition-colors duration-200"
                style={{ color: hovered === i ? ACCENT : "rgba(10,10,10,0.6)" }}
              >
                {it.label}
              </span>
            </a>
          ))}

          {pageItems.map((it, n) => {
            const i = scrollItems.length + n;
            return (
              <Link
                key={it.href}
                href={it.href}
                onMouseEnter={() => setHovered(i)}
                className="relative px-4 py-2 cursor-none hidden sm:block"
              >
                {hovered === i && (
                  <motion.span
                    layoutId="v2-nav-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: ACCENT + "14" }}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span
                  className="relative z-10 font-[family-name:var(--font-inter)] text-sm transition-colors duration-200"
                  style={{ color: hovered === i ? ACCENT : "rgba(10,10,10,0.6)" }}
                >
                  {it.label}
                </span>
              </Link>
            );
          })}

          <a
            href={onHome ? "#contact" : "/#contact"}
            onClick={handleContact}
            className="ml-1 whitespace-nowrap rounded-full px-4 py-2 sm:px-5 font-[family-name:var(--font-inter)] text-sm font-medium text-white transition-transform duration-200 hover:scale-[1.03] cursor-none"
            style={{ backgroundColor: ACCENT }}
          >
            Contact me
          </a>

          {/* Phone menu button: 44px to tap, drawn as a smaller circle */}
          <button
            ref={menuButton}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="phone-menu"
            onClick={() => setOpenOn(open ? null : pathname)}
            className="-my-1 -mr-1 grid h-11 w-11 place-items-center rounded-full sm:hidden"
          >
            <span className="relative h-9 w-9 rounded-full bg-[#0a0a0a]/[0.06]">
              {[-3, 3].map((y) => (
                <motion.span
                  key={y}
                  className="absolute left-[10px] top-[17px] h-[2px] w-4 rounded-full bg-[#0a0a0a]"
                  initial={false}
                  animate={open ? { y: 0, rotate: y < 0 ? 45 : -45 } : { y, rotate: 0 }}
                  transition={{ duration: reduce ? 0 : 0.2 }}
                />
              ))}
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="phone-menu"
            aria-label="Menu"
            initial={{ opacity: 0, y: reduce ? 0 : -8, scale: reduce ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : -8, scale: reduce ? 1 : 0.98 }}
            transition={{ duration: reduce ? 0 : 0.18, ease: "easeOut" }}
            className="absolute left-4 right-4 top-full mt-2 origin-top rounded-[28px] border border-black/5 bg-white p-2 shadow-[0_24px_48px_-20px_rgba(0,0,0,0.35)] sm:hidden"
          >
            {scrollItems.map((it) => (
              <a
                key={it.label}
                href={onHome ? it.target : `/${it.target}`}
                onClick={(e) => handleScroll(e, it.target)}
                className={phoneLink}
              >
                {it.label}
              </a>
            ))}
            {pageItems.map((it) => {
              const here = pathname === it.href;
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  onClick={close}
                  aria-current={here ? "page" : undefined}
                  className={phoneLink}
                  style={here ? { color: ACCENT, backgroundColor: ACCENT + "14" } : undefined}
                >
                  {it.label}
                </Link>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
