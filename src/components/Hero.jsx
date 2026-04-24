import { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

export default function Hero() {
  const { showPage } = useApp();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.4,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      o: Math.random() * 0.35 + 0.08
    }));

    let rafId;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,130,74,${p.o})`;
        ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });
      rafId = requestAnimationFrame(draw);
    }
    draw();

    const visChange = () => {
      if (document.hidden) cancelAnimationFrame(rafId);
      else rafId = requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', visChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', visChange);
    };
  }, []);

  return (
    <section className="hero" id="hero">
      <canvas className="hero__canvas" ref={canvasRef}></canvas>
      <div className="hero__content">
        <span className="hero__label"></span>
        <h1 className="hero__title"><br /><span className="text-gold text-rose-gold"></span></h1>
        <p className="hero__subtitle"></p>
        <div className="hero__cta">
          <button className="btn-primary" onClick={() => showPage('collections')}>
            Shop Now
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" />
            </svg>
          </button>
          <button className="btn-outline" onClick={() => document.getElementById('aboutFlipWrap')?.scrollIntoView({ behavior: 'smooth' })}>
            Our Story
          </button>
        </div>
        <div className="hero__scroll-hint">
          <div className="hero__scroll-line"></div>
          <span>Scroll to explore</span>
        </div>
      </div>
      <div className="hero__stats">
        <div className="hero__stat"><span className="hero__stat-num">1000+</span><span className="hero__stat-lbl">Happy Customers</span></div>
        <div className="hero__stat"><span className="hero__stat-num">6</span><span className="hero__stat-lbl">Collections</span></div>
        <div className="hero__stat"><span className="hero__stat-num">100%</span><span className="hero__stat-lbl">Premium Quality</span></div>
        <div className="hero__stat"><span className="hero__stat-num">24/7</span><span className="hero__stat-lbl">Support</span></div>
      </div>
    </section>
  );
}
