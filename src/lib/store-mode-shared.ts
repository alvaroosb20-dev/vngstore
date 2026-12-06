/** Modo de la tienda (compartido entre middleware, servidor y navegador; sin dependencias de servidor). */

export type StoreMode = "open" | "launch" | "maintenance";

export interface StoreModeSettings {
  store_mode: StoreMode;
  launch_at: string | null;
  launch_auto_open: boolean;
  launch_title: string;
  launch_message: string;
  maintenance_title: string;
  maintenance_message: string;
}

export const STORE_MODE_FIELDS =
  "store_mode, launch_at, launch_auto_open, launch_title, launch_message, maintenance_title, maintenance_message";

export const DEFAULT_STORE_MODE: StoreModeSettings = {
  store_mode: "open",
  launch_at: null,
  launch_auto_open: true,
  launch_title: "Muy pronto",
  launch_message: "Estamos preparando algo con mucho cariño. Déjanos tu email y serás de los primeros en saberlo.",
  maintenance_title: "Volvemos enseguida",
  maintenance_message: "Estamos haciendo unas mejoras en la tienda. Vuelve en un rato.",
};

/** Modo que ven los clientes ahora: la inauguración se abre sola al llegar la fecha (si está activado). */
export function effectiveMode(s: Pick<StoreModeSettings, "store_mode" | "launch_at" | "launch_auto_open">, now = Date.now()): StoreMode {
  if (s.store_mode === "launch" && s.launch_auto_open && s.launch_at && new Date(s.launch_at).getTime() <= now) return "open";
  return s.store_mode;
}

/** Rutas que siguen accesibles con la tienda cerrada (login del admin, legales, API, etc.). */
export function isAlwaysAllowedPath(path: string) {
  return (
    path.startsWith("/admin") ||
    path.startsWith("/cuenta") ||
    path.startsWith("/auth") ||
    path.startsWith("/api") ||
    path.startsWith("/espera") ||
    path.startsWith("/bienvenida") ||
    path.startsWith("/_next") ||
    ["/aviso-legal", "/privacidad", "/cookies", "/condiciones", "/devoluciones", "/envios", "/contacto", "/seguimiento"].some((p) => path.startsWith(p)) ||
    /\.[a-z0-9]+$/i.test(path) // robots.txt, sitemap.xml, icon.png…
  );
}

export const MODE_LABEL: Record<StoreMode, string> = {
  open: "Abierta",
  launch: "Inauguración",
  maintenance: "Mantenimiento",
};

/** ¿Hay cookie de sesión de Supabase? Si no la hay, no hace falta preguntar al servidor de cuentas. */
export function hasAuthCookie(names: string[]) {
  return names.some((n) => n.startsWith("sb-") && n.includes("-auth-token"));
}
