/**
 * Datos de la tienda y del titular.
 * ⚠️ Rellena los campos marcados como PENDIENTE antes de vender: aparecen en las páginas legales
 * y son obligatorios según la LSSI-CE y el RGPD.
 */
export const site = {
  name: "VNG Store",
  shortName: "VNG",
  tagline: "A veces, un pequeño símbolo puede decirlo todo.",
  description:
    "VNG Store: joyas de diseño propio en plata, otras joyas, accesorios y moda con significado. Un símbolo de conexión, protección y libertad. Envíos a toda España.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/$/, ""),
  locale: "es_ES",

  owner: {
    legalName: "PENDIENTE: nombre o razón social",
    taxId: "PENDIENTE: NIF/CIF",
    address: "PENDIENTE: domicilio fiscal",
    email: "PENDIENTE: email de contacto",
    phone: "",
    registry: "", // Datos registrales si es sociedad (Registro Mercantil)
  },

  social: {
    instagram: "https://www.instagram.com/vngstore75/",
  },

  /** Plazo de desistimiento legal en días (mínimo 14 en la UE) */
  returnDays: 14,

  shipping: {
    carrier: "PENDIENTE: empresa de transporte",
    peninsulaDays: "PENDIENTE: plazo a Península y Baleares",
    canariasDays: "PENDIENTE: plazo a Canarias, Ceuta y Melilla",
    preparationDays: "PENDIENTE: días de preparación del pedido",
  },
};

export function isPending(value: string) {
  return value.startsWith("PENDIENTE");
}

/**
 * Modo vista previa: sin Supabase configurado, la tienda se muestra con el catálogo de ejemplo
 * (los 3 productos de la colección, sin precio) y no permite comprar ni iniciar sesión.
 */
export function isPreview() {
  return !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || !process.env.SUPABASE_SERVICE_ROLE_KEY;
}

/** Pagos activos solo cuando Stripe está configurado */
export function paymentsEnabled() {
  return !!process.env.STRIPE_SECRET_KEY;
}

/** Variables que necesita el panel de administración */
export function missingSupabaseEnv() {
  const vars = {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  };
  return Object.entries(vars).filter(([, v]) => !v).map(([k]) => k);
}
