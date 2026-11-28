-- =====================================================================
-- VNG Store — datos iniciales (generado desde src/lib/catalog-data.ts)
-- Crea las categorías y los 13 productos en estado BORRADOR, con precio 0 y stock 0.
-- No se venden hasta que en /admin les pongas precio y stock y los marques como "Publicado".
-- Ejecutar DESPUÉS de las migraciones (0001 a 0006), en un proyecto vacío.
-- =====================================================================

insert into public.categories (slug, name, description, position) values
  ('joyas-diseno-propio', 'Joyas Diseño Propio', 'Creaciones exclusivas en plata', 1),
  ('otras-joyas', 'Otras Joyas', 'Piezas en acero y piedras', 2),
  ('accesorios', 'Accesorios', 'Bolsos, carteras y complementos', 3),
  ('moda', 'Moda', 'Camisetas, sudaderas y más', 4)
on conflict (slug) do nothing;

-- Camiseta Ángel
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'camiseta-angel',
    'Camiseta Ángel',
    'El ángel VNG a una sola línea, en tres estampados: negro, negro y cobre, o todo cobre.',
    'Camiseta en color crudo con la ilustración del ángel VNG dibujada a una sola línea. Elige el estampado: el ángel en trazo negro, la silueta en negro con el ala en cobre, o el ángel completo en cobre. Logotipo VNG en la manga y etiqueta VNG Store en el cuello.',
    'Color crudo · Ilustración frontal a una línea · Tres estampados: negro, negro y cobre, o todo cobre · Logotipo VNG en la manga · Etiqueta VNG Store en el cuello',
    (select id from public.categories where slug = 'moda'),
    0, 'draft', true, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, color, position)
select id, '/products/camiseta-angel-trazo-negro-frontal.jpg', 'Camiseta Ángel VNG con el ángel en trazo negro, vista frontal', 'Negro', 0 from p
union all
select id, '/products/camiseta-angel-cobre-percha.jpg', 'Camiseta Ángel VNG con el ángel todo en cobre, en percha', 'Cobre', 1 from p
union all
select id, '/products/camiseta-angel-negro-cobre.jpg', 'Camiseta Ángel VNG con la silueta en negro y el ala en cobre', 'Negro y cobre', 2 from p
union all
select id, '/products/camiseta-angel-trazo-negro-percha.jpg', 'Camiseta Ángel VNG con trazo negro, en percha', 'Negro', 3 from p
union all
select id, '/products/camiseta-angel-trazo-negro-doblada.jpg', 'Camiseta Ángel VNG con trazo negro doblada, detalle de la manga con VNG', 'Negro', 4 from p
union all
select id, '/products/camiseta-angel-cobre-doblada.jpg', 'Camiseta Ángel VNG en cobre doblada, detalle de la manga con VNG', 'Cobre', 5 from p
union all
select id, '/products/camiseta-angel-cobre-estampados.jpg', 'Los estampados todo cobre y negro con cobre de la Camiseta Ángel VNG', null, 6 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('XS', 'Negro', 'VNG-CAM-ANG-XS', 0), ('S', 'Negro', 'VNG-CAM-ANG-S', 1), ('M', 'Negro', 'VNG-CAM-ANG-M', 2), ('L', 'Negro', 'VNG-CAM-ANG-L', 3), ('XL', 'Negro', 'VNG-CAM-ANG-XL', 4), ('XS', 'Negro y cobre', 'VNG-CAM-ANGC-NC-XS', 5), ('S', 'Negro y cobre', 'VNG-CAM-ANGC-NC-S', 6), ('M', 'Negro y cobre', 'VNG-CAM-ANGC-NC-M', 7), ('L', 'Negro y cobre', 'VNG-CAM-ANGC-NC-L', 8), ('XL', 'Negro y cobre', 'VNG-CAM-ANGC-NC-XL', 9), ('XS', 'Cobre', 'VNG-CAM-ANGC-C-XS', 10), ('S', 'Cobre', 'VNG-CAM-ANGC-C-S', 11), ('M', 'Cobre', 'VNG-CAM-ANGC-C-M', 12), ('L', 'Cobre', 'VNG-CAM-ANGC-C-L', 13), ('XL', 'Cobre', 'VNG-CAM-ANGC-C-XL', 14)) as v(size, color, sku, pos)
where p.slug = 'camiseta-angel';

