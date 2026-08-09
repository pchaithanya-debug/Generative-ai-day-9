import { Award, BadgeCheck } from "lucide-react";
import { certifications } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Certifications"
            title="Courses & certifications"
            subtitle="Certifications I have completed to strengthen my foundations."
          />
        </Reveal>

        <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 120}>
              <div className="card group h-full p-6">
                <div className="flex items-start gap-4">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105"
                    style={{
                      borderColor: "var(--border)",
                      background: "linear-gradient(135deg, var(--surface-strong), var(--surface))",
                    }}
                  >
                    <BadgeCheck aria-hidden="true" className="h-6 w-6" style={{ color: "var(--accent-2)" }} />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold leading-snug">{cert.name}</h3>
                    <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-faint">
                      <Award aria-hidden="true" className="h-3.5 w-3.5" />
                      Certificate available on request
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
