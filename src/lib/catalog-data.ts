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
    slug: "camiseta-angel-bicolor",
    name: "Camiseta Ángel Bicolor",
    category: "camisetas",
    summary: "El ángel VNG a una sola línea, con la silueta en negro y el ala en cobre.",
    description:
      "Camiseta en color crudo con la ilustración del ángel VNG dibujada a una sola línea: la silueta en negro y el ala en tono cobre. Un diseño sencillo y lleno de significado, con el logotipo VNG en la manga y la etiqueta de la marca en el cuello.",
    details: ["Color crudo", "Ilustración frontal a una línea en dos tonos (negro y cobre)", "Logotipo VNG en la manga", "Etiqueta VNG en el cuello"],
    featured: true,
    isNew: true,
    images: [
      { file: "camiseta-angel-bicolor.jpg", alt: "Camiseta Ángel Bicolor VNG puesta, vista frontal" },
      { file: "conjunto-angel-bicolor.jpg", alt: "Camiseta Ángel Bicolor en percha junto a la tote bag a juego" },
    ],
    variants: TEE_SIZES.map((s) => ({ size: s, color: "Crudo", sku: `VNG-CAM-ANGB-${s}` })),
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
      { file: "camiseta-angel-frontal.jpg", alt: "Camiseta Ángel VNG, vista frontal" },
      { file: "camiseta-angel-doblada.jpg", alt: "Camiseta Ángel VNG doblada, detalle de la manga" },
    ],
    variants: TEE_SIZES.map((s) => ({ size: s, color: "Crudo", sku: `VNG-CAM-ANG-${s}` })),
  },
  {
    slug: "tote-angel-bicolor",
    name: "Tote Bag Ángel Bicolor",
    category: "bolsos",
    summary: "Bolsa de tela natural con el ángel VNG en negro y cobre.",
    description:
      "Tote bag de tela en color natural con la ilustración del ángel VNG a una sola línea: silueta en negro y ala en tono cobre. Asas largas para llevarla al hombro. Combina con la Camiseta Ángel Bicolor.",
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
    summary: "Bolsa de tela natural con el ángel VNG en trazo negro.",
    description: "Tote bag de tela en color natural con la ilustración del ángel VNG a una sola línea en trazo negro. Asas largas para llevarla al hombro.",
    details: ["Color natural", "Ilustración a una línea en negro", "Asas largas para llevar al hombro"],
    featured: false,
    isNew: false,
    images: [{ file: "tote-angel.jpg", alt: "Tote bag Ángel VNG" }],
    variants: [{ size: "Única", color: "Natural", sku: "VNG-TOTE-ANG" }],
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
      { file: "pendientes-infinito.jpg", alt: "Pendientes Infinito Corazón de plata de ley 925" },
      { file: "pendientes-infinito-puestos.jpg", alt: "Pendiente Infinito Corazón puesto" },
      { file: "pendientes-infinito-puestos-2.jpg", alt: "Pendiente Infinito Corazón puesto, vista de cerca" },
      { file: "pendientes-infinito-ficha.jpg", alt: "Ficha técnica de los Pendientes Infinito Corazón con medidas" },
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
      { file: "pendientes-mariquita.jpg", alt: "Pendientes Mariquita en su caja" },
      { file: "pendientes-mariquita-detalle.jpg", alt: "Pendientes Mariquita, detalle en la mano y en caja" },
      { file: "pendientes-mariquita-puestos.jpg", alt: "Pendiente Mariquita puesto" },
    ],
    variants: [{ size: "Única", color: "Plateado", sku: "VNG-PEN-MARI" }],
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
      { file: "colgante-pez.jpg", alt: "Colgante Pez VNG en tono oro rosa" },
      { file: "colgante-pez-puesto.jpg", alt: "Colgante Pez VNG puesto, con la plaquita VNG en la cadena" },
    ],
    variants: [{ size: "Única", color: "Oro rosa", sku: "VNG-COL-PEZ" }],
  },
  {
    slug: "colgante-trebol",
    name: "Colgante Trébol",
    category: "colgantes",
    summary: "Trébol de cuatro hojas con corazones calados y circonita brillante.",
    description:
      "Colgante en forma de trébol de cuatro hojas, con cada hoja dibujada como un corazón calado y una circonita brillante engastada en el centro. Incluye la plaquita grabada VNG.",
    details: ["Altura del colgante: 2,0 cm", "Circonita brillante engastada", "Plaquita VNG de 5 × 8 mm"],
    featured: false,
    isNew: false,
    images: [{ file: "colgante-trebol.jpg", alt: "Colgante Trébol VNG con circonita" }],
    variants: [{ size: "Única", color: "Plateado", sku: "VNG-COL-TREBOL" }],
  },
];

/** Fotografías de ambiente para la historia de la marca y el lookbook (cada una enlaza a su producto). */
export const lookbook: { file: string; alt: string; product: string }[] = [
  { file: "lookbook-angel-bicolor.jpg", alt: "Camiseta y tote bag Ángel Bicolor puestas", product: "camiseta-angel-bicolor" },
  { file: "colgante-pez-puesto.jpg", alt: "Colgante Pez puesto", product: "colgante-pez" },
  { file: "pendientes-infinito-puestos.jpg", alt: "Pendientes Infinito Corazón puestos", product: "pendientes-infinito-corazon" },
  { file: "tote-angel-bicolor-puesta.jpg", alt: "Tote bag Ángel Bicolor al hombro", product: "tote-angel-bicolor" },
  { file: "pendientes-lila-puestos.jpg", alt: "Pendientes Cabujón Lila puestos", product: "pendientes-cabujon-lila" },
  { file: "pendientes-mariquita-puestos.jpg", alt: "Pendientes Mariquita puestos", product: "pendientes-mariquita" },
];
