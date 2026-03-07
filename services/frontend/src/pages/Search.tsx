import { useLoaderData, useNavigate } from 'react-router';
import { ListingCard } from '../components/ListingCard';
import { CategorySelector } from '../components/CategorySelector';
import type { SearchLoaderData } from '../types/searchTypes';
import { useState, useEffect, useRef, useCallback } from 'react';
import httpClient from '../utils/httpClient';
import type { Listing } from '../types/searchTypes';

export const Search = () => {
  const initialData = useLoaderData() as SearchLoaderData;
  const navigate = useNavigate();

  const [allListings, setAllListings] = useState<Listing[]>(initialData.listings);
  const [currentPage, setCurrentPage] = useState(initialData.currentPage);
  const [totalItems, setTotalItems] = useState(initialData.totalItems);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialData.listings.length < initialData.totalItems);
  const observerTarget = useRef<HTMLDivElement>(null);
  const currentPageRef = useRef(initialData.currentPage);
  const isFetchingRef = useRef(false);

  const [localFilters, setLocalFilters] = useState({
    categoryId: initialData.filters.categoryId || '',
    minPrice: initialData.filters.minPrice || '',
    maxPrice: initialData.filters.maxPrice || '',
    timeFilter: initialData.filters.timeFilter || '',
    orderBy: initialData.filters.orderBy || 'newest',
  });
  const [priceError, setPriceError] = useState('');

  const validatePriceFilters = (filters: { minPrice: string; maxPrice: string }) => {
    if (!filters.maxPrice) {
      return '';
    }

    const maxPrice = Number(filters.maxPrice);
    if (Number.isNaN(maxPrice) || maxPrice <= 0) {
      return 'El precio maximo debe ser un numero positivo.';
    }

    if (filters.minPrice) {
      const minPrice = Number(filters.minPrice);
      if (!Number.isNaN(minPrice) && maxPrice <= minPrice) {
        return 'El precio maximo debe ser mayor al precio minimo.';
      }
    }

    return '';
  };

  useEffect(() => {
    setAllListings(initialData.listings);
    setCurrentPage(initialData.currentPage);
    setTotalItems(initialData.totalItems);
    setHasMore(initialData.listings.length < initialData.totalItems);
    currentPageRef.current = initialData.currentPage;
    isFetchingRef.current = false;
    setLocalFilters({
      categoryId: initialData.filters.categoryId || '',
      minPrice: initialData.filters.minPrice || '',
      maxPrice: initialData.filters.maxPrice || '',
      timeFilter: initialData.filters.timeFilter || '',
      orderBy: initialData.filters.orderBy || 'newest',
    });
    setPriceError(validatePriceFilters({
      minPrice: initialData.filters.minPrice || '',
      maxPrice: initialData.filters.maxPrice || '',
    }));
  }, [initialData]);

  useEffect(() => {
    currentPageRef.current = currentPage;
  }, [currentPage]);

  const loadMoreListings = useCallback(async () => {
    if (isFetchingRef.current || !hasMore) return;

    isFetchingRef.current = true;
    setIsLoading(true);
    try {
      const nextPage = currentPageRef.current + 1;
      const queryString = new URLSearchParams();
      
      if (localFilters.categoryId) queryString.append('categoryId', localFilters.categoryId);
      if (localFilters.minPrice) queryString.append('minPrice', localFilters.minPrice);
      if (localFilters.maxPrice) queryString.append('maxPrice', localFilters.maxPrice);
      if (localFilters.timeFilter) queryString.append('timeFilter', localFilters.timeFilter);
      if (localFilters.orderBy) queryString.append('orderBy', localFilters.orderBy);
      queryString.append('page', nextPage.toString());

      const response = await httpClient.get(`/catalog/listings/search?${queryString.toString()}`);
      
      const newListings: Listing[] = response.data.data?.listings ?? [];
      const newTotalItems = parseInt(response.data.data?.total_items?.[0]?.count ?? '0', 10);

      setAllListings((prev) => {
        const mergedListings = [...prev, ...newListings];
        setHasMore(mergedListings.length < newTotalItems);
        return mergedListings;
      });
      setCurrentPage(nextPage);
      currentPageRef.current = nextPage;
      setTotalItems(newTotalItems);
    } catch (error) {
      console.error('Failed to load more listings:', error);
    } finally {
      isFetchingRef.current = false;
      setIsLoading(false);
    }
  }, [hasMore, localFilters]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMoreListings();
        }
      },
      { threshold: 0.1 }
    );

    const target = observerTarget.current;

    if (target) {
      observer.observe(target);
    }

    return () => {
      if (target) {
        observer.unobserve(target);
      }
    };
  }, [hasMore, isLoading, loadMoreListings]);

  const handleFilterChange = (key: string, value: string) => {
    const updatedFilters = { ...localFilters, [key]: value };
    setLocalFilters(updatedFilters);

    const priceValidationError = validatePriceFilters({
      minPrice: updatedFilters.minPrice,
      maxPrice: updatedFilters.maxPrice,
    });
    setPriceError(priceValidationError);
    if (priceValidationError) {
      return;
    }
    
    // Apply filters immediately
    const params = new URLSearchParams();
    
    if (updatedFilters.categoryId) params.set('categoryId', updatedFilters.categoryId);
    if (updatedFilters.minPrice) params.set('minPrice', updatedFilters.minPrice);
    if (updatedFilters.maxPrice) params.set('maxPrice', updatedFilters.maxPrice);
    if (updatedFilters.timeFilter) params.set('timeFilter', updatedFilters.timeFilter);
    if (updatedFilters.orderBy) params.set('orderBy', updatedFilters.orderBy);
    params.set('page', '0');

    setAllListings([]);
    setCurrentPage(0);
    currentPageRef.current = 0;
    isFetchingRef.current = false;
    setHasMore(true);
    
    navigate(`/search?${params.toString()}`);
  };

  const clearFilters = () => {
    setLocalFilters({
      categoryId: '',
      minPrice: '',
      maxPrice: '',
      timeFilter: '',
      orderBy: 'newest',
    });
    setPriceError('');
    
    setAllListings([]);
    setCurrentPage(0);
    currentPageRef.current = 0;
    isFetchingRef.current = false;
    setHasMore(true);
    
    navigate('/search?page=0');
  };

  return (
    <div className="min-h-screen bg-gray-50 w-full">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Buscar productos
          </h1>
          <p className="text-slate-600">
            {totalItems} {totalItems === 1 ? 'resultado' : 'resultados'} encontrados
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Filtros</h2>
              
              {/* Category Selector */}
              <CategorySelector
                selectedCategoryId={localFilters.categoryId}
                onCategoryChange={(categoryId) => handleFilterChange('categoryId', categoryId)}
              />

              {/* Price Range */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Precio mínimo (€)
                </label>
                <input
                  type="number"
                  value={localFilters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Precio máximo (€)
                </label>
                <input
                  type="number"
                  value={localFilters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  min="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="999999"
                />
                {priceError && (
                  <p className="mt-2 text-sm text-red-600">{priceError}</p>
                )}
              </div>

              {/* Time Filter */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha de publicación
                </label>
                <select
                  value={localFilters.timeFilter}
                  onChange={(e) => handleFilterChange('timeFilter', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Todas las fechas</option>
                  <option value="today">Hoy</option>
                  <option value="lastWeek">Última semana</option>
                  <option value="lastMonth">Último mes</option>
                </select>
              </div>

              {/* Order By */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ordenar por
                </label>
                <select
                  value={localFilters.orderBy}
                  onChange={(e) => handleFilterChange('orderBy', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="newest">Más recientes</option>
                  <option value="price_low_to_high">Precio: menor a mayor</option>
                  <option value="price_high_to_low">Precio: mayor a menor</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <button
                  onClick={clearFilters}
                  className="w-full bg-gray-100 text-gray-700 font-semibold py-2.5 px-4 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Limpiar filtros
                </button>
              </div>
            </div>
          </aside>

          {/* Results Grid */}
          <main className="lg:col-span-3">
            {allListings.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <div className="mb-4 flex h-20 w-20 mx-auto items-center justify-center rounded-full bg-gray-100">
                  <span className="text-4xl">🔍</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  No se encontraron resultados
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Intenta ajustar los filtros de búsqueda
                </p>
                <button
                  onClick={clearFilters}
                  className="text-blue-600 font-semibold hover:text-blue-700"
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {allListings.map((listing) => (
                    <ListingCard key={listing.id} listing={listing} />
                  ))}
                </div>

                {/* Loading indicator for infinite scroll */}
                {isLoading && (
                  <div className="mt-8 flex justify-center">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                )}

                {/* Intersection observer target for infinite scroll */}
                {hasMore && <div ref={observerTarget} className="mt-8 h-10" />}

              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
