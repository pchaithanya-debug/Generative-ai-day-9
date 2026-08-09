import { ArrowDown, ArrowRight, BrainCircuit, Mail, Sparkles } from "lucide-react";
import { profile } from "../data/portfolio";
import { useTypewriter } from "../hooks/useTypewriter";
import ResumeButton from "./ResumeButton";

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="container-x grid w-full items-center gap-12 pb-52 pt-28 sm:pb-28 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="animate-fade-up">
            <span className="card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-muted">
              <BrainCircuit aria-hidden="true" className="h-4 w-4" style={{ color: "var(--accent-2)" }} />
              B.Tech CSE — Artificial Intelligence · Vemu Institute of Technology
            </span>
          </div>

          <h1
            className="animate-fade-up mt-6 font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "120ms" }}
          >
            <span className="block text-muted">Hi, I&apos;m</span>
            <span className="gradient-text">{profile.name}</span>
          </h1>

          <p
            className="animate-fade-up mt-4 min-h-[2rem] font-heading text-lg font-semibold text-muted sm:text-xl"
            style={{ animationDelay: "220ms" }}
            aria-label={profile.headline}
          >
            <span className="text-app">{typed}</span>
            <span className="ml-0.5 inline-block h-5 w-0.5 translate-y-0.5 animate-blink-caret bg-[var(--accent-2)] sm:h-6" />
          </p>

          <p
            className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            style={{ animationDelay: "320ms" }}
          >
            {profile.tagline}
          </p>

          <div
            className="animate-fade-up mt-8 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "420ms" }}
          >
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="btn btn-primary"
            >
              View My Projects
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
            <ResumeButton className="btn btn-ghost" />
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="btn btn-ghost"
            >
              <Mail aria-hidden="true" className="h-4 w-4" />
              Contact Me
            </button>
          </div>
        </div>

        {/* AI-themed visual */}
        <div className="animate-fade-up hidden justify-center lg:flex" style={{ animationDelay: "250ms" }}>
          <HeroVisual />
        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute inset-x-0 bottom-0 border-t" style={{ borderColor: "var(--border)" }}>
        <div className="container-x grid grid-cols-2 gap-px sm:grid-cols-4">
          {profile.stats.map((stat, i) => (
            <div
              key={stat.label}
              className="animate-fade-up py-5 text-center"
              style={{ animationDelay: `${500 + i * 100}ms` }}
            >
              <div className="font-heading text-xl font-bold sm:text-2xl">
                <span className="gradient-text">{stat.value}</span>
              </div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wider text-faint">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollTo("about")}
        className="absolute bottom-20 left-1/2 hidden -translate-x-1/2 animate-bounce-down text-faint transition-colors hover:text-[var(--accent-2)] sm:block"
        aria-label="Scroll to about section"
      >
        <ArrowDown aria-hidden="true" className="h-5 w-5" />
      </button>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative w-full max-w-md" aria-hidden="true">
      <div className="feature-ring relative rounded-3xl p-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" style={{ color: "var(--accent-2)" }} />
            <span className="font-heading text-sm font-semibold">Neural Interface</span>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-faint">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            online
          </span>
        </div>

        <div className="mt-8 flex justify-center">
          <svg viewBox="0 0 320 240" className="w-full max-w-sm">
            <defs>
              <linearGradient id="heroG" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="var(--accent-1)" />
                <stop offset="0.55" stopColor="var(--accent-2)" />
                <stop offset="1" stopColor="var(--accent-3)" />
              </linearGradient>
            </defs>

            {[
              [160, 40],
              [80, 100],
              [240, 100],
              [40, 180],
              [160, 170],
              [280, 180],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="7" fill="var(--bg-soft)" stroke="url(#heroG)" strokeWidth="2.5" />
            ))}

            {[
              [160, 40, 80, 100],
              [160, 40, 240, 100],
              [80, 100, 40, 180],
              [80, 100, 160, 170],
              [240, 100, 160, 170],
              [240, 100, 280, 180],
              [160, 170, 280, 180],
              [160, 170, 40, 180],
            ].map(([x1, y1, x2, y2], i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="url(#heroG)" strokeWidth="1.6" opacity="0.75" />
            ))}

            <circle cx="160" cy="40" r="16" fill="url(#heroG)" opacity="0.15" />
            <rect x="70" y="196" width="180" height="14" rx="7" fill="var(--bg-soft)" stroke="url(#heroG)" strokeWidth="1.5" opacity="0.8" />
            <rect x="112" y="218" width="96" height="10" rx="5" fill="var(--bg-soft)" stroke="url(#heroG)" strokeWidth="1.2" opacity="0.5" />
          </svg>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {["ML", "GenAI", "Data"].map((t) => (
            <div
              key={t}
              className="rounded-xl border py-3 text-center text-xs font-bold tracking-widest"
              style={{ borderColor: "var(--border)", background: "var(--surface-strong)", color: "var(--accent-2)" }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>

      <div
        className="card absolute -left-8 -top-6 animate-float rounded-2xl px-4 py-3 shadow-card"
        style={{ animationDelay: "0.5s" }}
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-muted">
          <span className="text-emerald-400">▲</span> Building real AI apps
        </div>
      </div>

      <div
        className="card absolute -bottom-6 -right-6 animate-float rounded-2xl px-4 py-3 shadow-card"
        style={{ animationDelay: "1.2s" }}
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-muted">
          <span className="gradient-text text-sm">9.31</span> CGPA
        </div>
      </div>
    </div>
  );
}
