import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CookieBanner } from "@/components/CookieBanner";
import { getCategories } from "@/lib/catalog";
import { getProfile } from "@/lib/auth";
import { isPreview } from "@/lib/config";
import Link from "next/link";
import { getStoreModeSettings } from "@/lib/store-mode";
import { effectiveMode, MODE_LABEL } from "@/lib/store-mode-shared";
import { getChristmas } from "@/lib/christmas";
import { Garland, Snowfall } from "@/components/ChristmasDecor";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const [categories, profile, modeSettings, christmas] = await Promise.all([getCategories(), getProfile(), getStoreModeSettings(), getChristmas()]);
  const mode = effectiveMode(modeSettings);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-espresso focus:px-4 focus:py-2 focus:text-cream-50">
        Saltar al contenido
      </a>
      {mode !== "open" && profile?.role === "admin" && (
        <div className="bg-espresso px-4 py-2 text-center text-xs text-cream-50">
          Tienda en modo <strong>{MODE_LABEL[mode]}</strong>: los clientes ven la pantalla de espera. Solo tú ves la tienda.{" "}
          <Link href="/admin/modo" className="underline underline-offset-2">Cambiar</Link>
        </div>
      )}
      {isPreview() && (
        <div className="bg-copper px-4 py-2 text-center text-xs text-white">
          Vista previa · Catálogo de ejemplo sin base de datos. Aún no se pueden hacer pedidos.
        </div>
      )}
      <Header
        categories={categories.map((c) => ({ slug: c.slug, name: c.name, description: c.description }))}
        loggedIn={!!profile}
        isAdmin={profile?.role === "admin"}
        festiveMessage={christmas.enabled ? christmas.message : null}
      />
      <main id="main" className={`min-h-[60vh]${christmas.enabled ? " xmas" : ""}`}>
        {children}
      </main>
      {christmas.enabled && <Garland className="relative rotate-180" />}
      <Footer />
      <CartDrawer />
      <CookieBanner />
      {christmas.enabled && <Snowfall />}
    </>
  );
}
