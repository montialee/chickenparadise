import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Philosophy from './components/Philosophy'
import Products from './components/Products'
import Method from './components/Method'
import Clients from './components/Clients'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Philosophy />
      <Products />
      <Method />
      <Clients />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
