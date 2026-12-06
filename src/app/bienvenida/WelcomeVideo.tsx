"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const SWITCH_TO_CREAM = 6.2; // segundo en que el vídeo pasa de negro a crema

export function WelcomeVideo({ next }: { next: string }) {
  const router = useRouter();
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [muted, setMuted] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const [cream, setCream] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const done = useRef(false);

  const go = useCallback(() => {
    if (done.current) return;
    done.current = true;
    setLeaving(true);
    router.replace(next);
  }, [next, router]);

  useEffect(() => {
    const portrait = window.matchMedia("(orientation: portrait)").matches;
    setSrc(portrait ? "/media/bienvenida-v.mp4" : "/media/bienvenida-h.mp4");
    router.prefetch(next);
  }, [next, router]);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    v.muted = true;
    v.play().catch(() => setBlocked(true));
    // por si el vídeo no termina nunca (red lenta, ahorro de batería…)
    const t = window.setTimeout(go, 20000);
    return () => window.clearTimeout(t);
  }, [src, go]);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) v.play().catch(() => {});
  };

  const playNow = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    setMuted(false);
    v.play().then(() => setBlocked(false)).catch(() => go());
  };

  const dark = !cream;
  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-colors duration-700 ${dark ? "bg-[#060504]" : "bg-[#f7f1ea]"} ${leaving ? "opacity-0 transition-opacity duration-500" : ""}`}
    >
      {src && (
        <video
          ref={ref}
          src={src}
          poster="/media/bienvenida-poster.jpg"
          className="h-full w-full object-contain"
          playsInline
          muted
          autoPlay
          preload="auto"
          onTimeUpdate={(e) => setCream(e.currentTarget.currentTime >= SWITCH_TO_CREAM)}
          onEnded={go}
          onError={go}
        />
      )}

      {blocked && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#060504]/70 px-6 text-center">
          <button onClick={playNow} className="rounded-full bg-[#f7f1ea] px-7 py-3.5 text-sm font-medium tracking-wide text-[#3b2a20]">
            ▶ Ver vídeo de bienvenida
          </button>
          <button onClick={go} className="text-sm text-[#f7f1ea]/80 underline underline-offset-4">
            Entrar a la tienda
          </button>
        </div>
      )}

      {!blocked && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <button
            onClick={toggleSound}
            className={`pointer-events-auto rounded-full px-4 py-2.5 text-xs font-medium tracking-wide backdrop-blur transition ${dark ? "bg-white/15 text-white" : "bg-[#3b2a20]/10 text-[#3b2a20]"}`}
          >
            {muted ? "🔇 Activar sonido" : "🔊 Sonido activado"}
          </button>
          <button
            onClick={go}
            className={`pointer-events-auto rounded-full px-4 py-2.5 text-xs font-medium tracking-wide backdrop-blur transition ${dark ? "bg-white/15 text-white" : "bg-[#3b2a20]/10 text-[#3b2a20]"}`}
          >
            Saltar →
          </button>
        </div>
      )}
    </div>
  );
}
