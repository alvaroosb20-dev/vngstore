/**
 * Catálogo inicial de VNG Store: fuente única para el modo vista previa (src/lib/demo.ts)
 * y origen de supabase/seed.sql (si cambias algo aquí, actualiza también el seed).
 *
 * Solo contiene datos que aparecen en el material de la marca (fotos y fichas técnicas).
 * Precio y stock NO se incluyen: se fijan en el panel /admin.
 */

export interface SeedCategory {
  slug: string;
  name: string;
  description: string;
  position: number;
}

export interface SeedProduct {
  slug: string;
  name: string;
  category: string;
  /** Descripción breve (bajo el título) */
  summary: string;
  /** Descripción completa */
  description: string;
  /** Características principales, separadas en la ficha como lista */
  details: string[];
  featured: boolean;
  isNew: boolean;
  /** Primera = foto principal */
  images: { file: string; alt: string }[];
  variants: { size: string; color: string; sku: string }[];
  /** Producto nuevo aún sin precio: se crea oculto (borrador) y no aparece en la vista previa. */
  draft?: boolean;
}

export const seedCategories: SeedCategory[] = [
  { slug: "camisetas", name: "Camisetas", description: "El ángel VNG a una sola línea.", position: 1 },
  { slug: "bolsos", name: "Bolsos", description: "Tote bags para el día a día.", position: 2 },
  { slug: "pendientes", name: "Pendientes", description: "Pequeños símbolos para llevar cerca.", position: 3 },
  { slug: "colgantes", name: "Colgantes", description: "Piezas que acompañan, con la plaquita VNG.", position: 4 },
];

const TEE_SIZES = ["XS", "S", "M", "L", "XL"];

