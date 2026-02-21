export const MyProducts = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Ventas</p>
        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">Mis productos</h1>
        <p className="text-sm text-slate-500">Gestiona los productos que tienes a la venta</p>
      </div>
      
      <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-100 bg-slate-50/50 p-12 text-center">
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-slate-200/50">
          <span className="text-4xl">📦</span>
        </div>
        <h3 className="text-lg font-bold text-slate-900">Aún no tienes productos</h3>
        <p className="mt-1 max-w-xs text-sm text-slate-500">
          Sube tu primer producto y empieza a ganar dinero hoy mismo.
        </p>
        <button className="mt-6 rounded-full bg-[#00abe4] px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#00abe4]/20 transition-all hover:bg-[#0477BF] hover:scale-105 active:scale-95">
          Subir producto
        </button>
      </div>
    </div>
  );
};
