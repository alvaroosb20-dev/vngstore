import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { effectiveMode, hasAuthCookie, isAlwaysAllowedPath } from "@/lib/store-mode-shared";

type ModeRow = Parameters<typeof effectiveMode>[0];
// Caché breve del modo de la tienda para no consultar la base de datos en cada clic.
let modeCache: { at: number; row: ModeRow | null } | null = null;
const MODE_TTL_MS = 10_000;

type CookieToSet = { name: string; value: string; options: CookieOptions };

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });

  // Sin variables de Supabase configuradas no hay sesión que refrescar: la tienda mostrará un aviso.
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return response;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: CookieToSet[]) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    },
  );

  // Refresca la sesión solo si hay cookie de sesión (los visitantes anónimos no hacen esta llamada)
  const user = hasAuthCookie(request.cookies.getAll().map((c: { name: string }) => c.name))
    ? (await supabase.auth.getUser()).data.user
    : null;

  const path = request.nextUrl.pathname;
  const needsLogin =
    path.startsWith("/admin") || (path.startsWith("/cuenta") && !isPublicAccountPath(path));

  if (needsLogin && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/cuenta/login";
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }

  let isAdmin: boolean | null = null;
  const checkAdmin = async () => {
    if (isAdmin !== null) return isAdmin;
    if (!user) return (isAdmin = false);
    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
    return (isAdmin = profile?.role === "admin");
  };

  // La comprobación de rol de administrador se hace también en el layout de /admin (servidor).
  if (path.startsWith("/admin") && user && !(await checkAdmin())) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
    return NextResponse.redirect(url);
  }

  // Modo inauguración / mantenimiento: los clientes ven la pantalla de espera (misma URL).
  // Los administradores siguen viendo la tienda para poder prepararla.
  if (!isAlwaysAllowedPath(path)) {
    if (!modeCache || Date.now() - modeCache.at > MODE_TTL_MS) {
      const { data } = await supabase.from("settings").select("store_mode, launch_at, launch_auto_open").eq("id", 1).maybeSingle();
      modeCache = { at: Date.now(), row: (data as ModeRow | null) ?? null };
    }
    const settings = modeCache.row;
    if (settings && effectiveMode(settings) !== "open" && !(await checkAdmin())) {
      const url = request.nextUrl.clone();
      url.pathname = "/espera";
      url.search = "";
      const rewrite = NextResponse.rewrite(url, { request });
      for (const c of response.cookies.getAll()) rewrite.cookies.set(c);
      rewrite.headers.set("Cache-Control", "no-store");
      rewrite.headers.set("X-Robots-Tag", "noindex");
      return rewrite;
    }
  }

  return response;
}

function isPublicAccountPath(path: string) {
  return ["/cuenta/login", "/cuenta/registro", "/cuenta/recuperar", "/cuenta/nueva-contrasena"].some((p) =>
    path.startsWith(p),
  );
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|products/|brand/|media/|api/stripe/webhook|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif)$).*)"],
};
