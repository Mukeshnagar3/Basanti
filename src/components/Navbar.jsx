import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { showPage, goHomeSection } = useApp();
  const { totalItems, setIsOpen: openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <a href="#" className="navbar__logo" onClick={e => { e.preventDefault(); showPage('home'); }}>
          <img src="images/logo.png" alt="BASANTI" onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'inline'; }} />
          <span style={{ display: 'none' }}>BASANTI</span>
        </a>

        <ul className="navbar__links">
          <li><a href="#" className="nav-link" onClick={e => { e.preventDefault(); showPage('home'); }}>Home</a></li>
          <li><a href="#" className="nav-link" onClick={e => { e.preventDefault(); showPage('collections'); }}>Collections</a></li>
          <li><a href="#" className="nav-link" onClick={e => { e.preventDefault(); goHomeSection('about'); }}>About</a></li>
          <li><a href="#" className="nav-link" onClick={e => { e.preventDefault(); goHomeSection('contact'); }}>Contact</a></li>
        </ul>

        <div className="navbar__actions">
          <button className="navbar__icon-btn" onClick={() => showPage('collections')} title="Search">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" strokeLinecap="round" />
            </svg>
          </button>
          <button className="navbar__icon-btn navbar__cart-btn" onClick={() => openCart(true)} title="Cart" style={{ position: 'relative' }}>
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {totalItems > 0 && (
              <span className="navbar__cart-badge">{totalItems}</span>
            )}
          </button>
          <a href="#" className="btn-primary navbar__shop" onClick={e => { e.preventDefault(); showPage('collections'); }}>Shop Now</a>
          <button className="navbar__hamburger" onClick={() => setMobileOpen(o => !o)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`navbar__mobile${mobileOpen ? ' open' : ''}`}>
        <a href="#" className="nav-link" onClick={e => { e.preventDefault(); showPage('home'); setMobileOpen(false); }}>Home</a>
        <a href="#" className="nav-link" onClick={e => { e.preventDefault(); showPage('collections'); setMobileOpen(false); }}>Collections</a>
        <a href="#" className="nav-link" onClick={e => { e.preventDefault(); goHomeSection('about'); setMobileOpen(false); }}>About</a>
        <a href="#" className="nav-link" onClick={e => { e.preventDefault(); goHomeSection('contact'); setMobileOpen(false); }}>Contact</a>
        <a href="#" className="btn-primary" style={{ textAlign: 'center', justifyContent: 'center' }}
          onClick={e => { e.preventDefault(); showPage('collections'); setMobileOpen(false); }}>Shop Now</a>
      </div>
    </>
  );
}
