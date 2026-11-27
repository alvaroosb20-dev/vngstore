"use client";

import { useEffect, useRef } from "react";

/**
 * Animación de entrada al hacer scroll. El contenido se renderiza visible en el servidor:
 * solo los bloques que están fuera de pantalla al cargar se ocultan y aparecen al llegar a ellos,
 * así nunca hay pantallas en blanco mientras carga el JavaScript.
 */
export function Reveal({ children, className = "", delay = 0, as: Tag = "div" }: { children: React.ReactNode; className?: string; delay?: number; as?: "div" | "section" | "li" }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // ya visible: no tocar

    el.classList.add("reveal-pending");
    // Activa la transición en el siguiente frame para que el ocultado inicial no se anime.
    const raf = requestAnimationFrame(() => el.classList.add("reveal-armed"));
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <Tag ref={ref as any} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  );
}
