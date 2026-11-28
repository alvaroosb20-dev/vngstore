"use client";

import { createContext, useContext, useEffect, useRef, useTransition } from "react";
import { useFormStatus } from "react-dom";

const PendingCtx = createContext(false);

/**
 * Formulario para acciones de servidor (useActionState) que NO borra lo escrito si la acción devuelve un error.
 * Con <form action={...}> React 19 reinicia todos los campos al terminar la acción, también cuando hay errores.
 * Con resetOnSuccess (y state) se vacía solo cuando la acción va bien.
 */
export function ActionForm({
  action,
  state,
  resetOnSuccess = false,
  children,
  ...props
}: Omit<React.FormHTMLAttributes<HTMLFormElement>, "action" | "onSubmit"> & {
  action: (formData: FormData) => void;
  state?: { ok: boolean } | null;
  resetOnSuccess?: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (resetOnSuccess && state?.ok) ref.current?.reset();
  }, [state, resetOnSuccess]);
  return (
    <PendingCtx.Provider value={pending}>
      <form
        {...props}
        ref={ref}
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLElement | null;
          let fd: FormData;
          try {
            fd = submitter ? new FormData(form, submitter) : new FormData(form);
          } catch {
            fd = new FormData(form);
          }
          startTransition(() => action(fd));
        }}
      >
        {children}
      </form>
    </PendingCtx.Provider>
  );
}

export function SubmitButton({ children, pendingText = "Guardando…", className = "btn-primary" }: { children: React.ReactNode; pendingText?: string; className?: string }) {
  const status = useFormStatus();
  const ctxPending = useContext(PendingCtx);
  const pending = status.pending || ctxPending;
  return (
    <button type="submit" className={className} disabled={pending}>
      {pending ? pendingText : children}
    </button>
  );
}

export function FormMessage({ state }: { state: { ok: boolean; message: string } | null }) {
  if (!state) return null;
  return (
    <p role="status" className={`rounded-xl p-3 text-sm ${state.ok ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
      {state.message}
    </p>
  );
}

export function Field({ label, name, ...props }: { label: string; name: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={name} className="label">
        {label}
      </label>
      <input id={name} name={name} className="input" {...props} />
    </div>
  );
}