-- Tote Bag Ángel
with p as (
  insert into public.products (slug, name, summary, description, details, category_id, price_cents, status, featured, is_new)
  values (
    'tote-angel',
    'Tote Bag Ángel',
    'Bolsa de tela con el ángel VNG a una sola línea: natural, marrón o bicolor.',
    'Tote bag de tela con la ilustración del ángel VNG dibujada a una sola línea. Elige entre tres versiones: color natural con trazo negro, marrón con trazo cobre, o natural bicolor con la silueta en negro y el ala en cobre. Asas largas para llevarla al hombro.',
    'Tres versiones: natural con trazo negro, marrón con trazo cobre, o bicolor (negro y cobre) · Ilustración a una línea · Asas largas para llevar al hombro · Natural y marrón: VNG impreso en la esquina inferior y etiqueta VNG colgante',
    (select id from public.categories where slug = 'accesorios'),
    0, 'draft', true, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, color, position)
select id, '/products/tote-angel-natural-colgada.jpg', 'Tote bag Ángel VNG en color natural con trazo negro', 'Natural', 0 from p
union all
select id, '/products/tote-angel-marron.jpg', 'Tote bag Ángel VNG en marrón con trazo cobre', 'Marrón', 1 from p
union all
select id, '/products/tote-angel-bicolor.jpg', 'Tote bag Ángel VNG bicolor, silueta en negro y ala en cobre', 'Bicolor', 2 from p
union all
select id, '/products/tote-angel-natural-estudio.jpg', 'Tote bag Ángel VNG en color natural, vista frontal', 'Natural', 3 from p
union all
select id, '/products/tote-angel-natural-etiqueta.jpg', 'Detalle de la tote bag Ángel natural con la etiqueta VNG colgante', 'Natural', 4 from p
union all
select id, '/products/tote-angel-bicolor-puesta.jpg', 'Tote bag Ángel VNG bicolor llevada al hombro', 'Bicolor', 5 from p
union all
select id, '/products/tote-angel-natural-marron.jpg', 'Tote bag Ángel VNG en marrón y en natural', null, 6 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Natural', 'VNG-TOTE-ANG', 0), ('Única', 'Marrón', 'VNG-TOTE-ANG-MAR', 1), ('Única', 'Bicolor', 'VNG-TOTE-ANGB', 2)) as v(size, color, sku, pos)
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
    (select id from public.categories where slug = 'otras-joyas'),
    0, 'draft', true, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, color, position)
select id, '/products/pendientes-infinito-producto.jpg', 'Pendientes Infinito Corazón de plata de ley 925, con el sello 925', null, 0 from p
union all
select id, '/products/pendientes-infinito-puesto.jpg', 'Pendiente Infinito Corazón puesto', null, 1 from p
union all
select id, '/products/pendientes-infinito-puesto-detalle.jpg', 'Pendiente Infinito Corazón puesto, vista de cerca', null, 2 from p;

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
    (select id from public.categories where slug = 'otras-joyas'),
    0, 'draft', true, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, color, position)
select id, '/products/pendientes-lila.jpg', 'Pendientes Cabujón Lila en su caja', null, 0 from p
union all
select id, '/products/pendientes-lila-detalle.jpg', 'Pendientes Cabujón Lila, detalle del cierre de palanca', null, 1 from p
union all
select id, '/products/pendientes-lila-puestos.jpg', 'Pendiente Cabujón Lila puesto', null, 2 from p;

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
    (select id from public.categories where slug = 'otras-joyas'),
    0, 'draft', false, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, color, position)
select id, '/products/pendientes-cabujon-verde.jpg', 'Pendientes Cabujón Verde VNG', null, 0 from p
union all
select id, '/products/pendientes-cabujon-verde-puesto.jpg', 'Pendiente Cabujón Verde VNG puesto', null, 1 from p;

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
    (select id from public.categories where slug = 'otras-joyas'),
    0, 'draft', false, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, color, position)
