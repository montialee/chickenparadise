const Method = () => {
  const features = [
    {
      title: 'Controllo Automatizzato',
      description: 'Strutture all\'avanguardia che garantiscono sicurezza e automazione dei processi, riducendo lo stress degli animali e ottimizzando la produzione.',
      icon: (
        <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      )
    },
    {
      title: 'Monitoraggio Costante',
      description: 'Dati in tempo reale su temperatura, umidità, alimentazione e salute degli animali. Ogni parametro è ottimizzato per garantire il massimo benessere.',
      icon: (
        <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      title: 'Sicurezza e Benessere',
      description: 'Sistemi avanzati che mantengono un tenore di vita altissimo per le galline, traducendosi direttamente nella qualità superiore dell\'uovo.',
      icon: (
        <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    }
  ];

  const stats = [
    { value: '24/7', label: 'Monitoraggio Continuo' },
    { value: '100%', label: 'Tracciabilità' },
    { value: 'IoT', label: 'Sensori Intelligenti' },
    { value: 'AI', label: 'Analisi Predittiva' }
  ];

  return (
    <section id="metodo" className="py-20 md:py-32 bg-gradient-to-b from-natural-green-50 to-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-natural-green-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-premium-gold-500 rounded-full blur-3xl"></div>
      </div>

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block mb-4 px-6 py-2 bg-natural-green-100 rounded-full">
            <p className="text-natural-green-700 font-semibold text-sm">INNOVAZIONE</p>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-natural-green-800 mb-6">
            La Natura Incontra l'Innovazione
            <span className="block mt-2 text-3xl md:text-4xl text-natural-green-600">
              Agricoltura 4.0
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            Utilizziamo tecnologie all'avanguardia per garantire il massimo benessere animale
            e la qualità superiore dei nostri prodotti.
          </p>
        </div>

        {/* Main Image/Feature */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?q=80&w=1200&auto=format&fit=crop"
              alt="Tecnologia Agricoltura 4.0"
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-natural-green-900/70 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-2">Tecnologia al Servizio della Natura</h3>
              <p className="text-gray-200">Dove tradizione e innovazione si incontrano per creare eccellenza</p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="text-natural-green-600 mb-6">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-natural-green-700 to-natural-green-900 rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-premium-gold-300 mb-2">
                  {stat.value}
                </div>
                <p className="text-gray-200 font-medium text-sm md:text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 max-w-3xl mx-auto text-center">
          <div className="bg-premium-gold-50 border-l-4 border-premium-gold-500 p-6 rounded-lg">
            <p className="text-gray-800 leading-relaxed">
              <strong className="text-natural-green-700">Il futuro è già qui:</strong> Stiamo
              implementando la tecnologia blockchain per garantire la massima tracciabilità
              e trasparenza di ogni singolo prodotto, dal pollaio alla tavola.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Method;
