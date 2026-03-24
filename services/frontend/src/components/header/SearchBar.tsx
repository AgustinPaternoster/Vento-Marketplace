import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';

export const SearchBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [keywords, setKeywords] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setKeywords(params.get('keywords') || '');
  }, [location.search]);

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const params = new URLSearchParams();
    const trimmedKeywords = keywords.trim();

    if (trimmedKeywords) {
      params.set('keywords', trimmedKeywords);
    }
    params.set('page', '0');

    navigate(`/search?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearchSubmit} className="flex ml-4 mr-1 lg:mx-4 w-full items-center gap-2">
      <input
        type="search"
        value={keywords}
        onChange={(event) => setKeywords(event.target.value)}
        placeholder="Buscar productos"
        aria-label="Buscar productos"
        className="min-w-24 w-full h-8 hover:border-slate-600 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm outline-none transition focus:border-slate-600 focus:ring-2 focus:ring-slate-200"
      />
    </form>
  );
};