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
    <form onSubmit={handleSearchSubmit} className="flex w-full max-w-xl items-center gap-2">
      <input
        type="search"
        value={keywords}
        onChange={(event) => setKeywords(event.target.value)}
        placeholder="Buscar productos"
        aria-label="Buscar productos"
        className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
      />
      <button
        type="submit"
        className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        Buscar
      </button>
    </form>
  );
};