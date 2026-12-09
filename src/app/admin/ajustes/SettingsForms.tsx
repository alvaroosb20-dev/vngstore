"use client";

import { useActionState, useState } from "react";
import { createImageUploadUrl, listPhotosToRepair, replaceProductImage, saveCategory, saveChristmas, saveSettings, saveTaxSettings, type ActionState } from "../actions";
import { createClient } from "@/lib/supabase/client";
import { optimize } from "@/lib/image-prep";
import { ActionForm, FormMessage, SubmitButton } from "@/components/forms";
import { centsToInput } from "@/lib/format";
import type { Category, Settings } from "@/lib/types";

export function ShippingForm({ settings }: { settings: Settings }) {
  const [state, action] = useActionState<ActionState, FormData>(saveSettings, null);
  return (
    <ActionForm action={action} state={state} className="card space-y-4 p-6">
      <p className="font-medium text-espresso">Envíos</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="shipping">Coste de envío (€)</label>
          <input id="shipping" name="shipping" inputMode="decimal" defaultValue={centsToInput(settings.shipping_cents)} className="input" />
        </div>
        <div>
          <label className="label" htmlFor="free_threshold">Envío gratis desde (€)</label>
          <input id="free_threshold" name="free_threshold" inputMode="decimal" defaultValue={centsToInput(settings.free_shipping_threshold_cents)} className="input" placeholder="Vacío = nunca gratis" />
        </div>
      </div>
      <FormMessage state={state} />
      <SubmitButton>Guardar envíos</SubmitButton>
    </ActionForm>
  );
}

export function TaxForm({ settings }: { settings: Settings }) {
  const [state, action] = useActionState<ActionState, FormData>(saveTaxSettings, null);
  return (
    <ActionForm action={action} state={state} className="card space-y-4 p-6">
      <div>
        <p className="font-medium text-espresso">Impuestos (IVA e IGIC)</p>
        <p className="mt-1 text-xs leading-relaxed text-espresso-500">
          Los precios son finales para todos. Según el código postal de envío, cada pedido guarda el impuesto incluido: tu impuesto en tu zona y «exportación» (sin impuesto) fuera de ella. Confírmalo con tu gestoría.
        </p>
      </div>
      <div>
        <label className="label" htmlFor="seller_region">La tienda está dada de alta en</label>
        <select id="seller_region" name="seller_region" defaultValue={settings.seller_region} className="input">
          <option value="peninsula">Península o Baleares (cobra IVA)</option>
          <option value="canarias">Canarias (cobra IGIC)</option>
        </select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="vat_rate">IVA (%)</label>
          <input id="vat_rate" name="vat_rate" inputMode="decimal" defaultValue={String(settings.vat_rate).replace(".", ",")} className="input" />
        </div>
        <div>
          <label className="label" htmlFor="igic_rate">IGIC (%)</label>
          <input id="igic_rate" name="igic_rate" inputMode="decimal" defaultValue={String(settings.igic_rate).replace(".", ",")} className="input" />
        </div>
      </div>
      <FormMessage state={state} />
      <SubmitButton>Guardar impuestos</SubmitButton>
    </ActionForm>
  );
}

