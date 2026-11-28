"use server";

import { createAdminClient } from "@/lib/supabase/server";
import { isPreview } from "@/lib/config";
import type { Order } from "@/lib/types";

export type TrackingState = { ok: boolean; message: string; order?: Order } | null;

/**
 * Seguimiento sin cuenta: hace falta el nº de pedido Y el email con el que se compró.
 * Devuelve solo lo necesario (sin la dirección completa ni el teléfono).
 */
export async function lookupOrder(_: TrackingState, formData: FormData): Promise<TrackingState> {
  const num = Number(String(formData.get("pedido") ?? "").replace(/\D/g, ""));
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const notFound = { ok: false, message: "No encontramos ningún pedido con ese número y ese email. Revisa los datos del email de confirmación." };
  if (!num || !email.includes("@") || email.length > 200) return { ok: false, message: "Escribe el número de pedido y el email con el que compraste." };
  if (isPreview()) return notFound;

  // Pequeña espera fija: dificulta probar combinaciones en bucle
  await new Promise((r) => setTimeout(r, 400));

  const { data } = await createAdminClient()
    .from("orders")
    .select(
      "id, order_number, email, status, created_at, subtotal_cents, discount_cents, shipping_cents, total_cents, coupon_code, tax_label, tax_cents, tax_note, carrier, tracking_number, tracking_url, shipping_name, shipping_address, order_items(*), order_status_history(*)",
    )
    .eq("order_number", num)
    .neq("status", "pending")
    .maybeSingle();
  if (!data || String(data.email).toLowerCase() !== email) return notFound;

  const a = (data.shipping_address ?? null) as { city?: string; postal_code?: string } | null;
  const order = {
    ...data,
    email: "",
    shipping_name: data.shipping_name ? String(data.shipping_name).split(" ")[0] : null,
    shipping_address: a ? { line1: "", city: a.city ?? "", postal_code: a.postal_code ?? "" } : null,
    phone: null,
  } as unknown as Order;
  return { ok: true, message: "", order };
}
