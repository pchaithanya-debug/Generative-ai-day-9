import { Medal, Trophy } from "lucide-react";
import { achievements } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Achievements"
            title="Competitions & recognition"
            subtitle="Results I have earned through technical competitions."
          />
        </Reveal>

        <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
          {achievements.map((achievement, i) => (
            <Reveal key={achievement.title} delay={i * 140}>
              <div className="feature-ring relative h-full overflow-hidden rounded-3xl p-7 text-center">
                <div
                  className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full"
                  style={{ background: "var(--glow)", filter: "blur(30px)" }}
                />
                <div className="relative">
                  <span
                    className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl text-white"
                    style={{
                      background: "linear-gradient(135deg, var(--accent-1), var(--accent-2) 55%, var(--accent-3))",
                      boxShadow: "0 12px 30px -8px var(--glow)",
                    }}
                  >
                    <Trophy aria-hidden="true" className="h-8 w-8" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-bold">{achievement.title}</h3>
                  <p className="mt-1 flex items-center justify-center gap-1.5 text-sm font-semibold" style={{ color: "var(--accent-2)" }}>
                    <Medal aria-hidden="true" className="h-4 w-4" />
                    {achievement.event}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{achievement.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
