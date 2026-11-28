-- =====================================================================
-- VNG Store — datos iniciales (generado desde src/lib/catalog-data.ts)
-- Crea las categorías y los 15 productos en estado BORRADOR, con precio 0 y stock 0.
-- No se venden hasta que en /admin les pongas precio y stock y los marques como "Publicado".
-- Ejecutar DESPUÉS de las migraciones (0001 y 0002), en un proyecto vacío.
-- =====================================================================

insert into public.categories (slug, name, description, position) values
  ('camisetas', 'Camisetas', 'El ángel VNG a una sola línea.', 1),
  ('bolsos', 'Bolsos', 'Tote bags para el día a día.', 2),
  ('pendientes', 'Pendientes', 'Pequeños símbolos para llevar cerca.', 3),
  ('colgantes', 'Colgantes', 'Piezas que acompañan, con la plaquita VNG.', 4)
on conflict (slug) do nothing;

-- Camiseta Ángel Cobre
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'camiseta-angel-cobre',
    'Camiseta Ángel Cobre',
    'El ángel VNG a una sola línea en tono cobre: con la silueta en negro o todo en cobre.',
    'Camiseta en color crudo con la ilustración del ángel VNG dibujada a una sola línea en tono cobre. Elige entre dos estampados: la silueta en negro con el ala en cobre, o el ángel completo en cobre. Logotipo VNG en la manga y etiqueta de la marca en el cuello.',
    'Color crudo · Ilustración frontal a una línea · Dos estampados: negro y cobre, o todo cobre · Logotipo VNG en la manga · Etiqueta VNG Store en el cuello',
    (select id from public.categories where slug = 'camisetas'),
    0, 'draft', true, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/camiseta-angel-cobre-percha.jpg', 'Camiseta Ángel Cobre con el ángel todo en cobre, en percha', 0 from p
union all
select id, '/products/camiseta-angel-cobre-estampados.jpg', 'Los dos estampados de la Camiseta Ángel Cobre: todo cobre y negro con cobre', 1 from p
union all
select id, '/products/camiseta-angel-cobre-doblada.jpg', 'Camiseta Ángel Cobre doblada, detalle de la manga con VNG', 2 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('XS', 'Negro y cobre', 'VNG-CAM-ANGC-NC-XS', 0), ('S', 'Negro y cobre', 'VNG-CAM-ANGC-NC-S', 1), ('M', 'Negro y cobre', 'VNG-CAM-ANGC-NC-M', 2), ('L', 'Negro y cobre', 'VNG-CAM-ANGC-NC-L', 3), ('XL', 'Negro y cobre', 'VNG-CAM-ANGC-NC-XL', 4), ('XS', 'Cobre', 'VNG-CAM-ANGC-C-XS', 5), ('S', 'Cobre', 'VNG-CAM-ANGC-C-S', 6), ('M', 'Cobre', 'VNG-CAM-ANGC-C-M', 7), ('L', 'Cobre', 'VNG-CAM-ANGC-C-L', 8), ('XL', 'Cobre', 'VNG-CAM-ANGC-C-XL', 9)) as v(size, color, sku, pos)
where p.slug = 'camiseta-angel-cobre';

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
select id, '/products/camiseta-angel-trazo-negro-frontal.jpg', 'Camiseta Ángel VNG con trazo negro, vista frontal', 0 from p
union all
select id, '/products/camiseta-angel-trazo-negro-percha.jpg', 'Camiseta Ángel VNG con trazo negro, en percha', 1 from p
union all
select id, '/products/camiseta-angel-trazo-negro-doblada.jpg', 'Camiseta Ángel VNG doblada, detalle de la manga con VNG', 2 from p;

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
    'Tote bag de tela en color natural con la ilustración del ángel VNG a una sola línea: silueta en negro y ala en tono cobre. Asas largas para llevarla al hombro. Combina con la Camiseta Ángel Cobre.',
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
    'Bolsa de tela con el ángel VNG a una línea, en natural o en marrón.',
    'Tote bag de tela con la ilustración del ángel VNG a una sola línea y el nombre VNG en la esquina inferior. Disponible en color natural con trazo negro o en marrón con trazo cobre. Asas largas para llevarla al hombro y etiqueta VNG colgante.',
    'Dos colores: natural con trazo negro o marrón con trazo cobre · Ilustración a una línea · VNG impreso en la esquina inferior · Etiqueta VNG colgante · Asas largas para llevar al hombro',
    (select id from public.categories where slug = 'bolsos'),
    0, 'draft', true, false
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/tote-angel-natural-colgada.jpg', 'Tote bag Ángel VNG en color natural, colgada', 0 from p
union all
select id, '/products/tote-angel-natural-marron.jpg', 'Tote bag Ángel en marrón con trazo cobre y en natural con trazo negro', 1 from p
union all
select id, '/products/tote-angel-natural-estudio.jpg', 'Tote bag Ángel VNG en color natural, vista frontal', 2 from p
union all
select id, '/products/tote-angel-natural-etiqueta.jpg', 'Detalle de la tote bag Ángel con la etiqueta VNG colgante', 3 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Natural', 'VNG-TOTE-ANG', 0), ('Única', 'Marrón', 'VNG-TOTE-ANG-MAR', 1)) as v(size, color, sku, pos)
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
select id, '/products/pendientes-infinito-producto.jpg', 'Pendientes Infinito Corazón de plata de ley 925, con el sello 925', 0 from p
union all
select id, '/products/pendientes-infinito-puesto.jpg', 'Pendiente Infinito Corazón puesto', 1 from p
union all
select id, '/products/pendientes-infinito-puesto-detalle.jpg', 'Pendiente Infinito Corazón puesto, vista de cerca', 2 from p;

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

