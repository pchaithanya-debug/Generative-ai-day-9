import {
  BrainCircuit,
  Database,
  Eye,
  GraduationCap,
  MessageSquareText,
  Sparkles,
} from "lucide-react";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const FOCUS = [
  { icon: BrainCircuit, label: "Artificial Intelligence" },
  { icon: Sparkles, label: "Generative AI" },
  { icon: Database, label: "Data Science" },
  { icon: MessageSquareText, label: "NLP" },
  { icon: Eye, label: "Computer Vision" },
  { icon: BrainCircuit, label: "Machine & Deep Learning" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="A student building practical AI applications"
            subtitle="Computer Science (Artificial Intelligence) undergraduate focused on turning ML and AI concepts into usable software."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal delay={100}>
            <div className="card h-full p-7 sm:p-9">
              <p className="text-base leading-relaxed text-muted">{profile.intro}</p>

              <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-faint">
                What I focus on
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {FOCUS.map((item) => (
                  <li key={item.label} className="flex items-center gap-3">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border"
                      style={{ borderColor: "var(--border)", background: "var(--surface-strong)" }}
                    >
                      <item.icon aria-hidden="true" className="h-4 w-4" style={{ color: "var(--accent-2)" }} />
                    </span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm leading-relaxed text-muted">
                I&apos;m currently building machine learning, deep learning and generative AI applications,
                and I&apos;m looking for internships and entry-level AI/ML opportunities where I can
                apply what I build in a real-world setting.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="flex h-full flex-col gap-6">
              <div className="card p-7">
                <div className="flex items-center gap-2">
                  <GraduationCap aria-hidden="true" className="h-5 w-5" style={{ color: "var(--accent-2)" }} />
                  <h3 className="font-heading text-base font-bold">Education</h3>
                </div>
                <ul className="mt-5 space-y-5">
                  {profile.education.map((edu) => (
                    <li key={edu.degree} className="relative pl-5">
                      <span
                        className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full"
                        style={{ background: "linear-gradient(135deg, var(--accent-1), var(--accent-3))" }}
                      />
                      <p className="text-sm font-semibold leading-snug">{edu.degree}</p>
                      <p className="mt-1 text-sm text-muted">{edu.school}</p>
                      <p className="mt-0.5 text-xs text-faint">
                        {edu.period}
                        {edu.detail ? ` · ${edu.detail}` : ""}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card flex-1 p-7">
                <h3 className="font-heading text-base font-bold">Quick facts</h3>
                <dl className="mt-5 grid grid-cols-2 gap-4">
                  {profile.stats.map((s) => (
                    <div key={s.label}>
                      <dt className="text-xs font-medium uppercase tracking-wider text-faint">{s.label}</dt>
                      <dd className="mt-1 font-heading text-lg font-bold">
                        <span className="gradient-text">{s.value}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-sm leading-relaxed text-muted">
                  <span className="font-semibold" style={{ color: "var(--accent-2)" }}>
                    {profile.location}
                  </span>{" "}
                  — open to internships and entry-level AI/ML roles.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
