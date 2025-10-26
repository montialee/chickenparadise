const Products = () => {
  const otherProducts = [
    {
      title: 'Carne Nostrana',
      description: 'Carne di alta qualità proveniente dalla macellazione degli animali non più produttivi. Un ciclo sostenibile e rispettoso.',
      icon: (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      title: 'Piccoli Frutti',
      description: 'Frutti di bosco e piccoli frutti coltivati con la stessa cura e attenzione dedicata al nostro allevamento.',
      icon: (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    },
    {
      title: 'Sottoprodotti Sostenibili',
      description: 'Trasformiamo pollina e scarti in risorse, contribuendo all\'economia circolare e alla sostenibilità ambientale.',
      icon: (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      )
    }
  ];

  return (
    <section id="prodotti" className="py-20 md:py-32 bg-white">
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-natural-green-800 mb-6">
            Non Solo Uova: La Qualità in Ogni Forma
          </h2>
        </div>

        {/* Prodotto Principale - Uova */}
        <div className="max-w-6xl mx-auto mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-gradient-to-br from-natural-beige-50 to-white rounded-3xl p-8 md:p-12 shadow-xl">
            {/* Immagine */}
            <div className="order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1582722872445-44dc189fd68e?q=80&w=1000&auto=format&fit=crop"
                  alt="Uova di alta qualità Chicken Paradise"
                  className="w-full h-auto"
                />
                <div className="absolute top-4 right-4 bg-premium-gold-500 text-gray-900 px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                  Prodotto Premium
                </div>
              </div>
            </div>

            {/* Contenuto */}
            <div className="order-1 lg:order-2">
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Le Nostre Uova d'Eccellenza
              </h3>
              <div className="space-y-4 mb-8">
                <p className="text-lg text-gray-700 leading-relaxed">
                  Un uovo con <strong className="text-natural-green-700">caratteristiche chimico-fisiche superiori</strong>,
                  pensato per chef e pasticceri che non accettano compromessi.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <svg className="w-6 h-6 text-natural-green-600 mr-3 flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-gray-700"><strong>Sapore intenso</strong> che esalta ogni preparazione</p>
                  </div>
                  <div className="flex items-start">
                    <svg className="w-6 h-6 text-natural-green-600 mr-3 flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-gray-700"><strong>Tuorlo ricco</strong> dal colore intenso e consistenza perfetta</p>
                  </div>
                  <div className="flex items-start">
                    <svg className="w-6 h-6 text-natural-green-600 mr-3 flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-gray-700"><strong>Tenuta perfetta</strong> ideale per ogni tecnica di cottura</p>
                  </div>
                </div>
              </div>
              <div className="bg-natural-green-50 border-l-4 border-natural-green-600 p-4 rounded">
                <p className="text-natural-green-800 font-medium">
                  Perfette per pasta fresca, pasticceria, uova in camicia e preparazioni gourmet
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Altri Prodotti */}
        <div className="max-w-6xl mx-auto">
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-center text-natural-green-800 mb-12">
            Il Nostro Ecosistema Sostenibile
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {otherProducts.map((product, index) => (
              <div
                key={index}
                className="bg-white border-2 border-natural-beige-200 rounded-xl p-8 hover:border-natural-green-400 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-natural-green-600 mb-6">
                  {product.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-4">{product.title}</h4>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
