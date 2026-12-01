import { FramedImage } from "@/components/product/FramedImage";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/server";
import { formatPrice } from "@/lib/format";
import { discountPercent } from "@/lib/discount";
import type { Product } from "@/lib/types";
import { Empty, PageHeader } from "../ui";
import { QuickEdit } from "./QuickEdit";
import { RepairPhotosForm } from "../ajustes/SettingsForms";

export const metadata = { title: "Productos" };

const STATUS: Record<string, { label: string; cls: string }> = {
  active: { label: "Publicado", cls: "bg-emerald-100 text-emerald-800" },
  draft: { label: "Borrador", cls: "bg-cream-200 text-espresso-500" },
  archived: { label: "Archivado", cls: "bg-stone-200 text-stone-600" },
};

export default async function AdminProducts({ searchParams }: { searchParams: Promise<{ q?: string; estado?: string; cat?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const db = createAdminClient();
  let query = db
    .from("products")
    .select("*, categories(name), product_images(url, position), product_variants(stock)")
    .order("created_at", { ascending: false });
  if (sp.estado && ["active", "draft", "archived"].includes(sp.estado)) query = query.eq("status", sp.estado);
  if (sp.cat && /^[0-9a-f-]{36}$/i.test(sp.cat)) query = query.eq("category_id", sp.cat);
  if (sp.q) query = query.ilike("name", `%${sp.q.replace(/[%_,()]/g, "")}%`);

  const [{ data }, { data: cats }, { data: uploaded }] = await Promise.all([
    query,
    db.from("categories").select("id, name").order("position"),
    db.from("product_images").select("storage_path").not("storage_path", "is", null),
  ]);
  // Fotos subidas antes del procesado automático (las nuevas llevan «hd-» en el nombre)
  const photosToRepair = ((uploaded ?? []) as { storage_path: string }[]).filter((r) => !/\/(?:[0-9a-f]{8}-)?hd-/.test(r.storage_path)).length;
  const products = (data ?? []) as (Product & { categories: { name: string } | null })[];
  const categories = (cats ?? []) as { id: string; name: string }[];

  const noPrice = products.filter((p) => p.price_cents <= 0).length;
  const noStock = products.filter((p) => (p.product_variants ?? []).reduce((s, v) => s + v.stock, 0) === 0).length;

  return (
    <>
      <PageHeader title="Productos" subtitle={`${products.length} productos`}>
        <div className="flex gap-2">
          <Link href="/admin/ofertas" className="btn-outline py-2.5">Ofertas</Link>
          <Link href="/admin/productos/nuevo" className="btn-primary py-2.5">+ Nuevo</Link>
        </div>
      </PageHeader>
      {photosToRepair > 0 && (
        <div className="mb-6">
          <RepairPhotosForm pending={photosToRepair} />
        </div>
      )}

      {(noPrice > 0 || noStock > 0) && (
        <div className="mb-5 grid gap-2 sm:grid-cols-2">
          {noPrice > 0 && <p className="rounded-xl bg-copper-100 px-4 py-3 text-sm text-copper-600">{noPrice} producto(s) sin precio: se muestran como «Próximamente».</p>}
          {noStock > 0 && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-800">{noStock} producto(s) sin stock: no se pueden comprar.</p>}
        </div>
      )}

      <form className="mb-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        <input name="q" defaultValue={sp.q} placeholder="Buscar…" className="input col-span-2 py-2.5 sm:max-w-xs" />
        <select name="cat" defaultValue={sp.cat ?? ""} className="input py-2.5 sm:w-auto">
          <option value="">Todas las categorías</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select name="estado" defaultValue={sp.estado ?? ""} className="input py-2.5 sm:w-auto">
          <option value="">Todos los estados</option>
          <option value="active">Publicados</option>
          <option value="draft">Borradores</option>
          <option value="archived">Archivados</option>
        </select>
        <button className="btn-outline col-span-2 py-2.5 sm:col-span-1">Filtrar</button>
      </form>

      {products.length === 0 ? (
        <Empty>No hay productos. <Link href="/admin/productos/nuevo" className="underline">Crea el primero</Link>.</Empty>
      ) : (
        <ul className="space-y-3">
          {products.map((p) => {
            const img = [...(p.product_images ?? [])].sort((a, b) => a.position - b.position)[0];
            const stock = (p.product_variants ?? []).reduce((s, v) => s + v.stock, 0);
            const st = STATUS[p.status];
            const pct = discountPercent(p.price_cents, p.compare_at_cents);
            return (
              <li key={p.id} className="card p-4">
                <div className="flex gap-4">
                  <Link href={`/admin/productos/${p.id}`} className="relative h-24 w-[76px] shrink-0 overflow-hidden rounded-xl bg-cream-200">
                    {img && <FramedImage src={img.url} alt="" sizes="76px" />}
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <Link href={`/admin/productos/${p.id}`} className="min-w-0">
                        <p className="truncate font-medium text-espresso">{p.name}</p>
                        <p className="text-xs text-espresso-500">{p.categories?.name ?? "Sin categoría"}</p>
                      </Link>
                      <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] ${st.cls}`}>{st.label}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                      <span className={p.price_cents > 0 ? "text-espresso" : "text-copper-600"}>
                        {p.price_cents > 0 ? formatPrice(p.price_cents) : "Sin precio"}
                      </span>
                      {pct > 0 && (
                        <span className="rounded-full bg-copper px-2 py-0.5 text-[11px] font-semibold text-white">-{pct}%</span>
                      )}
                      <span className={stock === 0 ? "text-rose-700" : "text-espresso-500"}>Stock: {stock}</span>
                      <span className="text-espresso-300">Vendidos: {p.sales_count}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-espresso/10 pt-3">
                  <QuickEdit id={p.id} priceCents={p.price_cents} status={p.status} />
                  <Link href={`/admin/productos/${p.id}`} className="text-sm text-espresso underline underline-offset-2">
                    Fotos, stock y más →
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
