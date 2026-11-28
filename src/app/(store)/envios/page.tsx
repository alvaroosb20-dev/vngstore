import { LegalPage } from "@/components/legal/Legal";
import { getSettings } from "@/lib/pricing";
import { formatPrice } from "@/lib/format";
import { isPending, site } from "@/lib/config";

export const metadata = { title: "Información de envíos" };
export const revalidate = 300;

export default async function Envios() {
  const settings = await getSettings();
  // Solo se muestran los plazos ya definidos en src/lib/config.ts (nada de huecos «PENDIENTE» a la vista).
  const plazos = (
    [
      ["Preparación del pedido", site.shipping.preparationDays],
      ["Península y Baleares", site.shipping.peninsulaDays],
      ["Canarias, Ceuta y Melilla", site.shipping.canariasDays],
      ["Transportista", site.shipping.carrier],
    ] as const
  ).filter(([, v]) => !isPending(v));
  return (
    <LegalPage title="Información de envíos">
      <h2>Zonas de envío</h2>
      <p>Enviamos a todo el territorio español: Península, Baleares, Canarias, Ceuta y Melilla.</p>

      <h2>Costes</h2>
      <ul>
        <li>Envío estándar: {settings.shipping_cents > 0 ? formatPrice(settings.shipping_cents) : "gratuito"}.</li>
        {settings.free_shipping_threshold_cents != null && <li>Envío gratuito en pedidos a partir de {formatPrice(settings.free_shipping_threshold_cents)}.</li>}
      </ul>
      <p>El coste exacto se muestra siempre en la cesta antes de pagar.</p>

      {plazos.length > 0 && (
        <>
          <h2>Plazos</h2>
          <ul>
            {plazos.map(([label, value]) => (
              <li key={label}>
                {label}: {value}
              </li>
            ))}
          </ul>
        </>
      )}

      <h2 id="impuestos" className="scroll-mt-28">Impuestos (IVA e IGIC)</h2>
      <p>El precio que ves es el precio final en toda España: no se suma nada al pagar.</p>
      {settings.seller_region === "canarias" ? (
        <ul>
          <li>Envíos a Canarias: el precio incluye el IGIC ({rate(settings.igic_rate)} %).</li>
          <li>Envíos a Península, Baleares, Ceuta y Melilla: se consideran exportación desde Canarias y no llevan IGIC. Puede aplicarse el IVA (o el IPSI en Ceuta y Melilla) de importación y gastos de despacho de aduana en la entrega, a cargo del destinatario.</li>
        </ul>
      ) : (
        <ul>
          <li>Envíos a Península y Baleares: el precio incluye el IVA ({rate(settings.vat_rate)} %).</li>
          <li>Envíos a Canarias, Ceuta y Melilla: están fuera del territorio de aplicación del IVA, por lo que el pedido no lleva IVA. Puede aplicarse el IGIC (Canarias) o el IPSI (Ceuta y Melilla) de importación y gastos de despacho de aduana en la entrega, a cargo del destinatario.</li>
        </ul>
      )}
      <p>El desglose de impuestos de cada compra aparece en el detalle del pedido, en tu cuenta.</p>

      <h2>Seguimiento</h2>
      <p>Cuando enviemos tu pedido verás el número de seguimiento en tu cuenta, en «Pedidos».</p>
    </LegalPage>
  );
}

function rate(r: number) {
  return Number.isInteger(r) ? String(r) : r.toFixed(1).replace(".", ",");
}
