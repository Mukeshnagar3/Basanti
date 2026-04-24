import { useEffect, useRef } from 'react';

export function useScrollEffects(page) {
  const bgVideoRef = useRef(null);
  const s56VideoRef = useRef(null);

  useEffect(() => {
    if (page !== 'home') return;

    const bgVideo = document.getElementById('bgVideo');
    const s56Video = document.getElementById('s56Video');
    const bgOverlay = document.getElementById('bgVideoOverlay');
    const heroContent = document.querySelector('.hero__content');
    const heroStats = document.querySelector('.hero__stats');
    const s56Wrap = document.getElementById('sections56Wrap');

    if (bgVideo) {
      const ready = () => { bgVideo.pause(); bgVideo.currentTime = 0; };
      if (bgVideo.readyState >= 1) ready();
      else bgVideo.addEventListener('loadedmetadata', ready, { once: true });
    }
    if (s56Video) {
      const ready = () => { s56Video.pause(); s56Video.currentTime = 0; };
      if (s56Video.readyState >= 1) ready();
      else s56Video.addEventListener('loadedmetadata', ready, { once: true });
    }

    // Reveal observer
    const revObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('revealed'); revObs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, [data-reveal]').forEach(el => revObs.observe(el));

    let bgZone = 0;
    function recalcBgZone() {
      const productsEl = document.getElementById('products');
      bgZone = productsEl
        ? productsEl.getBoundingClientRect().bottom + window.scrollY
        : window.innerHeight * 2;
    }
    recalcBgZone();

    let ticking = false;
    function onScrollFrame() {
      const scrolled = window.scrollY;
      const vh = window.innerHeight;

      // bgVideo scrub
      if (bgVideo && bgVideo.duration) {
        const progress = Math.min(1, Math.max(0, scrolled / bgZone));
        bgVideo.currentTime = progress * bgVideo.duration;
        const pastZone = scrolled > bgZone;
        bgVideo.style.opacity = pastZone ? '0' : '1';
        bgVideo.style.transform = `scale(${1 + progress * 0.08})`;
        if (bgOverlay) bgOverlay.style.opacity = pastZone ? '0' : '1';
      }

      // Hero parallax
      if (heroContent) {
        const rate = scrolled * 0.18;
        const opacity = Math.max(0, 1 - scrolled / (vh * 0.55));
        heroContent.style.transform = `translateY(-${rate}%)`;
        heroContent.style.opacity = String(opacity);
        if (heroStats) heroStats.style.opacity = String(opacity);
      }

      // S56 video scrub
      if (s56Video && s56Wrap && s56Video.duration) {
        const rect = s56Wrap.getBoundingClientRect();
        const wrapTop = rect.top + scrolled;
        const wrapBot = rect.bottom + scrolled;
        const inZone = scrolled + vh > wrapTop && scrolled < wrapBot;
        s56Video.style.opacity = inZone ? '1' : '0';
        if (inZone) {
          const p = Math.min(1, Math.max(0, (scrolled + vh - wrapTop) / (wrapBot - wrapTop + vh)));
          s56Video.currentTime = p * s56Video.duration;
        }
      }

      ticking = false;
    }

    const onScroll = () => {
      if (!ticking) { requestAnimationFrame(onScrollFrame); ticking = true; }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => { recalcBgZone(); onScrollFrame(); }, { passive: true });
    onScrollFrame();

    return () => {
      window.removeEventListener('scroll', onScroll);
      revObs.disconnect();
    };
  }, [page]);
}
