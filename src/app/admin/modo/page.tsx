import { requireAdmin } from "@/lib/auth";
import { getStoreModeSettings } from "@/lib/store-mode";
import { effectiveMode, MODE_LABEL } from "@/lib/store-mode-shared";
import { PageHeader } from "../ui";
import { StoreModeForm } from "./StoreModeForm";

export const metadata = { title: "Modo tienda" };
export const dynamic = "force-dynamic";

export default async function StoreModePage() {
  await requireAdmin();
  const s = await getStoreModeSettings();
  const now = effectiveMode(s);
  const openedByCountdown = s.store_mode === "launch" && now === "open";

  return (
    <>
      <PageHeader title="Modo tienda" subtitle="Abre la tienda, prepara la inauguración con cuenta atrás o ciérrala por mantenimiento." />
      {openedByCountdown && (
        <p className="mb-6 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-800">
          La cuenta atrás ya terminó y la tienda está <strong>abierta</strong>. Puedes cambiar el modo a «Abierta» para dejarlo fijo.
        </p>
      )}
      <p className="mb-6 text-sm text-espresso-500">
        Estado actual para los clientes: <strong className="text-espresso">{MODE_LABEL[now]}</strong>
      </p>
      <StoreModeForm initial={s} />
    </>
  );
}
