"use client";

import { useActionState } from "react";
import { applyBulkDiscount, removeBulkDiscount, type ActionState } from "../actions";
import { ActionForm, FormMessage, SubmitButton } from "@/components/forms";

export function BulkDiscountForm({ categories }: { categories: { id: string; name: string }[] }) {
  const [applyState, apply] = useActionState<ActionState, FormData>(applyBulkDiscount, null);
  const [removeState, remove] = useActionState<ActionState, FormData>(removeBulkDiscount, null);

  const scopeSelect = (
    <select name="scope" defaultValue="all" className="input">
      <option value="all">Todo el catálogo</option>
      {categories.map((c) => (
        <option key={c.id} value={c.id}>
          {c.name}
        </option>
      ))}
    </select>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ActionForm action={apply} state={applyState} className="card space-y-4 p-6">
        <div>
          <p className="font-medium text-espresso">Aplicar rebajas</p>
          <p className="mt-1 text-sm text-espresso-500">
            Baja el precio un % y muestra el precio anterior tachado. Si un producto ya estaba en oferta, el % se calcula sobre su precio original.
          </p>
        </div>
        <div>
          <label className="label">¿A qué productos?</label>
          {scopeSelect}
        </div>
        <div>
          <label className="label">Descuento</label>
          <div className="flex flex-wrap gap-2">
            {[10, 15, 20, 30].map((n) => (
              <label key={n} className="cursor-pointer">
                <input type="radio" name="percent" value={n} className="peer sr-only" defaultChecked={n === 20} />
                <span className="inline-flex rounded-full border border-espresso/20 px-4 py-2 text-sm peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-cream-50">
                  {n}%
                </span>
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs text-espresso-500">¿Otro porcentaje? Usa la oferta individual dentro de cada producto.</p>
        </div>
        <FormMessage state={applyState} />
        <SubmitButton className="btn-primary w-full" pendingText="Aplicando…">Aplicar descuento</SubmitButton>
      </ActionForm>

      <ActionForm action={remove} state={removeState} className="card space-y-4 p-6">
        <div>
          <p className="font-medium text-espresso">Terminar rebajas</p>
          <p className="mt-1 text-sm text-espresso-500">Devuelve los productos a su precio original y quita el precio tachado.</p>
        </div>
        <div>
          <label className="label">¿A qué productos?</label>
          {scopeSelect}
        </div>
        <FormMessage state={removeState} />
        <SubmitButton className="btn-outline w-full" pendingText="Quitando…">Quitar ofertas</SubmitButton>
      </ActionForm>
    </div>
  );
}
