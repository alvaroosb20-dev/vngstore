-- =====================================================================
-- VNG Store — datos iniciales (generado desde src/lib/catalog-data.ts)
-- Crea las categorías y los 9 productos en estado BORRADOR, con precio 0 y stock 0.
-- No se venden hasta que en /admin les pongas precio y stock y los marques como "Publicado".
-- Ejecutar DESPUÉS de las migraciones (0001 y 0002), en un proyecto vacío.
-- =====================================================================

insert into public.categories (slug, name, description, position) values
  ('camisetas', 'Camisetas', 'El ángel VNG a una sola línea.', 1),
  ('bolsos', 'Bolsos', 'Tote bags para el día a día.', 2),
  ('pendientes', 'Pendientes', 'Pequeños símbolos para llevar cerca.', 3),
  ('colgantes', 'Colgantes', 'Piezas que acompañan, con la plaquita VNG.', 4)
on conflict (slug) do nothing;

-- Camiseta Ángel Bicolor
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'camiseta-angel-bicolor',
    'Camiseta Ángel Bicolor',
    'El ángel VNG a una sola línea, con la silueta en negro y el ala en cobre.',
    'Camiseta en color crudo con la ilustración del ángel VNG dibujada a una sola línea: la silueta en negro y el ala en tono cobre. Un diseño sencillo y lleno de significado, con el logotipo VNG en la manga y la etiqueta de la marca en el cuello.',
    'Color crudo · Ilustración frontal a una línea en dos tonos (negro y cobre) · Logotipo VNG en la manga · Etiqueta VNG en el cuello',
    (select id from public.categories where slug = 'camisetas'),
    0, 'draft', true, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/camiseta-angel-bicolor.jpg', 'Camiseta Ángel Bicolor VNG puesta, vista frontal', 0 from p
union all
select id, '/products/conjunto-angel-bicolor.jpg', 'Camiseta Ángel Bicolor en percha junto a la tote bag a juego', 1 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('XS', 'Crudo', 'VNG-CAM-ANGB-XS', 0), ('S', 'Crudo', 'VNG-CAM-ANGB-S', 1), ('M', 'Crudo', 'VNG-CAM-ANGB-M', 2), ('L', 'Crudo', 'VNG-CAM-ANGB-L', 3), ('XL', 'Crudo', 'VNG-CAM-ANGB-XL', 4)) as v(size, color, sku, pos)
where p.slug = 'camiseta-angel-bicolor';

-- Camiseta Ángel
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'camiseta-angel',
    'Camiseta Ángel',
    'El ángel VNG a una sola línea, en trazo negro.',
    'Camiseta en color crudo con la ilustración del ángel VNG dibujada a una sola línea en trazo negro. Logotipo VNG en la manga y etiqueta VNG Store en el cuello.',
    'Color crudo · Ilustración frontal a una línea en negro · Logotipo VNG en la manga · Etiqueta VNG Store en el cuello',
    (select id from public.categories where slug = 'camisetas'),
    0, 'draft', false, false
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/camiseta-angel-frontal.jpg', 'Camiseta Ángel VNG, vista frontal', 0 from p
union all
select id, '/products/camiseta-angel-doblada.jpg', 'Camiseta Ángel VNG doblada, detalle de la manga', 1 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('XS', 'Crudo', 'VNG-CAM-ANG-XS', 0), ('S', 'Crudo', 'VNG-CAM-ANG-S', 1), ('M', 'Crudo', 'VNG-CAM-ANG-M', 2), ('L', 'Crudo', 'VNG-CAM-ANG-L', 3), ('XL', 'Crudo', 'VNG-CAM-ANG-XL', 4)) as v(size, color, sku, pos)
where p.slug = 'camiseta-angel';

-- Tote Bag Ángel Bicolor
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'tote-angel-bicolor',
    'Tote Bag Ángel Bicolor',
    'Bolsa de tela natural con el ángel VNG en negro y cobre.',
    'Tote bag de tela en color natural con la ilustración del ángel VNG a una sola línea: silueta en negro y ala en tono cobre. Asas largas para llevarla al hombro. Combina con la Camiseta Ángel Bicolor.',
    'Color natural · Ilustración a una línea en dos tonos (negro y cobre) · Asas largas para llevar al hombro',
    (select id from public.categories where slug = 'bolsos'),
    0, 'draft', true, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/tote-angel-bicolor.jpg', 'Tote bag Ángel Bicolor VNG', 0 from p
union all
select id, '/products/tote-angel-bicolor-puesta.jpg', 'Tote bag Ángel Bicolor VNG llevada al hombro', 1 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Natural', 'VNG-TOTE-ANGB', 0)) as v(size, color, sku, pos)
where p.slug = 'tote-angel-bicolor';

-- Tote Bag Ángel
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'tote-angel',
    'Tote Bag Ángel',
    'Bolsa de tela natural con el ángel VNG en trazo negro.',
    'Tote bag de tela en color natural con la ilustración del ángel VNG a una sola línea en trazo negro. Asas largas para llevarla al hombro.',
    'Color natural · Ilustración a una línea en negro · Asas largas para llevar al hombro',
    (select id from public.categories where slug = 'bolsos'),
    0, 'draft', false, false
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/tote-angel.jpg', 'Tote bag Ángel VNG', 0 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Natural', 'VNG-TOTE-ANG', 0)) as v(size, color, sku, pos)
where p.slug = 'tote-angel';

