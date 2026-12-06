import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/server";
import { WelcomeVideo } from "./WelcomeVideo";

export const metadata: Metadata = { title: "Bienvenida", robots: { index: false } };
export const dynamic = "force-dynamic";

/** Vídeo de agradecimiento al entrar por primera vez con una cuenta nueva; luego entra solo a la tienda. */
export default async function WelcomePage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next: n } = await searchParams;
  const next = n && n.startsWith("/") && !n.startsWith("//") ? n : "/";
  const user = await getCurrentUser();
  if (user && !user.user_metadata?.welcome_seen) {
    // Se marca como visto para que solo salga una vez
    await createAdminClient()
      .auth.admin.updateUserById(user.id, { user_metadata: { ...user.user_metadata, welcome_seen: true } })
      .catch(() => {});
  }
  return <WelcomeVideo next={next} />;
}
