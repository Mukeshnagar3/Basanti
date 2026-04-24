import { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../data/products';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const goto = (i) => setCurrent(i);
  const prev = () => setCurrent(c => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setCurrent(c => (c + 1) % TESTIMONIALS.length);

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % TESTIMONIALS.length), 4500);
    return () => clearInterval(t);
  }, []);

  const t = TESTIMONIALS[current];

  return (
    <section className="testimonials" id="testimonials">
      <div className="section-header reveal">
        <span className="section-label">Client Stories</span>
        <h2 className="section-title">Loved by Thousands<br /><span className="text-gold text-rose-gold">Trusted Worldwide</span></h2>
        <div className="divider"></div>
      </div>
      <div className="testimonials__inner">
        <div className="testimonial-card reveal">
          <span className="testimonial-card__quote">"</span>
          <div className="testimonial-slide active">
            <p className="testimonial-card__text">{t.text}</p>
            <div className="testimonial-card__product">
              <span className="testimonial-card__product-label">Set ordered:</span> {t.product}
            </div>
            <div className="testimonial-card__author-row">
              <div className="testimonial-card__avatar">{t.avatar}</div>
              <div>
                <div className="testimonial-card__author">{t.name}</div>
                <div className="testimonial-card__meta">{t.role} · {t.location}</div>
              </div>
              <div className="testimonial-card__stars" style={{ marginLeft: 'auto' }}>{'★'.repeat(t.rating)}</div>
            </div>
          </div>
        </div>
        <div className="testimonials__nav">
          <button className="testimonials__arrow" onClick={prev}>‹</button>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {TESTIMONIALS.map((_, i) => (
              <button key={i} className={`testimonials__dot${i === current ? ' active' : ''}`} onClick={() => goto(i)} />
            ))}
          </div>
          <button className="testimonials__arrow" onClick={next}>›</button>
        </div>
      </div>
    </section>
  );
}