-- Pendientes Cabujón Verde
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'pendientes-cabujon-verde',
    'Pendientes Cabujón Verde',
    'Cabujón redondo facetado en tono verde, con bisel en tono dorado envejecido y cierre de palanca.',
    'Pendientes con un cabujón redondo facetado en tono verde con vetas, enmarcado en un bisel en tono dorado envejecido. Cierre de palanca que se abre y se cierra con un clic, cómodo de poner y quitar.',
    'Cabujón redondo facetado en tono verde · Bisel en tono dorado envejecido · Cierre de palanca',
    (select id from public.categories where slug = 'pendientes'),
    0, 'draft', false, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/pendientes-cabujon-verde.jpg', 'Pendientes Cabujón Verde VNG', 0 from p
union all
select id, '/products/pendientes-cabujon-verde-puesto.jpg', 'Pendiente Cabujón Verde VNG puesto', 1 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Verde', 'VNG-PEN-VERDE', 0)) as v(size, color, sku, pos)
where p.slug = 'pendientes-cabujon-verde';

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
select id, '/products/pendientes-mariquita-caja.jpg', 'Pendientes Mariquita en su caja', 0 from p
union all
select id, '/products/pendientes-mariquita-puesto.jpg', 'Pendiente Mariquita puesto', 1 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Plateado', 'VNG-PEN-MARI', 0)) as v(size, color, sku, pos)
where p.slug = 'pendientes-mariquita';

-- Pendientes Espiral
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'pendientes-espiral',
    'Pendientes Espiral',
    'Espiral de contorno redondeado en acabado plateado mate, con cierre de gancho.',
    'Pendientes colgantes con forma de espiral de contorno redondeado y acabado plateado mate, suspendidos de un gancho. Una forma orgánica y sencilla para llevar a diario.',
    'Forma de espiral · Acabado plateado mate · Cierre de gancho',
    (select id from public.categories where slug = 'pendientes'),
    0, 'draft', false, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/pendientes-espiral-caja.jpg', 'Pendientes Espiral VNG en su cajita', 0 from p
union all
select id, '/products/pendientes-espiral-puestos.jpg', 'Pendiente Espiral VNG puesto', 1 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Plateado', 'VNG-PEN-ESPI', 0)) as v(size, color, sku, pos)
where p.slug = 'pendientes-espiral';

-- Pendientes Flores y Perlas
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'pendientes-flores-perlas',
    'Pendientes Flores y Perlas',
    'Plaquita cuadrada color marfil con flores violetas y dos cuentas blancas tipo perla.',
    'Pendientes colgantes con una plaquita cuadrada en color marfil decorada con flores en tono violeta y hojas verdes. Sobre la plaquita, dos cuentas blancas tipo perla, y cierre de gancho.',
    'Plaquita cuadrada en color marfil · Flores en tono violeta con hojas verdes · Dos cuentas blancas tipo perla · Cierre de gancho',
    (select id from public.categories where slug = 'pendientes'),
    0, 'draft', false, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/pendientes-flores-perlas-puestos.jpg', 'Pendiente Flores y Perlas VNG puesto', 0 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Marfil y violeta', 'VNG-PEN-FLOR', 0)) as v(size, color, sku, pos)
where p.slug = 'pendientes-flores-perlas';

-- Pendientes Filigrana Gota
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'pendientes-filigrana-gota',
    'Pendientes Filigrana Gota',
    'Gota calada con motivo de filigrana en tono plateado y cierre de gancho.',
    'Pendientes colgantes en forma de gota, calados con un motivo de filigrana en tono plateado. Una pieza delicada y con mucho detalle, suspendida de un gancho.',
    'Forma de gota calada · Motivo de filigrana · Tono plateado · Cierre de gancho',
    (select id from public.categories where slug = 'pendientes'),
    0, 'draft', false, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/pendientes-filigrana-gota-puestos.jpg', 'Pendiente Filigrana Gota VNG puesto', 0 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Plateado', 'VNG-PEN-FILI', 0)) as v(size, color, sku, pos)
