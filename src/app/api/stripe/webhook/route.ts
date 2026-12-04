import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/server";
import { fulfillPaidSession } from "@/lib/fulfill";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const signature = req.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!signature || !secret) return NextResponse.json({ error: "Webhook no configurado" }, { status: 400 });

  const payload = await req.text();
  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(payload, signature, secret);
  } catch (e) {
    console.error("Firma de webhook no válida", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Firma no válida" }, { status: 400 });
  }

  const db = createAdminClient();

  try {
    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded": {
        // Pagos asíncronos: se espera a async_payment_succeeded (fulfillPaidSession ignora los no pagados)
        await fulfillPaidSession(event.data.object as Stripe.Checkout.Session);
        break;
      }
      case "checkout.session.expired":
      case "checkout.session.async_payment_failed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const orderId = session.metadata?.order_id;
        if (orderId) {
          const { data } = await db.from("orders").update({ status: "cancelled" }).eq("id", orderId).eq("status", "pending").select("id");
          if (data?.length) {
            await db.from("order_status_history").insert({ order_id: orderId, status: "cancelled", note: "Pago no completado" });
          }
        }
        break;
      }
      case "charge.refunded": {
        const charge = event.data.object as Stripe.Charge;
        const pi = typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id;
        if (pi && charge.refunded) {
          const { data } = await db.from("orders").update({ status: "refunded" }).eq("stripe_payment_intent", pi).select("id");
          for (const o of data ?? []) {
            await db.from("order_status_history").insert({ order_id: o.id, status: "refunded", note: "Reembolso completo en Stripe" });
          }
        }
        break;
      }
    }
  } catch (e) {
    console.error("Error procesando webhook", event.type, e);
    // 500 → Stripe reintentará el envío
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
