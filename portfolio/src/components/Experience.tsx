import { Briefcase, ChevronRight, Rocket } from "lucide-react";
import { experience, journey } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Internships, programs & my journey"
            subtitle="Hands-on experience gained so far — from Python development to data analytics and machine learning."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Internships timeline */}
          <Reveal delay={100}>
            <div className="card h-full p-7 sm:p-8">
              <div className="flex items-center gap-2">
                <Briefcase aria-hidden="true" className="h-5 w-5" style={{ color: "var(--accent-2)" }} />
                <h3 className="font-heading text-base font-bold">Internships & Programs</h3>
              </div>

              <ol className="mt-7 space-y-0">
                {experience.map((item, i) => (
                  <li key={item.company} className="relative flex gap-5 pb-8 last:pb-0">
                    {i < experience.length - 1 && (
                      <span className="timeline-line absolute left-[7px] top-5 h-full w-px" />
                    )}
                    <span
                      className="relative mt-1 h-4 w-4 shrink-0 rounded-full border-2"
                      style={{
                        borderColor: "var(--accent-2)",
                        background: "var(--bg)",
                        boxShadow: "0 0 0 4px var(--glow)",
                      }}
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="chip !text-[10px] uppercase tracking-wider">
                          {item.type}
                        </span>
                        <span className="text-xs font-medium text-faint">{item.period}</span>
                      </div>
                      <h4 className="mt-2 font-heading text-base font-bold leading-snug">{item.role}</h4>
                      <p className="text-sm font-medium" style={{ color: "var(--accent-2)" }}>
                        {item.company}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* Journey timeline */}
          <Reveal delay={200}>
            <div className="card h-full p-7 sm:p-8">
              <div className="flex items-center gap-2">
                <Rocket aria-hidden="true" className="h-5 w-5" style={{ color: "var(--accent-2)" }} />
                <h3 className="font-heading text-base font-bold">My Journey</h3>
              </div>

              <ol className="mt-7 space-y-0">
                {journey.map((step, i) => (
                  <li key={step.label} className="relative flex gap-5 pb-7 last:pb-0">
                    {i < journey.length - 1 && (
                      <span className="timeline-line absolute left-[7px] top-6 h-full w-px" />
                    )}
                    <span
                      className="relative mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2"
                      style={{
                        borderColor: i === journey.length - 1 ? "var(--accent-3)" : "var(--accent-2)",
                        background: i === journey.length - 1 ? "linear-gradient(135deg,var(--accent-1),var(--accent-3))" : "var(--bg)",
                      }}
                    >
                      {i === journey.length - 1 && (
                        <ChevronRight aria-hidden="true" className="h-3 w-3 text-white" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-heading text-sm font-bold">{step.label}</h4>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
