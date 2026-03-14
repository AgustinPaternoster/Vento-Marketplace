import { useState } from "react";

export const TermsAndConditions = () => {
  const [activeSection, setActiveSection] = useState('introduccion');

  const sections = [
    { id: 'introduccion', title: '1. Introducción', icon: '📝' },
    { id: 'registro', title: '2. Registro y Cuenta', icon: '👤' },
    { id: 'prohibidos', title: '3. Artículos Prohibidos', icon: '🚫' },
    { id: 'pagos', title: '4. Pagos', icon: '💳' },
    { id: 'envios', title: '5. Envíos y Devoluciones', icon: '📦' }
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Cabecera */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Términos y Condiciones</h1>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          
          {/* Navegación Lateral (Sidebar) */}
          <aside className="md:w-1/4">
            <nav className="sticky top-24 space-y-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl flex items-center space-x-3 transition-all ${
                    activeSection === section.id 
                    ? "bg-teal-600 text-white shadow-lg shadow-teal-200" 
                    : "bg-white text-gray-600 hover:bg-teal-50"
                  }`}
                >
                  <span>{section.icon}</span>
                  <span className="font-medium text-sm">{section.title}</span>
                </button>
              ))}
            </nav>
          </aside>

          {/* Contenido Principal */}
          <main className="md:w-3/4 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
            
            {activeSection === 'introduccion' && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Introducción</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Bienvenido a <strong>Vento</strong>. Al utilizar nuestra plataforma, aceptas cumplir con estos términos. Vento es un mercado gestionado por estudiantes del campus 42, diseñado para conectar compradores y vendedores de artículos de segunda mano.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Si no estás de acuerdo con alguna de estas condiciones, te rogamos que no utilices nuestros servicios.
                </p>
              </div>
            )}

            {activeSection === 'registro' && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">2. Registro y Cuenta</h2>
                <ul className="list-disc pl-5 space-y-4 text-gray-600">
                  <li>Debes tener al menos <strong>18 años</strong> para crear una cuenta en Vento.</li>
                  <li>Eres responsable de mantener la confidencialidad de tu contraseña.</li>
                  <li>Vento se reserva el derecho de suspender cuentas que proporcionen información falsa o engañosa.</li>
                </ul>
              </div>
            )}

            {activeSection === 'prohibidos' && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold text-red-600 mb-6 flex items-center">
                   3. Artículos Prohibidos
                </h2>
                <div className="bg-red-50 p-6 rounded-2xl border border-red-100 mb-6">
                  <p className="text-red-800 font-semibold mb-4">No está permitida la venta de:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-red-700">
                    <div className="flex items-center">❌ Animales vivos</div>
                    <div className="flex items-center">❌ Falsificaciones (Réplicas)</div>
                    <div className="flex items-center">❌ Medicamentos con receta</div>
                    <div className="flex items-center">❌ Armas o explosivos</div>
                    <div className="flex items-center">❌ Drogas o estupefacientes</div>
                    <div className="flex items-center">❌ Software pirata</div>
                  </div>
                </div>
                <p className="text-gray-500 text-sm italic">
                  * La publicación de estos artículos resultará en la eliminación inmediata del anuncio.
                </p>
              </div>
            )}

            {activeSection === 'pagos' && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Pagos y Comisiones</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Publicar anuncios en Vento es <strong>gratis</strong> y no exigimos el cobro de ninguna comisión.           </p>
                <div className="bg-teal-50 p-6 rounded-2xl">
                  <h4 className="font-bold text-teal-800 mb-2">Protección Vento</h4>
                  <p className="text-teal-700 text-sm">
                  Tus pagos e intercambio de productos serán pactados entre vendedor y comprador, siendo Vento solo un intermediario entre ambas partes.
                  </p>
                </div>
              </div>
            )}

            {activeSection === 'envios' && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">5. Envíos y Devoluciones</h2>
                <p className="text-gray-600 mb-4">
                  Los envíos se realizaran a través de las plataformas o espacios que vendedor y comprador hayan acordado.
                </p>
                <p className="text-gray-600">
                  No se aceptan devoluciones por "cambio de opinión" al tratarse de ventas entre particulares.
                </p>
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
};