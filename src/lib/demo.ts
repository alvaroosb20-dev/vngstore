import type { Category, Product } from "@/lib/types";
import { seedCategories, seedProducts } from "@/lib/catalog-data";

/** Catálogo SOLO para el modo vista previa (sin base de datos). Sin precios ni stock inventados. */
const now = "2026-11-27T00:00:00.000Z";
const uuid = (group: number, n: number) => `00000000-0000-4000-8000-${String(group).padStart(4, "0")}${String(n).padStart(8, "0")}`;

export const demoCategories: Category[] = seedCategories.map((c, i) => ({
  id: uuid(1, i + 1),
  slug: c.slug,
  name: c.name,
  description: c.description,
  image_url: null,
  position: c.position,
}));

export const demoProducts: Product[] = seedProducts.filter((p) => !p.draft).map((p, i) => {
  const id = uuid(2, i + 1);
  const cat = demoCategories.find((c) => c.slug === p.category)!;
  return {
    id,
    slug: p.slug,
    name: p.name,
    summary: p.summary,
    description: p.description,
    details: p.details.join(" · "),
    category_id: cat.id,
    price_cents: 0,
    compare_at_cents: null,
    status: "active",
    featured: p.featured,
    is_new: p.isNew,
    sales_count: 0,
    rating_avg: 0,
    rating_count: 0,
    created_at: now,
    updated_at: now,
    categories: { id: cat.id, slug: cat.slug, name: cat.name },
    product_images: p.images.map((img, j) => ({ id: uuid(3, (i + 1) * 100 + j), product_id: id, url: `/products/${img.file}`, alt: img.alt, storage_path: null, position: j, color: img.color ?? null })),
    product_variants: p.variants.map((v, j) => ({
      id: uuid(4, (i + 1) * 100 + j),
      product_id: id,
      size: v.size,
      color: v.color,
      sku: v.sku,
      stock: 0,
      price_cents: null,
      position: j,
    })),
  };
});
