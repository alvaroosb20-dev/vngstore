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

    const count = w < 640 ? 60 : 110;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() < 0.15 ? 3.4 + Math.random() * 2.2 : 1.2 + Math.random() * 2.4,
      vy: 0.25 + Math.random() * 0.6,
      drift: Math.random() * Math.PI * 2,
      star: Math.random() < 0.28,
      a: 0.3 + Math.random() * 0.4,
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

function Sprig({ flip = false }: { flip?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 40" className={`pointer-events-none absolute top-1/2 h-10 w-28 -translate-y-1/2 sm:w-36 ${flip ? "right-0 -scale-x-100" : "left-0"}`}>
      <g stroke="#3f6b4c" strokeWidth="1.6" strokeLinecap="round" fill="none">
        <path d="M0 20 C30 18 60 22 104 16" />
        {Array.from({ length: 12 }, (_, i) => {
          const x = 8 + i * 8;
          const y = 20 - i * 0.35;
          return <path key={i} d={`M${x} ${y} l7 -7 M${x} ${y} l7 7`} />;
        })}
      </g>
      <g stroke="#5e8d68" strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.8">
        <path d="M30 19 C50 8 70 6 90 4" />
        {Array.from({ length: 7 }, (_, i) => {
          const x = 36 + i * 8;
          const y = 15 - i * 1.6;
          return <path key={i} d={`M${x} ${y} l5 -5 M${x} ${y} l6 4`} />;
        })}
      </g>
      <circle cx="102" cy="24" r="3.2" fill="#b3313a" />
      <circle cx="96" cy="27" r="2.6" fill="#c9414a" />
      <circle cx="106" cy="29" r="2.4" fill="#9e2a33" />
      <circle cx="101" cy="23" r="0.9" fill="#fff" opacity="0.6" />
    </svg>
  );
}

/** Guirnalda de luces que cuelga (las luces parpadean suavemente). */
export function Garland({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none h-[30px] ${className}`}>
      <div className="garland-wire absolute inset-0" />
      <div className="garland-glow-a absolute inset-0" />
      <div className="garland-glow-b absolute inset-0" />
    </div>
  );
}

/** Franja superior navideña con el mensaje del admin. */
export function ChristmasBanner({ message }: { message: string }) {
  return (
    <div className="relative overflow-hidden bg-espresso text-cream-50">
      <Sprig />
      <Sprig flip />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #c8955f 20%, #e6c08f 50%, #c8955f 80%, transparent)" }}
      />
      <p className="relative mx-auto flex max-w-6xl items-center justify-center gap-3 px-24 py-3 text-center text-[11px] tracking-[0.14em] sm:px-36 sm:text-[13px]">
        <Spark className="text-[#e0b47e]" />
        <span className="uppercase">{message}</span>
        <Spark className="text-[#e0b47e]" />
      </p>
    </div>
  );
}