export const seedProducts: SeedProduct[] = [
  {
    slug: "camiseta-angel-cobre",
    name: "Camiseta Ángel Cobre",
    category: "camisetas",
    summary: "El ángel VNG a una sola línea en tono cobre: con la silueta en negro o todo en cobre.",
    description:
      "Camiseta en color crudo con la ilustración del ángel VNG dibujada a una sola línea en tono cobre. Elige entre dos estampados: la silueta en negro con el ala en cobre, o el ángel completo en cobre. Logotipo VNG en la manga y etiqueta de la marca en el cuello.",
    details: [
      "Color crudo",
      "Ilustración frontal a una línea",
      "Dos estampados: negro y cobre, o todo cobre",
      "Logotipo VNG en la manga",
      "Etiqueta VNG Store en el cuello",
    ],
    featured: true,
    isNew: true,
    images: [
      { file: "camiseta-angel-cobre-percha.jpg", alt: "Camiseta Ángel Cobre con el ángel todo en cobre, en percha" },
      { file: "camiseta-angel-cobre-estampados.jpg", alt: "Los dos estampados de la Camiseta Ángel Cobre: todo cobre y negro con cobre" },
      { file: "camiseta-angel-cobre-doblada.jpg", alt: "Camiseta Ángel Cobre doblada, detalle de la manga con VNG" },
    ],
    variants: [
      ...TEE_SIZES.map((s) => ({ size: s, color: "Negro y cobre", sku: `VNG-CAM-ANGC-NC-${s}` })),
      ...TEE_SIZES.map((s) => ({ size: s, color: "Cobre", sku: `VNG-CAM-ANGC-C-${s}` })),
    ],
  },
  {
    slug: "camiseta-angel",
    name: "Camiseta Ángel",
    category: "camisetas",
    summary: "El ángel VNG a una sola línea, en trazo negro.",
    description:
      "Camiseta en color crudo con la ilustración del ángel VNG dibujada a una sola línea en trazo negro. Logotipo VNG en la manga y etiqueta VNG Store en el cuello.",
    details: ["Color crudo", "Ilustración frontal a una línea en negro", "Logotipo VNG en la manga", "Etiqueta VNG Store en el cuello"],
    featured: false,
    isNew: false,
    images: [
      { file: "camiseta-angel-trazo-negro-frontal.jpg", alt: "Camiseta Ángel VNG con trazo negro, vista frontal" },
      { file: "camiseta-angel-trazo-negro-percha.jpg", alt: "Camiseta Ángel VNG con trazo negro, en percha" },
      { file: "camiseta-angel-trazo-negro-doblada.jpg", alt: "Camiseta Ángel VNG doblada, detalle de la manga con VNG" },
    ],
    variants: TEE_SIZES.map((s) => ({ size: s, color: "Crudo", sku: `VNG-CAM-ANG-${s}` })),
  },
  {
    slug: "tote-angel-bicolor",
    name: "Tote Bag Ángel Bicolor",
    category: "bolsos",
    summary: "Bolsa de tela natural con el ángel VNG en negro y cobre.",
    description:
      "Tote bag de tela en color natural con la ilustración del ángel VNG a una sola línea: silueta en negro y ala en tono cobre. Asas largas para llevarla al hombro. Combina con la Camiseta Ángel Cobre.",
    details: ["Color natural", "Ilustración a una línea en dos tonos (negro y cobre)", "Asas largas para llevar al hombro"],
    featured: true,
    isNew: true,
    images: [
      { file: "tote-angel-bicolor.jpg", alt: "Tote bag Ángel Bicolor VNG" },
      { file: "tote-angel-bicolor-puesta.jpg", alt: "Tote bag Ángel Bicolor VNG llevada al hombro" },
    ],
    variants: [{ size: "Única", color: "Natural", sku: "VNG-TOTE-ANGB" }],
  },
  {
    slug: "tote-angel",
    name: "Tote Bag Ángel",
    category: "bolsos",
    summary: "Bolsa de tela con el ángel VNG a una línea, en natural o en marrón.",
    description:
      "Tote bag de tela con la ilustración del ángel VNG a una sola línea y el nombre VNG en la esquina inferior. Disponible en color natural con trazo negro o en marrón con trazo cobre. Asas largas para llevarla al hombro y etiqueta VNG colgante.",
    details: [
      "Dos colores: natural con trazo negro o marrón con trazo cobre",
      "Ilustración a una línea",
      "VNG impreso en la esquina inferior",
      "Etiqueta VNG colgante",
      "Asas largas para llevar al hombro",
    ],
    featured: true,
    isNew: false,
    images: [
      { file: "tote-angel-natural-colgada.jpg", alt: "Tote bag Ángel VNG en color natural, colgada" },
      { file: "tote-angel-natural-marron.jpg", alt: "Tote bag Ángel en marrón con trazo cobre y en natural con trazo negro" },
      { file: "tote-angel-natural-estudio.jpg", alt: "Tote bag Ángel VNG en color natural, vista frontal" },
      { file: "tote-angel-natural-etiqueta.jpg", alt: "Detalle de la tote bag Ángel con la etiqueta VNG colgante" },
    ],
    variants: [
      { size: "Única", color: "Natural", sku: "VNG-TOTE-ANG" },
      { size: "Única", color: "Marrón", sku: "VNG-TOTE-ANG-MAR" },
    ],
  },
  {
    slug: "pendientes-infinito-corazon",
    name: "Pendientes Infinito Corazón",
    category: "pendientes",
    summary: "Plata de Ley 925 con un corazón pulido dentro del símbolo del infinito.",
    description:
      "Pendientes de botón en Plata de Ley 925 con forma de infinito y un pequeño corazón pulido en su interior. Un símbolo de los vínculos que permanecen, en un tamaño discreto para llevar a diario. Incluyen cierre de mariposa y llevan el sello de pureza 925 visible.",
    details: [
      "Plata de Ley 925 (Sterling Silver)",
      "Sello de pureza 925 visible",
      "Corazón pulido de una pieza",
      "Alto total: 1,5 cm",
      "Ancho total: 0,9 cm",
      "Grosor del hilo: aprox. 0,9 mm",
      "Cierre de mariposa incluido",
    ],
    featured: true,
    isNew: true,
    images: [
      { file: "pendientes-infinito-producto.jpg", alt: "Pendientes Infinito Corazón de plata de ley 925, con el sello 925" },
      { file: "pendientes-infinito-puesto.jpg", alt: "Pendiente Infinito Corazón puesto" },
      { file: "pendientes-infinito-puesto-detalle.jpg", alt: "Pendiente Infinito Corazón puesto, vista de cerca" },
    ],
    variants: [{ size: "Única", color: "Plata", sku: "VNG-PEN-INFC" }],
  },
  {
    slug: "pendientes-cabujon-lila",
    name: "Pendientes Cabujón Lila",
    category: "pendientes",
    summary: "Cabujón redondo en tono lila con brillo nacarado y cierre de palanca.",
    description:
      "Pendientes con un cabujón redondo en tono lila de brillo nacarado, enmarcado en un bisel plateado. Cierre de palanca que se abre y se cierra con un clic, cómodo de poner y quitar.",
    details: ["Cabujón redondo en tono lila nacarado", "Bisel en tono plateado", "Cierre de palanca"],
    featured: true,
    isNew: true,
    images: [
      { file: "pendientes-lila.jpg", alt: "Pendientes Cabujón Lila en su caja" },
      { file: "pendientes-lila-detalle.jpg", alt: "Pendientes Cabujón Lila, detalle del cierre de palanca" },
      { file: "pendientes-lila-puestos.jpg", alt: "Pendiente Cabujón Lila puesto" },
    ],
    variants: [{ size: "Única", color: "Lila", sku: "VNG-PEN-LILA" }],
  },
  {
    slug: "pendientes-cabujon-verde",
    name: "Pendientes Cabujón Verde",
    category: "pendientes",
    summary: "Cabujón redondo facetado en tono verde, con bisel en tono dorado envejecido y cierre de palanca.",
    description:
      "Pendientes con un cabujón redondo facetado en tono verde con vetas, enmarcado en un bisel en tono dorado envejecido. Cierre de palanca que se abre y se cierra con un clic, cómodo de poner y quitar.",
    details: ["Cabujón redondo facetado en tono verde", "Bisel en tono dorado envejecido", "Cierre de palanca"],
    featured: false,
    isNew: true,
    draft: true,
    images: [
      { file: "pendientes-cabujon-verde.jpg", alt: "Pendientes Cabujón Verde VNG" },
      { file: "pendientes-cabujon-verde-puesto.jpg", alt: "Pendiente Cabujón Verde VNG puesto" },
    ],
    variants: [{ size: "Única", color: "Verde", sku: "VNG-PEN-VERDE" }],
  },
  {
    slug: "pendientes-mariquita",
    name: "Pendientes Mariquita",
    category: "pendientes",
    summary: "Mariquita en relieve que cuelga de un gancho, en tono plateado.",
    description:
      "Pendientes colgantes con una pequeña mariquita en relieve en tono plateado, suspendida de un gancho. Un guiño a la buena suerte para llevar todos los días.",
    details: ["Charm de mariquita en relieve", "Acabado en tono plateado", "Cierre de gancho"],
    featured: false,
    isNew: true,
    images: [
      { file: "pendientes-mariquita-caja.jpg", alt: "Pendientes Mariquita en su caja" },
      { file: "pendientes-mariquita-puesto.jpg", alt: "Pendiente Mariquita puesto" },
    ],
    variants: [{ size: "Única", color: "Plateado", sku: "VNG-PEN-MARI" }],
  },
  {
    slug: "pendientes-espiral",
    name: "Pendientes Espiral",
    category: "pendientes",
    summary: "Espiral de contorno redondeado en acabado plateado mate, con cierre de gancho.",
    description:
      "Pendientes colgantes con forma de espiral de contorno redondeado y acabado plateado mate, suspendidos de un gancho. Una forma orgánica y sencilla para llevar a diario.",
    details: ["Forma de espiral", "Acabado plateado mate", "Cierre de gancho"],
    featured: false,
    isNew: true,
    draft: true,
    images: [
      { file: "pendientes-espiral-caja.jpg", alt: "Pendientes Espiral VNG en su cajita" },
      { file: "pendientes-espiral-puestos.jpg", alt: "Pendiente Espiral VNG puesto" },
    ],
    variants: [{ size: "Única", color: "Plateado", sku: "VNG-PEN-ESPI" }],
  },
  {
    slug: "pendientes-flores-perlas",
    name: "Pendientes Flores y Perlas",
    category: "pendientes",
    summary: "Plaquita cuadrada color marfil con flores violetas y dos cuentas blancas tipo perla.",
    description:
      "Pendientes colgantes con una plaquita cuadrada en color marfil decorada con flores en tono violeta y hojas verdes. Sobre la plaquita, dos cuentas blancas tipo perla, y cierre de gancho.",
    details: ["Plaquita cuadrada en color marfil", "Flores en tono violeta con hojas verdes", "Dos cuentas blancas tipo perla", "Cierre de gancho"],
    featured: false,
    isNew: true,
    draft: true,
    images: [{ file: "pendientes-flores-perlas-puestos.jpg", alt: "Pendiente Flores y Perlas VNG puesto" }],
    variants: [{ size: "Única", color: "Marfil y violeta", sku: "VNG-PEN-FLOR" }],
  },
  {
    slug: "pendientes-filigrana-gota",
    name: "Pendientes Filigrana Gota",
    category: "pendientes",
    summary: "Gota calada con motivo de filigrana en tono plateado y cierre de gancho.",
    description:
      "Pendientes colgantes en forma de gota, calados con un motivo de filigrana en tono plateado. Una pieza delicada y con mucho detalle, suspendida de un gancho.",
    details: ["Forma de gota calada", "Motivo de filigrana", "Tono plateado", "Cierre de gancho"],
    featured: false,
    isNew: true,
    draft: true,
    images: [{ file: "pendientes-filigrana-gota-puestos.jpg", alt: "Pendiente Filigrana Gota VNG puesto" }],
    variants: [{ size: "Única", color: "Plateado", sku: "VNG-PEN-FILI" }],
  },
  {
    slug: "colgante-pez",
    name: "Colgante Pez",
    category: "colgantes",
    summary: "Silueta de pez a un solo trazo, en tono oro rosa, con piedra brillante.",
    description:
      "Colgante con la silueta de un pez dibujada en un trazo curvo que se cruza en la cola, en tono oro rosa. En su interior lleva una piedra brillante engastada con cuatro garras. La cadena incluye la plaquita grabada VNG.",
    details: ["Acabado en tono oro rosa", "Piedra brillante engastada con cuatro garras", "Cadena con plaquita grabada VNG"],
    featured: true,
    isNew: true,
    images: [
      { file: "colgante-pez-detalle.jpg", alt: "Colgante Pez VNG en tono oro rosa, detalle de la piedra engastada" },
      { file: "colgante-pez-cuello.jpg", alt: "Colgante Pez VNG puesto, con la plaquita VNG en la cadena" },
      { file: "colgante-pez-diseno.jpg", alt: "Dibujo del diseño del Colgante Pez VNG" },
    ],
    variants: [{ size: "Única", color: "Oro rosa", sku: "VNG-COL-PEZ" }],
  },
  {
    slug: "colgante-trebol",
    name: "Colgante Trébol",
    category: "colgantes",
    summary: "Trébol de cuatro hojas en plata de primera ley 925, con circonita brillante en el centro.",
    description:
      "A veces buscamos la fortuna fuera, sin saber que el mayor tesoro ya habita en nuestro interior. Una pieza creada con un mensaje muy claro: recordarte que la verdadera suerte ya está dentro de ti, así como tu propia fuerza y luz cada día. Trébol de cuatro hojas en plata de primera ley 925 con acabado en pulido espejo y una circonita brillante engastada en el centro. Diseño exclusivo y propio de VNG Store. Se entrega en su estuche exclusivo de VNG Store.",
    details: [
      "Plata de Ley 925 (plata de primera ley)",
      "Acabado en pulido espejo",
      "Circonita brillante engastada en el centro",
      "Medidas del colgante: 2,0 cm de alto × 2,0 cm de ancho",
      "Largo de la cadena: 42 cm + 3 cm",
      "Plaquita VNG de 5 × 8 mm",
      "Diseño exclusivo y propio de VNG Store",
      "Se entrega en su estuche exclusivo de VNG Store",
    ],
    featured: true,
    isNew: false,
    images: [
      { file: "colgante-trebol-puesto.jpg", alt: "Colgante Trébol VNG puesto, con la plaquita VNG en la cadena" },
      { file: "colgante-trebol-diseno.jpg", alt: "Dibujo del diseño del Colgante Trébol VNG" },
    ],
    variants: [{ size: "Única", color: "Plata", sku: "VNG-COL-TREBOL" }],
  },
  {
    slug: "colgante-menina",
    name: "Colgante Menina",
    category: "colgantes",
    summary: "Una menina calada en Plata de Ley 925, con una flor de circonita.",
    description:
      "Colgante en Plata de Ley 925 con la silueta calada de una menina, que sostiene una pequeña flor con circonita brillante engastada. Acabado pulido espejo. Incluye la plaquita grabada VNG en la cadena.",
    details: [
      "Plata de Ley 925 (Sterling Silver)",
      "Acabado pulido espejo",
      "Circonita brillante engastada en la flor",
      "Altura: 2,5 cm",
      "Ancho de base: 1,8 cm",
      "Plaquita VNG de 5 × 8 mm",
    ],
    featured: true,
    isNew: true,
    images: [
      { file: "colgante-menina-puesto.jpg", alt: "Colgante Menina VNG puesto, con la plaquita VNG en la cadena" },
      { file: "colgante-menina-diseno.jpg", alt: "Dibujo del diseño del Colgante Menina VNG" },
    ],
    variants: [{ size: "Única", color: "Plata", sku: "VNG-COL-MENINA" }],
  },
  {
    slug: "colgante-angel",
    name: "Colgante Ángel",
    category: "colgantes",
    summary: "El ángel VNG a una sola línea, convertido en joya de Plata de Ley 925.",
    description:
      "El símbolo de la marca hecho colgante: el ángel VNG dibujado a una sola línea, calado en Plata de Ley 925. Una pieza de protección para llevar cerca. Incluye la plaquita grabada VNG en la cadena.",
    details: [
      "Plata de Ley 925 (Sterling Silver)",
      "Alto: 25 mm",
      "Ancho: 16 mm",
      "Grosor: 1,5 mm",
      "Plaquita grabada VNG en la cadena",
    ],
    featured: true,
    isNew: true,
    images: [
      { file: "colgante-angel-estuche.jpg", alt: "Colgante Ángel VNG en su estuche VNG" },
      { file: "colgante-angel-mano.jpg", alt: "Colgante Ángel VNG en la mano, con la plaquita VNG" },
      { file: "colgante-angel-puesto-cerca.jpg", alt: "Colgante Ángel VNG puesto" },
      { file: "colgante-angel-puesto-sonrisa.jpg", alt: "Colgante Ángel VNG puesto, vista completa" },
      { file: "colgante-angel-diseno.jpg", alt: "Dibujo a una línea del diseño del Colgante Ángel VNG" },
    ],
    variants: [{ size: "Única", color: "Plata", sku: "VNG-COL-ANGEL" }],
  },
];

