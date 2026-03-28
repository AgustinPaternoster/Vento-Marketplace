import { useState } from "react";
import { useNavigate } from "react-router";
import logo from "../../../assets/images/logo/vento-name-small.webp"; // Ajusta la ruta si es necesario

export const HowItWorks = () => {
  const [activeTab, setActiveTab] = useState<'sell' | 'buy'>('sell');
  const navigate = useNavigate();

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
        desc: "Llega a un acuerdo con el vendedor y decide que te lo envíen a casa o a un lugar concreto.",
        icon: "📦"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-white">
      {/* --- HEADER MINIMALISTA --- */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <img 
            src={logo} 
            alt="Logo de Vento" 
            className="h-10 cursor-pointer" 
            onClick={() => navigate('/')} 
          />
          <button 
            onClick={() => navigate('/')}
            className="text-sm font-bold text-gray-600 hover:text-emerald-500 transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver al inicio
          </button>
        </div>
      </header>

      {/* --- CONTENIDO PRINCIPAL --- */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
              ¿Cómo funciona Vento?
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Vento es la plataforma más sencilla para dar una segunda vida a tus cosas. 
              Tú eliges si quieres ganar dinero o ahorrar comprando.
            </p>
          </div>

          {/* Selector de Tabs */}
          <div className="flex justify-center mb-16">
            <div className="inline-flex p-1.5 bg-gray-100 rounded-2xl">
              <button
                onClick={() => setActiveTab('sell')}
                className={`px-10 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                  activeTab === 'sell' 
                  ? "bg-white text-emerald-500 shadow-md transform scale-105" 
                  : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Quiero Vender
              </button>
              <button
                onClick={() => setActiveTab('buy')}
                className={`px-10 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                  activeTab === 'buy' 
                  ? "bg-white text-emerald-500 shadow-md transform scale-105" 
                  : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Quiero Comprar
              </button>
            </div>
          </div>

          {/* Pasos */}
          <div className="grid md:grid-cols-3 gap-8">
            {steps[activeTab].map((step, index) => (
              <div 
                key={index} 
                className="relative group p-10 rounded-[2.5rem] border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                <span className="absolute top-6 right-10 text-7xl font-black text-gray-200/40 group-hover:text-emerald-100 transition-colors">
                  {step.number}
                </span>
                <div className="text-6xl mb-8 transform group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed text-base">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Final */}
          <div className="mt-24 text-center">
            <button 
              onClick={() => navigate(activeTab === 'sell' ? '/my-products/new' : '/search')}
              className="px-12 py-5 bg-emerald-500 text-white font-bold rounded-full hover:bg-emerald-600 transition-all shadow-xl hover:shadow-emerald-200 transform hover:-translate-y-1"
            >
              {activeTab === 'sell' ? "Subir mi primer anuncio" : "Explorar el catálogo"}
            </button>
            <p className="mt-6 text-sm text-gray-400">
              ¡Únete a la comunidad de Vento hoy mismo!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};