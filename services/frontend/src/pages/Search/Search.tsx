import { useLoaderData } from 'react-router';
import { ProductCard } from '../../components/ProductCard';
import { CategorySelector } from '../../components/CategorySelector';
import { MAX_RADIUS_KM, MIN_RADIUS_KM, SPANISH_CAPITALS } from './constants';
import type { SearchLoaderData } from './types';
import { useSearchLogic } from './useSearchLogic';

export const Search = () => {
  const initialData = useLoaderData() as SearchLoaderData;
  const {
    allProducts,
    totalItems,
    isLoading,
    hasMore,
    observerTarget,
    localFilters,
    priceError,
    userHasCoordinates,
    currentRadius,
    currentRadiusStep,
    handleFilterChange,
    handleRadiusPreviewChange,
    commitRadiusFilter,
    clearFilters,
  } = useSearchLogic(initialData);

  return (
    <div className="min-h-screen bg-gray-50 w-full">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Buscar productos
          </h1>
          <p className="text-slate-600">
            {totalItems} {totalItems === 1 ? 'resultado' : 'resultados'} encontrados
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Filtros</h2>

              <CategorySelector
                selectedCategoryId={localFilters.categoryId}
                onCategoryChange={(categoryId) => handleFilterChange('categoryId', categoryId)}
              />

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

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha de publicación
                </label>
                <select
                  value={localFilters.timeFilter}
                  onChange={(e) => handleFilterChange('timeFilter', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer"
                >
                  <option value="">Todas las fechas</option>
                  <option value="today">Hoy</option>
                  <option value="lastWeek">Última semana</option>
                  <option value="lastMonth">Último mes</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ordenar por
                </label>
                <select
                  value={localFilters.orderBy}
                  onChange={(e) => handleFilterChange('orderBy', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer"
                >
                  <option value="newest">Más recientes</option>
                  <option value="price_low_to_high">Precio: menor a mayor</option>
                  <option value="price_high_to_low">Precio: mayor a menor</option>
                  <option value="closest">Más cercanos</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Capital de referencia
                </label>
                <select
                  value={userHasCoordinates && localFilters.originType === 'my_location' ? 'my_location' : localFilters.capitalId}
                  onChange={(e) => handleFilterChange('capitalId', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer"
                >
                  {userHasCoordinates && (
                    <option value="my_location">Mi ubicación</option>
                  )}
                  {SPANISH_CAPITALS.map((capital) => (
                    <option key={capital.id} value={capital.id}>
                      {capital.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Radio de búsqueda
                </label>
                <input
                  type="range"
                  min={MIN_RADIUS_KM}
                  max={MAX_RADIUS_KM}
                  step={currentRadiusStep}
                  value={currentRadius}
                  onChange={(event) => handleRadiusPreviewChange(event.target.value)}
                  onMouseUp={commitRadiusFilter}
                  onTouchEnd={commitRadiusFilter}
                  onKeyUp={commitRadiusFilter}
                  list="distance-marks"
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <datalist id="distance-marks">
                  <option value="1" label="1" />
                  <option value="20" label="20" />
                  <option value="50" label="50" />
                  <option value="100" label="100" />
                  <option value="300" label="300" />
                  <option value="500" label="500" />
                  <option value="750" label="750" />
                  <option value="1000" label="1000" />
                </datalist>
                <p className="mt-2 text-sm text-gray-600">Radio: {localFilters.radius} km</p>
              </div>

              <div className="space-y-2">
                <button
                  onClick={clearFilters}
                  className="w-full bg-gray-100 text-gray-700 font-semibold py-2.5 px-4 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  Limpiar filtros
                </button>
              </div>
            </div>
          </aside>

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
                  className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer"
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
                    />
                  ))}
                </div>

                {isLoading && (
                  <div className="mt-8 flex justify-center">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                )}

                {hasMore && <div ref={observerTarget} className="mt-8 h-10" />}

              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
