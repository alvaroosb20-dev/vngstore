import "server-only";
import type Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/server";
import { getSettings } from "@/lib/pricing";
import { destinationFromAddress, taxFor } from "@/lib/tax";
import { sendOrderEmail } from "@/lib/email";

/**
 * Marca como pagado el pedido de una sesión de Checkout ya pagada (descuenta stock, guarda envío, impuestos y
 * envía la confirmación). Es idempotente: si el pedido ya estaba pagado no repite nada.
 * Se llama desde el webhook de Stripe y, como respaldo, desde la página «Pedido completado».
 * La sesión debe venir de Stripe (webhook firmado o consulta con la clave secreta), nunca del navegador.
 */
export async function fulfillPaidSession(session: Stripe.Checkout.Session): Promise<void> {
  if (session.payment_status !== "paid") return;
  const orderId = session.metadata?.order_id;
  if (!orderId) return;
  const db = createAdminClient();

  // Según la versión de API, Stripe envía la dirección en un campo u otro
  const loose = session as unknown as {
    collected_information?: { shipping_details?: { name?: string; address?: Stripe.Address } | null } | null;
    shipping_details?: { name?: string; address?: Stripe.Address } | null;
  };
  const shipping = loose.collected_information?.shipping_details ?? loose.shipping_details ?? null;
  const email = session.customer_details?.email ?? null;
  if (email) await db.from("orders").update({ email }).eq("id", orderId).eq("status", "pending");

  const { error } = await db.rpc("mark_order_paid", {
    p_order_id: orderId,
    p_payment_intent: typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? null,
    p_shipping_name: shipping?.name ?? session.customer_details?.name ?? null,
    p_shipping_address: shipping?.address ?? session.customer_details?.address ?? null,
    p_phone: session.customer_details?.phone ?? null,
  });
  if (error) throw error;

  // Desglose de impuestos según el destino (precio final igual para todos, impuestos incluidos)
  const { data: paid } = await db.from("orders").select("total_cents, shipping_address, tax_label").eq("id", orderId).single();
  if (paid && !paid.tax_label) {
    const t = taxFor(paid.total_cents, destinationFromAddress(paid.shipping_address as { postal_code?: string; country?: string } | null), await getSettings());
    await db.from("orders").update({ tax_label: t.label, tax_rate: t.rate, tax_cents: t.cents, tax_note: t.note }).eq("id", orderId);
  }
  // Confirmación al cliente (una sola vez)
  await sendOrderEmail(orderId, "paid");
}

/**
 * Respaldo por si el webhook no llegó: revisa en Stripe los pedidos pendientes de los últimos días
 * y confirma los que ya estén cobrados. Se ejecuta al abrir el panel, Pedidos o Clientes.
 */
export async function syncRecentPendingOrders(): Promise<void> {
  try {
    const { stripe } = await import("@/lib/stripe");
    const db = createAdminClient();
    const since = new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString();
    const { data } = await db
      .from("orders")
      .select("stripe_session_id")
      .eq("status", "pending")
      .not("stripe_session_id", "is", null)
      .gte("created_at", since)
      .limit(20);
    const ids = (data ?? []).map((o) => o.stripe_session_id as string);
    await Promise.all(
      ids.map(async (sid) => {
        try {
          const s = await stripe().checkout.sessions.retrieve(sid);
          if (s.payment_status === "paid") await fulfillPaidSession(s);
        } catch {
          /* sin clave o sesión inválida: se ignora */
        }
      }),
    );
  } catch {
    /* nunca debe romper la página */
  }
}
