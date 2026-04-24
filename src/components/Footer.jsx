import { useApp } from '../context/AppContext';

export default function Footer() {
  const { showPage, goHomeSection } = useApp();

  return (
    <footer className="site-footer" id="siteFooter">
      <div className="site-footer__shimmer" aria-hidden="true"></div>
      <div className="site-footer__glow" aria-hidden="true"></div>
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <div className="site-footer__logo">
            <img src="images/logo.png" alt="BASANTI" className="site-footer__logo-img" onError={e => { e.target.style.display = 'none'; }} />
          </div>
          <p className="site-footer__tagline">Premium dinner sets crafted for those who believe every meal deserves a beautiful stage.</p>
          <div className="site-footer__img-wrap">
            <img src="images/products/basanti-open.jpg" alt="BASANTI Dinner Set" className="site-footer__img" loading="lazy" />
            <div className="site-footer__img-overlay"></div>
            <div className="site-footer__img-badge"><span>◈ Premium Collection 2025</span></div>
          </div>
          <div className="site-footer__socials">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="site-footer__social" aria-label="Instagram">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><circle cx="12" cy="12" r="4.5" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="site-footer__social" aria-label="Facebook">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="site-footer__social" aria-label="Pinterest">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
              </svg>
            </a>
            <a href="https://wa.me/917880087088" target="_blank" rel="noopener noreferrer" className="site-footer__social" aria-label="WhatsApp">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="site-footer__links-grid">
          <div className="site-footer__col">
            <h4 className="site-footer__col-title">Collections</h4>
            <ul className="site-footer__list">
              {['Obsidian Series', 'Rose Gold Series', 'Gold Series', 'Gift Sets', 'New Arrivals'].map(item => (
                <li key={item}><a href="#" className="site-footer__link" onClick={e => { e.preventDefault(); showPage('collections'); }}><span className="site-footer__arrow">›</span>{item}</a></li>
              ))}
            </ul>
          </div>
          <div className="site-footer__col">
            <h4 className="site-footer__col-title">Company</h4>
            <ul className="site-footer__list">
              <li><a href="#" className="site-footer__link" onClick={e => { e.preventDefault(); goHomeSection('about'); }}><span className="site-footer__arrow">›</span>Our Story</a></li>
              <li><a href="#" className="site-footer__link" onClick={e => { e.preventDefault(); goHomeSection('about'); }}><span className="site-footer__arrow">›</span>Craftsmanship</a></li>
              <li><a href="#" className="site-footer__link" onClick={e => { e.preventDefault(); goHomeSection('testimonials'); }}><span className="site-footer__arrow">›</span>Testimonials</a></li>
              <li><a href="#" className="site-footer__link"><span className="site-footer__arrow">›</span>Blog</a></li>
              <li><a href="#" className="site-footer__link"><span className="site-footer__arrow">›</span>Careers</a></li>
            </ul>
          </div>
          <div className="site-footer__col">
            <h4 className="site-footer__col-title">Support</h4>
            <ul className="site-footer__list">
              <li><a href="#" className="site-footer__link" onClick={e => { e.preventDefault(); goHomeSection('contact'); }}><span className="site-footer__arrow">›</span>Contact Us</a></li>
              <li><a href="https://wa.me/917880087088" target="_blank" rel="noopener noreferrer" className="site-footer__link"><span className="site-footer__arrow">›</span>WhatsApp Chat</a></li>
              {['Shipping Policy', 'Returns', 'FAQ'].map(item => (
                <li key={item}><a href="#" className="site-footer__link"><span className="site-footer__arrow">›</span>{item}</a></li>
              ))}
            </ul>
          </div>
          <div className="site-footer__col">
            <h4 className="site-footer__col-title">Contact</h4>
            <ul className="site-footer__contact-list">
              <li className="site-footer__contact-item">
                <span className="site-footer__contact-icon">
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.6 19.79 19.79 0 01.01 2c0-1.1.89-2 1.99-2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.1 6.1l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </span>
                <a href="https://wa.me/917880087088" target="_blank" rel="noopener noreferrer" className="site-footer__link">+91 7880087088</a>
              </li>
              <li className="site-footer__contact-item">
                <span className="site-footer__contact-icon">
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <a href="mailto:basanti.square@gmail.com" className="site-footer__link">basanti.square@gmail.com</a>
              </li>
              <li className="site-footer__contact-item">
                <span className="site-footer__contact-icon">
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" /><polyline points="12,6 12,12 16,14" />
                  </svg>
                </span>
                <span className="site-footer__contact-text">Mon–Sat · 10AM–7PM IST</span>
              </li>
              <li className="site-footer__contact-item">
                <span className="site-footer__contact-icon">
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span className="site-footer__contact-text">Mumbai, Maharashtra, India</span>
              </li>
            </ul>
            <a href="https://wa.me/917880087088?text=Hi!%20I'd%20like%20to%20know%20more%20about%20BASANTI%20dinner%20sets."
              target="_blank" rel="noopener noreferrer" className="site-footer__wa-cta">
              <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Chat with Us
            </a>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="site-footer__bottom-inner">
          <span className="site-footer__copy">© 2025 BASANTI. All rights reserved.</span>
          <div className="site-footer__bottom-links">
            <a href="#" className="site-footer__bottom-link">Privacy Policy</a>
            <span className="site-footer__sep">·</span>
            <a href="#" className="site-footer__bottom-link">Terms of Service</a>
            <span className="site-footer__sep">·</span>
            <a href="#" className="site-footer__bottom-link">Shipping Policy</a>
          </div>
          <span className="site-footer__made">Crafted with <span className="site-footer__heart">♥</span> in India</span>
        </div>
      </div>
    </footer>
  );
}
