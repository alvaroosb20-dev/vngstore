-- Cada foto puede asociarse a un color de las variantes del producto.
-- Al elegir ese color en la ficha, la galería muestra sus fotos (null = foto común a todos los colores).
alter table public.product_images add column if not exists color text;
