import { useCallback, useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, FileText } from "lucide-react";
import { profile } from "../data/portfolio";

interface ResumeButtonProps {
  className?: string;
  label?: string;
}

/**
 * "Download Resume" button.
 * Opens public/resume.pdf in a new tab using a native <a target="_blank">
 * (not window.open, so popup blockers can't break it). The browser's PDF
 * viewer lets the visitor view or save the file. If the file is missing, an
 * informational notice is shown.
 */
export default function ResumeButton({ className, label = "Download Resume" }: ResumeButtonProps) {
  const [status, setStatus] = useState<"idle" | "ok" | "missing">("idle");
  const [open, setOpen] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notify = useCallback((s: "ok" | "missing") => {
    setStatus(s);
    setOpen(true);
    if (timeout.current) clearTimeout(timeout.current);
    timeout.current = setTimeout(() => {
      setOpen(false);
      setStatus("idle");
    }, 5000);
  }, []);

  useEffect(() => {
    return () => {
      if (timeout.current) clearTimeout(timeout.current);
    };
  }, []);

  // Non-blocking existence check: navigation happens natively regardless.
  const handleClick = () => {
    fetch(profile.resumeUrl, { method: "HEAD" })
      .then((res) => notify(res.ok ? "ok" : "missing"))
      .catch(() => notify("missing"));
  };

  return (
    <span className="relative inline-flex">
      <a
        href={profile.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={className ?? "btn btn-ghost"}
        aria-label={label}
      >
        <FileText aria-hidden="true" className="h-4 w-4" />
        {label}
      </a>

      {open && (
        <span
          role="status"
          aria-live="polite"
          className="absolute left-1/2 top-full z-50 mt-3 w-72 -translate-x-1/2 rounded-xl border px-3 py-2.5 text-xs shadow-lg"
          style={{
            borderColor: "var(--border-strong)",
            background: "var(--surface-strong)",
            color: "var(--text)",
          }}
        >
          {status === "ok" ? (
            <span className="flex items-start gap-2">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span>Resume opened in a new tab — use the viewer&apos;s save button to keep a copy.</span>
            </span>
          ) : (
            <span className="flex items-start gap-2">
              <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <span>
                Resume not found at{" "}
                <code className="rounded bg-black/5 px-1 py-0.5 dark:bg-white/10">{profile.resumeUrl}</code>.
                Add your resume as{" "}
                <code className="rounded bg-black/5 px-1 py-0.5 dark:bg-white/10">public/resume.pdf</code>{" "}
                and this button will work automatically.
              </span>
            </span>
          )}
        </span>
      )}
    </span>
  );
}
