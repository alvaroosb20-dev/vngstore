"use client";

import { useActionState, useMemo, useState } from "react";
import { saveStoreMode, type ActionState } from "../actions";
import { ActionForm, FormMessage, SubmitButton } from "@/components/forms";
import { Countdown } from "@/components/store-mode/Countdown";
import type { StoreMode, StoreModeSettings } from "@/lib/store-mode-shared";

const MODES: { value: StoreMode; title: string; text: string; dot: string }[] = [
  { value: "open", title: "Abierta", text: "Todo el mundo puede ver y comprar.", dot: "bg-emerald-500" },
  { value: "launch", title: "Inauguración", text: "Pantalla «Muy pronto» con cuenta atrás y registro de emails.", dot: "bg-copper" },
  { value: "maintenance", title: "Mantenimiento", text: "Pantalla «Volvemos enseguida». Nadie puede comprar.", dot: "bg-rose-500" },
];

const pad = (n: number) => String(n).padStart(2, "0");
/** Date → valor de <input type="datetime-local"> en la hora del dispositivo */
function toLocalInput(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function StoreModeForm({ initial }: { initial: StoreModeSettings }) {
  const [state, action] = useActionState<ActionState, FormData>(saveStoreMode, null);
  const [mode, setMode] = useState<StoreMode>(initial.store_mode);
  const [local, setLocal] = useState(initial.launch_at ? toLocalInput(new Date(initial.launch_at)) : "");
  const [autoOpen, setAutoOpen] = useState(initial.launch_auto_open);

  const launchDate = useMemo(() => (local ? new Date(local) : null), [local]);
  const iso = launchDate && !Number.isNaN(launchDate.getTime()) ? launchDate.toISOString() : "";

  function shift(ms: number) {
    const base = launchDate && !Number.isNaN(launchDate.getTime()) ? launchDate : new Date();
    setLocal(toLocalInput(new Date(base.getTime() + ms)));
  }
  function at(daysFromToday: number, hour: number) {
    const d = new Date();
    d.setDate(d.getDate() + daysFromToday);
    d.setHours(hour, 0, 0, 0);
    setLocal(toLocalInput(d));
  }

  const H = 3600_000;
  const D = 24 * H;

  return (
    <ActionForm action={action} state={state} className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <input type="hidden" name="store_mode" value={mode} />
      <input type="hidden" name="launch_at" value={iso} />

      <div className="space-y-6">
        {/* Selector de modo */}
        <section className="grid gap-3 sm:grid-cols-3">
          {MODES.map((m) => (
            <button
              type="button"
              key={m.value}
              onClick={() => setMode(m.value)}
              className={`card p-5 text-left transition ${mode === m.value ? "border-espresso ring-2 ring-espresso" : "hover:border-espresso/40"}`}
              aria-pressed={mode === m.value}
            >
              <span className="flex items-center gap-2 font-medium text-espresso">
                <span className={`h-2.5 w-2.5 rounded-full ${m.dot}`} />
                {m.title}
              </span>
              <span className="mt-2 block text-sm text-espresso-500">{m.text}</span>
            </button>
          ))}
        </section>

        {/* Inauguración */}
        <section className={`card space-y-5 p-6 transition ${mode === "launch" ? "" : "opacity-60"}`}>
          <div className="flex items-center justify-between">
            <p className="font-medium text-espresso">Inauguración</p>
            <a href="/espera?modo=launch" target="_blank" className="text-sm underline underline-offset-2">Vista previa ↗</a>
          </div>

          <div>
            <label className="label" htmlFor="launch_local">Fecha y hora de apertura</label>
            <input id="launch_local" type="datetime-local" value={local} onChange={(e) => setLocal(e.target.value)} className="input" />
            <p className="mt-1 text-xs text-espresso-500">En la hora de tu móvil. Déjalo vacío para mostrar «Muy pronto» sin cuenta atrás.</p>
          </div>

          <div>
            <p className="label">Ajustar la cuenta atrás</p>
            <div className="flex flex-wrap gap-2">
              {[
                ["− 1 día", -D],
                ["− 1 h", -H],
                ["+ 1 h", H],
                ["+ 1 día", D],
                ["+ 1 semana", 7 * D],
              ].map(([label, ms]) => (
                <button key={label as string} type="button" onClick={() => shift(ms as number)} className="rounded-full border border-espresso/20 px-3.5 py-2 text-sm hover:border-espresso">
                  {label}
                </button>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <button type="button" onClick={() => at(0, 20)} className="rounded-full bg-cream-100 px-3.5 py-2 text-sm">Hoy 20:00</button>
              <button type="button" onClick={() => at(1, 12)} className="rounded-full bg-cream-100 px-3.5 py-2 text-sm">Mañana 12:00</button>
              <button type="button" onClick={() => at(7, 12)} className="rounded-full bg-cream-100 px-3.5 py-2 text-sm">En una semana</button>
              {local && (
                <button type="button" onClick={() => setLocal("")} className="rounded-full px-3.5 py-2 text-sm text-rose-700 underline underline-offset-2">
                  Sin fecha
                </button>
              )}
            </div>
          </div>

          <label className="flex items-start gap-3 rounded-2xl bg-cream-100 p-4 text-sm">
            <input type="checkbox" name="launch_auto_open" checked={autoOpen} onChange={(e) => setAutoOpen(e.target.checked)} className="mt-0.5 h-5 w-5 accent-espresso" />
            <span>
              <strong className="text-espresso">Abrir la tienda automáticamente</strong> al llegar a cero.
              <span className="block text-espresso-500">Si lo desactivas, la cuenta atrás acaba pero la tienda sigue cerrada hasta que elijas «Abierta».</span>
            </span>
          </label>

          <div>
            <label className="label" htmlFor="launch_title">Título</label>
            <input id="launch_title" name="launch_title" defaultValue={initial.launch_title} maxLength={80} className="input" />
          </div>
          <div>
            <label className="label" htmlFor="launch_message">Mensaje</label>
            <textarea id="launch_message" name="launch_message" defaultValue={initial.launch_message} rows={3} maxLength={600} className="input" />
          </div>
        </section>

        {/* Mantenimiento */}
        <section className={`card space-y-5 p-6 transition ${mode === "maintenance" ? "" : "opacity-60"}`}>
          <div className="flex items-center justify-between">
            <p className="font-medium text-espresso">Mantenimiento</p>
            <a href="/espera?modo=maintenance" target="_blank" className="text-sm underline underline-offset-2">Vista previa ↗</a>
          </div>
          <div>
            <label className="label" htmlFor="maintenance_title">Título</label>
            <input id="maintenance_title" name="maintenance_title" defaultValue={initial.maintenance_title} maxLength={80} className="input" />
          </div>
          <div>
            <label className="label" htmlFor="maintenance_message">Mensaje</label>
            <textarea id="maintenance_message" name="maintenance_message" defaultValue={initial.maintenance_message} rows={3} maxLength={600} className="input" />
          </div>
        </section>
      </div>

      {/* Resumen y guardar */}
      <aside className="space-y-4 xl:sticky xl:top-6 xl:self-start">
        <div className="card p-5">
          <p className="label">Así lo verán los clientes</p>
          {mode === "open" && <p className="mt-2 text-sm text-espresso-700">La tienda normal, con todos los productos publicados.</p>}
          {mode === "maintenance" && <p className="mt-2 text-sm text-espresso-700">La pantalla de mantenimiento en todas las páginas de la tienda.</p>}
          {mode === "launch" && (
            <div className="mt-3 space-y-3">
              {iso ? (
                <>
                  <Countdown key={iso} target={iso} reloadAtZero={false} compact />
                  <p className="text-xs text-espresso-500 first-letter:uppercase">
                    {new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date(iso))}
                  </p>
                </>
              ) : (
                <p className="text-sm text-espresso-700">«Muy pronto», sin cuenta atrás.</p>
              )}
            </div>
          )}
          <p className="mt-4 border-t border-espresso/10 pt-3 text-xs text-espresso-500">
            Tú, como administrador, siempre ves la tienda normal con un aviso arriba. El panel, el login y las páginas legales siguen accesibles.
          </p>
        </div>
        <div className="sticky bottom-3 z-20 space-y-3 rounded-2xl bg-cream-100/90 p-2 backdrop-blur xl:static xl:bg-transparent xl:p-0">
          <FormMessage state={state} />
          <SubmitButton className="btn-primary w-full py-3.5" pendingText="Guardando…">Guardar y aplicar</SubmitButton>
        </div>
      </aside>
    </ActionForm>
  );
}
