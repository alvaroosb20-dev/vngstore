"use client";

import { ActionForm } from "@/components/forms";
import Link from "next/link";
import { useActionState, useState } from "react";
import { subscribeNewsletter, type NewsletterState } from "@/app/actions/newsletter";

function CodeBox({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
      <span className="rounded-2xl border border-dashed border-copper bg-cream-100 px-6 py-3 font-mono text-2xl font-semibold tracking-[0.14em] text-espresso">{code}</span>
      <button
        type="button"
        className="btn-outline py-2.5"
        onClick={() => {
          navigator.clipboard?.writeText(code).then(() => setCopied(true), () => {});
        }}
      >
        {copied ? "¡Copiado!" : "Copiar código"}
      </button>
    </div>
  );
}

export function NewsletterForm({ welcome = false }: { welcome?: boolean }) {
  const [state, action, pending] = useActionState<NewsletterState, FormData>(subscribeNewsletter, null);

  if (state?.ok) {
    return (
      <div className="animate-fade-in">
        <p className="font-serif text-2xl text-espresso">{state.message}</p>
        {state.code && (
          <>
            <CodeBox code={state.code} />
            <p className="mt-3 text-xs text-espresso-500">También te lo hemos enviado por email. Úsalo en el carrito, en «Código promocional». Válido 60 días, un solo uso.</p>
          </>
        )}
      </div>
    );
  }

  return (
    <ActionForm action={action} state={state} resetOnSuccess className="mx-auto w-full max-w-md">
      {welcome && (
        <div className="mb-4">
          <p className="font-serif text-2xl leading-snug text-espresso sm:text-3xl">
            Regístrate ahora y llévate un <span className="italic text-copper-600">5 % de descuento</span>
          </p>
          <p className="mt-1 text-sm text-espresso-500">en tu primera compra.</p>
        </div>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        <input type="email" name="email" required placeholder="tu@email.com" className="input flex-1 rounded-full" aria-label="Email" autoComplete="email" />
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <button className="btn-primary" disabled={pending}>
          {pending ? "Enviando…" : welcome ? "Quiero mi 5 %" : "Suscribirme"}
        </button>
      </div>
      <label className="mt-3 flex items-start gap-2 text-left text-xs text-espresso-500">
        <input type="checkbox" name="consent" required className="mt-0.5 accent-espresso" />
        <span>
          Acepto recibir comunicaciones de VNG Store y la{" "}
          <Link href="/privacidad" className="underline">política de privacidad</Link>. Puedes darte de baja cuando quieras.
        </span>
      </label>
      {state && !state.ok && <p className="mt-2 text-sm text-rose-700">{state.message}</p>}
    </ActionForm>
  );
}
