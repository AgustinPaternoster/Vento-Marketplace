import { useLoaderData, useNavigate } from "react-router";
import { HeroSlider } from "../../components/HeroSlider/HeroSlider";
import { CategoryCard } from "../../components/CategoryCard";
import type { CategoryUI } from "../../types/categoryTypes";

export const Home = () => {
  const categories = useLoaderData() as CategoryUI[];
  const navigate = useNavigate();

  const handleCategoryClick = (categoryId: number) => {
    if (categoryId === undefined)
      return ;
    const searchParams = new URLSearchParams({
      categoryId: categoryId.toString(),
      page: "0",
    });

    navigate(`/search?${searchParams.toString()}`);
  };

  return (
    <>
      <HeroSlider />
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
                altText={cat.altText}
                totalAds={cat.count}
                imageUrl={cat.url}
                onClick={() => handleCategoryClick(cat.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
