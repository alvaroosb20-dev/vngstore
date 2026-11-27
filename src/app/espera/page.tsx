import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getStoreModeSettings } from "@/lib/store-mode";
import { effectiveMode } from "@/lib/store-mode-shared";
import { LaunchScreen, MaintenanceScreen } from "@/components/store-mode/Screens";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getStoreModeSettings();
  const mode = effectiveMode(s);
  return {
    title: mode === "maintenance" ? s.maintenance_title : s.launch_title,
    robots: { index: false, follow: false },
  };
}

/**
 * Pantalla de espera. Los clientes llegan aquí (sin cambiar la URL) desde el middleware
 * cuando la tienda está en inauguración o mantenimiento.
 * ?modo=launch|maintenance permite previsualizar cada pantalla desde el panel.
 */
export default async function WaitingPage({ searchParams }: { searchParams: Promise<{ modo?: string }> }) {
  const sp = await searchParams;
  const s = await getStoreModeSettings();
  const previewMode = sp.modo === "launch" || sp.modo === "maintenance" ? sp.modo : null;
  const mode = previewMode ?? effectiveMode(s);

  if (mode === "maintenance") return <MaintenanceScreen s={s} />;
  if (mode === "launch") return <LaunchScreen s={s} preview={!!previewMode} />;
  redirect("/");
}
