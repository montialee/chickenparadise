const Footer = () => {
  const currentYear = new Date().getFullYear();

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
    <footer className="bg-gradient-to-br from-natural-green-900 to-natural-green-800 text-white py-12">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4 text-premium-gold-300">
              Chicken Paradise
            </h3>
            <p className="text-gray-300 leading-relaxed">
              L'eccellenza dell'uovo per l'alta gastronomia. Allevamento in Brianza con metodo 4.0.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Link Rapidi</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('filosofia')}
                  className="text-gray-300 hover:text-premium-gold-300 transition-colors"
                >
                  La Nostra Filosofia
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('prodotti')}
                  className="text-gray-300 hover:text-premium-gold-300 transition-colors"
                >
                  I Prodotti
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('metodo')}
                  className="text-gray-300 hover:text-premium-gold-300 transition-colors"
                >
                  Metodo 4.0
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contatti')}
                  className="text-gray-300 hover:text-premium-gold-300 transition-colors"
                >
                  Contatti
                </button>
              </li>
            </ul>
          </div>

          {/* Contatti */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contatti</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="mailto:info@chickenparadise.it" className="hover:text-premium-gold-300 transition-colors">
                  info@chickenparadise.it
                </a>
              </li>
              <li>
                <a href="tel:+39123456789" className="hover:text-premium-gold-300 transition-colors">
                  +39 123 456 789
                </a>
              </li>
              <li>Brianza, Lombardia</li>
              <li className="text-sm">P.IVA: 04216420135</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-natural-green-700 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>© {currentYear} Allevamenti Chicken Paradise - Società Agricola Semplice. Tutti i diritti riservati.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <button className="hover:text-premium-gold-300 transition-colors">Privacy Policy</button>
              <button className="hover:text-premium-gold-300 transition-colors">Cookie Policy</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
