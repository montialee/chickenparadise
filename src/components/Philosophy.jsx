const Philosophy = () => {
  const pillars = [
    {
      icon: (
        <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: 'Benessere Animale',
      description: 'Le nostre galline vivono libere, in un ambiente sano e controllato. Il loro benessere si traduce direttamente nella qualità superiore delle uova.'
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Sostenibilità',
      description: 'Adottiamo un\'economia circolare, riducendo gli sprechi e trasformando i sottoprodotti come pollina e scarti in risorse preziose.'
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: 'Qualità Locale',
      description: 'Un prodotto km 0 della Brianza, fresco e tracciabile. Implementeremo presto la tecnologia blockchain per garantire massima trasparenza.'
    }
  ];

  const team = [
    {
      name: 'Simone Galbusera',
      role: 'Esperto in Agronomia',
      description: 'Garantisce il benessere animale e la qualità della produzione attraverso metodi all\'avanguardia.'
    },
    {
      name: 'Alessandro Monti',
      role: 'Tecnologia e Cybersecurity',
      description: 'Implementa i sistemi di Agricoltura 4.0 e assicura la sicurezza dei dati e della tracciabilità.'
    },
    {
      name: 'Stefano Buccio',
      role: 'Gestione Operativa',
      description: 'Coordina le operazioni quotidiane garantendo efficienza e qualità in ogni fase della produzione.'
    }
  ];

  return (
    <section id="filosofia" className="py-20 md:py-32 bg-gradient-to-b from-white to-natural-beige-50">
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-natural-green-800 mb-6">
            Il Nostro Paradiso, La Vostra Qualità
          </h2>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            Chicken Paradise nasce dalla volontà di soddisfare la crescente domanda di uova di
            altissima qualità in Brianza, offrendo un prodotto superiore che rispetta tre pilastri
            fondamentali.
          </p>
        </div>

        {/* I Tre Pilastri */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="text-natural-green-600 mb-6">{pillar.icon}</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">{pillar.title}</h3>
              <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>

        {/* Il Team */}
        <div className="max-w-5xl mx-auto">
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-center text-natural-green-800 mb-12">
            Il Team
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="mb-4">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h4>
                  <p className="text-natural-green-600 font-semibold">{member.role}</p>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
