"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const I = {
  home: <path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-8Z" />,
  orders: <><path d="M6 4h12l1 16H5L6 4Z" /><path d="M9 8a3 3 0 0 0 6 0" /></>,
  products: <><path d="M4 7 12 3l8 4v10l-8 4-8-4V7Z" /><path d="m4 7 8 4 8-4M12 11v10" /></>,
  offers: <><path d="M20 12 12 20 4 12V4h8l8 8Z" /><circle cx="8.5" cy="8.5" r="1.5" /></>,
  coupons: <><path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3v4Z" transform="translate(0 2)" /><path d="M10 6v12" strokeDasharray="2 2" /></>,
  customers: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M19 15c1.5.8 2.4 2.5 2.8 5" /></>,
  reviews: <path d="m12 3 2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.6 6.7 19.5l1.1-6L3.4 9.3l6-.8L12 3Z" />,
  newsletter: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  mode: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" /></>,
};

const items: { href: string; label: string; icon: keyof typeof I }[] = [
  { href: "/admin", label: "Resumen", icon: "home" },
  { href: "/admin/modo", label: "Modo tienda", icon: "mode" },
  { href: "/admin/pedidos", label: "Pedidos", icon: "orders" },
  { href: "/admin/productos", label: "Productos", icon: "products" },
  { href: "/admin/ofertas", label: "Ofertas", icon: "offers" },
  { href: "/admin/cupones", label: "Cupones", icon: "coupons" },
  { href: "/admin/clientes", label: "Clientes", icon: "customers" },
  { href: "/admin/valoraciones", label: "Valoraciones", icon: "reviews" },
  { href: "/admin/newsletter", label: "Newsletter", icon: "newsletter" },
  { href: "/admin/ajustes", label: "Ajustes", icon: "settings" },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <nav className="flex gap-1.5 overflow-x-auto px-3 pb-3 [scrollbar-width:none] lg:flex-col lg:gap-0.5 lg:pb-0" aria-label="Administración">
      {items.map((i) => {
        const active = i.href === "/admin" ? path === "/admin" : path.startsWith(i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm transition ${
              active ? "bg-espresso text-cream-50" : "bg-white text-espresso hover:bg-cream-200 lg:bg-transparent"
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" {...s} aria-hidden>
              {I[i.icon]}
            </svg>
            {i.label}
          </Link>
        );
      })}
    </nav>
  );
}
