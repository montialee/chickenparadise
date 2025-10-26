const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image con overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-natural-green-900/70 via-natural-green-800/60 to-natural-beige-900/70 z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1582722872445-44dc1892fd162?q=80&w=2000&auto=format&fit=crop')`,
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-20 section-container text-center text-white py-32 md:py-40">
        <div className="max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-block mb-6 px-6 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <p className="text-premium-gold-300 font-semibold text-sm md:text-base">
              Allevamento di Eccellenza in Brianza
            </p>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Chicken Paradise
            <span className="block mt-2 text-3xl md:text-5xl lg:text-6xl text-premium-gold-300">
              L'Uovo d'Eccellenza per l'Alta Gastronomia
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl lg:text-2xl mb-10 text-gray-100 max-w-3xl mx-auto leading-relaxed">
            Allevamento in Brianza con metodo 4.0. Garantiamo benessere animale,
            sostenibilità e una qualità superiore per le tue creazioni.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => scrollToSection('prodotti')}
              className="btn-primary w-full sm:w-auto"
            >
              Scopri i Nostri Prodotti
            </button>
            <button
              onClick={() => scrollToSection('contatti')}
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 border border-white/30 w-full sm:w-auto"
            >
              Contattaci
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-premium-gold-300 mb-2">4.0</div>
              <p className="text-gray-200 font-medium">Agricoltura Tecnologica</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-premium-gold-300 mb-2">100%</div>
              <p className="text-gray-200 font-medium">Benessere Animale</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-premium-gold-300 mb-2">KM 0</div>
              <p className="text-gray-200 font-medium">Produzione Locale</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
