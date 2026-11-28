"use client";

import { useActionState } from "react";
import { ActionForm, FormMessage, SubmitButton } from "@/components/forms";
import { OrderItems, OrderTimeline, StatusHistory } from "@/components/OrderDetail";
import { OrderStatusBadge } from "@/components/OrderStatusBadge";
import { formatDate } from "@/lib/format";
import { lookupOrder, type TrackingState } from "@/app/actions/tracking";

export function TrackingForm({ initialNumber }: { initialNumber: string }) {
  const [state, action] = useActionState<TrackingState, FormData>(lookupOrder, null);
  const o = state?.ok ? state.order : undefined;
  const a = o?.shipping_address as { city?: string; postal_code?: string } | null | undefined;

  return (
    <div className="space-y-10">
      <ActionForm action={action} state={state} className="card mx-auto grid max-w-xl gap-4 p-6 sm:grid-cols-[140px_1fr]">
        <div>
          <label className="label" htmlFor="pedido">Nº de pedido</label>
          <input id="pedido" name="pedido" inputMode="numeric" required defaultValue={initialNumber} placeholder="1001" className="input" />
        </div>
        <div>
          <label className="label" htmlFor="email">Email de la compra</label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="tu@email.com" className="input" />
        </div>
        <div className="sm:col-span-2">
          <SubmitButton className="btn-primary w-full" pendingText="Buscando…">Ver mi pedido</SubmitButton>
        </div>
        {state && !state.ok && (
          <div className="sm:col-span-2">
            <FormMessage state={state} />
          </div>
        )}
      </ActionForm>

      {o && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-3xl text-espresso">Pedido nº {o.order_number}</h2>
              <p className="text-sm text-espresso-500">Realizado el {formatDate(o.created_at, true)}</p>
            </div>
            <OrderStatusBadge status={o.status} />
          </div>
          <OrderTimeline order={o} />
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <OrderItems order={o} />
            <div className="space-y-6">
              <div className="card space-y-1 p-6 text-sm text-espresso-700">
                <p className="label">Envío</p>
                {a?.city && <p>{[a.postal_code, a.city].filter(Boolean).join(" ")}</p>}
                {o.tracking_number ? (
                  <p className="pt-2">
                    {o.carrier ? `${o.carrier}: ` : ""}
                    {o.tracking_url ? (
                      <a href={o.tracking_url} target="_blank" rel="noopener noreferrer" className="font-medium text-copper-600 underline">
                        {o.tracking_number}
                      </a>
                    ) : (
                      <span className="font-medium text-espresso">{o.tracking_number}</span>
                    )}
                  </p>
                ) : (
                  <p className="pt-2 text-espresso-500">El número de seguimiento aparecerá aquí cuando enviemos tu pedido.</p>
                )}
              </div>
              <div className="card p-6">
                <p className="label mb-3">Historial</p>
                <StatusHistory order={o} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
