"use client";

import { optimize } from "@/lib/image-prep";
import { FramedImage } from "@/components/product/FramedImage";
import { useActionState, useRef, useState } from "react";
import { createImageUploadUrl, saveProduct, type ActionState } from "../actions";
import { createClient } from "@/lib/supabase/client";
import { centsToInput, formatPrice, parseEurosToCents, slugify } from "@/lib/format";
import { applyOffer, discountPercent, removeOffer } from "@/lib/discount";
import { ActionForm, FormMessage, SubmitButton } from "@/components/forms";
import type { Category, Product } from "@/lib/types";

interface VariantRow {
  key: string;
  id?: string;
  size: string;
  color: string;
  sku: string;
  stock: string;
  price: string;
}
interface ImageRow {
  url: string;
  storage_path: string | null;
  alt: string;
  /** Color de variante al que pertenece la foto ("" = todos) */
  color: string;
  /** "contain" = se ve entera en la tienda (tarjetas con texto) */
  fit: "cover" | "contain";
}

let k = 0;
const newKey = () => `v${++k}-${Date.now()}`;

export function ProductForm({ product, categories }: { product?: Product; categories: Category[] }) {
  const [state, action] = useActionState<ActionState, FormData>(saveProduct, null);
  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!product);
  const [variants, setVariants] = useState<VariantRow[]>(
    product?.product_variants?.length
      ? product.product_variants.map((v) => ({
          key: newKey(),
          id: v.id,
          size: v.size ?? "",
          color: v.color ?? "",
          sku: v.sku ?? "",
          stock: String(v.stock),
          price: centsToInput(v.price_cents),
        }))
      : [{ key: newKey(), size: "Única", color: "", sku: "", stock: "0", price: "" }],
  );
  const [images, setImages] = useState<ImageRow[]>(
    (product?.product_images ?? []).map((i) => ({ url: i.url, storage_path: i.storage_path, alt: i.alt, color: i.color ?? "", fit: i.fit === "contain" ? "contain" : "cover" })),
  );
  const [price, setPrice] = useState(centsToInput(product?.price_cents ?? 0));
  const [compareAt, setCompareAt] = useState(centsToInput(product?.compare_at_cents));
  const [pct, setPct] = useState("");
  const [uploading, setUploading] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setUploadError(null);
    const supabase = createClient();
    const list = Array.from(files).slice(0, 12 - images.length);
    setUploading((n) => n + list.length);
    for (const file of list) {
      try {
        if (file.size > 15 * 1024 * 1024) throw new Error(`«${file.name}» supera 15 MB`);
        const blob = await optimize(file);
        const type = blob.type || file.type || "image/jpeg";
        // «hd-» marca las fotos ya preparadas en el navegador (no hace falta volver a procesarlas)
        const { path, token, publicUrl } = await createImageUploadUrl(blob !== file ? `hd-${file.name}` : file.name, type);
        const { error } = await supabase.storage.from("product-images").uploadToSignedUrl(path, token, blob, { contentType: type });
        if (error) throw new Error(error.message);
        setImages((prev) => [...prev, { url: publicUrl, storage_path: path, alt: "", color: "", fit: "cover" }]);
      } catch (e) {
        setUploadError(e instanceof Error ? e.message : "Error al subir la imagen");
      } finally {
        setUploading((n) => n - 1);
      }
    }
    if (fileRef.current) fileRef.current.value = "";
  }

  const priceCents = parseEurosToCents(price) ?? 0;
  const compareCents = parseEurosToCents(compareAt);
  const currentPct = discountPercent(priceCents, compareCents);
  // Colores definidos en las variantes: cada foto puede asociarse a uno (la galería cambia al elegirlo).
  const variantColors = Array.from(new Set(variants.map((v) => v.color.trim()).filter(Boolean)));
  const totalStock = variants.reduce((s, v) => s + Number(v.stock || 0), 0);

  function applyPct() {
    const n = Number(pct.replace(",", "."));
    if (!Number.isFinite(n) || n < 1 || n > 90 || priceCents <= 0) return;
    const r = applyOffer(priceCents, compareCents, Math.round(n));
    setPrice(centsToInput(r.price));
    setCompareAt(centsToInput(r.compareAt));
    setPct("");
  }

  function clearOffer() {
    const r = removeOffer(priceCents, compareCents);
    setPrice(centsToInput(r.price));
    setCompareAt("");
  }

  function makeMain(i: number) {
    setImages((prev) => [prev[i], ...prev.filter((_, j) => j !== i)]);
  }

  function moveImage(i: number, dir: -1 | 1) {
    setImages((prev) => {
      const next = [...prev];
      const j = i + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }

  function updateVariant(key: string, field: keyof VariantRow, value: string) {
    setVariants((prev) => prev.map((v) => (v.key === key ? { ...v, [field]: value } : v)));
  }

  const variantsJson = JSON.stringify(
    variants.map((v) => ({ id: v.id ?? null, size: v.size, color: v.color, sku: v.sku, stock: Number(v.stock || 0), price: v.price || null })),
  );

  return (
    <ActionForm action={action} state={state} className="grid gap-6 xl:grid-cols-[1fr_340px]">
      {product && <input type="hidden" name="id" value={product.id} />}
      <input type="hidden" name="variants" value={variantsJson} />
      <input type="hidden" name="images" value={JSON.stringify(images)} />

      <div className="space-y-6">
        <section className="card space-y-5 p-6">
          <div>
            <label className="label" htmlFor="name">Nombre</label>
            <input
              id="name"
              name="name"
              required
              maxLength={120}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              className="input"
            />
          </div>
          <div>
            <label className="label" htmlFor="slug">URL</label>
            <div className="flex items-center gap-2 text-sm text-espresso-500">
              <span className="shrink-0">/producto/</span>
              <input id="slug" name="slug" value={slug} onChange={(e) => { setSlug(slugify(e.target.value)); setSlugTouched(true); }} className="input" />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="summary">Descripción breve (bajo el título)</label>
            <input id="summary" name="summary" defaultValue={product?.summary} maxLength={300} className="input" />
          </div>
          <div>
            <label className="label" htmlFor="description">Descripción completa</label>
            <textarea id="description" name="description" rows={5} defaultValue={product?.description} maxLength={5000} className="input" />
          </div>
          <div>
            <label className="label" htmlFor="details">Características (separa cada punto con «·»)</label>
            <textarea id="details" name="details" rows={2} defaultValue={product?.details} maxLength={2000} className="input" placeholder="100% algodón · Lavar a 30 °C · Hecho en España" />
          </div>
        </section>

        <section className="card p-6">
          <div className="flex items-center justify-between">
            <p className="font-medium text-espresso">Fotografías</p>
            <span className="text-xs text-espresso-500">{images.length}/12 · la principal sale en el catálogo</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {images.map((img, i) => (
              <div key={img.url} className="flex flex-col gap-1.5">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-cream-200">
                <FramedImage src={img.url} alt="" sizes="150px" fit={img.fit} />
                {i === 0 ? (
                  <span className="absolute left-1.5 top-1.5 rounded-full bg-espresso px-2 py-0.5 text-[10px] font-medium uppercase text-white">Principal</span>
                ) : (
                  <button type="button" onClick={() => makeMain(i)} className="absolute left-1.5 top-1.5 rounded-full bg-white/90 px-2 py-1 text-[10px] font-medium text-espresso shadow">
                    ★ Principal
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setImages((p) => p.filter((_, j) => j !== i))}
                  className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-sm text-rose-700 shadow"
                  aria-label="Quitar foto"
                >
                  ✕
                </button>
                <div className="absolute inset-x-0 bottom-0 flex justify-between bg-ink/55 text-white">
                  <button type="button" onClick={() => moveImage(i, -1)} disabled={i === 0} className="flex-1 py-2 text-sm disabled:opacity-30" aria-label="Mover antes">←</button>
                  <button type="button" onClick={() => moveImage(i, 1)} disabled={i === images.length - 1} className="flex-1 py-2 text-sm disabled:opacity-30" aria-label="Mover después">→</button>
                </div>
              </div>
              <label className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-espresso/15 bg-white px-2 py-1.5 text-[11px] text-espresso">
                <input
                  type="checkbox"
                  checked={img.fit === "contain"}
                  onChange={(e) => setImages((p) => p.map((x, j) => (j === i ? { ...x, fit: e.target.checked ? "contain" : "cover" } : x)))}
                  className="h-3.5 w-3.5 accent-espresso"
                />
                Mostrar entera (tarjetas)
              </label>
              {variantColors.length > 1 && (
                <select
                  value={variantColors.includes(img.color) ? img.color : ""}
                  onChange={(e) => setImages((p) => p.map((x, j) => (j === i ? { ...x, color: e.target.value } : x)))}
                  className="w-full rounded-lg border border-espresso/15 bg-white px-1.5 py-1.5 text-[11px] text-espresso"
                  aria-label="Color de esta foto"
                >
                  <option value="">Todos los colores</option>
                  {variantColors.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              )}
              </div>
            ))}
            {images.length < 12 && (
              <label className="flex aspect-[4/5] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-espresso/20 text-center text-xs text-espresso-500 hover:border-espresso/50">
                <span className="text-2xl">+</span>
                {uploading > 0 ? `Subiendo ${uploading}…` : "Añadir fotos"}
                <span className="mt-1 text-[10px] text-espresso-300">Cámara o galería</span>
                <input ref={fileRef} type="file" accept="image/*" multiple className="sr-only" onChange={(e) => onFiles(e.target.files)} />
              </label>
            )}
          </div>
          {variantColors.length > 1 && (
            <p className="mt-3 text-xs text-espresso-500">
              Debajo de cada foto elige a qué color pertenece: al seleccionar ese color en la tienda se mostrarán sus fotos. «Todos los colores» se ve siempre.
            </p>
          )}
          {uploadError && <p className="mt-3 text-sm text-rose-700">{uploadError}</p>}
        </section>

        <section className="card p-6">
          <div className="flex items-center justify-between">
            <p className="font-medium text-espresso">Variantes e inventario</p>
            <button
              type="button"
              onClick={() => setVariants((p) => [...p, { key: newKey(), size: "", color: p[0]?.color ?? "", sku: "", stock: "0", price: "" }])}
              className="text-sm underline"
            >
              + Añadir variante
            </button>
          </div>
          <p className="mt-1 text-xs text-espresso-500">Cada combinación de talla y color tiene su propio stock. «Precio propio» solo si esa variante cuesta distinto.</p>
          <div className="mt-4 space-y-3">
            {variants.map((v) => {
              const stock = Number(v.stock || 0);
              return (
                <div key={v.key} className="rounded-2xl border border-espresso/10 p-3">
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-[1fr_1fr_1.2fr]">
                    <div>
                      <label className="label">Talla</label>
                      <input value={v.size} onChange={(e) => updateVariant(v.key, "size", e.target.value)} className="input py-2" placeholder="M" />
                    </div>
                    <div>
                      <label className="label">Color</label>
                      <input value={v.color} onChange={(e) => updateVariant(v.key, "color", e.target.value)} className="input py-2" placeholder="Crudo" />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="label">SKU (referencia)</label>
                      <input value={v.sku} onChange={(e) => updateVariant(v.key, "sku", e.target.value)} className="input py-2" />
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-end gap-3">
                    <div>
                      <label className="label">Stock</label>
                      <div className="flex items-center rounded-xl border border-espresso/15 bg-white">
                        <button type="button" onClick={() => updateVariant(v.key, "stock", String(Math.max(0, stock - 1)))} className="h-11 w-11 text-lg" aria-label="Restar uno">−</button>
                        <input value={v.stock} onChange={(e) => updateVariant(v.key, "stock", e.target.value.replace(/\D/g, ""))} inputMode="numeric" className="h-11 w-14 border-x border-espresso/10 text-center focus:outline-none" aria-label="Stock" />
                        <button type="button" onClick={() => updateVariant(v.key, "stock", String(stock + 1))} className="h-11 w-11 text-lg" aria-label="Sumar uno">+</button>
                      </div>
                    </div>
                    <div className="w-32">
                      <label className="label">Precio propio</label>
                      <input value={v.price} onChange={(e) => updateVariant(v.key, "price", e.target.value)} inputMode="decimal" className="input py-2" placeholder="El general" />
                    </div>
                    <button
                      type="button"
                      disabled={variants.length === 1}
                      onClick={() => setVariants((p) => p.filter((x) => x.key !== v.key))}
                      className="ml-auto pb-2 text-sm text-rose-700 underline underline-offset-2 disabled:opacity-30"
                    >
                      Quitar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <div className="space-y-6">
        <section className="card space-y-5 p-6">
          <div>
            <label className="label" htmlFor="status">Estado</label>
            <select id="status" name="status" defaultValue={product?.status ?? "draft"} className="input">
              <option value="draft">Borrador (no visible)</option>
              <option value="active">Publicado</option>
              <option value="archived">Archivado</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="price">Precio final (€, impuestos incluidos)</label>
            <div className="relative">
              <input id="price" name="price" inputMode="decimal" required value={price} onChange={(e) => setPrice(e.target.value)} className="input pr-10 text-lg" />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-espresso-300">€</span>
            </div>
          </div>

          <div className="rounded-2xl bg-cream-100 p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-espresso">Oferta</p>
              {currentPct > 0 && <span className="rounded-full bg-copper px-2.5 py-1 text-[11px] font-semibold text-white">-{currentPct}%</span>}
            </div>
            {currentPct > 0 ? (
              <p className="mt-2 text-sm text-espresso-700">
                Antes <span className="line-through">{formatPrice(compareCents!)}</span> → ahora <strong>{formatPrice(priceCents)}</strong>
              </p>
            ) : (
              <p className="mt-2 text-xs text-espresso-500">Sin oferta. Aplica un descuento y el precio anterior aparecerá tachado en la tienda.</p>
            )}
            <div className="mt-3 flex gap-2">
              <div className="relative flex-1">
                <input value={pct} onChange={(e) => setPct(e.target.value.replace(/[^\d,.]/g, ""))} inputMode="numeric" placeholder="Descuento" className="input py-2.5 pr-8" aria-label="Porcentaje de descuento" />
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-espresso-300">%</span>
              </div>
              <button type="button" onClick={applyPct} disabled={!pct || priceCents <= 0} className="btn-outline px-4 py-2.5">Aplicar</button>
            </div>
            {currentPct > 0 && (
              <button type="button" onClick={clearOffer} className="mt-3 text-sm text-rose-700 underline underline-offset-2">Quitar oferta</button>
            )}
            <details className="mt-3">
              <summary className="cursor-pointer text-xs text-espresso-500">Editar precio anterior a mano</summary>
              <input id="compare_at" name="compare_at" inputMode="decimal" value={compareAt} onChange={(e) => setCompareAt(e.target.value)} className="input mt-2 py-2.5" placeholder="Vacío si no está rebajado" />
            </details>
          </div>
          <p className="text-xs text-espresso-500">Stock total: <strong className={totalStock === 0 ? "text-rose-700" : "text-espresso"}>{totalStock} uds.</strong> (se edita en «Variantes e inventario»)</p>
          <div>
            <label className="label" htmlFor="category_id">Categoría</label>
            <select id="category_id" name="category_id" defaultValue={product?.category_id ?? ""} className="input">
              <option value="">Sin categoría</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="featured" defaultChecked={product?.featured} className="accent-espresso" /> Destacado en la portada</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="is_new" defaultChecked={product?.is_new} className="accent-espresso" /> Marcar como novedad</label>
        </section>

        <div className="sticky bottom-3 z-20 space-y-3 rounded-2xl bg-cream-100/90 p-2 backdrop-blur xl:top-6 xl:bottom-auto xl:bg-transparent xl:p-0">
          <FormMessage state={state} />
          <SubmitButton className="btn-primary w-full py-3.5">{product ? "Guardar cambios" : "Crear producto"}</SubmitButton>
          {uploading > 0 && <p className="text-center text-xs text-espresso-500">Espera a que terminen de subir las fotos antes de guardar.</p>}
        </div>
      </div>
    </ActionForm>
  );
}
