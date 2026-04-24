import { useState, lazy, Suspense } from 'react';
import { useApp } from '../context/AppContext';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

const Viewer3D = lazy(() => import('./Viewer3D'));

function Stars({ rating, prefix = 'detail' }) {
  return Array.from({ length: 5 }, (_, i) => (
    <span key={i} style={{ color: i < Math.round(rating) ? '#d4af37' : 'rgba(255,255,255,0.2)', fontSize: '18px' }}>★</span>
  ));
}

export default function DetailPage() {
  const { selectedProductId, showPage } = useApp();
  const { addToCart } = useCart();
  const product = PRODUCTS.find(p => p.id === selectedProductId);

  const [viewMode, setViewMode] = useState('photo');
  const [imgIdx, setImgIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [cartAdded, setCartAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, qty);
    setCartAdded(true);
    setTimeout(() => setCartAdded(false), 1500);
  };

  if (!product) return null;

  const disc = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : null;

  const waOrderUrl = (q) => `https://wa.me/${product.whatsapp}?text=${encodeURIComponent(
    `Hi! I want to order:\n*${product.name}*\nQty: ${q}\nPrice: ₹${product.price}\nPieces: ${product.pieces} pcs\nPlease confirm availability.`
  )}`;

  const modes = [
    { id: 'photo', label: 'Photo', icon: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg> },
    { id: '360', label: '360°', icon: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m-9 9a9 9 0 019-9"/></svg> },
    { id: 'unbox', label: 'Unbox', icon: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg> },
    { id: 'closeup', label: 'Close-up', icon: <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35" strokeLinecap="round"/></svg> }
  ];

  return (
    <div className="detail-page open">
      <nav className="detail-navbar">
        <button className="detail-navbar__back" onClick={() => showPage('home')}>
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back
        </button>
        <a className="detail-navbar__logo" href="#" onClick={e => { e.preventDefault(); showPage('home'); }}>
          <img src="images/logo.png" alt="BASANTI" onError={e => { e.target.style.display = 'none'; }} />
        </a>
        <a className="detail-navbar__shop btn-outline" href={waOrderUrl(qty)} target="_blank" rel="noopener">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
          Order Now
        </a>
      </nav>

      <div className="detail-body">
        <div className="detail-left">
          <div className="viewer-mode-bar">
            {modes.map(m => (
              <button key={m.id} className={`viewer-mode-btn${viewMode === m.id ? ' active' : ''}`} onClick={() => setViewMode(m.id)}>
                {m.icon} {m.label}
              </button>
            ))}
          </div>

          {viewMode === 'photo' ? (
            <div className="detail-photo-panel">
              <div className="detail-main-img">
                <img src={product.images[imgIdx]} alt={product.name} id="detailMainImgEl" />
              </div>
              <div className="detail-thumbs">
                {product.images.map((img, i) => (
                  <div key={i} className={`detail-thumb${i === imgIdx ? ' active' : ''}`} onClick={() => setImgIdx(i)}>
                    <img src={img} alt={product.name} loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="detail-3d-panel">
              <div className="viewer3d-wrap">
                <Suspense fallback={<div style={{ color: 'rgba(200,130,74,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>Loading 3D...</div>}>
                  <Viewer3D accentColor={product.accentColor} mode={viewMode} />
                </Suspense>
                <div className="viewer3d-hint">
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
                  Drag to rotate · Scroll to zoom
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="detail-right">
          <div className="detail-breadcrumb">
            <span onClick={() => showPage('home')} style={{ cursor: 'pointer' }}>Home</span>
            <span> / </span>
            <span onClick={() => showPage('collections')} style={{ cursor: 'pointer' }}>{product.category}</span>
            <span> / </span>
            <span>{product.name}</span>
          </div>

          {product.badge && <span className="badge-pill" style={{ marginBottom: '14px', display: 'inline-block' }}>{product.badge}</span>}
          <h1 className="detail-title">{product.name}</h1>

          <div className="detail-rating">
            <div style={{ display: 'flex', gap: '2px' }}><Stars rating={product.rating} /></div>
            <span className="detail-reviews">({product.reviewCount} reviews)</span>
          </div>

          <div className="detail-price">
            <span className="detail-current">₹{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice && <span className="detail-original">₹{product.originalPrice.toLocaleString('en-IN')}</span>}
            {disc && <span className="badge-pill" style={{ fontSize: '12px' }}>{disc}% OFF</span>}
          </div>

          <p className="detail-desc">{product.description}</p>

          <div className="detail-meta">
            <div className="detail-meta-item"><strong>Pieces</strong><span>{product.pieces} pcs</span></div>
            <div className="detail-meta-item"><strong>Material</strong><span>{product.material}</span></div>
            <div className="detail-meta-item"><strong>Category</strong><span>{product.category}</span></div>
            <div className="detail-meta-item"><strong>Stock</strong><span style={{ color: '#4caf50' }}>● In Stock</span></div>
          </div>

          <div className="detail-features">
            <h4>Features</h4>
            <ul>
              {product.features.map((f, i) => (
                <li key={i}>
                  <svg width="14" height="14" fill="none" stroke="#c8824a" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="detail-qty">
            <label>Quantity</label>
            <div className="qty-box">
              <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span className="qty-val">{qty}</span>
              <button className="qty-btn" onClick={() => setQty(q => q + 1)}>+</button>
            </div>
          </div>

          <div className="detail-actions">
            <button
              className={`detail-cart-btn${cartAdded ? ' detail-cart-btn--added' : ''}`}
              onClick={handleAddToCart}
            >
              {cartAdded ? (
                <>
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Added to Cart!
                </>
              ) : (
                <>
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
                  </svg>
                  Add to Cart
                </>
              )}
            </button>
            <a className="wa-order-btn" href={waOrderUrl(qty)} target="_blank" rel="noopener">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Order on WhatsApp
            </a>
            <button className="btn-outline detail-back-btn" onClick={() => showPage('collections')}>View All Collections</button>
          </div>
        </div>
      </div>

      <footer className="detail-footer">
        <div className="detail-footer__inner">
          <div className="detail-footer__brand">
            <span className="detail-footer__logo">◈ BASANTI</span>
            <p>Luxury dinner sets crafted for those who appreciate the finest things in life.</p>
          </div>
          <div className="detail-footer__links">
            <h5>Quick Links</h5>
            <a href="#" onClick={e => { e.preventDefault(); showPage('home'); }}>Home</a>
            <a href="#" onClick={e => { e.preventDefault(); showPage('collections'); }}>Collections</a>
            <a href="https://wa.me/917880087088" target="_blank" rel="noopener">Contact Us</a>
          </div>
          <div className="detail-footer__links">
            <h5>Policies</h5>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Refund Policy</a>
          </div>
          <div className="detail-footer__contact">
            <h5>Get In Touch</h5>
            <a href="https://wa.me/917880087088" target="_blank" rel="noopener" className="detail-footer__wa">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              +91 78800 87088
            </a>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px', marginTop: '8px' }}>Mon–Sat, 10am–7pm</p>
          </div>
        </div>
        <div className="detail-footer__copy">© 2025 BASANTI. All rights reserved. Crafted with ♥ in India.</div>
      </footer>
    </div>
  );
}
