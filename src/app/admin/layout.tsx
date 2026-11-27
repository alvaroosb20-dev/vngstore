import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { signOut } from "@/app/actions/auth";
import { AdminNav } from "./AdminNav";
import { missingSupabaseEnv } from "@/lib/config";
import { SetupNotice } from "@/components/SetupNotice";

export const metadata: Metadata = { title: { default: "Admin", template: "%s · Admin VNG" }, robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const missing = missingSupabaseEnv();
  if (missing.length) return <SetupNotice missing={missing} />;
  const profile = await requireAdmin();
  return (
    <div className="min-h-screen bg-cream-100 lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-espresso/10 bg-cream-50 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-5 py-5 lg:block">
          <Link href="/admin" className="flex items-center gap-3">
            <Image src="/brand/logo.png" alt="VNG Store" width={74} height={35} className="h-[35px] w-auto" priority />
            <span className="rounded-full bg-copper-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-copper-600">Admin</span>
          </Link>
          <Link href="/" className="text-xs text-espresso-500 underline lg:mt-2 lg:inline-block">Ver tienda ↗</Link>
        </div>
        <AdminNav />
        <div className="hidden px-5 py-6 text-xs text-espresso-500 lg:absolute lg:bottom-0 lg:block">
          <p className="truncate">{profile.email}</p>
          <form action={signOut}><button className="mt-2 underline">Cerrar sesión</button></form>
        </div>
      </aside>
      <div className="min-w-0 px-4 py-8 sm:px-8 lg:px-10">{children}</div>
    </div>
  );
}