export function RepairPhotosForm({ pending }: { pending?: number }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; message: string } | null>(null);

  async function run() {
    setBusy(true);
    setMsg(null);
    try {
      const list = await listPhotosToRepair();
      if (list.length === 0) {
        setMsg({ ok: true, message: "Todas las fotos subidas ya están perfectas ✓" });
        return;
      }
      const supabase = createClient();
      let done = 0;
      for (const r of list) {
        setMsg({ ok: true, message: `Arreglando fotos… ${done + 1} de ${list.length}` });
        try {
          const res = await fetch(r.url, { cache: "no-store" });
          if (!res.ok) continue;
          const blob = await res.blob();
          const name = (r.storage_path.split("/").pop() ?? "foto").replace(/^[0-9a-f]{8}-/, "");
          const out = await optimize(new File([blob], name, { type: blob.type || "image/jpeg" }));
          const { path, token, publicUrl } = await createImageUploadUrl(`hd-${name}`, out.type || "image/jpeg");
          const { error } = await supabase.storage.from("product-images").uploadToSignedUrl(path, token, out, { contentType: out.type || "image/jpeg" });
          if (error) continue;
          if (await replaceProductImage(r.id, path, publicUrl)) done++;
        } catch {
          /* se sigue con la siguiente foto */
        }
      }
      setMsg({
        ok: done === list.length,
        message: done === list.length ? `Listo: ${done} fotos arregladas ✓` : `Arregladas ${done} de ${list.length}. Pulsa otra vez para reintentar las que falten.`,
      });
    } catch {
      setMsg({ ok: false, message: "No se ha podido completar. Inténtalo de nuevo." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card space-y-4 p-6">
      <div>
        <p className="font-medium text-espresso">
          Fotos de productos{pending ? ` · ${pending} por arreglar` : ""}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-espresso-500">
          Las fotos nuevas se preparan solas al subirlas. Pulsa aquí una vez para arreglar las que subiste antes: se quitan las franjas negras de las capturas y se dejan con el tamaño justo. No cierres esta página mientras termina.
        </p>
      </div>
      {msg && <p className={`text-sm ${msg.ok ? "text-emerald-700" : "text-rose-700"}`}>{msg.message}</p>}
      <button type="button" onClick={run} disabled={busy} className="btn-primary">
        {busy ? "Arreglando fotos…" : "Arreglar fotos subidas"}
      </button>
    </div>
  );
}

export function CategoryForm({ category }: { category?: Category }) {
  const [state, action] = useActionState<ActionState, FormData>(saveCategory, null);
  return (
    <ActionForm action={action} state={state} className="grid gap-3 sm:grid-cols-[1fr_1.5fr_90px_auto] sm:items-end">
      {category && <input type="hidden" name="id" value={category.id} />}
      <div><label className="label">Nombre</label><input name="name" defaultValue={category?.name} required className="input py-2.5" /></div>
      <div><label className="label">Descripción</label><input name="description" defaultValue={category?.description ?? ""} className="input py-2.5" /></div>
      <div><label className="label">Orden</label><input name="position" inputMode="numeric" defaultValue={category?.position ?? 0} className="input py-2.5" /></div>
      <SubmitButton className="btn-outline py-2.5">{category ? "Guardar" : "Añadir"}</SubmitButton>
      {state && <div className="sm:col-span-4"><FormMessage state={state} /></div>}
    </ActionForm>
  );
}

export function ChristmasForm({ enabled, message, defaultMessage }: { enabled: boolean; message: string; defaultMessage: string }) {
  const [state, action] = useActionState<ActionState, FormData>(saveChristmas, null);
  return (
    <ActionForm action={action} state={state} className="card space-y-4 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-medium text-espresso">Decoración navideña</p>
          <p className="mt-1 text-xs leading-relaxed text-espresso-500">Franja de felicitación arriba de la tienda y copos de nieve dorados cayendo suavemente.</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${enabled ? "bg-emerald-50 text-emerald-800" : "bg-cream-100 text-espresso-500"}`}>
          {enabled ? "Activada" : "Desactivada"}
        </span>
      </div>
      <div>
        <label className="label" htmlFor="christmas_message">Mensaje de la franja</label>
        <input id="christmas_message" name="christmas_message" maxLength={140} defaultValue={message === defaultMessage ? "" : message} placeholder={defaultMessage} className="input" />
      </div>
      <FormMessage state={state} />
      <div className="flex flex-wrap gap-3">
        <SubmitPair enabled={enabled} />
      </div>
    </ActionForm>
  );
}

function SubmitPair({ enabled }: { enabled: boolean }) {
  return (
    <>
      <button type="submit" name="enabled" value={enabled ? "0" : "1"} className={enabled ? "btn-outline" : "btn-primary"}>
        {enabled ? "Desactivar decoración" : "Activar decoración navideña"}
      </button>
      {enabled && (
        <button type="submit" name="enabled" value="keep" className="btn-primary">
          Guardar mensaje
        </button>
      )}
    </>
  );
}
