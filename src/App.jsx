import { useApp } from './context/AppContext';
import { useScrollEffects } from './hooks/useScrollEffects';
import CartDrawer from './components/CartDrawer';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import About from './components/About';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CollectionsPage from './components/CollectionsPage';
import DetailPage from './components/DetailPage';

function HomePage() {
  return (
    <div id="homePage">
      <Hero />
      <Products />
      <About />
      <Gallery />
      <div className="sections-56-wrap" id="sections56Wrap">
        <Testimonials />
        <Contact />
      </div>
    </div>
  );
}

export default function App() {
  const { page } = useApp();
  useScrollEffects(page);

  return (
    <>
      <video id="bgVideo" src="Hero.mp4" muted playsInline preload="auto"
        style={{ display: page === 'home' ? '' : 'none', opacity: page === 'home' ? '1' : '0', transition: 'opacity 0.45s ease' }} />
      <div id="bgVideoOverlay" style={{ opacity: page === 'home' ? '1' : '0', transition: 'opacity 0.45s ease' }}></div>
      <video id="s56Video" src="page-5-6-scroll.mp4" muted playsInline preload="auto"
        style={{ display: page === 'home' ? '' : 'none' }} />

      <Navbar />

      {page === 'home' && <HomePage />}
      {page === 'collections' && <CollectionsPage />}
      {page === 'detail' && <DetailPage />}

      {page !== 'detail' && <Footer />}

      <CartDrawer />

      <a href="https://wa.me/917880087088?text=Hello!%20I'm%20interested%20in%20BASANTI%20dinner%20sets."
        className="wa-float" target="_blank" rel="noopener" aria-label="WhatsApp">
        <svg viewBox="0 0 32 32">
          <path d="M16 0C7.164 0 0 7.163 0 16c0 2.822.737 5.469 2.027 7.773L0 32l8.436-2.01A15.93 15.93 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm8.322 22.293c-.346.972-2.01 1.858-2.77 1.978-.713.113-1.614.16-2.603-.164a23.7 23.7 0 01-2.357-.872c-4.146-1.79-6.857-5.97-7.065-6.246-.208-.276-1.695-2.256-1.695-4.304 0-2.048 1.074-3.055 1.455-3.469.38-.415.83-.52 1.107-.52.276 0 .553.003.795.015.255.012.597-.097.934.712.346.83 1.178 2.878 1.281 3.085.104.208.173.45.035.726-.139.277-.208.45-.416.692-.208.243-.437.543-.624.73-.208.207-.425.43-.183.845.242.415 1.074 1.77 2.305 2.865 1.585 1.41 2.92 1.847 3.333 2.055.416.208.658.173.9-.104.243-.277 1.04-1.213 1.317-1.628.277-.415.554-.346.934-.208.381.139 2.42 1.143 2.835 1.35.415.208.693.312.796.485.103.173.103 1.006-.243 1.977z" />
        </svg>
      </a>
    </>
  );
}
