import { BrainCircuit, Code2, Wrench } from "lucide-react";
import { skills } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const ICONS = {
  code: Code2,
  brain: BrainCircuit,
  toolbox: Wrench,
} as const;

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Skills"
            title="My toolbox for building AI products"
            subtitle="Technologies I actually use in my projects — organized by category instead of made-up percentages."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((group, gi) => {
            const Icon = ICONS[group.icon];
            return (
              <Reveal key={group.category} delay={gi * 120}>
                <div className="card group h-full p-6">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105"
                      style={{
                        borderColor: "var(--border)",
                        background: "linear-gradient(135deg, var(--surface-strong), var(--surface))",
                      }}
                    >
                      <Icon aria-hidden="true" className="h-5 w-5" style={{ color: "var(--accent-2)" }} />
                    </span>
                    <h3 className="font-heading text-base font-bold">{group.category}</h3>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item}>
                        <span className="chip">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
