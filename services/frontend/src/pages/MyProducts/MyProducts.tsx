import { useMemo } from "react";
import { useLoaderData, useNavigate, NavLink } from "react-router";
import type { MyProduct } from "./loader";

export const MyProducts = () => {
  const products = useLoaderData() as MyProduct[];
  const navigate = useNavigate();

  const apiBaseUrl = useMemo(
    () => (import.meta.env.VITE_API_URL ?? "/api").replace(/\/$/, ""),
    [],
  );

  const handleCreateProduct = () => {
    navigate("/my-products/new");
  };

  if (products.length === 0) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Ventas
          </p>
          <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
            Mis productos
          </h1>
          <p className="text-sm text-slate-500">
            Gestiona los productos que tienes a la venta
          </p>
        </div>

        <div className="flex min-h-75 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-100 bg-slate-50/50 p-12 text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-slate-200/50">
            <span className="text-4xl">📦</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            Aún no tienes productos
          </h3>
          <p className="mt-1 max-w-xs text-sm text-slate-500">
            Sube tu primer producto y empieza a ganar dinero hoy mismo.
          </p>
          <button
            onClick={handleCreateProduct}
            className="mt-6 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark hover:scale-105 active:scale-95"
          >
            Subir producto
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Ventas
        </p>
        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
          Mis productos
        </h1>
        <p className="text-sm text-slate-500">
          Gestiona los {products.length} producto
          {products.length !== 1 ? "s" : ""} que tienes a la venta
        </p>
      </div>

      <div className="mb-6 flex justify-end">
        <button
          onClick={handleCreateProduct}
          className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark hover:scale-105 active:scale-95"
        >
          + Nuevo producto
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md"
          >
            <NavLink to={`/product/${product.id}`} className="block">
              {product.photos && product.photos.length > 0 ? (
                <img
                  src={`${apiBaseUrl}/media/${product.photos[0].path}`}
                  alt={product.title}
                  className="h-40 w-full object-cover"
                />
              ) : (
                <div className="h-40 w-full bg-slate-100 flex items-center justify-center text-slate-400">
                  <span className="text-3xl">📷</span>
                </div>
              )}
              <div className="p-4">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="line-clamp-2 text-sm font-semibold text-slate-900">
                    {product.title}
                  </h3>
                  <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700 ring-1 ring-green-600/20">
                    {product.state}
                  </span>
                </div>
                <p className="mb-3 line-clamp-2 text-xs text-slate-500">
                  {product.description}
                </p>
                <div className="mb-3 flex items-baseline justify-between">
                  <span className="text-lg font-bold text-slate-900">
                    {new Intl.NumberFormat("es-ES", {
                      style: "currency",
                      currency: "EUR",
                    }).format(product.price)}
                  </span>
                  <span className="text-xs text-slate-500">
                    {product.categoryName}
                  </span>
                </div>
              </div>
            </NavLink>
            <div className="px-4 pb-4 flex gap-2">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  // TODO: Implementar edición
                  console.log("Edit product", product.id);
                }}
                className="flex-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-100"
              >
                Editar
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  // TODO: Implementar eliminación
                  console.log("Delete product", product.id);
                }}
                className="flex-1 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-100"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
