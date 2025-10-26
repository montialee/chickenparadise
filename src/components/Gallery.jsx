const Gallery = () => {
  const images = [
    {
      url: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?q=80&w=1000&auto=format&fit=crop',
      title: 'Pasta Fresca',
      description: 'Perfettamente elastica e dal colore dorato'
    },
    {
      url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1000&auto=format&fit=crop',
      title: 'Dolci Raffinati',
      description: 'Alta pasticceria che esalta la qualità dell\'uovo'
    },
    {
      url: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?q=80&w=1000&auto=format&fit=crop',
      title: 'Uovo in Camicia',
      description: 'Tenuta perfetta per preparazioni gourmet'
    },
    {
      url: 'https://images.unsplash.com/photo-1608039755401-742074f0548d?q=80&w=1000&auto=format&fit=crop',
      title: 'Creme e Salse',
      description: 'Consistenza cremosa e sapore intenso'
    },
    {
      url: 'https://images.unsplash.com/photo-1587241321921-91a834d82efc?q=80&w=1000&auto=format&fit=crop',
      title: 'Dessert Gourmet',
      description: 'Creazioni stellate che richiedono eccellenza'
    },
    {
      url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop',
      title: 'Piatti della Tradizione',
      description: 'Il tocco premium che fa la differenza'
    }
  ];

  return (
    <section id="galleria" className="py-20 md:py-32 bg-gradient-to-b from-natural-beige-50 to-white">
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-natural-green-800 mb-6">
            L'Ingrediente Segreto dei Capolavori
          </h2>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            Guarda cosa è possibile creare con le nostre uova. Dalla pasta fresca perfettamente
            elastica ai dolci più raffinati, la qualità della materia prima fa la differenza.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-natural-green-900/90 via-natural-green-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-bold mb-2">{image.title}</h3>
                  <p className="text-gray-200">{image.description}</p>
                </div>
              </div>

              {/* Badge */}
              <div className="absolute top-4 right-4 bg-premium-gold-500 text-gray-900 px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                Premium
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-natural-green-700 to-natural-green-900 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Porta la Qualità nella Tua Cucina
            </h3>
            <p className="text-lg text-gray-200 mb-8 leading-relaxed">
              Chef, pasticceri e cuochi casalinghi: scoprite la differenza che un uovo
              di qualità superiore può fare nelle vostre preparazioni.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  const element = document.getElementById('prodotti');
                  if (element) {
                    const offset = 80;
                    const elementPosition = element.offsetTop - offset;
                    window.scrollTo({ top: elementPosition, behavior: 'smooth' });
                  }
                }}
                className="btn-secondary"
              >
                Scopri i Prodotti
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById('contatti');
                  if (element) {
                    const offset = 80;
                    const elementPosition = element.offsetTop - offset;
                    window.scrollTo({ top: elementPosition, behavior: 'smooth' });
                  }
                }}
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 border border-white/30"
              >
                Richiedi Informazioni
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
