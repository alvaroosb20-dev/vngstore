-- Descripción breve del producto (se muestra bajo el título en la ficha)
alter table public.products add column if not exists summary text not null default '';
