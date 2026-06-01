"use client";

import { useEffect, useRef } from "react";

/**
 * Minimal animated star field. Renders to a fixed-position canvas behind the
 * app content (z-0). Respects `prefers-reduced-motion` — falls back to a
 * static field with no drift/twinkle.
 *
 * `density` = stars per px² (default ~0.00012). `color` is an `r, g, b` triple
 * (alpha is applied per-star for the twinkle) — default near-white.
 */
export function StarField({
  density = 0.00012,
  color = "240, 234, 255",
}: {
  density?: number;
  color?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let stars: Array<{
      x: number;
      y: number;
      r: number;
      tw: number; // twinkle phase
      twSpeed: number;
      vx: number;
    }> = [];

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const seed = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.scale(dpr, dpr);
      const count = Math.max(30, Math.floor(w * h * density));
      stars = Array.from({ length: count }, () => {
        const r = Math.random() < 0.85 ? 0.5 + Math.random() * 0.6 : 1 + Math.random() * 0.8;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r,
          tw: Math.random() * Math.PI * 2,
          twSpeed: 0.5 + Math.random() * 1.5,
          vx: (0.005 + Math.random() * 0.015) * (r > 1 ? 1 : 0.5),
        };
      });
    };

    const draw = (tMs: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      const t = tMs / 1000;
      for (const s of stars) {
        if (!reduced) {
          s.x += s.vx;
          if (s.x > w + 2) s.x = -2;
        }
        const twinkle = reduced ? 0.7 : 0.55 + 0.35 * (0.5 + 0.5 * Math.sin(t * s.twSpeed + s.tw));
        ctx.beginPath();
        ctx.fillStyle = `rgba(${color}, ${twinkle})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    seed();
    raf = requestAnimationFrame(draw);
    const onResize = () => {
      cancelAnimationFrame(raf);
      seed();
      raf = requestAnimationFrame(draw);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [density, color]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
