import { useState } from "react";
import { useNavigate } from "react-router";
import logo from "../../../assets/images/logo/vento-name-small.webp";

export const TermsAndConditions = () => {
  const [activeSection, setActiveSection] = useState('introduccion');
  const navigate = useNavigate();

  const sections = [
    { id: 'introduccion', title: '1. Introducción', icon: '📝' },
    { id: 'registro', title: '2. Registro y Cuenta', icon: '👤' },
    { id: 'prohibidos', title: '3. Artículos Prohibidos', icon: '🚫' },
    { id: 'pagos', title: '4. Pagos', icon: '💳' },
    { id: 'envios', title: '5. Envíos y Devoluciones', icon: '📦' }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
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
            className="text-sm font-bold text-gray-600 hover:text-teal-600 transition-colors flex items-center gap-2 group"
          >
            <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver al inicio
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Título de la página */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
            Aspectos Legales
          </h1>
          <p className="text-gray-500 text-lg">Última actualización: Marzo 2026</p>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          
          {/* Navegación Lateral (Sidebar) */}
          <aside className="md:w-1/3 lg:w-1/4">
            <nav className="sticky top-28 space-y-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full text-left px-5 py-4 rounded-2xl flex items-center space-x-4 transition-all duration-300 ${
                    activeSection === section.id 
                    ? "bg-teal-600 text-white shadow-xl shadow-teal-100 scale-105" 
                    : "bg-white text-gray-500 hover:bg-gray-100 border border-transparent hover:border-gray-200"
                  }`}
                >
                  <span className="text-xl">{section.icon}</span>
                  <span className="font-bold text-sm">{section.title}</span>
                </button>
              ))}
            </nav>
          </aside>

          {/* Contenido Principal */}
          <main className="md:w-2/3 lg:w-3/4 bg-white rounded-[2rem] p-8 md:p-14 shadow-xl shadow-gray-200/50 border border-gray-100 min-h-[500px]">
            
            <div className="transition-all duration-500 ease-in-out">
              {activeSection === 'introduccion' && (
                <div className="animate-in fade-in slide-in-from-bottom-4">
                  <h2 className="text-3xl font-black text-gray-900 mb-8">1. Introducción</h2>
                  <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                    Bienvenido a <span className="text-teal-600 font-bold">Vento</span>. Al utilizar nuestra plataforma, aceptas cumplir con estos términos. 
                  </p>
                  <p className="text-gray-600 leading-relaxed bg-gray-50 p-6 rounded-2xl border-l-4 border-teal-500">
                    Vento es un mercado gestionado por estudiantes del campus 42, diseñado para conectar compradores y vendedores de artículos de segunda mano de forma sencilla y gratuita.
                  </p>
                </div>
              )}

              {activeSection === 'registro' && (
                <div className="animate-in fade-in slide-in-from-bottom-4">
                  <h2 className="text-3xl font-black text-gray-900 mb-8">2. Registro y Cuenta</h2>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center font-bold">1</div>
                      <p className="text-gray-600">Debes tener al menos <strong>18 años</strong> para crear una cuenta.</p>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center font-bold">2</div>
                      <p className="text-gray-600">Eres el único responsable de la seguridad de tus credenciales.</p>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center font-bold">3</div>
                      <p className="text-gray-600">Nos reservamos el derecho de desactivar cuentas con información fraudulenta.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'prohibidos' && (
                <div className="animate-in fade-in slide-in-from-bottom-4">
                  <h2 className="text-3xl font-black text-red-600 mb-8">3. Artículos Prohibidos</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {['Animales vivos', 'Falsificaciones', 'Medicamentos', 'Armas', 'Drogas', 'Software pirata'].map((item) => (
                      <div key={item} className="flex items-center p-4 bg-red-50 text-red-700 rounded-xl font-medium border border-red-100">
                        <span className="mr-3">🚫</span> {item}
                      </div>
                    ))}
                  </div>
                  <p className="text-gray-400 text-sm italic border-t pt-4">
                    * El incumplimiento de estas normas conlleva la expulsión inmediata de la plataforma.
                  </p>
                </div>
              )}

              {activeSection === 'pagos' && (
                <div className="animate-in fade-in slide-in-from-bottom-4">
                  <h2 className="text-3xl font-black text-gray-900 mb-8">4. Pagos y Comisiones</h2>
                  <div className="bg-emerald-500 p-8 rounded-[2rem] text-white mb-8 shadow-lg shadow-emerald-100">
                    <h3 className="text-xl font-bold mb-2">¡Sin Comisiones!</h3>
                    <p className="opacity-90 leading-relaxed">
                      En Vento creemos en la economía circular real. Publicar, comprar y vender es 100% gratis para todos los usuarios.
                    </p>
                  </div>
                  <p className="text-gray-500 text-sm">
                    Vento actúa como tablón de anuncios. Las transacciones finales se acuerdan entre particulares de forma externa.
                  </p>
                </div>
              )}

              {activeSection === 'envios' && (
                <div className="animate-in fade-in slide-in-from-bottom-4">
                  <h2 className="text-3xl font-black text-gray-900 mb-8">5. Envíos y Devoluciones</h2>
                  <div className="p-6 border-2 border-dashed border-gray-200 rounded-2xl mb-6">
                    <p className="text-gray-600 leading-relaxed">
                      Al ser una plataforma de compra-venta entre particulares, el método de envío y el estado del producto es responsabilidad de las partes involucradas.
                    </p>
                  </div>
                  <p className="text-gray-600">
                    Recomendamos encarecidamente revisar los artículos en persona antes de realizar cualquier pago.
                  </p>
                </div>
              )}
            </div>

          </main>
        </div>
      </div>

      {/* Footer minimalista extra */}
      <footer className="py-12 text-center text-gray-400 text-xs border-t border-gray-100 bg-white">
        © 2026 Vento Marketplace - Campus 42 Barcelona
      </footer>
    </div>
  );
};