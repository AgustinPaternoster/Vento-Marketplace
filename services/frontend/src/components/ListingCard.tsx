import type { Listing } from '../types/searchTypes';
import { Link } from 'react-router';
interface ListingCardProps {
  listing: Listing;
}

export const ListingCard = ({ listing }: ListingCardProps) => {
  const { id, title, price, description, photos } = listing;
  const apiBaseUrl = (import.meta.env.VITE_API_URL ?? '/api').replace(/\/$/, '');
  
  // Truncate description to 80 characters
  const truncatedDescription = description.length > 80 
    ? `${description.substring(0, 80)}...` 
    : description;
  
  // Get main photo (first photo in the array)
  const mainPhotoPath = photos && photos.length > 0 ? photos[0].path : null;
  const mainPhoto = mainPhotoPath
    ? mainPhotoPath.startsWith('http')
      ? mainPhotoPath
      : `${apiBaseUrl}/media/${mainPhotoPath.replace(/^\/+/, '')}`
    : '/placeholder-image.jpg';
  
  // Format price in euros
  const formattedPrice = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
  }).format(parseFloat(price));

  return (
    <Link
      to={`/product/${id}`}
      className="
        group relative flex flex-col 
        w-full 
        bg-white 
        hover:bg-gray-50
        rounded-xl 
        shadow-sm
        hover:shadow-md
        overflow-hidden
        cursor-pointer 
        transition-all duration-200 ease-in-out
        hover:scale-[1.02]
        "
    >
        <div className="relative h-48 w-full overflow-hidden bg-gray-100">
          <img 
            src={mainPhoto} 
            alt={title} 
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-200" 
            loading="lazy"
          />
        </div>
        
        <div className="flex flex-col p-4">
          <h3 className="text-gray-900 font-semibold text-lg mb-2 line-clamp-2">
            {title}
          </h3>
          
          <p className="text-slate-600 text-sm mb-3 line-clamp-2">
            {truncatedDescription}
          </p>
          
          <div className="mt-auto pt-2 border-t border-gray-100">
            <span className="text-blue-600 font-bold text-xl">
              {formattedPrice}
            </span>
          </div>
        </div>
    </Link>
  );
};
