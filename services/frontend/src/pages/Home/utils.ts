export interface CategoryConfig {
  image: string;
  alt: string;
}

export const CATEGORY_UI_CONFIG: Record<string, CategoryConfig> = {
  "bicicletas": {
    image: "/bicycle.webp",
    alt: "Encuentra bicicletas de segunda mano"
  },
  "cine, libros y música": {
    image: "/cinema-books-music.webp",
    alt: "Cine, libros y música en Vento"
  },
  "coches": {
    image: "/coche.webp",
    alt: "Coches de ocasión al mejor precio"
  },
  "coleccionismo": {
    image: "/collecting.webp",
    alt: "Artículos de coleccionismo únicos"
  },
  "construcción y reformas": {
    image: "/construction-renovations.webp",
    alt: "Materiales de construcción y reformas"
  },
  "motos": {
    image: "/moto.webp",
    alt: "Motos de segunda mano revisadas"
  },
  "deporte y ocio": {
    image: "/sports-leisure.webp",
    alt: "Equipamiento para deporte y ocio"
  },
  "electrodomésticos": {
    image: "/appliances.webp",
    alt: "Electrodomésticos eficientes y baratos"
  },
  "empleo": {
    image: "/employment.webp",
    alt: "Ofertas de empleo en tu zona"
  },
  "industria y agricultura": {
    image: "/industry-agriculture.webp",
    alt: "Maquinaria industrial y agrícola"
  },
  "moda y accesorios": {
    image: "/fashion-accessories.webp",
    alt: "Moda y accesorios de tendencia"
  },
  "motor y accesorios": {
    image: "/engine-accessories.webp",
    alt: "Accesorios para motor y recambios"
  },
  "hogar y jardín": {
    image: "/home-garden.webp",
    alt: "Todo para tu hogar y jardín"
  },
  "niños y bebés": {
    image: "/kids-babyes.webp",
    alt: "Productos para niños y bebés"
  },
  "otros": {
    image: "/others.webp",
    alt: "Otras categorías de productos"
  },
  "servicios": {
    image: "/services.webp",
    alt: "Servicios profesionales en Vento"
  },
  "tecnología y electrónica": {
    image: "/electronics.webp",
    alt: "Lo último en tecnología y electrónica"
  },
};

export const DEFAULT_CATEGORY_CONFIG: CategoryConfig = {
  image: "/electronics.webp",
  alt: "Categoría de productos Vento"
};
