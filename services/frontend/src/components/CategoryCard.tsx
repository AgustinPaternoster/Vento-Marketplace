interface CategoryCardProps {
  title: string;
  altText: string;
  totalAds: number;
  imageUrl: string;
  onClick?: () => void;
}

export const CategoryCard = ({ title, altText, totalAds, imageUrl, onClick }: CategoryCardProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        group relative flex flex-col 
        w-full 
        bg-gray-100 
        hover:bg-gray-200
        rounded-xl 
        p-6 
        cursor-pointer 
        transition-all duration-200 ease-in-out
        hover:scale-[1.02]
      "
    >
      <div className="flex items-center justify-center h-48 mb-4 overflow-hidden">
        <img 
          src={imageUrl} 
          alt={altText} 
          className="h-full w-full object-contain mix-blend-multiply filter group-hover:brightness-110 transition-all" 
          loading="lazy"
        />
      </div>
      <div className="flex flex-col items-center text-center">
        <h3 className="text-gray-900 font-semibold text-lg">
          {title}
        </h3>
        <span className="text-slate-500 text-sm mt-1">
          {new Intl.NumberFormat('es-ES').format(totalAds)} anuncios
        </span>
      </div>
    </button>
  );
};
