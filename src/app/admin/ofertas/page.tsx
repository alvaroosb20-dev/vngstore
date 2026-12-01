import { FramedImage } from "@/components/product/FramedImage";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/server";
import { formatPrice } from "@/lib/format";
import { discountPercent } from "@/lib/discount";
import { PageHeader } from "../ui";
import { BulkDiscountForm } from "./OfferForms";

export const metadata = { title: "Ofertas" };

export default async function AdminOffers() {
  await requireAdmin();
  const db = createAdminClient();
  const [{ data: cats }, { data: onSale }] = await Promise.all([
    db.from("categories").select("id, name").order("position"),
    db
      .from("products")
      .select("id, name, price_cents, compare_at_cents, product_images(url, position)")
      .not("compare_at_cents", "is", null)
      .order("name"),
  ]);
  const products = (onSale ?? []) as {
    id: string;
    name: string;
    price_cents: number;
    compare_at_cents: number | null;
    product_images: { url: string; position: number }[];
  }[];

  return (
    <>
      <PageHeader title="Ofertas y descuentos" subtitle="Rebajas por producto o en bloque. Para códigos promocionales usa «Cupones»." />
      <BulkDiscountForm categories={(cats ?? []) as { id: string; name: string }[]} />

      <div className="card mt-6 p-6">
        <div className="flex items-center justify-between">
          <p className="font-medium text-espresso">En oferta ahora</p>
          <Link href="/tienda?ofertas=1" target="_blank" className="text-sm underline">Ver en la tienda ↗</Link>
        </div>
        {products.length === 0 ? (
          <p className="mt-3 text-sm text-espresso-500">Ningún producto está en oferta.</p>
        ) : (
          <ul className="mt-4 divide-y divide-espresso/10">
            {products.map((p) => {
              const img = [...p.product_images].sort((a, b) => a.position - b.position)[0];
              return (
                <li key={p.id}>
                  <Link href={`/admin/productos/${p.id}`} className="flex items-center gap-3 py-3">
                    <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded-lg bg-cream-200">
                      {img && <FramedImage src={img.url} alt="" sizes="44px" />}
                    </div>
                    <span className="flex-1 text-sm text-espresso">{p.name}</span>
                    <span className="text-xs text-espresso-300 line-through">{formatPrice(p.compare_at_cents!)}</span>
                    <span className="text-sm text-copper-600">{formatPrice(p.price_cents)}</span>
                    <span className="rounded-full bg-copper px-2 py-0.5 text-[11px] font-semibold text-white">
                      -{discountPercent(p.price_cents, p.compare_at_cents)}%
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
