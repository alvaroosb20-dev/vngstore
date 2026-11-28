"use client";

import { createContext, useContext, useState } from "react";
import type { ProductImage } from "@/lib/types";

/** Color elegido en la ficha de producto, compartido entre el selector (AddToCart) y la galería. */
const Ctx = createContext<{ color: string | null; setColor: (c: string | null) => void } | null>(null);

export function ProductColorProvider({ initial, children }: { initial: string | null; children: React.ReactNode }) {
  const [color, setColor] = useState<string | null>(initial);
  return <Ctx.Provider value={{ color, setColor }}>{children}</Ctx.Provider>;
}

export function useProductColor() {
  return useContext(Ctx);
}

/**
 * Fotos que se muestran para un color: las de ese color y las comunes (sin color).
 * Si ninguna foto está asociada a ese color, se muestran todas.
 */
export function imagesForColor(images: ProductImage[], color: string | null | undefined): ProductImage[] {
  if (!color || !images.some((i) => i.color === color)) return images;
  return images.filter((i) => !i.color || i.color === color);
}
