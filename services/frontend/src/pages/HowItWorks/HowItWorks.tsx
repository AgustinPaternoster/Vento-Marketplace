import { useState } from "react";

export const HowItWorks = () => {
  const [activeTab, setActiveTab] = useState<'sell' | 'buy'>('sell');

  const steps = {
    sell: [
      {
        number: "01",
        title: "Haz una foto",
        desc: "Saca un par de fotos de calidad desde la app. ¡Lo que entra por los ojos se vende antes!",
        icon: "📸"
      },
      {
        number: "02",
        title: "Pon un precio",
        desc: "Añade una descripción honesta y elige un precio justo. Publicar es 100% gratis.",
        icon: "🏷️"
      },
      {
        number: "03",
        title: "Chatea y vende",
        desc: "Responde a los interesados, cierra el trato y... ¡dinero extra para tu bolsillo!",
        icon: "💬"
      }
    ],
    buy: [
      {
        number: "01",
        title: "Busca lo que quieras",
        desc: "Usa nuestros filtros para encontrar tesoros cerca de ti o en cualquier parte del país.",
        icon: "🔍"
      },
      {
        number: "02",
        title: "Haz tu oferta",
        desc: "Habla con el vendedor, resuelve tus dudas y llega a un acuerdo de forma segura.",
        icon: "🤝"
      },
      {
        number: "03",
        title: "Recíbelo en casa",
        desc: "Llega a un acuerdo con el vendedor y decide que te lo envien a casa o algo lugar en concretoww.",
        icon: "📦"
      }
    ]
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">¿Cómo funciona Vento?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Vento es la plataforma más sencilla para dar una segunda vida a tus cosas. 
            Tú eliges si quieres ganar dinero o ahorrar comprando.
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 bg-gray-100 rounded-xl">
            <button
              onClick={() => setActiveTab('sell')}
              className={`px-8 py-3 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'sell' 
                ? "bg-white text-[var(--color-primary)] shadow-sm" 
                : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Quiero Vender
            </button>
            <button
              onClick={() => setActiveTab('buy')}
              className={`px-8 py-3 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'buy' 
                ? "bg-white text-[var(--color-primary)] shadow-sm" 
                : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Quiero Comprar
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps[activeTab].map((step, index) => (
            <div key={index} className="relative group p-8 rounded-3xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-xl transition-all duration-300">
              <span className="absolute top-4 right-8 text-6xl font-black text-gray-200/50 group-hover:text-[var(--color-primary)] transition-colors">
                {step.number}
              </span>
              <div className="text-5xl mb-6">{step.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="px-10 py-4 bg-[var(--color-primary)] text-white font-bold rounded-full hover:bg-[var(--color-primary)] transition-all shadow-lg hover:shadow-[var(--color-primary)]">
            {activeTab === 'sell' ? "Subir mi primer anuncio" : "Empezar a buscar articulos"}
          </button>
        </div>
      </div>
    </section>
  );
};
