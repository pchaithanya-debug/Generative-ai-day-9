import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useActiveSection } from "../hooks/useActiveSection";
import { useTheme } from "../hooks/useTheme";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const active = useActiveSection(LINKS.map((l) => l.id));
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNav = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
      style={{
        borderColor: scrolled || open ? "var(--border)" : "transparent",
        background: scrolled || open ? "color-mix(in srgb, var(--bg) 78%, transparent)" : "transparent",
      }}
    >
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Primary">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav("home");
          }}
          className="font-heading flex items-center gap-2 text-lg font-bold tracking-tight"
          aria-label="Go to home"
        >
          <span className="gradient-text">PC.</span>
          <span className="hidden text-sm font-semibold uppercase tracking-widest text-muted sm:inline">
            P Chaithanya
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.id);
                }}
                className={`nav-link ${active === link.id ? "is-active" : ""}`}
                aria-current={active === link.id ? "true" : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            className="btn btn-ghost btn-sm !px-2.5 !py-2"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <Sun aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Moon aria-hidden="true" className="h-4 w-4" />
            )}
          </button>

          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              handleNav("projects");
            }}
            className="btn btn-primary btn-sm hidden !py-2 sm:inline-flex"
          >
            View My Projects
          </a>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="btn btn-ghost btn-sm !px-2.5 !py-2 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? (
              <X aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Menu aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="lg:hidden">
          <ul className="container-x flex flex-col gap-1 pb-6 pt-2">
            {LINKS.map((link, i) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.id);
                  }}
                  style={{ animationDelay: `${i * 40}ms` }}
                  className={`nav-link animate-fade-up flex items-center justify-between rounded-xl px-4 py-3 text-base ${
                    active === link.id ? "is-active" : ""
                  }`}
                  aria-current={active === link.id ? "true" : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
