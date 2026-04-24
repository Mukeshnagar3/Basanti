import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useCart } from '../context/CartContext';

function Stars({ rating }) {
  return Array.from({ length: 5 }, (_, i) => (
    <span key={i} className={i < Math.round(rating) ? 'pcard__star-on' : 'pcard__star-off'}>★</span>
  ));
}

export default function ProductCard({ product, index }) {
  const { showPage } = useApp();
  const { addToCart } = useCart();
  const [view, setView] = useState('photo');
  const [imgIdx, setImgIdx] = useState(0);
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const disc = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const waUrl = `https://wa.me/${product.whatsapp}?text=${encodeURIComponent(
    `Hi! I'm interested in:\n*${product.name}*\nPrice: ₹${product.price}\nPieces: ${product.pieces} pcs`
  )}`;

  return (
    <div
      className="pcard reveal"
      style={{ animationDelay: `${index * 0.1}s` }}
      onClick={() => showPage('detail', product.id)}
    >
      <div className="pcard__visual">
        <div className="pcard__badge-row">
          {product.badge && <span className="pcard__badge">{product.badge}</span>}
          {disc && <span className="pcard__disc">-{disc}%</span>}
        </div>
        <div className="pcard__basanti">
          <span className="pcard__basanti-logo">◈</span>
          <span className="pcard__basanti-name">BASANTI</span>
          <span className="pcard__basanti-dot"></span>
          <span className="pcard__basanti-tag">{product.category}</span>
        </div>
        <div className="pcard__view-toggle" onClick={e => e.stopPropagation()}>
          <button className={`pcard__toggle-btn${view === 'photo' ? ' active' : ''}`} onClick={() => setView('photo')}>Photo</button>
          <button className={`pcard__toggle-btn${view === '3d' ? ' active' : ''}`} onClick={() => setView('3d')}>3D</button>
        </div>

        {view === 'photo' ? (
          <div className="pcard__photo-view">
            <img className="pcard__img" src={product.images[imgIdx]} alt={product.name} loading="lazy" />
            <div className="pcard__photo-dots">
              {product.images.map((_, di) => (
                <button
                  key={di}
                  className={`pcard__photo-dot${di === imgIdx ? ' active' : ''}`}
                  onClick={e => { e.stopPropagation(); setImgIdx(di); }}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="pcard__3d-view" style={{ display: 'block', width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
            <div className="pcard__3d-placeholder">
              <div className="pcard__3d-icon">◈</div>
              <span style={{ fontSize: '11px', letterSpacing: '2px', color: 'rgba(200,130,74,0.5)' }}>3D VIEW</span>
              <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.2)' }}>Coming soon</span>
            </div>
          </div>
        )}
        <div className="pcard__shimmer"></div>
      </div>
      <div className="pcard__body">
        <div className="pcard__meta">
          <span className="pcard__cat">{product.category}</span>
          <span className="pcard__pieces">{product.pieces} pcs</span>
        </div>
        <h3 className="pcard__name">{product.name}</h3>
        <div className="pcard__stamp">
          <span className="pcard__stamp-icon">◈</span>
          <span className="pcard__stamp-text">Authentic BASANTI Collection</span>
        </div>
        <p className="pcard__desc">{product.shortDescription}</p>
        <div className="pcard__stars">
          <Stars rating={product.rating} />
          <span className="pcard__rating-num">{product.rating.toFixed(1)}</span>
        </div>
        <div className="pcard__price-row">
          <div>
            <span className="pcard__price">₹{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice && (
              <span className="pcard__orig">₹{product.originalPrice.toLocaleString('en-IN')}</span>
            )}
          </div>
          <button
            className={`pcard__cart-btn${added ? ' pcard__cart-btn--added' : ''}`}
            onClick={handleAddToCart}
            title="Add to Cart"
          >
            {added ? (
              <>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Added!
              </>
            ) : (
              <>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
                </svg>
                Add to Cart
              </>
            )}
          </button>
        </div>
        <div className="pcard__hover-cta">View in 4D →</div>
      </div>
    </div>
  );
}
