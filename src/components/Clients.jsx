const Clients = () => {
  const clients = [
    {
      name: 'Pasticceria "Arte e Sapori"',
      masters: 'Maestri APEI Emanuele e Filippo Valsecchi',
      description: 'Una delle pasticcerie più rinomate della Brianza, dove la tradizione incontra l\'innovazione. I maestri Valsecchi scelgono le nostre uova per le loro creazioni dolciarie di alta pasticceria.',
      specialty: 'Alta Pasticceria',
      icon: (
        <svg className="w-16 h-16 text-premium-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z" />
        </svg>
      )
    },
    {
      name: 'Ristorante Stellato "Il Cantuccio"',
      masters: 'Chef Mauro Elli',
      description: 'Stella Michelin per l\'eccellenza culinaria. Lo Chef Mauro Elli seleziona personalmente le nostre uova per le sue creazioni gourmet, apprezzandone la qualità superiore e la consistenza perfetta.',
      specialty: 'Alta Cucina Stellata',
      icon: (
        <svg className="w-16 h-16 text-premium-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      )
    }
  ];

  return (
    <section id="clienti" className="py-20 md:py-32 bg-gradient-to-b from-white via-natural-beige-50 to-white">
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block mb-4 px-6 py-2 bg-premium-gold-100 rounded-full">
            <p className="text-premium-gold-700 font-semibold text-sm">I NOSTRI PARTNER</p>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-natural-green-800 mb-6">
            Scelti dall'Eccellenza della Gastronomia
          </h2>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            Siamo orgogliosi fornitori di professionisti che condividono la nostra passione
            per la qualità senza compromessi.
          </p>
        </div>

        {/* Clients Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Header with icon */}
              <div className="bg-gradient-to-br from-natural-green-700 to-natural-green-900 p-8 text-center">
                <div className="flex justify-center mb-4">
                  {client.icon}
                </div>
                <div className="inline-block bg-premium-gold-500 text-gray-900 px-4 py-1 rounded-full text-sm font-bold mb-4">
                  {client.specialty}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{client.name}</h3>
                <p className="text-premium-gold-300 font-semibold">{client.masters}</p>
              </div>

              {/* Content */}
              <div className="p-8">
                <p className="text-gray-700 leading-relaxed">{client.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial Section */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-natural-green-50 to-premium-gold-50 rounded-3xl p-8 md:p-12 border-2 border-natural-green-200">
            <div className="text-center mb-8">
              <svg className="w-16 h-16 text-natural-green-600 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-xl md:text-2xl text-gray-800 font-medium leading-relaxed italic mb-6">
                "La differenza si vede e si sente. Le uova di Chicken Paradise hanno
                trasformato la qualità delle nostre preparazioni. Il tuorlo è ricco,
                il sapore autentico, la consistenza perfetta."
              </p>
              <div className="border-t-2 border-natural-green-300 pt-6 mt-6">
                <p className="text-gray-600 font-semibold">
                  — I nostri Chef e Pasticceri Partner
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-700 mb-6">
            Vuoi portare l'eccellenza nella tua cucina o pasticceria?
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('contatti');
              if (element) {
                const offset = 80;
                const elementPosition = element.offsetTop - offset;
                window.scrollTo({ top: elementPosition, behavior: 'smooth' });
              }
            }}
            className="btn-primary"
          >
            Diventa Nostro Partner
          </button>
        </div>
      </div>
    </section>
  );
};

export default Clients;
