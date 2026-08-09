import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
  UserRound,
  FileText,
} from "lucide-react";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";
import ResumeButton from "./ResumeButton";
import SectionHeading from "./SectionHeading";

interface FormState {
  name: string;
  email: string;
  message: string;
}

type SubmitState = "idle" | "loading" | "success";

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [state, setState] = useState<SubmitState>("idle");
  const [copied, setCopied] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) next.message = "Message should be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setState("loading");
    // No email backend is configured yet — simulate processing so the
    // UI has real loading/success states, then hand off to the mail app.
    setTimeout(() => setState("success"), 900);
  };

  const mailtoHref = () => {
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`Hi Chaithanya,\n\n${form.message}\n\n— ${form.name} (${form.email})`);
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`Hi Chaithanya,\n\n${form.message}\n\n— ${form.name} (${form.email})`);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const socials = [
    {
      label: "GitHub",
      value:
        profile.github === "YOUR_GITHUB"
          ? "github.com/YOUR_GITHUB"
          : `github.com/${profile.github}`,
      href:
        profile.github === "YOUR_GITHUB"
          ? "https://github.com"
          : `https://github.com/${profile.github}`,
      icon: Github,
      placeholder: profile.github === "YOUR_GITHUB",
    },
    {
      label: "LinkedIn",
      value: profile.linkedin === "YOUR_LINKEDIN" ? "linkedin.com/in/YOUR_LINKEDIN" : profile.linkedin,
      href: profile.linkedin === "YOUR_LINKEDIN" ? "https://www.linkedin.com" : profile.linkedin,
      icon: Linkedin,
      placeholder: profile.linkedin === "YOUR_LINKEDIN",
    },
  ];

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something together"
            subtitle="Interested in my work, or looking to hire an AI/ML intern? I'd love to hear from you."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Contact info */}
          <Reveal delay={100}>
            <div className="flex h-full flex-col gap-4">
              <div className="card p-6">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl border"
                    style={{ borderColor: "var(--border)", background: "var(--surface-strong)" }}
                  >
                    <Mail aria-hidden="true" className="h-5 w-5" style={{ color: "var(--accent-2)" }} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-faint">Email</p>
                    <p className="truncate text-sm font-semibold">{profile.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="btn btn-ghost btn-sm ml-auto !px-2.5 !py-2"
                    aria-label="Copy email address"
                    title="Copy email"
                  >
                    {copied ? (
                      <Check aria-hidden="true" className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy aria-hidden="true" className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {profile.phone && profile.phone !== "YOUR_PHONE" && (
                <div className="card p-6">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-xl border"
                      style={{ borderColor: "var(--border)", background: "var(--surface-strong)" }}
                    >
                      <UserRound aria-hidden="true" className="h-5 w-5" style={{ color: "var(--accent-2)" }} />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-faint">Phone</p>
                      <p className="text-sm font-semibold">{profile.phone}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="card p-6">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl border"
                    style={{ borderColor: "var(--border)", background: "var(--surface-strong)" }}
                  >
                    <MapPin aria-hidden="true" className="h-5 w-5" style={{ color: "var(--accent-2)" }} />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-faint">Location</p>
                    <p className="text-sm font-semibold">{profile.location}</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card group flex items-center gap-3 p-5"
                  >
                    <s.icon aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110" style={{ color: "var(--accent-2)" }} />
                    <span className="min-w-0">
                      <span className="block text-xs font-medium uppercase tracking-wider text-faint">{s.label}</span>
                      <span className="block truncate text-sm font-semibold">{s.value}</span>
                      {s.placeholder && (
                        <span className="text-[10px] text-faint">Add your link in src/data/portfolio.ts</span>
                      )}
                    </span>
                  </a>
                ))}
              </div>

              <div className="card flex items-center justify-between gap-3 p-5">
                <div className="flex items-center gap-3">
                  <FileText aria-hidden="true" className="h-5 w-5" style={{ color: "var(--accent-2)" }} />
                  <div>
                    <p className="text-sm font-semibold">Want my resume?</p>
                    <p className="text-xs text-faint">PDF · updated as I learn</p>
                  </div>
                </div>
                <ResumeButton className="btn btn-ghost btn-sm" label="Download" />
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={200}>
            <div className="card p-7 sm:p-9">
              {state !== "success" ? (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        placeholder="Your name"
                        className={`w-full rounded-xl border px-4 py-3 text-sm transition-colors ${
                          errors.name ? "!border-red-400" : ""
                        }`}
                        style={{
                          borderColor: errors.name ? undefined : "var(--border-strong)",
                          background: "var(--surface)",
                          color: "var(--text)",
                        }}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        placeholder="you@example.com"
                        className={`w-full rounded-xl border px-4 py-3 text-sm transition-colors ${
                          errors.email ? "!border-red-400" : ""
                        }`}
                        style={{
                          borderColor: errors.email ? undefined : "var(--border-strong)",
                          background: "var(--surface)",
                          color: "var(--text)",
                        }}
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={6}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="Tell me about the role, project, or opportunity..."
                      className={`w-full resize-none rounded-xl border px-4 py-3 text-sm transition-colors ${
                        errors.message ? "!border-red-400" : ""
                      }`}
                      style={{
                        borderColor: errors.message ? undefined : "var(--border-strong)",
                        background: "var(--surface)",
                        color: "var(--text)",
                      }}
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
                  </div>

                  <button type="submit" className="btn btn-primary mt-6 w-full" disabled={state === "loading"}>
                    {state === "loading" ? (
                      <>
                        <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                        Preparing message...
                      </>
                    ) : (
                      <>
                        <Send aria-hidden="true" className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </button>

                  <p className="mt-4 text-center text-xs leading-relaxed text-faint">
                    Email delivery is not wired to a backend yet. After you submit, you&apos;ll be able to
                    send the message through your email app, or copy it. Add a service like EmailJS,
                    Formspree, or a serverless function to enable direct sending.
                  </p>
                </form>
              ) : (
                <div className="flex min-h-[24rem] flex-col items-center justify-center text-center" role="status">
                  <span
                    className="flex h-16 w-16 items-center justify-center rounded-2xl text-white"
                    style={{ background: "linear-gradient(135deg, var(--accent-1), var(--accent-2) 55%, var(--accent-3))" }}
                  >
                    <Check aria-hidden="true" className="h-8 w-8" />
                  </span>
                  <h3 className="mt-5 font-heading text-xl font-bold">Message ready!</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                    Your message is prepared for <span className="font-semibold">{form.name}</span>.
                    No email is sent automatically yet — choose how to deliver it:
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a href={mailtoHref()} className="btn btn-primary">
                      <Mail aria-hidden="true" className="h-4 w-4" />
                      Open Email App
                    </a>
                    <button type="button" onClick={copyMessage} className="btn btn-ghost">
                      {copiedMessage ? (
                        <Check aria-hidden="true" className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <Copy aria-hidden="true" className="h-4 w-4" />
                      )}
                      {copiedMessage ? "Copied!" : "Copy Message"}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setState("idle");
                      setForm({ name: "", email: "", message: "" });
                    }}
                    className="mt-6 text-sm font-medium text-faint underline-offset-4 hover:underline"
                    style={{ color: "var(--accent-2)" }}
                  >
                    Send another message
                  </button>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
