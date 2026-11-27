import type { Metadata } from "next";
import Link from "next/link";
import { getProfile } from "@/lib/auth";
import { ProfileForm } from "./ProfileForm";

export const metadata: Metadata = { title: "Mi cuenta", robots: { index: false } };

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ password?: string }> }) {
  const sp = await searchParams;
  const profile = await getProfile();
  if (!profile) return null;
  return (
    <div className="space-y-6">
      {sp.password === "1" && <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">Contraseña actualizada correctamente.</p>}
      {profile.role === "admin" && (
        <Link href="/admin" className="card flex items-center justify-between gap-4 border-espresso/30 p-5">
          <div>
            <p className="font-medium text-espresso">Panel de administración</p>
            <p className="text-sm text-espresso-500">Productos, precios, stock, pedidos y clientes.</p>
          </div>
          <span className="btn-primary shrink-0 px-5 py-2.5">Entrar</span>
        </Link>
      )}
      <h2 className="font-serif text-2xl text-espresso">Mis datos</h2>
      <ProfileForm fullName={profile.full_name ?? ""} phone={profile.phone ?? ""} email={profile.email ?? ""} />
      <p className="text-sm text-espresso-500">
        ¿Quieres cambiar tu contraseña? <Link href="/cuenta/recuperar" className="underline">Te enviamos un enlace</Link>.
      </p>
    </div>
  );
}