-- Pendientes Infinito Corazón
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'pendientes-infinito-corazon',
    'Pendientes Infinito Corazón',
    'Plata de Ley 925 con un corazón pulido dentro del símbolo del infinito.',
    'Pendientes de botón en Plata de Ley 925 con forma de infinito y un pequeño corazón pulido en su interior. Un símbolo de los vínculos que permanecen, en un tamaño discreto para llevar a diario. Incluyen cierre de mariposa y llevan el sello de pureza 925 visible.',
    'Plata de Ley 925 (Sterling Silver) · Sello de pureza 925 visible · Corazón pulido de una pieza · Alto total: 1,5 cm · Ancho total: 0,9 cm · Grosor del hilo: aprox. 0,9 mm · Cierre de mariposa incluido',
    (select id from public.categories where slug = 'pendientes'),
    0, 'draft', true, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/pendientes-infinito.jpg', 'Pendientes Infinito Corazón de plata de ley 925', 0 from p
union all
select id, '/products/pendientes-infinito-puestos.jpg', 'Pendiente Infinito Corazón puesto', 1 from p
union all
select id, '/products/pendientes-infinito-puestos-2.jpg', 'Pendiente Infinito Corazón puesto, vista de cerca', 2 from p
union all
select id, '/products/pendientes-infinito-ficha.jpg', 'Ficha técnica de los Pendientes Infinito Corazón con medidas', 3 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Plata', 'VNG-PEN-INFC', 0)) as v(size, color, sku, pos)
where p.slug = 'pendientes-infinito-corazon';

-- Pendientes Cabujón Lila
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'pendientes-cabujon-lila',
    'Pendientes Cabujón Lila',
    'Cabujón redondo en tono lila con brillo nacarado y cierre de palanca.',
    'Pendientes con un cabujón redondo en tono lila de brillo nacarado, enmarcado en un bisel plateado. Cierre de palanca que se abre y se cierra con un clic, cómodo de poner y quitar.',
    'Cabujón redondo en tono lila nacarado · Bisel en tono plateado · Cierre de palanca',
    (select id from public.categories where slug = 'pendientes'),
    0, 'draft', true, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/pendientes-lila.jpg', 'Pendientes Cabujón Lila en su caja', 0 from p
union all
select id, '/products/pendientes-lila-detalle.jpg', 'Pendientes Cabujón Lila, detalle del cierre de palanca', 1 from p
union all
select id, '/products/pendientes-lila-puestos.jpg', 'Pendiente Cabujón Lila puesto', 2 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Lila', 'VNG-PEN-LILA', 0)) as v(size, color, sku, pos)
where p.slug = 'pendientes-cabujon-lila';

-- Pendientes Mariquita
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'pendientes-mariquita',
    'Pendientes Mariquita',
    'Mariquita en relieve que cuelga de un gancho, en tono plateado.',
    'Pendientes colgantes con una pequeña mariquita en relieve en tono plateado, suspendida de un gancho. Un guiño a la buena suerte para llevar todos los días.',
    'Charm de mariquita en relieve · Acabado en tono plateado · Cierre de gancho',
    (select id from public.categories where slug = 'pendientes'),
    0, 'draft', false, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/pendientes-mariquita.jpg', 'Pendientes Mariquita en su caja', 0 from p
union all
select id, '/products/pendientes-mariquita-detalle.jpg', 'Pendientes Mariquita, detalle en la mano y en caja', 1 from p
union all
select id, '/products/pendientes-mariquita-puestos.jpg', 'Pendiente Mariquita puesto', 2 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Plateado', 'VNG-PEN-MARI', 0)) as v(size, color, sku, pos)
where p.slug = 'pendientes-mariquita';

-- Colgante Pez
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'colgante-pez',
    'Colgante Pez',
    'Silueta de pez a un solo trazo, en tono oro rosa, con piedra brillante.',
    'Colgante con la silueta de un pez dibujada en un trazo curvo que se cruza en la cola, en tono oro rosa. En su interior lleva una piedra brillante engastada con cuatro garras. La cadena incluye la plaquita grabada VNG.',
    'Acabado en tono oro rosa · Piedra brillante engastada con cuatro garras · Cadena con plaquita grabada VNG',
    (select id from public.categories where slug = 'colgantes'),
    0, 'draft', true, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/colgante-pez.jpg', 'Colgante Pez VNG en tono oro rosa', 0 from p
union all
select id, '/products/colgante-pez-puesto.jpg', 'Colgante Pez VNG puesto, con la plaquita VNG en la cadena', 1 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Oro rosa', 'VNG-COL-PEZ', 0)) as v(size, color, sku, pos)
where p.slug = 'colgante-pez';

-- Colgante Trébol
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'colgante-trebol',
    'Colgante Trébol',
    'Trébol de cuatro hojas con corazones calados y circonita brillante.',
    'Colgante en forma de trébol de cuatro hojas, con cada hoja dibujada como un corazón calado y una circonita brillante engastada en el centro. Incluye la plaquita grabada VNG.',
    'Altura del colgante: 2,0 cm · Circonita brillante engastada · Plaquita VNG de 5 × 8 mm',
    (select id from public.categories where slug = 'colgantes'),
    0, 'draft', false, false
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/colgante-trebol.jpg', 'Colgante Trébol VNG con circonita', 0 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Plateado', 'VNG-COL-TREBOL', 0)) as v(size, color, sku, pos)
where p.slug = 'colgante-trebol';
