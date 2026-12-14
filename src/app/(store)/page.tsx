import Image from "next/image";
import Link from "next/link";
import { ProductGrid } from "@/components/product/ProductCard";
import { Stars } from "@/components/product/Stars";
import { Reveal } from "@/components/Reveal";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ArrowRight, ReturnIcon, ShieldIcon, TruckIcon } from "@/components/icons";
import { getCategories, getFeatured, getLatestReviews, getNewArrivals, getOnSale, getProducts } from "@/lib/catalog";
import { getSettings } from "@/lib/pricing";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/config";

export const revalidate = 0;

// Imagen por defecto para cada categoría creada inicialmente
const CATEGORY_FALLBACK: Record<string, string> = {
  "joyas-diseno-propio": "/products/colgante-angel-puesto-cerca.jpg",
  "otras-joyas": "/products/pendientes-infinito-puesto-detalle.jpg",
  accesorios: "/products/tote-angel-natural-estudio.jpg",
  moda: "/products/camiseta-angel-negro-cobre.jpg",
};

export default async function HomePage() {
  const [categories, featured, newest, sale, reviews, settings, any] = await Promise.all([
    getCategories(),
    getFeatured(8),
    getNewArrivals(8),
    getOnSale(8),
    getLatestReviews(6),
    getSettings(),
    getProducts({}, 1),
  ]);
  const hasCatalog = any.length > 0;

  // Cada producto aparece una sola vez en la portada: Destacados → Novedades → Ofertas
  const shown = new Set<string>();
  const unique = (list: typeof featured) => list.filter((p) => (shown.has(p.id) ? false : (shown.add(p.id), true)));
  const featuredU = unique(featured);
  const newestU = unique(newest);
  const saleU = unique(sale);

  return (
    <>
      {/* Portada: la historia de la marca es lo primero que se ve */}
      <section id="historia" className="relative scroll-mt-24 overflow-hidden">
        <div className="container-x grid items-center gap-10 pb-16 pt-8 md:grid-cols-2 md:gap-16 md:pb-24 md:pt-12">
          <div>
            <p className="eyebrow animate-fade-up">Nuestra historia</p>
            <h1 className="h-display mt-5 text-[2.6rem] leading-[1.05] animate-fade-up [animation-delay:120ms] sm:text-6xl lg:text-7xl">
              La historia de <em className="font-normal text-copper-600">VNG Store</em>
            </h1>
            <div className="mt-6 max-w-md space-y-4 text-[16px] leading-relaxed text-espresso-700 animate-fade-up [animation-delay:240ms]">
              <p>
                VNG Store nace de una idea sencilla <span className="text-espresso">(madre e hijos)</span>, pero llena de significado:
                crear algo que pudiera acompañarnos y recordar aquello que realmente importa.
              </p>
              <p>
                Todo comenzó con un Ángel que rediseñamos y lo convertimos en una joya de Plata de Primera Ley. Una pieza creada desde
                el cariño y que representa esos vínculos que permanecen, incluso cuando la vida cambia.
              </p>
              <blockquote className="border-y border-copper-100 py-4 text-center">
                <p className="font-serif text-2xl italic leading-snug text-espresso">“Un símbolo de conexión, protección y libertad”</p>
                <footer className="mt-2 text-xs font-medium uppercase tracking-[0.3em] text-copper-600">VNG</footer>
              </blockquote>
              <p className="font-serif text-2xl italic leading-snug text-copper-600">
                Porque hay cosas que no necesitan grandes palabras. A veces, un pequeño símbolo puede decirlo todo. ✨
              </p>
              <p className="rounded-2xl bg-cream-100 px-4 py-3 text-center font-medium text-espresso">
                ✨ Nuestras joyas de plata tienen un significado y representan emociones y experiencias para poder conectar contigo ✨
              </p>
              <p>
                Paso a paso queremos sumar más detalles a esta marca, como otras joyas en acero quirúrgico, piedras y también
                accesorios y complementos para acompañar tu día a día. Lo haremos con el mismo cariño y mimo con el que hemos creado
                nuestras joyas de plata.
              </p>
              <p>Queremos construir una identidad propia para que, cuando compres en VNG, sientas que eres alguien especial.</p>
            </div>
            <div className="mt-9 flex flex-wrap gap-3 animate-fade-up [animation-delay:360ms]">
              <Link href="/tienda" className="btn-primary">
                Descubrir la colección <ArrowRight />
              </Link>
              <Link href="/historia" className="btn-outline">
                Ver el lookbook
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[340px] md:max-w-[400px]">
            <div className="relative aspect-[846/1829] overflow-hidden rounded-[28px] bg-cream-200 animate-fade-in">
              <Image src="/products/portada-colgante-angel.jpg" unoptimized alt="Colgante Ángel de Plata de Ley 925 con su chapita VNG sobre piedra y flores secas" fill priority quality={90} sizes="(min-width:768px) 400px, 340px" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-4 hidden w-40 overflow-hidden rounded-2xl border-4 border-cream-50 shadow-xl sm:block lg:w-48">
              <div className="relative aspect-[4/5]">
                <Image src="/products/colgante-angel-diseno.jpg" alt="Dibujo a una línea del ángel VNG" fill sizes="200px" className="object-contain bg-white p-2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ventajas */}
      <section className="border-y border-espresso/10 bg-cream-100">
        <div className="container-x grid gap-6 py-7 text-sm text-espresso-700 sm:grid-cols-3">
          <div className="flex items-center justify-center gap-3">
            <TruckIcon />
            <span>
              {settings.free_shipping_threshold_cents != null
                ? `Envío gratis desde ${formatPrice(settings.free_shipping_threshold_cents)}`
                : "Envíos a toda España"}
            </span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <ReturnIcon />
            <span>{site.returnDays} días para devoluciones</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <ShieldIcon />
            <span>Pago seguro con Stripe</span>
          </div>
        </div>
      </section>

      {/* Categorías */}
      {categories.length > 0 && (
        <section className="container-x pt-20 md:pt-28">
          <Reveal className="mb-10 flex items-end justify-between">
            <div>
              <p className="eyebrow">Categorías</p>
              <h2 className="h-display mt-3 text-4xl md:text-5xl">Explora</h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {categories.map((c, i) => {
              const img = c.image_url || CATEGORY_FALLBACK[c.slug];
              return (
                <Reveal key={c.id} delay={i * 100}>
                  <Link href={`/tienda?categoria=${c.slug}`} className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-cream-200">
                    {img && <Image src={img} alt={c.name} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-ink/0" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-cream-50 sm:p-6">
                      <div>
                        <h3 className="font-serif text-xl leading-tight sm:text-3xl">{c.name}</h3>
                        {c.description && <p className="mt-1 text-[11px] leading-snug text-cream-100/90 sm:text-sm">{c.description}</p>}
                      </div>
                      <span className="hidden rounded-full bg-cream-50/20 p-2.5 backdrop-blur sm:inline-flex transition group-hover:bg-cream-50 group-hover:text-espresso">
                        <ArrowRight />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {!hasCatalog && (
        <section className="container-x pt-20 text-center">
          <p className="eyebrow">Muy pronto</p>
          <h2 className="h-display mt-3 text-4xl">La colección está en camino</h2>
          <p className="mx-auto mt-4 max-w-md text-espresso-500">Suscríbete abajo y te avisamos el día del lanzamiento.</p>
        </section>
      )}

      <ProductSection eyebrow="Selección" title="Destacados" href="/tienda" products={featuredU} />
      <ProductSection eyebrow="Recién llegados" title="Novedades" href="/tienda?orden=new" products={newestU} />
      <ProductSection eyebrow="Por tiempo limitado" title="Ofertas" href="/tienda?ofertas=1" products={saleU} />

      {/* Opiniones reales (solo compradores verificados, aprobadas en el panel) */}
      {reviews.length > 0 && (
        <section className="mt-24 bg-cream-100 py-20 md:mt-32 md:py-28">
          <div className="container-x">
            <Reveal className="mb-12 text-center">
              <p className="eyebrow">Opiniones</p>
              <h2 className="h-display mt-3 text-4xl md:text-5xl">Lo que dicen nuestros clientes</h2>
            </Reveal>
            <div className="grid gap-5 md:grid-cols-3">
              {reviews.map((r, i) => (
                <Reveal key={r.id} delay={i * 80} className="card flex flex-col p-7">
                  <Stars value={r.rating} />
                  {r.title && <p className="mt-4 font-serif text-xl text-espresso">{r.title}</p>}
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-espresso-700">“{r.body}”</p>
                  <div className="mt-6 flex items-center justify-between text-xs text-espresso-500">
                    <span>{r.author_name} · Compra verificada</span>
                    {r.products && (
                      <Link href={`/producto/${r.products.slug}`} className="underline underline-offset-2">
                        {r.products.name}
                      </Link>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="container-x mt-24 md:mt-32">
        <Reveal className="rounded-[28px] border border-espresso/10 bg-white px-6 py-16 text-center md:py-20">
          <p className="eyebrow">Newsletter</p>
          <h2 className="h-display mx-auto mt-3 max-w-xl text-4xl md:text-5xl">Sé el primero en saberlo</h2>
          <p className="mx-auto mb-8 mt-4 max-w-md text-[15px] text-espresso-500">Lanzamientos, reposiciones y ofertas exclusivas. Sin spam.</p>
          <NewsletterForm />
        </Reveal>
      </section>
    </>
  );
}

function ProductSection({ eyebrow, title, href, products }: { eyebrow: string; title: string; href: string; products: Awaited<ReturnType<typeof getFeatured>> }) {
  if (products.length === 0) return null;
  return (
    <section className="container-x pt-20 md:pt-28">
      <Reveal className="mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="h-display mt-3 text-4xl md:text-5xl">{title}</h2>
        </div>
        <Link href={href} className="link-underline shrink-0 text-sm text-espresso">
          Ver todo
        </Link>
      </Reveal>
      <ProductGrid products={products} />
    </section>
  );
}
