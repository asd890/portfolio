/* A pill in the hero that shows the tools Ahmed uses: small app marks in a row, slightly
 * overlapping, with a short label. Pointing at a mark says what he uses it for. On phones
 * only the design and AI tools show, so the pill fits on one line.
 * The marks are simple drawings made for this site, not the official logo files. */

type Tool = { name: string; use: string; mark: React.ReactNode; wide?: true };

const tile = (bg: string, fg: string, text: string) => (
  <svg viewBox="0 0 24 24" className="h-full w-full">
    <rect width="24" height="24" rx="6" fill={bg} />
    <text x="12" y="16.2" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={fg} fontFamily="Inter, system-ui, sans-serif">
      {text}
    </text>
  </svg>
);

const TOOLS: Tool[] = [
  {
    name: "Figma",
    use: "design",
    mark: (
      <svg viewBox="0 0 24 24" className="h-full w-full">
        <rect width="24" height="24" rx="6" fill="#1e1e1e" />
        <g transform="translate(7.5 4)">
          <path d="M3 0h3v6H3a3 3 0 0 1 0-6Z" fill="#f24e1e" />
          <path d="M6 0h3a3 3 0 0 1 0 6H6Z" fill="#ff7262" />
          <path d="M3 6h3v6H3a3 3 0 0 1 0-6Z" fill="#a259ff" />
          <circle cx="9" cy="9" r="3" fill="#1abcfe" />
          <path d="M3 12h3v3a3 3 0 1 1-3-3Z" fill="#0acf83" />
        </g>
      </svg>
    ),
  },
  {
    name: "Claude and Claude Code",
    use: "research, workflows and prototypes",
    mark: (
      <svg viewBox="0 0 24 24" className="h-full w-full">
        <rect width="24" height="24" rx="6" fill="#d97757" />
        <g stroke="#fff" strokeWidth="2.1" strokeLinecap="round">
          {[0, 30, 60, 90, 120, 150].map((a) => (
            <line key={a} x1="12" y1="6" x2="12" y2="18" transform={`rotate(${a} 12 12)`} />
          ))}
        </g>
      </svg>
    ),
  },
  {
    name: "Lovable",
    use: "quick prototypes",
    mark: (
      <svg viewBox="0 0 24 24" className="h-full w-full">
        <defs>
          <linearGradient id="tool-lovable" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff6a3d" />
            <stop offset=".55" stopColor="#ff3d8b" />
            <stop offset="1" stopColor="#7a5cff" />
          </linearGradient>
        </defs>
        <rect width="24" height="24" rx="6" fill="url(#tool-lovable)" />
        <path d="M12 17.5s-5-3-5-6.6A2.9 2.9 0 0 1 12 9a2.9 2.9 0 0 1 5 1.9c0 3.6-5 6.6-5 6.6Z" fill="#fff" />
      </svg>
    ),
  },
  { wide: true, name: "After Effects", use: "motion and video", mark: tile("#00005b", "#9999ff", "Ae") },
  { wide: true, name: "Illustrator", use: "brand and vector work", mark: tile("#330000", "#ff9a00", "Ai") },
  { wide: true, name: "Photoshop", use: "images", mark: tile("#001e36", "#31a8ff", "Ps") },
];

export default function ToolPill() {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 py-[3px] pl-[3px] pr-3 backdrop-blur">
      <ul className="flex" aria-label="Tools I use">
        {TOOLS.map((t, i) => (
          <li key={t.name} className={`group/tool relative ${t.wide ? "hidden sm:block" : ""}`} style={{ marginLeft: i ? -6 : 0, zIndex: TOOLS.length - i }}>
            <span className="block h-[22px] w-[22px] overflow-hidden rounded-full ring-2 ring-[#3631F5] transition-transform duration-200 group-hover/tool:-translate-y-0.5">
              {t.mark}
            </span>
            <span className="sr-only">{`${t.name}, for ${t.use}`}</span>
            {/* Label on hover, below the mark. */}
            <span
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-full z-30 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#0f0d3a] px-2 py-1 font-[family-name:var(--font-inter)] text-[11px] text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover/tool:opacity-100"
            >
              <span className="font-medium">{t.name}</span>
              <span className="text-white/65">{`: ${t.use}`}</span>
            </span>
          </li>
        ))}
      </ul>
      <span className="whitespace-nowrap font-[family-name:var(--font-inter)] text-[11px] text-white/85 sm:text-xs">AI for research, workflows and prototypes</span>
    </div>
  );
}
