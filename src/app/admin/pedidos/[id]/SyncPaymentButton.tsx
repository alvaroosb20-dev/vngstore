"use client";

import { useActionState } from "react";
import { ActionForm, FormMessage, SubmitButton } from "@/components/forms";
import { syncOrderPayment, type ActionState } from "../../actions";

/** Para pedidos pendientes: pregunta a Stripe si el pago está hecho y, si lo está, confirma el pedido. */
export function SyncPaymentButton({ id }: { id: string }) {
  const [state, action] = useActionState<ActionState, FormData>(syncOrderPayment, null);
  return (
    <ActionForm action={action} state={state} className="card mb-6 flex flex-wrap items-center gap-3 p-5">
      <input type="hidden" name="id" value={id} />
      <p className="flex-1 text-sm text-espresso-600">
        Este pedido está pendiente de pago. Si el cliente ya ha pagado, compruébalo en Stripe y se confirmará solo.
      </p>
      <SubmitButton className="btn-primary py-2.5" pendingText="Comprobando…">Comprobar pago en Stripe</SubmitButton>
      <div className="basis-full"><FormMessage state={state} /></div>
    </ActionForm>
  );
}