/** Fotografías de ambiente para la historia de la marca y el lookbook (cada una enlaza a su producto). */
export const lookbook: { file: string; alt: string; product: string }[] = [
  { file: "colgante-angel-puesto-cerca.jpg", alt: "Colgante Ángel puesto", product: "colgante-angel" },
  { file: "tote-angel-bicolor-puesta.jpg", alt: "Tote bag Ángel Bicolor al hombro", product: "tote-angel-bicolor" },
  { file: "pendientes-infinito-puesto.jpg", alt: "Pendientes Infinito Corazón puestos", product: "pendientes-infinito-corazon" },
  { file: "colgante-trebol-puesto.jpg", alt: "Colgante Trébol puesto", product: "colgante-trebol" },
  { file: "pendientes-mariquita-puesto.jpg", alt: "Pendientes Mariquita puestos", product: "pendientes-mariquita" },
  { file: "colgante-pez-cuello.jpg", alt: "Colgante Pez puesto", product: "colgante-pez" },
  { file: "tote-angel-natural-etiqueta.jpg", alt: "Tote bag Ángel con su etiqueta VNG", product: "tote-angel" },
  { file: "colgante-menina-puesto.jpg", alt: "Colgante Menina puesto", product: "colgante-menina" },
  { file: "pendientes-lila-puestos.jpg", alt: "Pendientes Cabujón Lila puestos", product: "pendientes-cabujon-lila" },
];

/** Cuidados de la plata (de la tarjeta que acompaña a las joyas VNG) */
export const silverCare = [
  "Evita el contacto con productos químicos (perfumes, cremas).",
  "Quítate las joyas para dormir, hacer deporte o bañarte.",
  "Límpialas suavemente con un paño específico para plata.",
  "Guárdalas individualmente en un lugar seco y sin luz.",
];

/** Valores de la marca (tarjeta Plata de Ley 925) */
export const brandValues = ["Diseños propios", "Esencia / Identidad", "Ligereza / Elegancia", "Regalo con significado"];
