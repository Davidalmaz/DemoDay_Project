import { TrendingUp } from 'lucide-react';

function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-br from-blue-500/20 to-slate-600/20 p-4 rounded-full border border-blue-400/30">
            <TrendingUp className="w-16 h-16 text-blue-400" />
          </div>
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
