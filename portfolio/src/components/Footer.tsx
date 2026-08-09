import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    {
      label: "GitHub",
      href: profile.github === "YOUR_GITHUB" ? "https://github.com" : `https://github.com/${profile.github}`,
      icon: Github,
    },
    {
      label: "LinkedIn",
      href: profile.linkedin === "YOUR_LINKEDIN" ? "https://www.linkedin.com" : profile.linkedin,
      icon: Linkedin,
    },
    {
      label: "Email",
      href: profile.email === "YOUR_EMAIL" ? undefined : `mailto:${profile.email}`,
      icon: Mail,
    },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t" style={{ borderColor: "var(--border)" }}>
      <div className="container-x flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-between">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="font-heading text-lg font-bold">
            <span className="gradient-text">{profile.initials}.</span>
          </span>
          <p className="text-xs text-faint">
            © {year} {profile.name} · Built with React, TypeScript, Tailwind CSS & Vite
          </p>
        </div>

        <ul className="flex items-center gap-2">
          {socials.map(
            (s) =>
              s.href && (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="btn btn-ghost btn-sm !px-2.5 !py-2"
                  >
                    <s.icon aria-hidden="true" className="h-4 w-4" />
                  </a>
                </li>
              )
          )}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo("projects")}
            className="text-xs font-medium text-faint underline-offset-4 hover:text-[var(--accent-2)] hover:underline"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="text-xs font-medium text-faint underline-offset-4 hover:text-[var(--accent-2)] hover:underline"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={scrollTop}
            className="btn btn-ghost btn-sm !px-2.5 !py-2"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
