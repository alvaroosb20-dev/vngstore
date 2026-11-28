/**
 * Impuestos indirectos según el destino del envío (precios finales iguales para todos: impuestos incluidos).
 *
 * - Tienda en Península/Baleares: IVA a Península y Baleares; Canarias, Ceuta y Melilla quedan fuera del
 *   territorio de aplicación del IVA (exportación, sin IVA). El destinatario puede tener que pagar en
 *   la importación el IGIC (Canarias) o el IPSI (Ceuta y Melilla).
 * - Tienda en Canarias: IGIC a destinos de Canarias; el resto de España es exportación (sin IGIC), y el
 *   destinatario puede tener que pagar el IVA (o IPSI) de importación.
 *
 * Los tipos se configuran en Admin → Ajustes. Esto calcula el desglose; la obligación fiscal la confirma tu gestoría.
 */

export type SellerRegion = "peninsula" | "canarias";
export type Destination = "peninsula" | "canarias" | "ceuta_melilla" | "extranjero";

export interface TaxSettings {
  seller_region: SellerRegion;
  vat_rate: number; // IVA, %
  igic_rate: number; // IGIC, %
}

export const DEFAULT_TAX: TaxSettings = { seller_region: "peninsula", vat_rate: 21, igic_rate: 7 };

export interface TaxBreakdown {
  /** Nombre corto del impuesto aplicado: "IVA", "IGIC" o null si no se aplica */
  tax: "IVA" | "IGIC" | null;
  rate: number;
  /** Importe del impuesto incluido en el total, en céntimos */
  cents: number;
  /** Texto para el pedido y la factura */
  label: string;
  /** Aviso para el cliente cuando el envío es una exportación */
  note: string | null;
}

/** Zona fiscal a partir del código postal (35xxx y 38xxx Canarias, 51xxx Ceuta, 52xxx Melilla). */
export function destinationFromAddress(addr: { postal_code?: string | null; country?: string | null } | null | undefined): Destination {
  const country = (addr?.country ?? "ES").toUpperCase();
  if (country !== "ES") return "extranjero";
  const cp = (addr?.postal_code ?? "").replace(/\s/g, "");
  if (/^(35|38)\d{3}$/.test(cp)) return "canarias";
  if (/^(51|52)\d{3}$/.test(cp)) return "ceuta_melilla";
  return "peninsula";
}

const DEST_NAME: Record<Destination, string> = {
  peninsula: "Península y Baleares",
  canarias: "Canarias",
  ceuta_melilla: "Ceuta y Melilla",
  extranjero: "el extranjero",
};

/** Desglose del impuesto incluido en un total (precio final con impuestos incluidos). */
export function taxFor(totalCents: number, dest: Destination, s: TaxSettings = DEFAULT_TAX): TaxBreakdown {
  const local: Destination = s.seller_region === "canarias" ? "canarias" : "peninsula";
  const name = s.seller_region === "canarias" ? "IGIC" : "IVA";
  const rate = s.seller_region === "canarias" ? s.igic_rate : s.vat_rate;

  if (dest === local && rate > 0) {
    const cents = Math.round((totalCents * rate) / (100 + rate));
    return { tax: name, rate, cents, label: `${name} incluido (${fmtRate(rate)} %)`, note: null };
  }

  const importTax = dest === "canarias" ? "IGIC" : dest === "ceuta_melilla" ? "IPSI" : dest === "peninsula" ? "IVA" : "impuestos";
  return {
    tax: null,
    rate: 0,
    cents: 0,
    label: `Sin ${name}: envío a ${DEST_NAME[dest]} (exportación)`,
    note: `Al enviarse a ${DEST_NAME[dest]}, el pedido no lleva ${name}. Puede aplicarse ${importTax} y gastos de despacho de aduana en la entrega, a cargo del destinatario.`,
  };
}

function fmtRate(r: number) {
  return Number.isInteger(r) ? String(r) : r.toFixed(1).replace(".", ",");
}

/** Texto breve para fichas y cesta (antes de conocer el destino). */
export const TAX_INCLUDED_SHORT = "Impuestos incluidos";
