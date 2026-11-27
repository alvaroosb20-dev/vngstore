/** Utilidades de descuentos (puras, usadas en el panel y en el servidor). */

/** Precio con un % de descuento aplicado sobre el precio base, en céntimos. */
export function discountedCents(baseCents: number, percent: number) {
  return Math.max(1, Math.round((baseCents * (100 - percent)) / 100));
}

/** % de descuento entre el precio anterior y el actual (0 si no hay oferta). */
export function discountPercent(priceCents: number, compareAtCents: number | null | undefined) {
  if (!compareAtCents || compareAtCents <= priceCents || priceCents <= 0) return 0;
  return Math.round((1 - priceCents / compareAtCents) * 100);
}

/**
 * Aplica una oferta: el precio base es el precio anterior si ya había oferta
 * (para no encadenar descuentos) o el precio actual.
 */
export function applyOffer(priceCents: number, compareAtCents: number | null, percent: number) {
  const base = compareAtCents && compareAtCents > priceCents ? compareAtCents : priceCents;
  return { price: discountedCents(base, percent), compareAt: base };
}

/** Quita la oferta: vuelve al precio anterior. */
export function removeOffer(priceCents: number, compareAtCents: number | null) {
  return { price: compareAtCents && compareAtCents > priceCents ? compareAtCents : priceCents, compareAt: null };
}
