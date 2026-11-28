import type { Metadata } from "next";
import Link from "next/link";
import { TrackingForm } from "./TrackingForm";

export const metadata: Metadata = {
  title: "Seguir mi pedido",
  description: "Consulta el estado y el número de seguimiento de tu pedido en VNG Store con tu número de pedido y tu email.",
  alternates: { canonical: "/seguimiento" },
};

export default async function TrackingPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const pedido = typeof sp.pedido === "string" ? sp.pedido.replace(/\D/g, "").slice(0, 10) : "";
  return (
    <div className="container-x max-w-5xl pt-12 md:pt-20">
      <div className="mb-10 text-center">
        <p className="eyebrow">Seguimiento</p>
        <h1 className="h-display mt-3 text-4xl md:text-5xl">Seguir mi pedido</h1>
        <p className="mx-auto mt-4 max-w-md text-espresso-500">
          Escribe el número de pedido que aparece en tu email de confirmación y el email con el que compraste.
        </p>
      </div>
      <TrackingForm initialNumber={pedido} />
      <p className="mt-10 text-center text-sm text-espresso-500">
        ¿Tienes cuenta? También lo ves en <Link href="/cuenta/pedidos" className="underline">Mi cuenta → Mis pedidos</Link>.
      </p>
    </div>
  );
}
