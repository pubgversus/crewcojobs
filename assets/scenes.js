/* Layered pictures that parallax by scroll position: .pic-layers cards (services rows) and
   .subhero-photo heroes on hire/work pages. Loaded after site.js. */
(() => {
  const q = s => [...document.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;
  const cards = q('.pic-layers');
  const items = cards.map(c => ({ c, layers: q('.layer').filter(l => c.contains(l)).map(el => ({ el, depth: +el.dataset.depth || 0 })) }));
  if (!items.length) return;
  let raf = 0;
  const update = () => {
    raf = 0; const vh = innerHeight, narrow = innerWidth <= 900;
    items.forEach(({ c, layers }) => {
      const r = c.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = (vh - r.top) / (vh + r.height);                     // 0 when entering from below, 1 when leaving at top
      layers.forEach(({ el, depth }) => { el.style.transform = 'translate3d(0, ' + ((p - .5) * depth * (narrow ? 60 : 110)) + 'px, 0) scale(' + (1 + depth * .05) + ')'; });
    });
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick); kick();
})();
