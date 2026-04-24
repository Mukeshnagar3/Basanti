import { useState, useEffect, useRef, useCallback } from 'react';
import { GALLERY_IMAGES } from '../data/products';

export default function Gallery() {
  const [idx, setIdx] = useState(0);
  const [opacity, setOpacity] = useState(1);
  const rafRef = useRef(null);
  const startRef = useRef(null);

  const goto = useCallback((i) => {
    setOpacity(0);
    setTimeout(() => {
      setIdx(i);
      setOpacity(1);
    }, 200);
  }, []);

  const next = useCallback(() => goto((idx + 1) % GALLERY_IMAGES.length), [idx, goto]);
  const prev = useCallback(() => goto((idx - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length), [idx, goto]);

  // Auto-progress
  useEffect(() => {
    const duration = 3000;
    const step = (ts) => {
      if (!startRef.current) startRef.current = ts;
      const elapsed = ts - startRef.current;
      if (elapsed >= duration) {
        startRef.current = null;
        setIdx(i => (i + 1) % GALLERY_IMAGES.length);
      } else {
        rafRef.current = requestAnimationFrame(step);
      }
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [idx]);

  const img = GALLERY_IMAGES[idx];

  return (
    <div className="cube-flip-wrap gallery-flip-wrap" id="galleryFlipWrap">
      <div className="cube-flip-sticky gallery-flip-sticky" id="galleryFlipSticky">
        <section className="gallery" id="gallery">
          <div className="blur-divider"></div>
          <video className="gallery__bg-video" src="gallery.mp4" autoPlay muted loop playsInline></video>
          <div className="gallery__bg-overlay"></div>
          <div className="section-header">
            <span className="section-label">Visual Journey</span>
            <p className="plpl"></p>
            <h2 className="section-title"><br /><span className="text-gold text-rose-gold">Gallery</span></h2>
            <p className="section-subtitle">Every piece, a masterpiece. Explore the artistry behind our collections.</p>
          </div>
          <div className="gallery__inner">
            <div className="gallery__main">
              <img
                className="gallery__main-img"
                src={img.src}
                alt={img.alt}
                style={{ opacity, transition: 'opacity 0.3s' }}
              />
              <div className="gallery__corner gallery__corner--tl"></div>
              <div className="gallery__corner gallery__corner--tr"></div>
              <div className="gallery__corner gallery__corner--bl"></div>
              <div className="gallery__corner gallery__corner--br"></div>
              <div className="gallery__caption">{String(idx + 1).padStart(2, '0')} — {img.alt}</div>
              <div className="gallery__progress" style={{ width: '0%' }}></div>
              <button className="gallery__arrow gallery__arrow--left" onClick={prev}>‹</button>
              <button className="gallery__arrow gallery__arrow--right" onClick={next}>›</button>
            </div>
            <div className="gallery__thumbs">
              {GALLERY_IMAGES.map((g, i) => (
                <div key={i} className={`gallery__thumb${i === idx ? ' active' : ''}`} onClick={() => goto(i)}>
                  <img src={g.src} alt={g.alt} loading="lazy" />
                </div>
              ))}
            </div>
            <div className="gallery__nav">
              {GALLERY_IMAGES.map((_, i) => (
                <button key={i} className={`gallery__dot${i === idx ? ' active' : ''}`} onClick={() => goto(i)} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