select id, '/products/pendientes-mariquita-caja.jpg', 'Pendientes Mariquita en su caja', null, 0 from p
union all
select id, '/products/pendientes-mariquita-puesto.jpg', 'Pendiente Mariquita puesto', null, 1 from p;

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
    (select id from public.categories where slug = 'otras-joyas'),
    0, 'draft', false, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, color, position)
select id, '/products/pendientes-espiral-caja.jpg', 'Pendientes Espiral VNG en su cajita', null, 0 from p
union all
select id, '/products/pendientes-espiral-puestos.jpg', 'Pendiente Espiral VNG puesto', null, 1 from p;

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
    (select id from public.categories where slug = 'otras-joyas'),
    0, 'draft', false, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, color, position)
select id, '/products/pendientes-flores-perlas-puestos.jpg', 'Pendiente Flores y Perlas VNG puesto', null, 0 from p;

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
    (select id from public.categories where slug = 'otras-joyas'),
    0, 'draft', false, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, color, position)
select id, '/products/pendientes-filigrana-gota-puestos.jpg', 'Pendiente Filigrana Gota VNG puesto', null, 0 from p;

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
    (select id from public.categories where slug = 'otras-joyas'),
    0, 'draft', true, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, color, position)
select id, '/products/colgante-pez-detalle.jpg', 'Colgante Pez VNG en tono oro rosa, detalle de la piedra engastada', null, 0 from p
union all
select id, '/products/colgante-pez-cuello.jpg', 'Colgante Pez VNG puesto, con la plaquita VNG en la cadena', null, 1 from p
union all
select id, '/products/colgante-pez-diseno.jpg', 'Dibujo del diseño del Colgante Pez VNG', null, 2 from p;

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
    (select id from public.categories where slug = 'joyas-diseno-propio'),
    0, 'draft', true, false
  ) returning id
)
insert into public.product_images (product_id, url, alt, color, position)
select id, '/products/colgante-trebol-puesto.jpg', 'Colgante Trébol VNG puesto, con la plaquita VNG en la cadena', null, 0 from p
union all
select id, '/products/colgante-trebol-diseno.jpg', 'Dibujo del diseño del Colgante Trébol VNG', null, 1 from p;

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
    (select id from public.categories where slug = 'joyas-diseno-propio'),
    0, 'draft', true, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, color, position)
select id, '/products/colgante-menina-puesto.jpg', 'Colgante Menina VNG puesto, con la plaquita VNG en la cadena', null, 0 from p
union all
select id, '/products/colgante-menina-diseno.jpg', 'Dibujo del diseño del Colgante Menina VNG', null, 1 from p;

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
    (select id from public.categories where slug = 'joyas-diseno-propio'),
    0, 'draft', true, true
  ) returning id
)
insert into public.product_images (product_id, url, alt, color, position)
select id, '/products/colgante-angel-estuche.jpg', 'Colgante Ángel VNG en su estuche VNG', null, 0 from p
union all
select id, '/products/colgante-angel-mano.jpg', 'Colgante Ángel VNG en la mano, con la plaquita VNG', null, 1 from p
union all
select id, '/products/colgante-angel-puesto-cerca.jpg', 'Colgante Ángel VNG puesto', null, 2 from p
union all
select id, '/products/colgante-angel-puesto-sonrisa.jpg', 'Colgante Ángel VNG puesto, vista completa', null, 3 from p
union all
select id, '/products/colgante-angel-diseno.jpg', 'Dibujo a una línea del diseño del Colgante Ángel VNG', null, 4 from p;

insert into public.product_variants (product_id, size, color, sku, stock, position)
select p.id, v.size, v.color, v.sku, 0, v.pos
from public.products p
cross join (values ('Única', 'Plata', 'VNG-COL-ANGEL', 0)) as v(size, color, sku, pos)
where p.slug = 'colgante-angel';
