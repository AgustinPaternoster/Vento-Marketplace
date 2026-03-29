import { useLoaderData, useNavigate } from 'react-router';
import { ProductCard } from '../components/ProductCard';
import { CategorySelector } from '../components/CategorySelector';
import type { SearchLoaderData, SearchParams } from '../types/searchTypes';
import { useState, useEffect, useRef, useCallback } from 'react';
import httpClient from '../utils/httpClient';
import type { Product } from '../types/searchTypes';
import { useAuth } from '../contexts/AuthContext';
import { usePendingAction } from '../hooks/usePendingAction';
import { enrichProductsWithCity } from '../utils/productLocation';

const MADRID_CENTER = {
  lat: '40.4168',
  lng: '-3.7038',
};

const DEFAULT_RADIUS_KM = '10';

export const Search = () => {
  const initialData = useLoaderData() as SearchLoaderData;
  const navigate = useNavigate();
  const { user } = useAuth();
  const { setPendingAction, getPendingAction, clearPendingAction } = usePendingAction();

  const [allProducts, setAllProducts] = useState<Product[]>(initialData.products);
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(initialData.currentPage);
  const [totalItems, setTotalItems] = useState(initialData.totalItems);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialData.products.length < initialData.totalItems);
  const observerTarget = useRef<HTMLDivElement>(null);
  const currentPageRef = useRef(initialData.currentPage);
  const isFetchingRef = useRef(false);

  const [localFilters, setLocalFilters] = useState({
    categoryId: initialData.filters.categoryId || '',
    minPrice: initialData.filters.minPrice || '',
    maxPrice: initialData.filters.maxPrice || '',
    timeFilter: initialData.filters.timeFilter || '',
    keywords: initialData.filters.keywords || '',
    radius: initialData.filters.radius || DEFAULT_RADIUS_KM,
    lat: initialData.filters.lat || '',
    lng: initialData.filters.lng || '',
    distanceEnabled: Boolean(initialData.filters.radius && initialData.filters.lat && initialData.filters.lng),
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

  const fetchWishlist = useCallback(async () => {
    if (!user) {
      setFavoriteIds(new Set());
      return;
    }
    
    try {
      const response = await httpClient.get('/catalog/wishlist');
      const wishlist: Product[] = response.data.data ?? [];
      const wishlistIds = new Set(wishlist.map((p) => p.id));
      setFavoriteIds(wishlistIds);
      
      const pendingAction = getPendingAction();
      if (pendingAction?.type === 'TOGGLE_FAVORITE') {
        const productId = pendingAction.payload;
        
        if (productId && !wishlistIds.has(productId)) {
          try {
            await httpClient.post('/catalog/wishlist', { listingId: productId });
            const updatedResponse = await httpClient.get('/catalog/wishlist');
            const updatedWishlist: Product[] = updatedResponse.data.data ?? [];
            setFavoriteIds(new Set(updatedWishlist.map((p) => p.id)));
          } catch (error) {
            console.error('Failed to add favorite:', error);
          }
        }
        
        clearPendingAction();
      }
    } catch (error) {
      console.error('Failed to fetch wishlist:', error);
    }
  }, [user, getPendingAction, clearPendingAction]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  useEffect(() => {
    setAllProducts(initialData.products);
    setCurrentPage(initialData.currentPage);
    setTotalItems(initialData.totalItems);
    setHasMore(initialData.products.length < initialData.totalItems);
    currentPageRef.current = initialData.currentPage;
    isFetchingRef.current = false;
    setLocalFilters({
      categoryId: initialData.filters.categoryId || '',
      minPrice: initialData.filters.minPrice || '',
      maxPrice: initialData.filters.maxPrice || '',
      timeFilter: initialData.filters.timeFilter || '',
      keywords: initialData.filters.keywords || '',
      radius: initialData.filters.radius || DEFAULT_RADIUS_KM,
      lat: initialData.filters.lat || '',
      lng: initialData.filters.lng || '',
      distanceEnabled: Boolean(initialData.filters.radius && initialData.filters.lat && initialData.filters.lng),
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

  const getSearchCoordinates = useCallback(() => {
    if (typeof user?.coordinates?.lat === 'number' && typeof user?.coordinates?.lng === 'number') {
      return {
        lat: user.coordinates.lat.toString(),
        lng: user.coordinates.lng.toString(),
      };
    }

    return MADRID_CENTER;
  }, [user]);

  const normalizeFilters = useCallback((filters: typeof localFilters) => {
    const normalizedFilters = { ...filters };
    const shouldUseGeo = normalizedFilters.distanceEnabled || normalizedFilters.orderBy === 'closest';

    if (shouldUseGeo) {
      const coordinates = getSearchCoordinates();
      normalizedFilters.lat = coordinates.lat;
      normalizedFilters.lng = coordinates.lng;
      if (normalizedFilters.distanceEnabled && !normalizedFilters.radius) {
        normalizedFilters.radius = DEFAULT_RADIUS_KM;
      }
    } else {
      normalizedFilters.lat = '';
      normalizedFilters.lng = '';
    }

    return normalizedFilters;
  }, [getSearchCoordinates]);

  const buildQueryFromFilters = useCallback((filters: typeof localFilters, page: number) => {
    const params = new URLSearchParams();

    if (filters.categoryId) params.set('categoryId', filters.categoryId);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    if (filters.timeFilter) params.set('timeFilter', filters.timeFilter);
    if (filters.keywords) params.set('keywords', filters.keywords);
    if (filters.orderBy) params.set('orderBy', filters.orderBy);

    const shouldIncludeCoordinates = filters.distanceEnabled || filters.orderBy === 'closest';
    if (shouldIncludeCoordinates) {
      if (filters.lat) params.set('lat', filters.lat);
      if (filters.lng) params.set('lng', filters.lng);
    }

    if (filters.distanceEnabled && filters.radius) {
      params.set('radius', filters.radius);
    }

    params.set('page', page.toString());

    return params;
  }, []);

  const loadMoreProducts = useCallback(async () => {
    if (isFetchingRef.current || !hasMore) return;

    isFetchingRef.current = true;
    setIsLoading(true);
    try {
      const nextPage = currentPageRef.current + 1;
      const normalizedFilters = normalizeFilters(localFilters);
      const queryString = buildQueryFromFilters(normalizedFilters, nextPage);

      const response = await httpClient.get(`/catalog/listings/search?${queryString.toString()}`);
      
      const fetchedProducts: Product[] = response.data.data?.listings ?? [];
      const newProducts = await enrichProductsWithCity(fetchedProducts);
      const newTotalItems = parseInt(response.data.data?.total_items?.[0]?.count ?? '0', 10);

      setAllProducts((prev) => {
        const mergedProducts = [...prev, ...newProducts];
        setHasMore(mergedProducts.length < newTotalItems);
        return mergedProducts;
      });
      setCurrentPage(nextPage);
      currentPageRef.current = nextPage;
      setTotalItems(newTotalItems);
    } catch (error) {
      console.error('Failed to load more products:', error);
    } finally {
      isFetchingRef.current = false;
      setIsLoading(false);
    }
  }, [hasMore, localFilters, normalizeFilters, buildQueryFromFilters]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMoreProducts();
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
  }, [hasMore, isLoading, loadMoreProducts]);

  const handleToggleFavorite = async (productId: string) => {
    if (!user) {
      setPendingAction({ 
        type: 'TOGGLE_FAVORITE', 
        payload: productId,
        redirectTo: window.location.pathname + window.location.search 
      });
      navigate('/login');
      return;
    }

    const isFavorite = favoriteIds.has(productId);
    
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (isFavorite) {
        next.delete(productId);
      } else {
        next.add(productId);
      }
      return next;
    });

    try {
      if (isFavorite) {
        await httpClient.delete(`/catalog/wishlist/${productId}`);
      } else {
        await httpClient.post('/catalog/wishlist', { listingId: productId });
      }
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
      setFavoriteIds((prev) => {
        const next = new Set(prev);
        if (isFavorite) {
          next.add(productId);
        } else {
          next.delete(productId);
        }
        return next;
      });
    }
  };

  const applyFilters = (filters: typeof localFilters) => {
    const normalizedFilters = normalizeFilters(filters);
    setLocalFilters(normalizedFilters);

    const params = buildQueryFromFilters(normalizedFilters, 0);

    setAllProducts([]);
    setCurrentPage(0);
    currentPageRef.current = 0;
    isFetchingRef.current = false;
    setHasMore(true);

    navigate(`/search?${params.toString()}`);
  };

  const handleFilterChange = (key: keyof SearchParams | 'distanceEnabled', value: string | boolean) => {
    const updatedFilters = { ...localFilters, [key]: value };

    if (key === 'distanceEnabled' && value === true && !updatedFilters.radius) {
      updatedFilters.radius = DEFAULT_RADIUS_KM;
    }

    setLocalFilters(updatedFilters);

    const priceValidationError = validatePriceFilters({
      minPrice: updatedFilters.minPrice,
      maxPrice: updatedFilters.maxPrice,
    });
    setPriceError(priceValidationError);
    if (priceValidationError) {
      return;
    }

    applyFilters(updatedFilters);
  };

  const clearFilters = () => {
    applyFilters({
      categoryId: '',
      minPrice: '',
      maxPrice: '',
      timeFilter: '',
      keywords: '',
      radius: DEFAULT_RADIUS_KM,
      lat: '',
      lng: '',
      distanceEnabled: false,
      orderBy: 'newest',
    });
    setPriceError('');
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
                  <option value="closest">Más cercanos</option>
                </select>
              </div>

              {/* Distance Filter */}
              <div className="mb-6">
                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                  <input
                    type="checkbox"
                    checked={localFilters.distanceEnabled}
                    onChange={(event) => handleFilterChange('distanceEnabled', event.target.checked)}
                  />
                  Filtrar por distancia
                </label>

                <input
                  type="range"
                  min="1"
                  max="500"
                  step="1"
                  value={localFilters.radius}
                  disabled={!localFilters.distanceEnabled}
                  onChange={(event) => handleFilterChange('radius', event.target.value)}
                  list="distance-marks"
                  className="w-full accent-blue-600 disabled:opacity-50"
                />
                <datalist id="distance-marks">
                  <option value="1" label="1km" />
                  <option value="2" label="2" />
                  <option value="5" label="5" />
                  <option value="10" label="10" />
                  <option value="25" label="25" />
                  <option value="50" label="50" />
                  <option value="100" label="100" />
                  <option value="300" label="300" />
                  <option value="500" label="500" />
                </datalist>
                <p className="mt-2 text-sm text-gray-600">Radio: {localFilters.radius} km</p>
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
            {allProducts.length === 0 ? (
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
                  {allProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isFavorite={favoriteIds.has(product.id)}
                      onToggleFavorite={handleToggleFavorite}
                    />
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
