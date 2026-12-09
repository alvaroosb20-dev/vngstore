"use client";

import { useEffect, useRef } from "react";

/** Copos de nieve dorados muy suaves sobre la tienda. Respeta «reducir movimiento» y se pausa con la pestaña oculta. */
export function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const count = w < 640 ? 38 : 70;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.2 + Math.random() * 2.6,
      vy: 0.25 + Math.random() * 0.6,
      drift: Math.random() * Math.PI * 2,
      star: Math.random() < 0.28,
      a: 0.25 + Math.random() * 0.4,
    }));

    const drawStar = (x: number, y: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI) / 3;
        ctx.moveTo(x - Math.cos(ang) * r * 2.2, y - Math.sin(ang) * r * 2.2);
        ctx.lineTo(x + Math.cos(ang) * r * 2.2, y + Math.sin(ang) * r * 2.2);
      }
      ctx.stroke();
    };

    let raf = 0;
    let t = 0;
    const tick = () => {
      t += 0.01;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy;
        f.x += Math.sin(t * 1.5 + f.drift) * 0.35;
        if (f.y > h + 10) {
          f.y = -10;
          f.x = Math.random() * w;
        }
        const color = `rgba(184, 128, 74, ${f.a})`;
        if (f.star) {
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          drawStar(f.x, f.y, f.r);
        } else {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}

function Spark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`h-3.5 w-3.5 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" />
    </svg>
  );
}

/** Franja superior navideña con el mensaje del admin. */
export function ChristmasBanner({ message }: { message: string }) {
  return (
    <div className="relative overflow-hidden bg-espresso text-cream-50">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #c8955f 20%, #e6c08f 50%, #c8955f 80%, transparent)" }}
      />
      <p className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-4 py-2.5 text-center text-xs tracking-[0.14em] sm:text-[13px]">
        <Spark className="text-[#e0b47e]" />
        <span className="uppercase">{message}</span>
        <Spark className="text-[#e0b47e]" />
      </p>
    </div>
  );
}
