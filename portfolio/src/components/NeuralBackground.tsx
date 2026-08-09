import { useEffect, useRef } from "react";

/**
 * Fixed, full-page neural-network particle canvas + subtle gradient orbs.
 * Lightweight: capped particle count, DPR clamp, honors reduced motion.
 */
export default function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type P = { x: number; y: number; vx: number; vy: number };
    let particles: P[] = [];
    let raf = 0;
    let w = 0;
    let h = 0;
    const LINK_DIST = 130;

    const isDark = () => document.documentElement.classList.contains("dark");

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(70, Math.max(28, Math.floor((w * h) / 26000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const dark = isDark();
      const line = dark ? "148,163,184" : "51,65,85";
      const node = dark ? "167,139,250" : "124,58,237";
      const alpha = dark ? 0.14 : 0.1;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.hypot(dx, dy);
          if (d < LINK_DIST) {
            ctx.strokeStyle = `rgba(${line},${alpha * (1 - d / LINK_DIST)})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        ctx.fillStyle = `rgba(${node},${dark ? 0.4 : 0.35})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function frame() {
      draw();
      raf = requestAnimationFrame(frame);
    }

    resize();
    if (reduced) {
      draw();
    } else {
      raf = requestAnimationFrame(frame);
    }

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="bg-grid absolute inset-0" />
      <canvas ref={canvasRef} className="absolute inset-0 opacity-70" />
      <div
        className="orb absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full"
        style={{ background: "var(--glow)", filter: "blur(120px)" }}
      />
      <div
        className="orb absolute -right-48 top-1/3 h-[30rem] w-[30rem] rounded-full"
        style={{ background: "var(--glow)", filter: "blur(120px)" }}
      />
      <div
        className="orb absolute -bottom-48 left-1/4 h-[36rem] w-[36rem] rounded-full"
        style={{ background: "var(--glow)", filter: "blur(140px)" }}
      />
    </div>
  );
}
