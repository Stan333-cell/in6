import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="videos/hero.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-black/70"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy/60 via-navy/40 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
            Showroom Ready
            <span className="block bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Anywhere, Anytime
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
            We bring expert mobile detailing to your driveway, Seattle and surrounding areas, spotless results guaranteed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-navy font-bold text-lg rounded-lg hover:shadow-2xl transition-all transform hover:scale-105"
            >
              <span>Free Quote</span>
              <ArrowRight size={20} />
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-slate-50/10 backdrop-blur-md text-white font-semibold text-lg rounded-lg border-2 border-slate-100/30 hover:bg-slate-50/20 transition-all"
            >
              <span>Our Work</span>
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
