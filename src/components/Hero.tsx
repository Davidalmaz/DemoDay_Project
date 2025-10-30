import { TrendingUp } from 'lucide-react';

function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <img
            src="/sponsors/JupiLogo.jpg"
            alt="Logo patrocinador"
            className="h-16 md:h-20 lg:h-24 w-auto object-contain opacity-95"
          />
        </div>

        <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-slate-300 bg-clip-text text-transparent mb-4">
          DEMO DAY G15
        </h1>

        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Proyecto final para Demo Day.
        </p>
      </div>
    </section>
  );
}

export default Hero;
