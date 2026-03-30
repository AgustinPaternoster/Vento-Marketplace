import type { SellerInfo } from '../types';

export const SellerHeader = ({ name, location, memberSince }: SellerInfo) => (
  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start gap-6 mb-10">
    {/* Avatar */}
    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 text-teal-600 font-bold text-4xl shadow-inner">
      {name.charAt(0).toUpperCase()}
    </div>

    {/* Seller Info */}
    <div className="flex-1 text-center md:text-left flex flex-col justify-center">
      <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
        {name}
      </h1>

      <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-slate-600 mb-4">
        {/* Rating Stars (Static Placeholder) */}
        <div className="flex items-center gap-1">
          <span className="text-yellow-400 text-lg">★</span>
          <span className="font-semibold text-slate-700">5.0</span>
          <span>(0 valoraciones)</span>
        </div>

        <span className="hidden md:inline text-slate-300">•</span>

        {/* Location */}
        <div className="flex items-center gap-1">
          <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
          <span>{location}</span>
        </div>

        <span className="hidden md:inline text-slate-300">•</span>

        {/* Member Since */}
        <span>{memberSince}</span>
      </div>
    </div>
  </div>
);
