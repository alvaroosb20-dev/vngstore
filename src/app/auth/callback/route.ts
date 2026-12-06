import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { claimGuestOrders } from "@/lib/orders";

/** Destino de los enlaces de email de Supabase (confirmar cuenta y recuperar contraseña). */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const nextParam = searchParams.get("next") ?? "/cuenta";
  const next = nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/cuenta";

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      if (data.user) await claimGuestOrders(data.user);
      if (data.user && !data.user.user_metadata?.welcome_seen && !next.startsWith("/cuenta/nueva-contrasena")) {
        return NextResponse.redirect(`${origin}/bienvenida`);
      }
      return NextResponse.redirect(`${origin}${next}`);
    }
  }
  // Si el enlace se abrió en otro navegador (p. ej. desde la app de correo), la cuenta ya queda confirmada:
  // pedimos que inicie sesión y, al entrar por primera vez, verá el vídeo de bienvenida.
  return NextResponse.redirect(`${origin}/cuenta/login?error=enlace`);
}
