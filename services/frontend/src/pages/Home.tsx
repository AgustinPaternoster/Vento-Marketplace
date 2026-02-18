import { useLoaderData } from "react-router";
import { CategoryCard } from "../components/CategoryCard";
import type { Category } from "../types/categoryTypes";

const imageMap: Record<string, string> = {
  "bicicletas": "/bicycle.webp",
  "cine, libros y música": "/cinema-books-music.webp",
  "coches": "/coche.webp",
  "coleccionismo": "/collecting.webp",
  "construcción y reformas": "/construction-renovations.webp",
  "motos": "/moto.webp",
  "deporte y ocio": "/sports-leisure.webp",
  "electrodomésticos": "/appliances.webp",
  "empleo": "/employment.webp",
  "industria y agricultura": "/industry-agriculture.webp",
  "moda y accesorios": "/fashion-accessories.webp",
  "motor y accesorios": "/engine-accessories.webp",
  "hogar y jardín": "/home-garden.webp",
  "niños y bebés": "/kids-babyes.webp",
  "otros": "/others.webp",
  "servicios": "/services.webp",
  "tecnología y electrónica": "/electronics.webp",
};

const defaultImage = "/electronics.webp";

export const Home = () => {
  const categories = useLoaderData() as Category[];

  return (
    <div className="min-h-screen bg-white w-full">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Categorías destacadas
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <CategoryCard
              key={index}
              title={cat.name}
              altText={cat.name}
              totalAds={cat.count}
              imageUrl={imageMap[cat.name.toLowerCase()] || defaultImage}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
