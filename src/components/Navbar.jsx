import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  // Función para resaltar el link activo
  const isActive = (path) => location.pathname === path ? "text-blue-400 bg-blue-500/10" : "text-slate-400 hover:text-white";

  return (
    <nav className="sticky top-0 z-50 w-full bg-slate-950/80 backdrop-blur-xl border-b border-white/5 shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-end">
        
        {/** Links de Navegación */}
        <div className="flex items-center gap-1 sm:gap-4">
          <Link to="/" className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${isActive("/")}`}>
            Inicio
          </Link>
          <Link to="/asteroids" className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${isActive("/asteroids")}`}>
            Asteroides
          </Link>
          <Link to="/earth" className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${isActive("/earth")}`}>
            Imagens de la Tierra
          </Link>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;