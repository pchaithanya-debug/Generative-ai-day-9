import { useEffect, useRef } from "react";
import { ExternalLink, Github, Layers, ShieldCheck, X } from "lucide-react";
import { categoryLabels, type Project } from "../data/portfolio";
import ProjectVisual from "./ProjectVisual";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button, a[href], input, [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => !el.hasAttribute("disabled"));
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          last.focus();
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === last) {
          first.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        style={{ background: "rgba(3, 6, 14, 0.72)", backdropFilter: "blur(6px)" }}
        onClick={onClose}
        aria-label="Close project details"
        tabIndex={-1}
      />

      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative z-10 max-h-[92vh] w-full max-w-3xl animate-card-in overflow-y-auto rounded-t-3xl border outline-none sm:rounded-3xl"
        style={{
          borderColor: "var(--border-strong)",
          background: "var(--bg-soft)",
          boxShadow: "0 32px 80px -24px rgba(0,0,0,0.5)",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border"
          style={{ borderColor: "var(--border-strong)", background: "var(--surface-strong)" }}
          aria-label="Close"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>

        <ProjectVisual variant={project.visual} alt={`${project.title} illustration`} className="!h-44 sm:!h-56" />

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 pr-10">
            {project.featured && (
              <span className="chip !border-[var(--accent-2)]" style={{ color: "var(--accent-2)" }}>
                Featured
              </span>
            )}
            {project.responsibleAI && (
              <span className="chip !border-[var(--accent-2)]" style={{ color: "var(--accent-2)" }}>
                <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
                Responsible AI
              </span>
            )}
            <span className="chip">{categoryLabels[project.category]}</span>
          </div>

          <h2 id="modal-title" className="mt-3 font-heading text-2xl font-bold sm:text-3xl">
            {project.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-faint">Problem</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{project.problem}</p>
            </div>
            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-faint">Solution</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{project.solution}</p>
            </div>
          </div>

          {project.responsibleAI && (
            <div
              className="mt-6 rounded-2xl border p-4 text-sm leading-relaxed"
              style={{ borderColor: "var(--border-strong)", background: "var(--surface)" }}
            >
              <p className="flex items-start gap-2">
                <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--accent-2)" }} />
                <span>
                  Designed with a rule-based safety gate that checks for emergency red flags before
                  AI-generated educational content is produced. This is an educational demonstration —
                  it is not medically validated and never provides diagnosis or prescriptions.
                </span>
              </p>
            </div>
          )}

          {/* Architecture */}
          <div className="mt-7">
            <h3 className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-faint">
              <Layers aria-hidden="true" className="h-4 w-4" style={{ color: "var(--accent-2)" }} />
              Architecture
            </h3>
            <div className="mt-4">
              {project.flow === "medical" ? (
                <MedicalFlow labels={project.architecture} />
              ) : (
                <LinearFlow labels={project.architecture} />
              )}
            </div>
          </div>

          {/* Key features */}
          <div className="mt-7">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-faint">Key Features</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.keyFeatures.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-muted">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--accent-2)" }} />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech */}
          <div className="mt-7">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-faint">Technologies</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <li key={t}>
                  <span className="chip">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap gap-3 border-t pt-6" style={{ borderColor: "var(--border)" }}>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Github aria-hidden="true" className="h-4 w-4" />
                View Code
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
                Live Demo
              </a>
            )}
            <button type="button" onClick={onClose} className="btn btn-ghost">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function LinearFlow({ labels }: { labels: string[] }) {
  return (
    <ol className="flex flex-col items-stretch gap-2">
      {labels.map((label, i) => (
        <li key={label} className="flex flex-col items-center">
          <span
            className="rounded-xl border px-4 py-2.5 text-center text-sm font-medium"
            style={{
              borderColor: i === labels.length - 1 ? "var(--accent-2)" : "var(--border-strong)",
              background: "var(--surface)",
              color: "var(--text)",
            }}
          >
            {label}
          </span>
          {i < labels.length - 1 && (
            <span className="flex h-6 items-center" aria-hidden="true">
              <span className="block h-2 w-px bg-[var(--accent-2)]" />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

function MedicalFlow({ labels }: { labels: string[] }) {
  const [input, gate, decision, ...rest] = labels;
  const [yesLabel, noLabel] = rest[0]?.split(" / ") ?? [];
  return (
    <div className="flex flex-col items-center">
      <FlowNode label={input} />
      <FlowArrow />
      <FlowNode label={gate} accent />
      <FlowArrow />
      <FlowNode label={decision} decision />
      <div className="mt-3 grid w-full gap-3 sm:grid-cols-2">
        <div className="flex flex-col items-center">
          <span className="flex items-center gap-2 text-xs font-bold text-[var(--accent-3)]">YES</span>
          <span className="mt-1 block h-5 w-px bg-[var(--accent-3)]" aria-hidden="true" />
          <FlowNode label={yesLabel ?? "Urgent Guidance"} urgent />
        </div>
        <div className="flex flex-col items-center">
          <span className="flex items-center gap-2 text-xs font-bold text-[var(--accent-1)]">NO</span>
          <span className="mt-1 block h-5 w-px bg-[var(--accent-1)]" aria-hidden="true" />
          <FlowNode label={noLabel ?? "Gemini Education"} safe />
        </div>
      </div>
    </div>
  );
}

function FlowNode({
  label,
  accent,
  decision,
  urgent,
  safe,
}: {
  label: string;
  accent?: boolean;
  decision?: boolean;
  urgent?: boolean;
  safe?: boolean;
}) {
  const border = urgent ? "var(--accent-3)" : safe ? "var(--accent-1)" : accent ? "var(--accent-2)" : "var(--border-strong)";
  return (
    <span
      className={`rounded-xl border px-4 py-2.5 text-center text-sm font-medium ${decision ? "font-heading font-bold" : ""}`}
      style={{ borderColor: border, background: "var(--surface)", color: "var(--text)", width: "100%" }}
    >
      {label}
    </span>
  );
}

function FlowArrow() {
  return (
    <span className="flex h-6 items-center" aria-hidden="true">
      <span className="block h-2 w-px bg-[var(--accent-2)]" />
    </span>
  );
}
