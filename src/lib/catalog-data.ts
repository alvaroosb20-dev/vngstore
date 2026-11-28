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
  /** color: el de la variante a la que pertenece la foto (sin color = común a todos) */
  images: { file: string; alt: string; color?: string }[];
  variants: { size: string; color: string; sku: string }[];
  /** Producto nuevo aún sin precio: se crea oculto (borrador) y no aparece en la vista previa. */
  draft?: boolean;
}

export const seedCategories: SeedCategory[] = [
  { slug: "joyas-diseno-propio", name: "Joyas Diseño Propio", description: "Creaciones exclusivas en plata", position: 1 },
  { slug: "otras-joyas", name: "Otras Joyas", description: "Piezas acero y piedras", position: 2 },
  { slug: "accesorios", name: "Accesorios", description: "Bolsos, carteras, complementos", position: 3 },
  { slug: "moda", name: "Moda", description: "Camisetas, sudaderas, etc.", position: 4 },
];

/** Categorías anteriores → nuevas (para enlaces antiguos) */
export const LEGACY_CATEGORY: Record<string, string> = {
  camisetas: "moda",
  bolsos: "accesorios",
  pendientes: "otras-joyas",
  colgantes: "joyas-diseno-propio",
};

const TEE_SIZES = ["XS", "S", "M", "L", "XL"];

