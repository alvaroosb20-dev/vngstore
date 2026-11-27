import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isPreview } from "@/lib/config";
import { hasAuthCookie } from "@/lib/store-mode-shared";

/** Usuario de la sesión. Se resuelve una sola vez por petición y sin llamadas de red si no hay sesión. */
export const getCurrentUser = cache(async () => {
  if (isPreview()) return null;
  const store = await cookies();
  if (!hasAuthCookie(store.getAll().map((c: { name: string }) => c.name))) return null;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
});

export const getProfile = cache(async () => {
  const user = await getCurrentUser();
  if (!user) return null;
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("id, email, full_name, phone, role").eq("id", user.id).single();
  return data as { id: string; email: string | null; full_name: string | null; phone: string | null; role: "customer" | "admin" } | null;
});

export async function requireUser(next = "/cuenta") {
  const user = await getCurrentUser();
  if (!user) redirect(`/cuenta/login?next=${encodeURIComponent(next)}`);
  return user;
}

/** Usar al principio de CADA server action y página de administración. */
export async function requireAdmin() {
  const profile = await getProfile();
  if (!profile) redirect("/cuenta/login?next=/admin");
  if (profile.role !== "admin") redirect("/");
  return profile;
}
