"use server";

import { randomInt } from "crypto";
import { z } from "zod";
import { isPreview } from "@/lib/config";
import { createAdminClient } from "@/lib/supabase/server";
import { sendWelcomeEmail } from "@/lib/email";

export type NewsletterState = { ok: boolean; message: string; code?: string } | null;

/** Descuento de bienvenida para quien se suscribe: 5 %, un solo uso, válido 60 días. */
const WELCOME_PERCENT = 5;
const WELCOME_DAYS = 60;

const schema = z.object({
  email: z.string().trim().toLowerCase().email("Introduce un email válido").max(200),
  consent: z.literal("on", { errorMap: () => ({ message: "Debes aceptar la política de privacidad" }) }),
});

function newCode() {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sin 0/O ni 1/I para que no se confundan
  let s = "";
  for (let i = 0; i < 6; i++) s += abc[randomInt(abc.length)];
  return `VNG5-${s}`;
}

async function createWelcomeCoupon(db: ReturnType<typeof createAdminClient>): Promise<string | null> {
  const expires = new Date(Date.now() + WELCOME_DAYS * 24 * 3600 * 1000).toISOString();
  for (let i = 0; i < 4; i++) {
    const code = newCode();
    const { error } = await db.from("coupons").insert({ code, type: "percent", value: WELCOME_PERCENT, max_uses: 1, expires_at: expires, active: true });
    if (!error) return code;
  }
  return null;
}

export async function subscribeNewsletter(_: NewsletterState, formData: FormData): Promise<NewsletterState> {
  if (isPreview()) return { ok: false, message: "La newsletter estará disponible muy pronto." };
  // Campo trampa anti-bots
  if (formData.get("company")) return { ok: true, message: "¡Gracias por suscribirte!" };

  const parsed = schema.safeParse({ email: formData.get("email"), consent: formData.get("consent") });
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };
  const email = parsed.data.email;

  const db = createAdminClient();
  const { data: existing } = await db.from("newsletter_subscribers").select("id, welcome_code").eq("email", email).maybeSingle();

  // Ya suscrito: no se muestra el código en pantalla (podría ser de otra persona); se le reenvía a su email
  if (existing) {
    let code = existing.welcome_code as string | null;
    if (!code) {
      code = await createWelcomeCoupon(db);
      if (code) await db.from("newsletter_subscribers").update({ welcome_code: code }).eq("id", existing.id);
    }
    if (code) await sendWelcomeEmail(email, code, WELCOME_PERCENT, WELCOME_DAYS);
    return { ok: true, message: "Ya estabas suscrito. Te hemos enviado tu código de descuento a tu email." };
  }

  const { error } = await db.from("newsletter_subscribers").insert({ email });
  if (error) {
    // Carrera con otra petición del mismo email
    if (error.code === "23505") return { ok: true, message: "Ya estabas suscrito. Revisa tu email." };
    return { ok: false, message: "No hemos podido completar la suscripción. Inténtalo de nuevo." };
  }

  const code = await createWelcomeCoupon(db);
  if (!code) return { ok: true, message: "¡Gracias por suscribirte! Te avisaremos de novedades y lanzamientos." };
  await db.from("newsletter_subscribers").update({ welcome_code: code }).eq("email", email);
  await sendWelcomeEmail(email, code, WELCOME_PERCENT, WELCOME_DAYS);
  return { ok: true, message: `¡Gracias por unirte! Este es tu ${WELCOME_PERCENT} % de descuento:`, code };
}
