import { useNavigate } from "react-router";
import logo from "../../../assets/images/logo/vento-name-small.webp";

export const About = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen">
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
            className="text-sm font-bold text-gray-600 hover:text-[var(--color-primary)] transition-colors flex items-center gap-2 group"
          >
            <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver al inicio
          </button>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-[var(--color-primary)]">
        <img 
          src="https://images.unsplash.com/photo-1567113463300-102a7eb3cb26?q=80&w=2070&auto=format&fit=crop" 
          alt="Equipo Vento" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
            Hola, somos Vento.
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed">
            Redefiniendo el comercio de segunda mano para un futuro más sostenible, humano y circular.
          </p>
        </div>
      </section>

      {/* --- NUESTRA HISTORIA --- */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="inline-block px-4 py-1.5 bg-gray-100 text-[var(--color-primary)] rounded-full text-sm font-bold tracking-wide uppercase">
              Nuestra Historia
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
              Dando una segunda vida a lo que amas.
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Vento nació en Barcelona de una idea simple: lo que tú ya no usas es el tesoro de alguien más. Nos dimos cuenta de que el mundo está lleno de objetos olvidados mientras otros buscan exactamente eso, pero a un precio justo.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gray-100 rounded-[3rem] -rotate-3"></div>
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl transform hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1699898016940-ac6892b79171?q=80&w=2071&auto=format&fit=crop" 
                alt="Reunión de equipo" 
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- MISIÓN Y VISIÓN --- */}
      <section className="bg-gray-50 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-gray-100 text-[var(--color-primary)] rounded-2xl flex items-center justify-center mb-8 rotate-3">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Nuestra Misión</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Facilitar el intercambio de bienes de manera sencilla y segura, eliminando las barreras del comercio tradicional para construir un futuro circular.
              </p>
            </div>
            <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-gray-100 text-blue-600 rounded-2xl flex items-center justify-center mb-8 -rotate-3">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Nuestra Visión</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Ser la plataforma líder donde reutilizar sea la primera opción de consumo, transformando positivamente la economía y el planeta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA FINAL --- */}
      <section className="bg-[var(--color-primary)] py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">¿Listo para unirte al cambio?</h2>
          <button 
            onClick={() => navigate('/register')}
            className="px-12 py-5 bg-white text-[var(--color-primary)] font-black rounded-full hover:shadow-2xl transition-all transform hover:-translate-y-1"
          >
            Únete a Vento ahora
          </button>
        </div>
      </section>

      <footer className="py-12 text-center text-gray-400 text-sm bg-white border-t border-gray-100">
        © 2026 Vento Marketplace - Campus 42 Barcelona
      </footer>
    </div>
  );
};