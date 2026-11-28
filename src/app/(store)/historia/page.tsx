import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "@/components/icons";
import { brandValues, lookbook, silverCare } from "@/lib/catalog-data";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Nuestra historia",
  description: "VNG Store nace de una idea sencilla —madre e hijos— pero llena de significado. Conoce la historia de la marca y su lookbook.",
  alternates: { canonical: "/historia" },
};

export default function HistoriaPage() {
  return (
    <>
      <section className="container-x pt-12 md:pt-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow animate-fade-up">La historia de VNG Store</p>
          <h1 className="h-display mt-4 text-4xl leading-tight animate-fade-up [animation-delay:120ms] md:text-6xl">
            Una idea sencilla, <em className="font-normal text-copper-600">llena de significado</em>
          </h1>
        </div>

        <div className="mt-14 grid items-start gap-10 md:grid-cols-[1fr_1.1fr] md:gap-16">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-cream-200">
            <Image src="/products/tote-angel-natural-colgada.jpg" alt="Tote bag con el ángel VNG a una sola línea" fill priority sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={120} className="space-y-6 text-[17px] leading-relaxed text-espresso-700 md:pt-8">
            <p>
              VNG Store nace de una idea sencilla <span className="text-espresso">(madre e hijos)</span> pero llena de significado: crear algo que
              pudiera acompañarnos y recordar aquello que realmente importa.
            </p>
            <p className="font-serif text-3xl leading-snug text-espresso">Un símbolo de conexión, protección y libertad.</p>
            <p>Una pieza creada desde el cariño y que representa esos vínculos que permanecen, incluso cuando la vida cambia.</p>
            <p>Porque hay cosas que no necesitan grandes palabras.</p>
            <p className="font-serif text-2xl italic text-copper-600">A veces, un pequeño símbolo puede decirlo todo.</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/tienda" className="btn-primary">
                Ver la colección <ArrowRight />
              </Link>
              {site.social.instagram && (
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  Síguenos en Instagram
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mt-24 bg-cream-100 py-20 md:mt-32 md:py-28">
        <div className="container-x grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal className="relative mx-auto aspect-[999/1400] w-full max-w-md overflow-hidden rounded-[28px] bg-cream-200 shadow-sm">
            <Image src="/products/tarjeta-plata-925.jpg" alt="Tarjeta VNG Store: Plata de Ley 925 — diseños propios, esencia, ligereza y regalo con significado" fill sizes="(min-width:768px) 28rem, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">Nuestras joyas</p>
            <h2 className="h-display mt-3 text-4xl md:text-5xl">Plata de Ley 925</h2>
            <ul className="mt-8 grid grid-cols-2 gap-3">
              {brandValues.map((v) => (
                <li key={v} className="rounded-2xl border border-espresso/10 bg-white px-4 py-4 text-center text-sm text-espresso">
                  {v}
                </li>
              ))}
            </ul>
            <h3 className="mt-10 font-serif text-2xl text-espresso">Cuidados de la plata</h3>
            <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-espresso-700">
              {silverCare.map((c) => (
                <li key={c} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <div className="container-x mt-14 grid gap-5 sm:grid-cols-2 md:mt-20 md:gap-8">
          {[
            { src: "/products/tarjeta-contenido-plata.jpg", w: 896, h: 1193, alt: "Tarjeta VNG Store: contenido de la plata de ley 925 (92,5% plata pura)" },
            { src: "/products/tarjeta-cuidados-plata.jpg", w: 1050, h: 1400, alt: "Tarjeta VNG Store: cuidados de la plata" },
          ].map((c, i) => (
            <Reveal key={c.src} delay={i * 100} className="overflow-hidden rounded-[24px] bg-cream-200 shadow-sm">
              <Image src={c.src} alt={c.alt} width={c.w} height={c.h} sizes="(min-width:640px) 45vw, 100vw" className="h-auto w-full" />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x mt-24 md:mt-32">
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
