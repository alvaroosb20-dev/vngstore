import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "@/components/icons";
import { lookbook } from "@/lib/catalog-data";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Plata de Ley 925 y lookbook",
  description: "Las joyas de VNG Store en Plata de Ley 925: qué es la plata 925, cómo cuidarla y el lookbook de la marca.",
  alternates: { canonical: "/historia" },
};

// Tarjetas de la marca (el texto completo va en el alt para que también se pueda leer sin la imagen)
const CARDS = [
  {
    src: "/products/tarjeta-plata-925.jpg",
    w: 999,
    h: 1400,
    alt: "VNG Store · Plata de Ley 925: diseños propios, esencia e identidad, ligereza y elegancia, regalo con significado.",
  },
  {
    src: "/products/tarjeta-contenido-plata.jpg",
    w: 896,
    h: 1193,
    alt: "Contenido de la plata: la plata 925 (plata de primera ley o sterling silver) contiene un 92,5 % de plata pura y un 7,5 % de otro metal, como el cobre. Es el estándar internacional más común en joyería por su combinación de dureza, resistencia y brillo. En España y gran parte de Europa se la conoce como plata de ley.",
  },
  {
    src: "/products/tarjeta-cuidados-plata.jpg",
    w: 1050,
    h: 1400,
    alt: "Cuidados de la plata: evita el contacto con productos químicos (perfumes, cremas); quítate las joyas para dormir, hacer deporte o bañarte; límpialas suavemente con un paño específico para plata; guárdalas individualmente en un lugar seco y sin luz.",
  },
];

export default function HistoriaPage() {
  return (
    <>
      <section className="container-x pt-12 md:pt-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow animate-fade-up">Nuestras joyas</p>
          <h1 className="h-display mt-4 text-4xl leading-tight animate-fade-up [animation-delay:120ms] md:text-6xl">Plata de Ley 925</h1>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-3 md:mt-16 md:gap-8">
          {CARDS.map((c, i) => (
            <Reveal key={c.src} delay={i * 100} className="overflow-hidden rounded-[24px] bg-cream-200 shadow-sm">
              <Image src={c.src} alt={c.alt} width={c.w} height={c.h} priority={i === 0} sizes="(min-width:640px) 33vw, 100vw" className="h-auto w-full" />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/tienda?categoria=joyas-diseno-propio" className="btn-primary">
            Ver joyas de diseño propio <ArrowRight />
          </Link>
          {site.social.instagram && (
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Síguenos en Instagram
            </a>
          )}
        </div>
      </section>

      <section id="lookbook" className="container-x mt-24 scroll-mt-24 md:mt-32">
        <Reveal className="mb-10 text-center">
          <p className="eyebrow">Lookbook</p>
          <h2 className="h-display mt-3 text-4xl md:text-5xl">VNG en el día a día</h2>
        </Reveal>
        <div className="columns-2 gap-3 sm:gap-4 md:columns-3">
          {lookbook.map((l, i) => (
            <Reveal key={l.file} delay={(i % 3) * 80} className="mb-3 break-inside-avoid sm:mb-4">
              <Link href={`/producto/${l.product}`} className="group relative block overflow-hidden rounded-2xl bg-cream-200">
                <Image
                  src={`/products/${l.file}`}
                  alt={l.alt}
                  width={800}
                  height={1100}
                  sizes="(min-width:768px) 33vw, 50vw"
                  className="h-auto w-full transition duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/60 to-transparent p-3 text-xs text-cream-50 opacity-100 sm:p-4 sm:text-sm md:opacity-0 md:transition md:group-hover:opacity-100">
                  {l.alt} →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
