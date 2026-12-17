import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import Cursor from "@/components/ui/Cursor";

/* Self-hosted rather than next/font/google. The Google loader fetches CSS at
 * build time and intermittently received a font URL it could not parse, which
 * failed the build at random. This is the same variable file Google serves,
 * Latin subset only: the site uses no other script, and its arrows and check
 * mark were never in any Google subset, so they render in the system font as
 * before. One variable file covers every weight. Inter is OFL.
 * Playfair Display was dropped: nothing has used it since the v2 redesign, but
 * it was still preloaded on every page. */
const inter = localFont({
  variable: "--font-inter",
  src: [{ path: "./fonts/inter-latin-normal.woff2", weight: "300 600", style: "normal" }],
  display: "swap",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  title: "Ahmed Naik · UX/UI Designer",
  description:
    "UX/UI Designer with 8+ years of experience creating digital products, marketing campaigns, and visual experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <SmoothScrollProvider>
          <Cursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
