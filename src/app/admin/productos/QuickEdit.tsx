"use client";

import { ActionForm } from "@/components/forms";
import { useActionState, useState } from "react";
import { quickUpdateProduct, type ActionState } from "../actions";
import { centsToInput } from "@/lib/format";
import type { ProductStatus } from "@/lib/types";

export function QuickEdit({ id, priceCents, status }: { id: string; priceCents: number; status: ProductStatus }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(quickUpdateProduct, null);
  const [price, setPrice] = useState(centsToInput(priceCents));
  const [st, setSt] = useState<ProductStatus>(status);
  const dirty = price !== centsToInput(priceCents) || st !== status;

  return (
    <ActionForm action={action} state={state} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <div className="relative">
        <input
          name="price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          inputMode="decimal"
          className="input w-28 py-2 pr-7 text-sm"
          aria-label="Precio"
        />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-espresso-300">€</span>
      </div>
      <select name="status" value={st} onChange={(e) => setSt(e.target.value as ProductStatus)} className="input w-auto py-2 text-sm" aria-label="Estado">
        <option value="active">Publicado</option>
        <option value="draft">Borrador</option>
        <option value="archived">Archivado</option>
      </select>
      <button className="btn-primary px-4 py-2 text-xs" disabled={!dirty || pending}>
        {pending ? "…" : "Guardar"}
      </button>
      {state && <span className={`text-xs ${state.ok ? "text-emerald-700" : "text-rose-700"}`}>{state.message}</span>}
    </ActionForm>
  );
}
