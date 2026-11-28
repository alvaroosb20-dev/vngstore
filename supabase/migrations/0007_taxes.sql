-- Impuestos según destino (precios finales con impuestos incluidos).
alter table public.settings
  add column if not exists seller_region text not null default 'peninsula' check (seller_region in ('peninsula', 'canarias')),
  add column if not exists vat_rate numeric(5,2) not null default 21 check (vat_rate >= 0 and vat_rate <= 50),
  add column if not exists igic_rate numeric(5,2) not null default 7 check (igic_rate >= 0 and igic_rate <= 50);

-- Desglose guardado en cada pedido al confirmarse el pago.
alter table public.orders
  add column if not exists tax_label text,
  add column if not exists tax_rate numeric(5,2),
  add column if not exists tax_cents int not null default 0,
  add column if not exists tax_note text;