where p.slug = 'pendientes-filigrana-gota';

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
select id, '/products/colgante-pez-detalle.jpg', 'Colgante Pez VNG en tono oro rosa, detalle de la piedra engastada', 0 from p
union all
select id, '/products/colgante-pez-cuello.jpg', 'Colgante Pez VNG puesto, con la plaquita VNG en la cadena', 1 from p
union all
select id, '/products/colgante-pez-diseno.jpg', 'Dibujo del diseño del Colgante Pez VNG', 2 from p;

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
    'Trébol de cuatro hojas en plata de primera ley 925, con circonita brillante en el centro.',
    'A veces buscamos la fortuna fuera, sin saber que el mayor tesoro ya habita en nuestro interior. Una pieza creada con un mensaje muy claro: recordarte que la verdadera suerte ya está dentro de ti, así como tu propia fuerza y luz cada día. Trébol de cuatro hojas en plata de primera ley 925 con acabado en pulido espejo y una circonita brillante engastada en el centro. Diseño exclusivo y propio de VNG Store. Se entrega en su estuche exclusivo de VNG Store.',
    'Plata de Ley 925 (plata de primera ley) · Acabado en pulido espejo · Circonita brillante engastada en el centro · Medidas del colgante: 2,0 cm de alto × 2,0 cm de ancho · Largo de la cadena: 42 cm + 3 cm · Plaquita VNG de 5 × 8 mm · Diseño exclusivo y propio de VNG Store · Se entrega en su estuche exclusivo de VNG Store',
    (select id from public.categories where slug = 'colgantes'),
    0, 'draft', true, false
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/colgante-trebol-puesto.jpg', 'Colgante Trébol VNG puesto, con la plaquita VNG en la cadena', 0 from p
union all
select id, '/products/colgante-trebol-diseno.jpg', 'Dibujo del diseño del Colgante Trébol VNG', 1 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Plata', 'VNG-COL-TREBOL', 0)) as v(size, color, sku, pos)
where p.slug = 'colgante-trebol';

-- Colgante Menina
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'colgante-menina',
    'Colgante Menina',
    'Una menina calada en Plata de Ley 925, con una flor de circonita.',
    'Colgante en Plata de Ley 925 con la silueta calada de una menina, que sostiene una pequeña flor con circonita brillante engastada. Acabado pulido espejo. Incluye la plaquita grabada VNG en la cadena.',
    'Plata de Ley 925 (Sterling Silver) · Acabado pulido espejo · Circonita brillante engastada en la flor · Altura: 2,5 cm · Ancho de base: 1,8 cm · Plaquita VNG de 5 × 8 mm',
    (select id from public.categories where slug = 'colgantes'),
    0, 'draft', true, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/colgante-menina-puesto.jpg', 'Colgante Menina VNG puesto, con la plaquita VNG en la cadena', 0 from p
union all
select id, '/products/colgante-menina-diseno.jpg', 'Dibujo del diseño del Colgante Menina VNG', 1 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Plata', 'VNG-COL-MENINA', 0)) as v(size, color, sku, pos)
where p.slug = 'colgante-menina';

-- Colgante Ángel
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'colgante-angel',
    'Colgante Ángel',
    'El ángel VNG a una sola línea, convertido en joya de Plata de Ley 925.',
    'El símbolo de la marca hecho colgante: el ángel VNG dibujado a una sola línea, calado en Plata de Ley 925. Una pieza de protección para llevar cerca. Incluye la plaquita grabada VNG en la cadena.',
    'Plata de Ley 925 (Sterling Silver) · Alto: 25 mm · Ancho: 16 mm · Grosor: 1,5 mm · Plaquita grabada VNG en la cadena',
    (select id from public.categories where slug = 'colgantes'),
    0, 'draft', true, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, position)
select id, '/products/colgante-angel-estuche.jpg', 'Colgante Ángel VNG en su estuche VNG', 0 from p
union all
select id, '/products/colgante-angel-mano.jpg', 'Colgante Ángel VNG en la mano, con la plaquita VNG', 1 from p
union all
select id, '/products/colgante-angel-puesto-cerca.jpg', 'Colgante Ángel VNG puesto', 2 from p
union all
select id, '/products/colgante-angel-puesto-sonrisa.jpg', 'Colgante Ángel VNG puesto, vista completa', 3 from p
union all
select id, '/products/colgante-angel-diseno.jpg', 'Dibujo a una línea del diseño del Colgante Ángel VNG', 4 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Plata', 'VNG-COL-ANGEL', 0)) as v(size, color, sku, pos)
where p.slug = 'colgante-angel';
