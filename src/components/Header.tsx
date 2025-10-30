import { BarChart3 } from 'lucide-react';

function Header() {
  return (
    <header className="bg-slate-900/95 backdrop-blur-sm border-b border-slate-700/50 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-8 h-8 text-blue-400" />
            <span className="text-xl font-bold text-gray-100">Data Analytics</span>
          </div>

          <div className="hidden md:flex space-x-8">
            <a href="#equipo" className="text-gray-300 hover:text-blue-400 transition-colors">
              Equipo
            </a>
            <a href="#proyectos" className="text-gray-300 hover:text-blue-400 transition-colors">
              Proyectos
            </a>
            <a href="#habilidades" className="text-gray-300 hover:text-blue-400 transition-colors">
              Habilidades
            </a>
            <a href="#contacto" className="text-gray-300 hover:text-blue-400 transition-colors">
              Contacto
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
