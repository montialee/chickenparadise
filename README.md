# Chicken Paradise - Sito Web Ufficiale

Sito web professionale per **Allevamenti Chicken Paradise**, produttore di uova di altissima qualità in Brianza.

## 🥚 Caratteristiche

- **Single Page Application** moderna e fluida
- **Design Premium** con palette di colori naturali (verde, beige, oro)
- **Navigazione Sticky** per facile accesso alle sezioni
- **Responsive** - ottimizzato per desktop, tablet e mobile
- **Performance** - build ottimizzata con Vite
- **Accessibilità** - struttura semantica e navigazione keyboard-friendly

## 🛠️ Tecnologie Utilizzate

- **React 18** - Framework JavaScript
- **Vite** - Build tool veloce e moderno
- **Tailwind CSS** - Framework CSS utility-first
- **Google Fonts** - Inter e Playfair Display

## 📋 Sezioni del Sito

1. **Home (Hero)** - Presentazione principale con call-to-action
2. **La Nostra Filosofia** - I tre pilastri e presentazione del team
3. **I Nostri Prodotti** - Uova premium e altri prodotti dell'ecosistema
4. **Metodo 4.0** - Tecnologia e innovazione nell'allevamento
5. **I Nostri Clienti** - Partnership con chef e pasticceri stellati
6. **Galleria** - Esempi di utilizzo delle uova in alta gastronomia
7. **Contatti** - Form di contatto e informazioni aziendali

## 🚀 Installazione e Utilizzo

### Prerequisiti
- Node.js 18+
- npm o yarn

### Installazione

```bash
# Clona il repository
git clone <repository-url>

# Entra nella cartella del progetto
cd chickenparadise

# Installa le dipendenze
npm install
```

### Sviluppo

```bash
# Avvia il server di sviluppo
npm run dev

# Il sito sarà disponibile su http://localhost:5173
```

### Build per Produzione

```bash
# Crea la build ottimizzata
npm run build

# La cartella dist/ conterrà i file pronti per il deploy
```

### Preview Build

```bash
# Visualizza la versione di produzione in locale
npm run preview
```

## 📁 Struttura del Progetto

```
chickenparadise/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Barra di navigazione sticky
│   │   ├── Hero.jsx          # Sezione hero/home
│   │   ├── Philosophy.jsx    # Filosofia e team
│   │   ├── Products.jsx      # Prodotti
│   │   ├── Method.jsx        # Metodo 4.0
│   │   ├── Clients.jsx       # Clienti
│   │   ├── Gallery.jsx       # Galleria
│   │   ├── Contact.jsx       # Contatti
│   │   └── Footer.jsx        # Footer
│   ├── App.jsx               # Componente principale
│   ├── main.jsx              # Entry point
│   └── index.css             # Stili globali
├── index.html                # Template HTML
├── tailwind.config.js        # Configurazione Tailwind
├── vite.config.js            # Configurazione Vite
└── package.json              # Dipendenze del progetto
```

## 🎨 Palette Colori

- **Verde Naturale** - `#16a34a` - Rappresenta natura e freschezza
- **Beige/Neutro** - `#f5f5f4` - Pulizia e semplicità
- **Oro Premium** - `#eab308` - Qualità e eccellenza

## 📱 Responsive Design

Il sito è completamente responsive con breakpoint ottimizzati per:
- Mobile (< 640px)
- Tablet (640px - 1024px)
- Desktop (> 1024px)

## 🔧 Personalizzazione

### Modificare i Colori
Edita il file `tailwind.config.js` nella sezione `theme.extend.colors`

### Modificare i Contenuti
Tutti i testi sono direttamente nei componenti in `src/components/`

### Aggiungere Nuove Sezioni
1. Crea un nuovo componente in `src/components/`
2. Importalo in `src/App.jsx`
3. Aggiungi il link nella navigazione in `Navbar.jsx`

## 📞 Informazioni Azienda

**Allevamenti Chicken Paradise**
Società Agricola Semplice
P.IVA: 04216420135
Email: info@chickenparadise.it
Telefono: +39 123 456 789
Località: Brianza, Lombardia

## 📄 Licenza

© 2025 Allevamenti Chicken Paradise. Tutti i diritti riservati.

## 🤝 Team

- **Simone Galbusera** - Esperto in Agronomia
- **Alessandro Monti** - Tecnologia e Cybersecurity
- **Stefano Buccio** - Gestione Operativa

---

Sviluppato con ❤️ per portare l'eccellenza dell'uovo italiano nel mondo.
