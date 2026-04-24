import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import ProductCard from './ProductCard';

const CATEGORIES = ['All', 'Premium', 'Classic', 'Modern', 'Vintage', 'Exclusive'];

export default function CollectionsPage() {
  const { products } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('newest');

  const filtered = useMemo(() => {
    let list = [...products];
    if (category !== 'All') list = list.filter(p => p.category === category);
    if (search) list = list.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.shortDescription.toLowerCase().includes(search.toLowerCase())
    );
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, category, sort]);

  return (
    <div className="collections-page open">
      <div className="collections-page__header">
        <div className="collections-page__header-bg"></div>
        <div className="collections-page__orb collections-page__orb--1"></div>
        <div className="collections-page__orb collections-page__orb--2"></div>
      </div>

      <div className="collections-filter">
        <div className="collections-filter__inner">
          <div className="collections-filter__search">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              className="collections-filter__search-input"
              placeholder="Search collections..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="collections-filter__categories">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                type="button"
                className={`collections-cat-btn${category === cat ? ' active' : ''}`}
                onClick={() => setCategory(cat)}
              >{cat}</button>
            ))}
          </div>
          <select
            className="collections-filter__sort"
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      <section className="collections-products">
        <div className="collections-products__shimmer" aria-hidden="true"></div>
        <div className="collections-products__glow collections-products__glow--1"></div>
        <div className="collections-products__glow collections-products__glow--2"></div>
        <div className="collections-products__inner">
          <div className="section-header">
            <span className="section-label">Our Collections</span>
            <h2 className="section-title">Discover Luxury<br /><span className="text-gold text-rose-gold">Dinner Sets</span></h2>
            <p className="section-subtitle">Each collection is thoughtfully designed to transform your dining experience into an unforgettable celebration.</p>
          </div>
          <div className="products__grid collections-products__grid">
            {filtered.length === 0 ? (
              <p style={{ gridColumn: '1/-1', textAlign: 'center', color: 'rgba(255,255,255,0.4)', padding: '60px 0' }}>
                No products found.
              </p>
            ) : filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
