import { useEffect, useRef } from 'react';

export default function About() {
  const wrapRef = useRef(null);
  const stickyRef = useRef(null);

  useEffect(() => {
    const statNums = document.querySelectorAll('.stat-card__num[data-target]');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = el.dataset.target;
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const end = parseInt(target);
        const step = Math.ceil(end / 60);
        const timer = setInterval(() => {
          current = Math.min(current + step, end);
          el.textContent = current + suffix;
          if (current >= end) clearInterval(timer);
        }, 25);
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });
    statNums.forEach(el => obs.observe(el));

    // Reveal observer
    const revObs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); revObs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    wrapRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right, [data-reveal]').forEach(el => revObs.observe(el));

    // Cube flip on scroll
    const onScroll = () => {
      const wrap = wrapRef.current;
      const sticky = stickyRef.current;
      if (!wrap || !sticky) return;
      const face = sticky.querySelector('section');
      if (!face) return;
      const wrapTop = wrap.getBoundingClientRect().top;
      const vh = window.innerHeight;
      const raw = (vh - wrapTop) / vh;
      const progress = Math.min(1, Math.max(0, raw));
      const ease = 1 - Math.pow(1 - progress, 3);
      face.style.transform = `rotateX(${90 - ease * 90}deg)`;
      face.style.opacity = String(Math.min(1, progress / 0.5));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      obs.disconnect();
      revObs.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="cube-flip-wrap" id="aboutFlipWrap" ref={wrapRef}>
      <div className="cube-flip-sticky" id="aboutFlipSticky" ref={stickyRef}>
        <section className="about" id="about">
          <video className="about__bg-video" src="about.mp4" autoPlay muted loop playsInline></video>
          <div className="about__bg-overlay"></div>
          <div className="about__inner">
            <div className="about__intro">
              <div className="about__intro-text">
                <span className="section-label">Our Story</span>
                <h2>Where Luxury Meets<br /><span className="text-gold text-rose-gold">The Art of Dining</span></h2>
                <div className="divider" style={{ margin: '20px 0' }}></div>
                <p>BASANTI was born from a passion for transforming everyday meals into extraordinary experiences. We believe the table you set reflects the care you bring to every occasion — from quiet family dinners to grand celebrations. Our curated collections are sourced from the finest artisans worldwide, bringing together centuries-old craftsmanship and modern design sensibility. Each set tells a story of beauty, heritage, and the joy of gathering together.</p>
                <div className="about__signature">
                  <img src="images/logo.png" alt="BASANTI" style={{ marginLeft: '5%', height: '43px', width: 'auto', display: 'block' }} />
                </div>
              </div>
              <div className="about__intro-right">
                <div className="about__stats-row">
                  <div className="stat-card stat-card--intro">
                    <span className="stat-card__num" data-target="10" data-suffix="+">0+</span>
                    <span className="stat-card__lbl">Years of Excellence</span>
                  </div>
                  <div className="stat-card stat-card--intro">
                    <span className="stat-card__num" data-target="500" data-suffix="+">0+</span>
                    <span className="stat-card__lbl">Happy Customers</span>
                  </div>
                  <div className="stat-card stat-card--intro">
                    <span className="stat-card__num" data-target="6" data-suffix="">0</span>
                    <span className="stat-card__lbl">Unique Collections</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="about__features">
              {[
                { icon: '◈', title: 'Master Craftsmanship', text: 'Every piece is hand-inspected and crafted by artisans with decades of experience in fine tableware.' },
                { icon: '✦', title: 'Premium Materials', text: 'We source only the finest bone china, porcelain, and stoneware from trusted heritage manufacturers.' },
                { icon: '⬡', title: 'Timeless Design', text: 'Our collections blend classical elegance with contemporary sensibility for the modern home.' },
                { icon: '◉', title: 'Luxury Gifting', text: 'Every set arrives in signature gift packaging, perfect for weddings, anniversaries, and corporate gifts.' }
              ].map((f, i) => (
                <div className="feature-card" key={i}>
                  <div className="feature-card__icon">{f.icon}</div>
                  <h4 className="feature-card__title">{f.title}</h4>
                  <p className="feature-card__text">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
