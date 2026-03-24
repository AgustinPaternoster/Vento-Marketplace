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
        group flex flex-col w-full 
        bg-white 
        rounded-2xl 
        p-2 
        cursor-pointer 
        transition-all duration-100 ease-in-out
        hover:translate-y-[-1px]
      "
    >
      <div className="
        flex items-center justify-center 
        h-48 w-full 
        mb-4 
        overflow-hidden 
        bg-gray-100       /* <--- El gris solo aquí */
        rounded-xl        /* Redondeado interno para la zona gris */
        transition-colors
      ">
        <img 
          src={imageUrl} 
          alt={altText} 
          className="
            h-32 w-32      /* Tamaño controlado para que respire el fondo */
            object-contain 
            mix-blend-multiply 
            filter 
            group-hover:scale-110 
            transition-transform duration-100
          " 
          loading="lazy"
        />
      </div>

      <div className="flex flex-col items-center justify-between text-center pb-2">
        <h3 className="text-gray-900 font-bold text-sm group-hover:text-[var(--color-primary)] transition-colors">
          {title}
        </h3>
        <span className="text-slate-500 text-sm mt-1 font-medium">
          {new Intl.NumberFormat('es-ES').format(totalAds)} {totalAds === 1 ? 'anuncio' : 'anuncios'}
        </span>
      </div>
    </button>
  );
};