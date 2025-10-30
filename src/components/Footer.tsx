function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-700/50 text-gray-400 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p>&copy; {new Date().getFullYear()} Proyecto de Análisis de Datos. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;
