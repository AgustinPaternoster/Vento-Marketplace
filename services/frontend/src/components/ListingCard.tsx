import type { Listing } from '../types/searchTypes';
import { useState, useRef } from 'react';

interface ListingCardProps {
  listing: Listing;
}

function CityConversion({ listing }: ListingCardProps): string {
  const { latitude, longitude } = listing; 
  
  return (latitude + " " + longitude);
}

export const ListingCard = ({ listing }: ListingCardProps) => {
  
  const { title, price, description, photos } = listing;
  const apiBaseUrl = (import.meta.env.VITE_API_URL ?? '/api').replace(/\/$/, '');
  console.log(CityConversion( {listing} ));
  const truncatedDescription = description.length > 80 
  ? `${description.substring(0, 80)}...` : description;

  let images = photos && photos.length > 0 ? photos?.map(photo => `${apiBaseUrl}/media/${photo.path}`) : null;;//[mainPhoto, secondPhoto]; ////////{Photos goes here}/////////
  
  if (images === null)
    images = ["placeholder.webp"];
  const [activeThumb, setActiveThumb] = useState(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = () => {
    if (scrollRef.current) {
      const width = scrollRef.current.offsetWidth;
      const index = Math.round(scrollRef.current.scrollLeft / width);
      setActiveThumb(index);
    }
  };

  const scrollToIndex = (direction: 'next' | 'prev') => {
    if (scrollRef.current) {
      const width = scrollRef.current.offsetWidth;
      const scrollAmount = direction === 'next' ? width : -width;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="group w-full bg-white rounded-lg overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
      
    <div className="relative aspect-square">
      
      <div 
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide h-full"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {images.map((img, index) => (
          <div key={index} className="min-w-full h-full snap-center">
            <img src={img} alt={title} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      <div className="hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {activeThumb > 0 && (
          <button 
            onClick={() => scrollToIndex('prev')}
            className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:bg-white text-gray-800 z-20"
          >
            <svg className="w-2 h-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        {activeThumb < images.length - 1 && (
          <button 
            onClick={() => scrollToIndex('next')}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:bg-white text-gray-800 z-20"
          >
            <svg className="w-2 h-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>

      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 px-1.5 py-1 bg-black/10 backdrop-blur-sm rounded-full z-10">
        {images.map((_, i) => (
          <div 
            key={i} 
            className={`h-1 w-1 rounded-full transition-all ${
              activeThumb === i ? "bg-white w-2.5" : "bg-white/40"
            }`}
          />
        ))}
      </div>

      <button className="absolute top-1.5 right-1.5 p-1.5 bg-white/70 backdrop-blur-md rounded-full shadow-sm hover:scale-110 transition-transform z-10">
        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
        </svg>
      </button>
    </div>

    <div className="p-2">
      <div className="text-base font-bold text-gray-900 leading-tight">{price} €</div>
      <h3 className="text-[13px] font-normal text-gray-700 truncate mt-0.5">{truncatedDescription}</h3>
      <div className="flex items-center justify-between mt-3">
        <div className="flex items-center space-x-1">
          <span className="text-[11px] font-bold text-god-600">★ 4.8</span>
        </div>
        <span className="text-[10px] text-gray-400">Barcelona</span>
      </div>
    </div>
  </div>
  );
};
