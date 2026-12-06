import "server-only";
import { createAdminClient } from "@/lib/supabase/server";
import { isPending, site } from "@/lib/config";
import { formatPrice } from "@/lib/format";

/**
 * Emails al cliente sobre su pedido, enviados con Resend (https://resend.com) por su API HTTP.
 * Se activan solos al configurar en Vercel:
 *   RESEND_API_KEY = re_…               (obligatoria)
 *   EMAIL_FROM     = VNG Store <pedidos@tudominio.com>   (remitente de un dominio verificado en Resend)
 * Sin RESEND_API_KEY no se envía nada y la tienda funciona igual.
 */

export type OrderEmailKind = "paid" | "shipped" | "delivered";

export function emailEnabled() {
  return Boolean(process.env.RESEND_API_KEY);
}

export interface OrderForEmail {
  id: string;
  order_number: number;
  email: string;
  status: string;
  total_cents: number;
  shipping_cents: number;
  discount_cents: number;
  shipping_name: string | null;
  carrier: string | null;
  tracking_number: string | null;
  tracking_url: string | null;
  tax_label?: string | null;
  tax_note?: string | null;
  order_items?: { product_name: string; variant_label: string | null; quantity: number; unit_price_cents: number }[];
}

/**
 * Envía (una sola vez) el email del pedido. Devuelve "sent", "skipped" (ya enviado o sin datos) o "disabled".
 * La clave incluye el nº de seguimiento en «shipped», así un cambio de seguimiento genera un aviso nuevo.
 */
export async function sendOrderEmail(orderId: string, kind: OrderEmailKind): Promise<"sent" | "skipped" | "disabled" | "error"> {
  if (!emailEnabled()) return "disabled";
  const db = createAdminClient();
  const { data } = await db.from("orders").select("*, order_items(product_name, variant_label, quantity, unit_price_cents)").eq("id", orderId).single();
  const order = data as OrderForEmail | null;
  if (!order || !order.email || !order.email.includes("@")) return "skipped";

  const key = kind === "shipped" ? `shipped:${order.tracking_number ?? ""}` : kind;
  const { data: claimed } = await db.rpc("claim_order_email", { p_order_id: orderId, p_key: key });
  if (!claimed) return "skipped";

  const { subject, html, text } = renderOrderEmail(order, kind);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || "VNG Store <onboarding@resend.dev>",
        to: [order.email],
        subject,
        html,
        text,
        ...(isPending(site.owner.email) ? {} : { reply_to: site.owner.email }),
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return "sent";
  } catch (e) {
    console.error("[email]", kind, orderId, e);
    // Se libera la marca para poder reintentarlo al volver a guardar el pedido
    const { data: cur } = await db.from("orders").select("emails_sent").eq("id", orderId).single();
    await db
      .from("orders")
      .update({ emails_sent: ((cur?.emails_sent as string[]) ?? []).filter((k) => k !== key) })
      .eq("id", orderId);
    return "error";
  }
}

