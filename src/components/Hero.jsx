import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

        <div className="absolute top-20 left-10 w-72 h-72 border border-white/10 rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 border border-white/10 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 border border-white/5 rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="space-y-6">
          <h1 className="text-white/90 text-xl md:text-2xl font-light tracking-wide">
            Software Development, IT Outsourcing...
          </h1>
          <h2 className="text-white text-5xl md:text-7xl font-bold leading-tight">
            Why not go <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-cyan-100">beyond?</span>
          </h2>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto font-light">
            We work with specific purposes and intended results in mind.
          </p>
          <div className="pt-6">
            <button className="group bg-cyan-400 hover:bg-cyan-300 text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:shadow-2xl hover:scale-105 inline-flex items-center gap-2">
              More
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}