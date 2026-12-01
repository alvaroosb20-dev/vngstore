-- Cómo se encaja cada foto: 'cover' llena el recuadro (por defecto); 'contain' la muestra entera (tarjetas con texto).
alter table public.product_images add column if not exists fit text not null default 'cover' check (fit in ('cover', 'contain'));
