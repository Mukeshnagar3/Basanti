import { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';

export default function Products() {
  const { showPage } = useApp();
  const sectionRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right, [data-reveal]').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="products" id="products" ref={sectionRef}>
      <div className="products__container">
        <div className="section-header reveal">
          <span className="section-label">Our Collections</span>
          <h2 className="section-title reveal-left">
            Discover Luxury<br /><span className="text-gold text-rose-gold">Dinner Sets</span>
          </h2>
          <p className="section-subtitle reveal">
            Each collection is thoughtfully designed to transform your dining experience into an unforgettable celebration.
          </p>
        </div>
        <div className="products__grid">
          {PRODUCTS.slice(0, 3).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
        <div className="products__view-all reveal">
          <button className="btn-outline" onClick={() => showPage('collections')}>
            View All Collections
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