// ——— Plantillas ———

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function renderOrderEmail(o: OrderForEmail, kind: OrderEmailKind) {
  const trackUrl = `${site.url}/seguimiento?pedido=${o.order_number}`;
  const hello = o.shipping_name ? `Hola, ${esc(o.shipping_name.split(" ")[0])}:` : "Hola:";
  const n = `nº ${o.order_number}`;

  let subject = "";
  let intro = "";
  let block = "";
  if (kind === "paid") {
    subject = `Hemos recibido tu pedido ${n}`;
    intro = "¡Gracias por tu compra! Hemos recibido tu pago y ya estamos preparando tu pedido. Te avisaremos cuando salga hacia ti.";
    block = itemsTable(o);
  } else if (kind === "shipped") {
    subject = `Tu pedido ${n} está en camino`;
    intro = "Tu pedido ya ha salido y va de camino.";
    block = trackingBox(o);
  } else {
    subject = `Tu pedido ${n} ha sido entregado`;
    intro = "Tu pedido figura como entregado. Esperamos que lo disfrutes. Si algo no está bien, responde a este email y lo vemos.";
  }

  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head><body style="margin:0;background:#f7f1ea;font-family:Helvetica,Arial,sans-serif;color:#3b2a20">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f1ea;padding:28px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fffdfa;border-radius:18px;overflow:hidden">
<tr><td style="padding:28px 28px 8px;text-align:center"><img src="${site.url}/brand/logo.png" alt="VNG Store" width="140" style="display:inline-block;width:140px;height:auto"></td></tr>
<tr><td style="padding:12px 28px 4px"><p style="margin:0 0 6px;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#b0703f">Pedido ${n}</p>
<h1 style="margin:0 0 16px;font-family:Georgia,serif;font-weight:normal;font-size:26px;line-height:1.25">${esc(subject.replace(` ${n}`, ""))}</h1>
<p style="margin:0 0 8px;font-size:15px;line-height:1.6">${hello}</p><p style="margin:0 0 20px;font-size:15px;line-height:1.6">${intro}</p></td></tr>
${block ? `<tr><td style="padding:0 28px 8px">${block}</td></tr>` : ""}
<tr><td style="padding:16px 28px 28px;text-align:center"><a href="${trackUrl}" style="display:inline-block;background:#3b2a20;color:#fffdfa;text-decoration:none;padding:13px 26px;border-radius:999px;font-size:14px">Ver mi pedido</a></td></tr>
<tr><td style="padding:18px 28px;background:#f2e9df;font-size:12px;line-height:1.6;color:#7a6455;text-align:center">${esc(site.name)} · <a href="${site.url}" style="color:#7a6455">${esc(site.url.replace(/^https?:\/\//, ""))}</a><br>Has recibido este email porque has hecho un pedido en nuestra tienda.</td></tr>
</table></td></tr></table></body></html>`;

  const text = [`${hello}`, intro, kind === "shipped" ? trackingText(o) : "", `Ver mi pedido: ${trackUrl}`, `— ${site.name}`].filter(Boolean).join("\n\n");
  return { subject, html, text };
}

function itemsTable(o: OrderForEmail) {
  const rows = (o.order_items ?? [])
    .map(
      (i) => `<tr><td style="padding:8px 0;font-size:14px;border-bottom:1px solid #eee3d8">${esc(i.product_name)}${i.variant_label ? `<br><span style="color:#8a7364;font-size:12px">${esc(i.variant_label)}</span>` : ""}</td>
<td style="padding:8px 0;font-size:14px;text-align:center;border-bottom:1px solid #eee3d8">×${i.quantity}</td>
<td style="padding:8px 0;font-size:14px;text-align:right;border-bottom:1px solid #eee3d8">${formatPrice(i.unit_price_cents * i.quantity)}</td></tr>`,
    )
    .join("");
  const line = (l: string, v: string, b = false) =>
    `<tr><td colspan="2" style="padding:5px 0;font-size:${b ? 15 : 13}px;${b ? "font-weight:bold" : "color:#7a6455"}">${l}</td><td style="padding:5px 0;text-align:right;font-size:${b ? 15 : 13}px;${b ? "font-weight:bold" : "color:#7a6455"}">${v}</td></tr>`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}
${o.discount_cents ? line("Descuento", "−" + formatPrice(o.discount_cents)) : ""}
${line("Envío", o.shipping_cents ? formatPrice(o.shipping_cents) : "Gratis")}
${line("Total", formatPrice(o.total_cents), true)}
${o.tax_label ? line(esc(o.tax_label), "") : ""}</table>
${o.tax_note ? `<p style="margin:12px 0 0;font-size:12px;line-height:1.5;color:#7a6455">${esc(o.tax_note)}</p>` : ""}`;
}

function trackingBox(o: OrderForEmail) {
  if (!o.tracking_number) return "";
  const num = o.tracking_url
    ? `<a href="${esc(o.tracking_url)}" style="color:#b0703f">${esc(o.tracking_number)}</a>`
    : esc(o.tracking_number);
  return `<div style="background:#f7f1ea;border-radius:14px;padding:16px 18px;font-size:14px;line-height:1.6">
<p style="margin:0;color:#7a6455;font-size:12px;letter-spacing:.12em;text-transform:uppercase">Seguimiento</p>
<p style="margin:4px 0 0">${o.carrier ? `${esc(o.carrier)}: ` : ""}<strong>${num}</strong></p>
${o.tracking_url ? `<p style="margin:10px 0 0"><a href="${esc(o.tracking_url)}" style="color:#b0703f">Seguir el envío en la web del transportista →</a></p>` : ""}</div>`;
}

function trackingText(o: OrderForEmail) {
  if (!o.tracking_number) return "";
  return `Seguimiento: ${o.carrier ? o.carrier + " " : ""}${o.tracking_number}${o.tracking_url ? ` (${o.tracking_url})` : ""}`;
}

/** Email de bienvenida para quien se suscribe a la newsletter. Si la tienda aún no ha abierto, incluye la fecha. */
export async function sendNewsletterWelcome(to: string, launchAt: string | null): Promise<void> {
  if (!emailEnabled()) return;
  const shop = site.url;
  const when = launchAt
    ? new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Atlantic/Canary" }).format(new Date(launchAt))
    : null;
  const subject = "Te damos la bienvenida a VNG Store";
  const p = (x: string) => `<p style="margin:0 0 14px;font-size:15px;line-height:1.65">${x}</p>`;
  const launchBox = when
    ? `<div style="background:#f7f1ea;border-radius:14px;padding:16px 18px;margin:6px 0 4px;text-align:center"><p style="margin:0;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#b0703f">Inauguración</p><p style="margin:6px 0 0;font-family:Georgia,serif;font-size:20px">${esc(when.charAt(0).toUpperCase() + when.slice(1))} h</p></div>`
    : "";
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head><body style="margin:0;background:#f7f1ea;font-family:Helvetica,Arial,sans-serif;color:#3b2a20">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f1ea;padding:28px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fffdfa;border-radius:18px;overflow:hidden">
<tr><td style="padding:28px 28px 8px;text-align:center"><img src="${shop}/brand/logo.png" alt="VNG Store" width="140" style="display:inline-block;width:140px;height:auto"></td></tr>
<tr><td style="padding:12px 28px 4px"><p style="margin:0 0 6px;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#b0703f;text-align:center">Gracias por unirte</p>
<h1 style="margin:0 0 18px;font-family:Georgia,serif;font-weight:normal;font-size:28px;line-height:1.25;text-align:center">Te damos la bienvenida</h1>
${p("Hola:")}
${p("Gracias por suscribirte. Desde hoy formas parte de la familia VNG Store y serás de las primeras personas en conocer nuestras novedades, lanzamientos y ofertas.")}
${p("Creamos joyas de diseño propio en Plata de Ley 925, piezas con significado pensadas para acompañarte cada día. Porque a veces, un pequeño símbolo puede decirlo todo.")}
${when ? p("Estamos ultimando los detalles. Te esperamos el día de la inauguración:") + launchBox : ""}
</td></tr>
<tr><td style="padding:22px 28px 28px;text-align:center"><a href="${shop}" style="display:inline-block;background:#3b2a20;color:#fffdfa;text-decoration:none;padding:13px 26px;border-radius:999px;font-size:14px">${when ? "Ver la cuenta atrás" : "Descubrir la tienda"}</a>
<p style="margin:18px 0 0;font-size:13px;color:#7a6455">Síguenos en Instagram: <a href="${site.social.instagram || "https://www.instagram.com/vngstore75/"}" style="color:#b0703f">@vngstore75</a></p></td></tr>
<tr><td style="padding:18px 28px;background:#f2e9df;font-size:12px;line-height:1.6;color:#7a6455;text-align:center">${esc(site.name)} · <a href="${shop}" style="color:#7a6455">${esc(shop.replace(/^https?:\/\//, ""))}</a><br>Has recibido este email porque te has suscrito en nuestra web. Si no quieres recibir más correos, responde a este email y te daremos de baja.</td></tr>
</table></td></tr></table></body></html>`;
  const text = [
    "Hola:",
    "Gracias por suscribirte. Desde hoy formas parte de la familia VNG Store y serás de las primeras personas en conocer nuestras novedades, lanzamientos y ofertas.",
    "Creamos joyas de diseño propio en Plata de Ley 925. Porque a veces, un pequeño símbolo puede decirlo todo.",
    when ? `Inauguración: ${when} h` : "",
    shop,
    "— VNG Store",
  ].filter(Boolean).join("\n\n");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || "VNG Store <onboarding@resend.dev>",
        to: [to],
        subject,
        html,
        text,
        ...(isPending(site.owner.email) ? {} : { reply_to: site.owner.email }),
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  } catch (e) {
    console.error("[email] newsletter welcome", e);
  }
}
