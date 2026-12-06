"use server";

import { z } from "zod";
import { isPreview } from "@/lib/config";
import { createAdminClient } from "@/lib/supabase/server";
import { sendNewsletterWelcome } from "@/lib/email";
import { getStoreModeSettings } from "@/lib/store-mode";
import { effectiveMode } from "@/lib/store-mode-shared";

export type NewsletterState = { ok: boolean; message: string } | null;

const schema = z.object({
  email: z.string().trim().toLowerCase().email("Introduce un email válido").max(200),
  consent: z.literal("on", { errorMap: () => ({ message: "Debes aceptar la política de privacidad" }) }),
});

export async function subscribeNewsletter(_: NewsletterState, formData: FormData): Promise<NewsletterState> {
  if (isPreview()) return { ok: false, message: "La newsletter estará disponible muy pronto." };
  // Campo trampa anti-bots
  if (formData.get("company")) return { ok: true, message: "¡Gracias por suscribirte!" };

  const parsed = schema.safeParse({ email: formData.get("email"), consent: formData.get("consent") });
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };

  const db = createAdminClient();
  const { data: inserted, error } = await db
    .from("newsletter_subscribers")
    .upsert({ email: parsed.data.email }, { onConflict: "email", ignoreDuplicates: true })
    .select("id");
  if (error) return { ok: false, message: "No hemos podido completar la suscripción. Inténtalo de nuevo." };
  // Email de bienvenida solo la primera vez que se suscribe
  if (inserted && inserted.length > 0) {
    try {
      const s = await getStoreModeSettings();
      const launchAt = effectiveMode(s) === "launch" && s.launch_at ? s.launch_at : null;
      await sendNewsletterWelcome(parsed.data.email, launchAt);
    } catch (e) {
      console.error("[newsletter] welcome", e);
    }
  }
  return { ok: true, message: "¡Gracias! Te avisaremos de novedades y lanzamientos." };
}
