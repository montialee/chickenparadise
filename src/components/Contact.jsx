import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    tipo: '',
    messaggio: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulazione invio form (da sostituire con vera API)
    setTimeout(() => {
      setSubmitMessage('Grazie per averci contattato! Ti risponderemo al più presto.');
      setFormData({ nome: '', email: '', tipo: '', messaggio: '' });
      setIsSubmitting(false);

      setTimeout(() => setSubmitMessage(''), 5000);
    }, 1000);
  };

  return (
    <section id="contatti" className="py-20 md:py-32 bg-gradient-to-b from-white to-natural-beige-50">
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-natural-green-800 mb-6">
            Entra in Contatto con Noi
          </h2>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            Che tu sia un professionista della ristorazione o un appassionato di cucina,
            siamo qui per rispondere alle tue domande.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Invia una Richiesta</h3>

            {submitMessage && (
              <div className="mb-6 p-4 bg-natural-green-100 border-l-4 border-natural-green-600 rounded">
                <p className="text-natural-green-800 font-medium">{submitMessage}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nome */}
              <div>
                <label htmlFor="nome" className="block text-gray-700 font-semibold mb-2">
                  Nome *
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-natural-green-600 focus:outline-none transition-colors"
                  placeholder="Il tuo nome"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-natural-green-600 focus:outline-none transition-colors"
                  placeholder="tua@email.com"
                />
              </div>

              {/* Tipo */}
              <div>
                <label htmlFor="tipo" className="block text-gray-700 font-semibold mb-2">
                  Sei un Ristorante/Pasticceria o un Privato? *
                </label>
                <select
                  id="tipo"
                  name="tipo"
                  value={formData.tipo}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-natural-green-600 focus:outline-none transition-colors"
                >
                  <option value="">Seleziona...</option>
                  <option value="ristorante">Ristorante</option>
                  <option value="pasticceria">Pasticceria</option>
                  <option value="privato">Privato</option>
                  <option value="altro">Altro</option>
                </select>
              </div>

              {/* Messaggio */}
              <div>
                <label htmlFor="messaggio" className="block text-gray-700 font-semibold mb-2">
                  Messaggio *
                </label>
                <textarea
                  id="messaggio"
                  name="messaggio"
                  value={formData.messaggio}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-natural-green-600 focus:outline-none transition-colors resize-none"
                  placeholder="Come possiamo aiutarti?"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Invio in corso...' : 'Invia Richiesta'}
              </button>
            </form>
          </div>

          {/* Info Aziendali */}
          <div>
            <div className="bg-gradient-to-br from-natural-green-700 to-natural-green-900 rounded-2xl p-8 md:p-10 text-white shadow-xl mb-8">
              <h3 className="text-2xl font-bold mb-6">Informazioni Aziendali</h3>

              <div className="space-y-6">
                {/* Ragione Sociale */}
                <div>
                  <h4 className="font-semibold text-premium-gold-300 mb-2">Ragione Sociale</h4>
                  <p className="text-gray-100">Allevamenti Chicken Paradise</p>
                  <p className="text-gray-100">Società Agricola Semplice</p>
                </div>

                {/* P.IVA */}
                <div>
                  <h4 className="font-semibold text-premium-gold-300 mb-2">Partita IVA</h4>
                  <p className="text-gray-100">04216420135</p>
                </div>

                {/* Email */}
                <div>
                  <h4 className="font-semibold text-premium-gold-300 mb-2">Email</h4>
                  <a href="mailto:info@chickenparadise.it" className="text-gray-100 hover:text-premium-gold-300 transition-colors">
                    info@chickenparadise.it
                  </a>
                </div>

                {/* Telefono */}
                <div>
                  <h4 className="font-semibold text-premium-gold-300 mb-2">Telefono</h4>
                  <a href="tel:+39123456789" className="text-gray-100 hover:text-premium-gold-300 transition-colors">
                    +39 123 456 789
                  </a>
                </div>

                {/* Indirizzo */}
                <div>
                  <h4 className="font-semibold text-premium-gold-300 mb-2">Indirizzo</h4>
                  <p className="text-gray-100">Brianza, Lombardia</p>
                  <p className="text-gray-100 text-sm mt-1">(Indirizzo completo disponibile su richiesta)</p>
                </div>
              </div>
            </div>

            {/* Orari */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Orari di Apertura</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700 font-medium">Lunedì - Venerdì</span>
                  <span className="text-gray-600">8:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700 font-medium">Sabato</span>
                  <span className="text-gray-600">8:00 - 13:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700 font-medium">Domenica</span>
                  <span className="text-gray-600">Chiuso</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
