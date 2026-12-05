import Image from "next/image";
import { Logo } from "@/components/Logo";
import { NewsletterForm } from "@/components/NewsletterForm";
import { isPending, site } from "@/lib/config";
import type { StoreModeSettings } from "@/lib/store-mode-shared";
import { Countdown } from "./Countdown";

const LAUNCH_PHOTOS = [
  { src: "/products/colgante-angel-puesto-cerca.jpg", alt: "Colgante Ángel VNG" },
  { src: "/products/camiseta-angel-cobre-percha.jpg", alt: "Camiseta Ángel VNG" },
  { src: "/products/pendientes-infinito-puesto.jpg", alt: "Pendientes Infinito Corazón VNG" },
];

function Footer() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-espresso-500">
      {site.social.instagram && (
        <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="link-underline text-espresso">
          Instagram @vngstore75
        </a>
      )}
      {!isPending(site.owner.email) && (
        <a href={`mailto:${site.owner.email}`} className="link-underline">
          {site.owner.email}
        </a>
      )}
      <span>© {new Date().getFullYear()} {site.name}</span>
    </div>
  );
}

export function LaunchScreen({ s, preview = false }: { s: StoreModeSettings; preview?: boolean }) {
  const date = s.launch_at
    ? new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Atlantic/Canary" }).format(new Date(s.launch_at))
    : null;

  return (
    <main className="relative min-h-[100svh] overflow-hidden bg-cream-50">
      {/* Marca de agua */}
      <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 select-none font-serif text-[46vw] leading-none text-espresso/[0.035] sm:text-[30vw]">
        VNG
      </span>
      <span aria-hidden className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-copper/10 blur-3xl" />

      <div className="container-x relative grid min-h-[100svh] items-center gap-12 py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="mx-auto w-full max-w-xl text-center lg:mx-0 lg:text-left">
          <div className="animate-fade-in">
            <Logo size="md" link={false} />
          </div>
          <p className="eyebrow mt-10 animate-fade-up [animation-delay:100ms]">Inauguración</p>
          <h1 className="h-display mt-4 text-5xl leading-[1.02] animate-fade-up [animation-delay:200ms] sm:text-7xl">{s.launch_title}</h1>
          {date && <p className="mt-4 text-sm text-espresso-500 first-letter:uppercase animate-fade-up [animation-delay:260ms]">{date}</p>}

          {s.launch_at && (
            <div className="mt-8 animate-fade-up [animation-delay:320ms]">
              <Countdown target={s.launch_at} reloadAtZero={s.launch_auto_open && !preview} />
            </div>
          )}

          <p className="mx-auto mt-8 max-w-md whitespace-pre-line text-[16px] leading-relaxed text-espresso-700 animate-fade-up [animation-delay:400ms] lg:mx-0">
            {s.launch_message}
          </p>

          <div className="mt-8 animate-fade-up [animation-delay:480ms] lg:[&_form]:mx-0">
            <NewsletterForm welcome />
          </div>

          {/* Fotos en móvil */}
          <div className="mt-10 flex justify-center gap-3 lg:hidden">
            {LAUNCH_PHOTOS.map((p, i) => (
              <div key={p.src} className={`relative h-36 w-24 overflow-hidden rounded-2xl bg-cream-200 shadow-lg ${i === 1 ? "-translate-y-3" : ""}`}>
                <Image src={p.src} alt={p.alt} fill sizes="96px" className="object-cover" />
              </div>
            ))}
          </div>
          <p className="mt-10 font-serif text-xl italic text-copper-600">A veces, un pequeño símbolo puede decirlo todo.</p>
          <div className="mt-6 lg:[&>div]:justify-start">
            <Footer />
          </div>
        </div>

        {/* Collage de producto */}
        <div className="relative mx-auto hidden h-[560px] w-full max-w-md lg:block">
          {LAUNCH_PHOTOS.map((p, i) => (
            <div
              key={p.src}
              className={`absolute overflow-hidden rounded-[28px] border-[6px] border-cream-50 bg-cream-200 shadow-2xl animate-fade-up ${
                i === 0 ? "left-0 top-6 h-80 w-60 -rotate-3" : i === 1 ? "right-0 top-0 h-96 w-64 rotate-2" : "bottom-0 left-16 h-72 w-56 -rotate-1"
              }`}
              style={{ animationDelay: `${300 + i * 150}ms` }}
            >
              <Image src={p.src} alt={p.alt} fill sizes="260px" className="object-cover" priority={i === 1} />
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}

export function MaintenanceScreen({ s }: { s: StoreModeSettings }) {
  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-cream-50 px-4">
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-copper/10 blur-3xl" />
      <div className="relative w-full max-w-lg text-center">
        <div className="animate-fade-in">
          <Logo size="lg" link={false} />
        </div>
        <div className="mx-auto mt-12 h-[2px] w-40 overflow-hidden rounded-full bg-espresso/10">
          <div className="h-full w-1/3 animate-[maint_1.6s_ease-in-out_infinite] rounded-full bg-copper" />
        </div>
        <h1 className="h-display mt-10 text-4xl animate-fade-up sm:text-5xl">{s.maintenance_title}</h1>
        <p className="mx-auto mt-5 max-w-md whitespace-pre-line text-[16px] leading-relaxed text-espresso-700 animate-fade-up [animation-delay:120ms]">
          {s.maintenance_message}
        </p>
        <div className="mt-12">
          <Footer />
        </div>
      </div>
      <style>{`@keyframes maint{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}`}</style>
    </main>
  );
}
