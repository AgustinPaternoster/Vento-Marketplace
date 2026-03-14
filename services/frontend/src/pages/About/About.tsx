
export const About = () => {
  return (
    <div className="bg-white">
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-[var(--color-primary)]">
        <img 
          src="https://images.unsplash.com/photo-1567113463300-102a7eb3cb26?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
          alt="Equipo Vento" 
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">
            Hola, somos Vento.
          </h1>
          <p className="text-xl md:text-2xl text-teal-50 text-center max-w-2xl mx-auto font-light">
            Redefiniendo el comercio de segunda mano para un futuro más sostenible y cercano.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 italic border-l-4 border-[var(--color-primary)] pl-4">
              ¿Quiénes somos?
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Vento nació en Barcelona de una idea simple: lo que tú ya no usas es el tesoro de alguien más. Nos dimos cuenta de que el mundo está lleno de objetos olvidados en trasteros mientras otros buscan exactamente eso, pero a un precio justo.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Somos un equipo de entusiastas de la tecnología y el medio ambiente que cree que el consumo no tiene por qué ser lineal. Queremos que comprar y vender sea tan natural como saludar a un vecino.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
            <img 
              src="https://images.unsplash.com/photo-1699898016940-ac6892b79171?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Reunión de equipo" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Nuestra Misión</h3>
              <p className="text-gray-600 leading-relaxed">
                Facilitar el intercambio de bienes de manera sencilla y segura, dando una segunda vida a los productos para construir un futuro circular.
              </p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Nuestra Visión</h3>
              <p className="text-gray-600 leading-relaxed">
                Ser la plataforma líder donde reutilizar sea la primera opción de consumo, transformando positivamente la economía de las personas.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h2 className="text-4xl font-bold mb-16">Nuestros Valores</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { title: "Sostenibilidad", desc: "Cuidamos el planeta", icon: "🌱" },
            { title: "Confianza", desc: "Seguridad total", icon: "🤝" },
            { title: "Comunidad", desc: "Comercio local", icon: "🏘️" },
            { title: "Innovación", desc: "Tecnología fácil", icon: "🚀" }
          ].map((val, i) => (
            <div key={i} className="group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{val.icon}</div>
              <h4 className="text-xl font-bold mb-2">{val.title}</h4>
              <p className="text-gray-500">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// export const HowItWorks = () => {
//   const [activeTab, setActiveTab] = useState<'sell' | 'buy'>('sell');

//   const steps = {
//     sell: [
//       {
//         number: "01",
//         title: "Haz una foto",
//         desc: "Saca un par de fotos de calidad desde la app. ¡Lo que entra por los ojos se vende antes!",
//         icon: "📸"
//       },
//       {
//         number: "02",
//         title: "Pon un precio",
//         desc: "Añade una descripción honesta y elige un precio justo. Publicar es 100% gratis.",
//         icon: "🏷️"
//       },
//       {
//         number: "03",
//         title: "Chatea y vende",
//         desc: "Responde a los interesados, cierra el trato y... ¡dinero extra para tu bolsillo!",
//         icon: "💬"
//       }
//     ],
//     buy: [
//       {
//         number: "01",
//         title: "Busca lo que quieras",
//         desc: "Usa nuestros filtros para encontrar tesoros cerca de ti o en cualquier parte del país.",
//         icon: "🔍"
//       },
//       {
//         number: "02",
//         title: "Haz tu oferta",
//         desc: "Habla con el vendedor, resuelve tus dudas y llega a un acuerdo de forma segura.",
//         icon: "🤝"
//       },
//       {
//         number: "03",
//         title: "Recíbelo en casa",
//         desc: "Llega a un acuerdo con el vendedor y decide que te lo envien a casa o algo lugar en concretoww.",
//         icon: "📦"
//       }
//     ]
//   };

//   return (
//     <section className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl font-bold text-gray-900 mb-4">¿Cómo funciona Vento?</h2>
//           <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//             Vento es la plataforma más sencilla para dar una segunda vida a tus cosas. 
//             Tú eliges si quieres ganar dinero o ahorrar comprando.
//           </p>
//         </div>

//         <div className="flex justify-center mb-12">
//           <div className="inline-flex p-1 bg-gray-100 rounded-xl">
//             <button
//               onClick={() => setActiveTab('sell')}
//               className={`px-8 py-3 rounded-lg text-sm font-bold transition-all ${
//                 activeTab === 'sell' 
//                 ? "bg-white text-[var(--color-primary)] shadow-sm" 
//                 : "text-gray-500 hover:text-gray-700"
//               }`}
//             >
//               Quiero Vender
//             </button>
//             <button
//               onClick={() => setActiveTab('buy')}
//               className={`px-8 py-3 rounded-lg text-sm font-bold transition-all ${
//                 activeTab === 'buy' 
//                 ? "bg-white text-[var(--color-primary)] shadow-sm" 
//                 : "text-gray-500 hover:text-gray-700"
//               }`}
//             >
//               Quiero Comprar
//             </button>
//           </div>
//         </div>

//         <div className="grid md:grid-cols-3 gap-12">
//           {steps[activeTab].map((step, index) => (
//             <div key={index} className="relative group p-8 rounded-3xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-xl transition-all duration-300">
//               <span className="absolute top-4 right-8 text-6xl font-black text-gray-200/50 group-hover:text-[var(--color-primary)] transition-colors">
//                 {step.number}
//               </span>
//               <div className="text-5xl mb-6">{step.icon}</div>
//               <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
//               <p className="text-gray-600 leading-relaxed">
//                 {step.desc}
//               </p>
//             </div>
//           ))}
//         </div>

//         <div className="mt-20 text-center">
//           <button className="px-10 py-4 bg-[var(--color-primary)] text-white font-bold rounded-full hover:bg-[var(--color-primary)] transition-all shadow-lg hover:shadow-[var(--color-primary)]">
//             {activeTab === 'sell' ? "Subir mi primer anuncio" : "Empezar a buscar articulos"}
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };
