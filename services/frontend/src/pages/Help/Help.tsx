import { useNavigate } from "react-router";
import logo from "../../../assets/images/logo/vento-name-small.webp";

export const Help = () => {
  const navigate = useNavigate();
  const categories = [
    { title: "Compra", icon: "🛍️", desc: "Dudas sobre cómo hacer ofertas o pagos." },
    { title: "Venta", icon: "💰", desc: "Cómo gestionar tus anuncios y ventas." },
    { title: "Cuenta", icon: "👤", desc: "Problemas con el inicio de sesión o tu perfil." },
    { title: "Envíos", icon: "📦", desc: "Seguimiento y logística de paquetes." },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <header className="bg-white border-b border-gray-100 h-20 flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full flex justify-between">
          <img src={logo} className="h-10 cursor-pointer" onClick={() => navigate('/')} />
          <button onClick={() => navigate('/')} className="text-sm font-bold text-gray-600 hover:text-[var(--color-primary)] transition-colors">Volver al inicio</button>
        </div>
      </header>

      <section className="bg-[var(--color-primary)] py-16 text-center text-white">
        <h1 className="text-4xl font-black mb-4">¿En qué podemos ayudarte?</h1>
        <div className="max-w-xl mx-auto px-6">
          <input type="text" placeholder="Busca tu duda (ej. cómo vender...)" className="w-full p-4 rounded-2xl text-gray-800 shadow-lg focus:outline-none" />
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all cursor-pointer border border-gray-100 text-center">
            <div className="text-4xl mb-4">{cat.icon}</div>
            <h3 className="font-bold text-gray-900 mb-2">{cat.title}</h3>
            <p className="text-sm text-gray-500">{cat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};