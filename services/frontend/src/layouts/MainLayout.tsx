
import { Outlet } from "react-router";

export const MainLayout = () => {
  return (
    <div>
      <header style={{ backgroundColor: '#2c3e50', color: 'white', padding: '20px', textAlign: 'center' }}>
        <h1 style={{ margin: 0 }}>Mi Sitio Web</h1>
    </header>

    <nav style={{ backgroundColor: '#34495e', padding: '10px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <a href="#" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Inicio</a>
        <a href="#" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Proyectos</a>
        <a href="#" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Contacto</a>
    </nav>

    <Outlet />

    <footer style={{ backgroundColor: '#222', color: '#bdc3c7', textAlign: 'center', padding: '15px', fontSize: '0.9rem' }}>
        <p style={{ margin: 0 }}>&copy; 2026 - Diseñado con Estilos Inline</p>
    </footer>
    </div>
  );
};
