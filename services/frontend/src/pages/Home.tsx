import { CategoryCard } from "../components/CategoryCard";

export const Home = () => {
  const categories = [
    {
      id: 1,
      title: "Estufas",
      altText: "Estufa de pellets moderna",
      totalAds: 3544,
      img: "/estufa.png"
    },
    {
      id: 2,
      title: "Coches",
      altText: "Imagen de un coche",
      totalAds: 12050,
      img: "/coche.png"
    },
    {
      id: 3,
      title: "Motos",
      altText: "Motocicleta estilo chopper azul clásica",
      totalAds: 5200,
      img: "/moto.png"
    },
    {
      id: 4,
      title: "Inmobiliaria",
      altText: "Icono de una casa residencial pequeña",
      totalAds: 1000,
      img: "/houses.png"
    },
    {
      id: 5,
      title: "TV y Audio",
      altText: "Sistema de entretenimiento con TV plana y altavoces",
      totalAds: 2300,
      img: "/electronics.png"
    },
  ];

  return (
    <div className="min-h-screen bg-white w-full">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Categorías destacadas
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <CategoryCard 
              key={cat.id}
              title={cat.title}
              altText={cat.altText}
              totalAds={cat.totalAds}
              imageUrl={cat.img}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
