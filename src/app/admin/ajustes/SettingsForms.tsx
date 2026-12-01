"use client";

import { useActionState } from "react";
import { repairUploadedPhotos, saveCategory, saveSettings, saveTaxSettings, type ActionState } from "../actions";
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

export function RepairPhotosForm() {
  const [state, action] = useActionState<ActionState, FormData>(repairUploadedPhotos, null);
  return (
    <ActionForm action={action} state={state} className="card space-y-4 p-6">
      <div>
        <p className="font-medium text-espresso">Fotos de productos</p>
        <p className="mt-1 text-xs leading-relaxed text-espresso-500">
          Las fotos nuevas se preparan solas al subirlas. Pulsa aquí una vez para arreglar las que subiste antes: se enderezan, se quitan las franjas negras de las capturas y se dejan con el tamaño justo.
        </p>
      </div>
      <FormMessage state={state} />
      <SubmitButton pendingText="Arreglando fotos…">Arreglar fotos subidas</SubmitButton>
    </ActionForm>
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