export const seedProducts: SeedProduct[] = [
  {
    slug: "camiseta-angel",
    name: "Camiseta Ángel",
    category: "moda",
    summary: "El símbolo de la marca, dibujado a una sola línea.",
    description:
      "Elige tu versión del ángel: en trazo negro, con la silueta en negro y el ala en cobre, o completo en cobre.",
    details: ["Color crudo", "Ilustración frontal a una línea", "Logotipo VNG en la manga", "Etiqueta VNG Store en el cuello"],
    featured: true,
    isNew: true,
    images: [
      { file: "camiseta-angel-trazo-negro-frontal.jpg", alt: "Camiseta Ángel VNG con el ángel en trazo negro, vista frontal", color: "Negro" },
      { file: "camiseta-angel-cobre-percha.jpg", alt: "Camiseta Ángel VNG con el ángel todo en cobre, en percha", color: "Cobre" },
      { file: "camiseta-angel-negro-cobre.jpg", alt: "Camiseta Ángel VNG con la silueta en negro y el ala en cobre", color: "Negro y cobre" },
      { file: "camiseta-angel-trazo-negro-percha.jpg", alt: "Camiseta Ángel VNG con trazo negro, en percha", color: "Negro" },
      { file: "camiseta-angel-trazo-negro-doblada.jpg", alt: "Camiseta Ángel VNG con trazo negro doblada, detalle de la manga con VNG", color: "Negro" },
      { file: "camiseta-angel-cobre-doblada.jpg", alt: "Camiseta Ángel VNG en cobre doblada, detalle de la manga con VNG", color: "Cobre" },
      { file: "camiseta-angel-cobre-estampados.jpg", alt: "Los estampados todo cobre y negro con cobre de la Camiseta Ángel VNG" },
    ],
    variants: ["Negro", "Negro y cobre", "Cobre"].flatMap((color, ci) =>
      TEE_SIZES.map((s) => ({ size: s, color, sku: ["VNG-CAM-ANG", "VNG-CAM-ANGC-NC", "VNG-CAM-ANGC-C"][ci] + "-" + s })),
    ),
  },
  {
    slug: "tote-angel",
    name: "Tote Bag Ángel",
    category: "accesorios",
    summary: "El ángel VNG a una sola línea, en una bolsa para el día a día.",
    description:
      "Elige tu versión: natural con trazo negro, marrón con trazo cobre, o natural bicolor con la silueta en negro y el ala en cobre.",
    details: ["Tote bag de tela", "Ilustración a una línea", "Asas largas para llevar al hombro", "Natural y marrón: VNG impreso en la esquina inferior y etiqueta VNG colgante"],
    featured: true,
    isNew: true,
    images: [
      { file: "tote-angel-natural-colgada.jpg", alt: "Tote bag Ángel VNG en color natural con trazo negro", color: "Natural" },
      { file: "tote-angel-marron.jpg", alt: "Tote bag Ángel VNG en marrón con trazo cobre", color: "Marrón" },
      { file: "tote-angel-bicolor.jpg", alt: "Tote bag Ángel VNG bicolor, silueta en negro y ala en cobre", color: "Bicolor" },
      { file: "tote-angel-natural-estudio.jpg", alt: "Tote bag Ángel VNG en color natural, vista frontal", color: "Natural" },
      { file: "tote-angel-natural-etiqueta.jpg", alt: "Detalle de la tote bag Ángel natural con la etiqueta VNG colgante", color: "Natural" },
      { file: "tote-angel-bicolor-puesta.jpg", alt: "Tote bag Ángel VNG bicolor llevada al hombro", color: "Bicolor" },
      { file: "tote-angel-natural-marron.jpg", alt: "Tote bag Ángel VNG en marrón y en natural" },
    ],
    variants: [
      { size: "Única", color: "Natural", sku: "VNG-TOTE-ANG" },
      { size: "Única", color: "Marrón", sku: "VNG-TOTE-ANG-MAR" },
      { size: "Única", color: "Bicolor", sku: "VNG-TOTE-ANGB" },
    ],
  },
  {
    slug: "pendientes-infinito-corazon",
    name: "Pendientes Infinito Corazón",
    category: "otras-joyas",
    summary: "Un corazón dentro del símbolo del infinito.",
    description:
      "Un símbolo de los vínculos que permanecen, en un tamaño discreto para llevar a diario.",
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
    category: "otras-joyas",
    summary: "Cabujón lila de brillo nacarado.",
    description:
      "Un toque de color suave para el día a día. Su cierre de palanca se abre y se cierra con un clic, así que son cómodos de poner y quitar.",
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
    category: "otras-joyas",
    summary: "Cabujón verde facetado, con vetas.",
    description:
      "Color y brillo enmarcados en tono dorado envejecido. Su cierre de palanca se abre y se cierra con un clic, así que son cómodos de poner y quitar.",
    details: ["Cabujón redondo facetado en tono verde con vetas", "Bisel en tono dorado envejecido", "Cierre de palanca"],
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
    category: "otras-joyas",
    summary: "Una pequeña mariquita en relieve.",
    description:
      "Un guiño a la buena suerte para llevar todos los días.",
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
    category: "otras-joyas",
    summary: "Una espiral de formas suaves.",
    description:
      "Una forma orgánica y sencilla para llevar a diario.",
    details: ["Forma de espiral de contorno redondeado", "Acabado plateado mate", "Cierre de gancho"],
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
    category: "otras-joyas",
    summary: "Flores violetas y cuentas tipo perla.",
    description:
      "Un pendiente lleno de color y con aire romántico.",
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
    category: "otras-joyas",
    summary: "Una gota calada con filigrana.",
    description:
      "Una pieza delicada y con mucho detalle.",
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
    category: "otras-joyas",
    summary: "La silueta de un pez, trazada en una sola línea curva.",
    description:
      "Un trazo que se cruza en la cola para dibujar el pez y que guarda en su interior una piedra brillante.",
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
    category: "joyas-diseno-propio",
    summary: "La suerte que ya llevas dentro.",
    description:
      "A veces buscamos la fortuna fuera, sin saber que el mayor tesoro ya habita en nuestro interior. Una pieza creada con un mensaje muy claro: recordarte que la verdadera suerte ya está dentro de ti, así como tu propia fuerza y luz cada día.",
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
    category: "joyas-diseno-propio",
    summary: "Una menina calada que sostiene una flor brillante.",
    description:
      "La silueta de una menina reducida a sus líneas esenciales, calada en plata y con una pequeña flor entre las manos.",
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
    category: "joyas-diseno-propio",
    summary: "El símbolo de la marca, convertido en joya.",
    description:
      "El ángel VNG dibujado a una sola línea y calado en plata. Una pieza de protección para llevar cerca.",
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
  { file: "tote-angel-bicolor-puesta.jpg", alt: "Tote bag Ángel Bicolor al hombro", product: "tote-angel" },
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
