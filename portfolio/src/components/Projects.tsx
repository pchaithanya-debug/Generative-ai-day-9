import { useMemo, useState } from "react";
import { ArrowUpRight, Github, ShieldCheck } from "lucide-react";
import { categoryLabels, projectCategories, projects, type Project } from "../data/portfolio";
import ProjectModal from "./ProjectModal";
import ProjectVisual from "./ProjectVisual";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type FilterId = (typeof projectCategories)[number]["id"];

export default function Projects() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  const openModal = (p: Project) => setSelected(p);

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title="What I have built"
            subtitle="AI/ML and Generative AI applications built end-to-end — from machine learning models to full-stack AI products. Click any project for full details."
          />
        </Reveal>

        {/* Filters */}
        <Reveal delay={100}>
          <div
            className="mb-10 flex flex-wrap items-center justify-center gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {projectCategories.map((cat) => {
              const count = cat.id === "all" ? projects.length : projects.filter((p) => p.category === cat.id).length;
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat.id)}
                  className={`chip !px-4 !py-2 !text-sm ${active ? "!border-transparent !text-white" : ""}`}
                  style={
                    active
                      ? {
                          background: "linear-gradient(120deg, var(--accent-1), var(--accent-2) 55%, var(--accent-3))",
                          boxShadow: "0 8px 20px -8px var(--glow)",
                        }
                      : undefined
                  }
                >
                  {cat.label}
                  <span className="rounded-full bg-black/10 px-1.5 text-[10px] font-bold dark:bg-white/10">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <div key={filter} className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project, i) => (
            <article
              key={project.id}
              className="card animate-card-in flex flex-col overflow-hidden"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <button
                type="button"
                onClick={() => openModal(project)}
                className="block w-full text-left"
                aria-label={`Open details for ${project.title}`}
              >
                <ProjectVisual variant={project.visual} alt={`${project.title} illustration`} />
              </button>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2">
                  {project.featured && (
                    <span className="chip !border-[var(--accent-2)] !text-[10px] uppercase tracking-wider" style={{ color: "var(--accent-2)" }}>
                      Featured
                    </span>
                  )}
                  {project.responsibleAI && (
                    <span className="chip !border-[var(--accent-2)] !text-[10px] uppercase tracking-wider" style={{ color: "var(--accent-2)" }}>
                      <ShieldCheck aria-hidden="true" className="h-3 w-3" />
                      Responsible AI
                    </span>
                  )}
                  <span className="chip !text-[10px] uppercase tracking-wider">
                    {categoryLabels[project.category]}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-lg font-bold leading-snug">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.tagline}</p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((t) => (
                    <li key={t}>
                      <span className="chip !px-2 !py-0.5 !text-[11px]">{t}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center gap-2 border-t pt-5" style={{ borderColor: "var(--border)" }}>
                  <button
                    type="button"
                    onClick={() => openModal(project)}
                    className="btn btn-primary btn-sm flex-1"
                  >
                    View Details
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm !px-3"
                      aria-label={`View code for ${project.title}`}
                      title="View code"
                    >
                      <Github aria-hidden="true" className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
