import { useNavigate } from "react-router";
import logo from "../../../assets/images/logo/vento-name-small.webp";

export const Rules = () => {
  const navigate = useNavigate();
  const rules = [
    { title: "Sé Respetuoso", desc: "El chat es para negociar, no para insultar. Mantén la educación siempre.", icon: "🤝" },
    { title: "Honestidad", desc: "Describe tus productos tal como están. No ocultes taras o defectos.", icon: "✨" },
    { title: "Compromiso", desc: "Si quedas con alguien, asiste. El tiempo de los demás es valioso.", icon: "⏰" },
    { title: "No Spam", desc: "No uses Vento para publicitar servicios externos o estafas.", icon: "🚫" },
  ];

  return (
    <div className="bg-white min-h-screen">
      <header className="h-20 flex items-center border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 w-full flex justify-between">
          <img src={logo} className="h-10 cursor-pointer" onClick={() => navigate('/')} />
          <button onClick={() => navigate('/')} className="text-sm font-bold text-gray-600 hover:text-[var(--color-primary)]">Volver</button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-black text-gray-900 mb-8">Reglas de la Comunidad</h1>
        <p className="text-gray-600 mb-12 text-lg">Para que Vento sea un lugar seguro para todos, pedimos a nuestros usuarios seguir estas normas básicas:</p>
        
        <div className="space-y-8">
          {rules.map((rule, i) => (
            <div key={i} className="flex gap-6 p-6 rounded-3xl bg-gray-50 border border-gray-100 hover:border-[var(--color-primary)] transition-colors">
              <div className="text-4xl">{rule.icon}</div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{rule.title}</h3>
                <p className="text-gray-600 leading-relaxed">{rule.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};