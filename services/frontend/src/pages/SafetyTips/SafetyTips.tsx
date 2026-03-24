import { useNavigate } from "react-router";
import logo from "../../../assets/images/logo/vento-name-small.webp";


export const SafetyTips = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-slate-50 min-h-screen">
      <header className="bg-white h-20 flex items-center border-b">
        <div className="max-w-7xl mx-auto px-6 w-full flex justify-between">
          <img src={logo} className="h-10 cursor-pointer" onClick={() => navigate('/')} />
          <button onClick={() => navigate('/')} className="font-bold text-[var(--color-primary)]">Volver</button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-20">
        <div className="bg-amber-50 border-l-4 border-amber-400 p-6 mb-12 rounded-r-2xl">
          <h2 className="text-amber-800 font-bold text-xl mb-2 flex items-center gap-2">
            ⚠️ Tu seguridad es lo primero
          </h2>
          <p className="text-amber-700">En Vento conectamos personas, pero la transacción final depende de ti. Sigue estas pautas.</p>
        </div>

        <div className="grid gap-8">
          <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <span className="p-2 bg-emerald-100 rounded-lg">🤝</span> Encuentros en persona
            </h3>
            <p className="text-gray-600 leading-relaxed">Queda siempre en lugares públicos, iluminados y concurridos. Si es posible, ve acompañado.</p>
          </section>

          <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <span className="p-2 bg-blue-100 rounded-lg">🔍</span> Revisa el producto
            </h3>
            <p className="text-gray-600 leading-relaxed">No realices el pago hasta que hayas verificado que el artículo funciona y coincide con las fotos del anuncio.</p>
          </section>

          <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <span className="p-2 bg-red-100 rounded-lg">💳</span> Pagos Seguros
            </h3>
            <p className="text-gray-600 leading-relaxed">Desconfía de vendedores que te pidan pagos por adelantado o métodos extraños (tarjetas regalo, transferencias internacionales).</p>
          </section>
        </div>
      </main>
    </div>
  );
};