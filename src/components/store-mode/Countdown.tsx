"use client";

import { useEffect, useState } from "react";

function parts(ms: number) {
  const t = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(t / 86400), h: Math.floor((t % 86400) / 3600), m: Math.floor((t % 3600) / 60), s: t % 60 };
}

const LABELS = [
  ["d", "Días"],
  ["h", "Horas"],
  ["m", "Minutos"],
  ["s", "Segundos"],
] as const;

/**
 * Cuenta atrás hasta `target`. Al llegar a cero recarga la página (si `reloadAtZero`)
 * para que el cliente entre en la tienda ya abierta.
 */
export function Countdown({ target, reloadAtZero = true, compact = false }: { target: string; reloadAtZero?: boolean; compact?: boolean }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = now == null ? null : new Date(target).getTime() - now;
  const done = diff != null && diff <= 0;

  useEffect(() => {
    if (done && reloadAtZero) {
      const t = setTimeout(() => window.location.reload(), 2500);
      return () => clearTimeout(t);
    }
  }, [done, reloadAtZero]);

  if (done) {
    return <p className="font-serif text-3xl text-copper-600 animate-fade-in sm:text-4xl">¡Ya estamos aquí!</p>;
  }

  const p = diff == null ? null : parts(diff);
  return (
    <div className={`grid grid-cols-4 ${compact ? "gap-2" : "gap-2.5 sm:gap-4"}`} role="timer" aria-live="off">
      {LABELS.map(([k, label]) => {
        const v = p ? String(p[k]).padStart(2, "0") : "--";
        return (
          <div
            key={k}
            className={`relative overflow-hidden rounded-2xl border border-espresso/10 bg-white/80 text-center shadow-[0_10px_30px_-18px_rgba(59,36,24,.45)] backdrop-blur ${
              compact ? "px-1 py-2.5" : "px-1 py-4 sm:py-6"
            }`}
          >
            <span
              key={v}
              className={`block font-serif tabular-nums text-espresso animate-fade-up [animation-duration:.45s] ${
                compact ? "text-2xl" : "text-[2.4rem] leading-none sm:text-6xl"
              }`}
            >
              {v}
            </span>
            <span className={`mt-1.5 block uppercase tracking-[0.18em] text-espresso-500 ${compact ? "text-[9px]" : "text-[10px] sm:text-xs"}`}>{label}</span>
            <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-espresso/5" />
          </div>
        );
      })}
    </div>
  );
}
