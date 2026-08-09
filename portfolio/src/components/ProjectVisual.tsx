interface ProjectVisualProps {
  variant: string;
  alt?: string;
  className?: string;
}

/**
 * Hand-drawn SVG illustrations for each project (no stock photos).
 * All colors are theme-aware via CSS variables.
 */
export default function ProjectVisual({ variant, alt = "", className = "" }: ProjectVisualProps) {
  return (
    <div
      className={`relative flex h-44 items-center justify-center overflow-hidden border-b sm:h-52 ${className}`}
      style={{ background: "var(--bg-soft)", borderColor: "var(--border)" }}
      role="img"
      aria-label={alt || "Project illustration"}
    >
      <div className="bg-grid absolute inset-0" />
      <svg viewBox="0 0 400 200" className="relative w-full max-w-sm px-4" aria-hidden="true">
        <defs>
          <linearGradient id={`pv-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--accent-1)" />
            <stop offset="0.55" stopColor="var(--accent-2)" />
            <stop offset="1" stopColor="var(--accent-3)" />
          </linearGradient>
        </defs>
        {variant === "chatbot" && <Chatbot />}
        {variant === "resume" && <Resume />}
        {variant === "medical" && <Medical />}
        {variant === "rainvision" && <Rainvision />}
        {variant === "zoom" && <Zoom />}
      </svg>
    </div>
  );
}

function Chatbot() {
  return (
    <g>
      <rect x="70" y="35" width="260" height="130" rx="16" fill="var(--surface-strong)" stroke="url(#pv-chatbot)" strokeWidth="2" />
      <rect x="70" y="35" width="260" height="34" rx="16" fill="var(--surface-strong)" stroke="url(#pv-chatbot)" strokeWidth="2" />
      <circle cx="88" cy="52" r="4" fill="var(--accent-3)" />
      <circle cx="104" cy="52" r="4" fill="var(--accent-2)" />
      <circle cx="120" cy="52" r="4" fill="var(--accent-1)" />
      <circle cx="320" cy="52" r="10" fill="url(#pv-chatbot)" />
      <path d="M317 49 l3 3 6-6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="90" y="85" width="120" height="26" rx="13" fill="var(--surface-strong)" stroke="url(#pv-chatbot)" strokeWidth="1.5" />
      <rect x="190" y="125" width="120" height="26" rx="13" fill="url(#pv-chatbot)" opacity="0.9" />
      <circle cx="130" cy="166" r="3" fill="var(--accent-1)" />
      <circle cx="140" cy="166" r="3" fill="var(--accent-2)" />
      <circle cx="150" cy="166" r="3" fill="var(--accent-3)" />
    </g>
  );
}

function Resume() {
  return (
    <g>
      <rect x="140" y="30" width="120" height="140" rx="10" fill="var(--surface-strong)" stroke="url(#pv-resume)" strokeWidth="2" transform="rotate(-6 200 100)" />
      <g transform="rotate(-6 200 100)">
        <circle cx="160" cy="58" r="10" fill="var(--accent-2)" opacity="0.35" />
        <rect x="152" y="78" width="52" height="7" rx="3.5" fill="var(--accent-1)" opacity="0.7" />
        <rect x="152" y="94" width="88" height="6" rx="3" fill="var(--border-strong)" />
        <rect x="152" y="108" width="88" height="6" rx="3" fill="var(--border-strong)" />
        <rect x="152" y="122" width="64" height="6" rx="3" fill="var(--border-strong)" />
      </g>
      <circle cx="280" cy="60" r="26" fill="none" stroke="url(#pv-resume)" strokeWidth="4" />
      <circle cx="280" cy="60" r="16" fill="none" stroke="url(#pv-resume)" strokeWidth="3" opacity="0.5" />
      <path d="M262 46 l6 6 -10 10" stroke="var(--accent-1)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M296 46 l6 6 -10 10" stroke="var(--accent-3)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Medical() {
  return (
    <g>
      <path d="M200 30 L312 78 L312 126 C312 158 262 180 200 192 C138 180 88 158 88 126 L88 78 Z" fill="var(--surface-strong)" stroke="url(#pv-medical)" strokeWidth="2.5" />
      <path d="M200 40 L304 84 L304 126 C304 154 258 175 200 186 C142 175 96 154 96 126 L96 84 Z" fill="none" stroke="var(--accent-1)" strokeWidth="1" opacity="0.4" />
      <rect x="188" y="72" width="24" height="6" rx="3" fill="var(--accent-3)" />
      <rect x="188" y="86" width="24" height="6" rx="3" fill="var(--accent-3)" />
      <rect x="188" y="100" width="24" height="6" rx="3" fill="var(--accent-3)" />
      <path d="M178 120 h14 a4 4 0 0 1 4 4 v8 a4 4 0 0 0 4 4 h20 a4 4 0 0 1 4 4 v6" fill="none" stroke="url(#pv-medical)" strokeWidth="4" strokeLinecap="round" />
      <path d="M236 120 v10 a6 6 0 0 1 -6 6 h-4" fill="none" stroke="var(--accent-1)" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Rainvision() {
  return (
    <g>
      <path d="M130 95 q-5 -32 24 -36 q-4 -26 24 -26 q28 0 26 28 q26 -6 36 14 q8 16 -10 24 q14 12 -6 22 h-110 q-12 -6 16 -26 z" fill="var(--surface-strong)" stroke="url(#pv-rainvision)" strokeWidth="2.5" strokeLinejoin="round" />
      <g stroke="url(#pv-rainvision)" strokeWidth="3" strokeLinecap="round">
        <path d="M120 132 l-8 18" />
        <path d="M152 138 l-8 18" />
        <path d="M184 132 l-8 18" />
        <path d="M216 138 l-8 18" />
        <path d="M248 132 l-8 18" />
        <path d="M280 138 l-8 18" />
      </g>
      <path d="M80 40 L110 40 M80 46 L110 46" stroke="var(--accent-1)" strokeWidth="2" strokeLinecap="round" />
      <path d="M320 40 L290 40 M320 46 L290 46" stroke="var(--accent-3)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="40" cy="40" r="6" fill="var(--accent-2)" opacity="0.5" />
    </g>
  );
}

function Zoom() {
  return (
    <g>
      <rect x="70" y="40" width="180" height="120" rx="12" fill="var(--surface-strong)" stroke="url(#pv-zoom)" strokeWidth="2" />
      <rect x="70" y="40" width="180" height="26" rx="12" fill="var(--surface-strong)" stroke="url(#pv-zoom)" strokeWidth="2" />
      <g stroke="var(--accent-1)" strokeWidth="2" strokeLinecap="round">
        <line x1="82" y1="46" x2="82" y2="56" />
        <line x1="92" y1="46" x2="92" y2="56" />
        <line x1="102" y1="46" x2="102" y2="56" />
      </g>
      <path d="M108 118 l10 10 20-22" stroke="var(--accent-1)" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="120" cy="78" r="10" fill="url(#pv-zoom)" opacity="0.8" />
      <path d="M100 98 a20 14 0 0 1 40 0" fill="none" stroke="url(#pv-zoom)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="270" cy="70" r="14" fill="none" stroke="url(#pv-zoom)" strokeWidth="4" />
      <path d="M266 66 l3 3 6-6" stroke="var(--accent-1)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="300" cy="120" r="12" fill="none" stroke="var(--accent-2)" strokeWidth="4" />
      <path d="M296 116 l3 3 5-5" stroke="var(--accent-2)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}
