export const SearchBar = () => {
  return (
    <input
      type="search"
      placeholder="Search products"
      aria-label="Search products"
      className="w-full max-w-xl rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
    />
  );
};