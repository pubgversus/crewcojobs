/* Scroll scenes: layered photos that parallax by scroll progress, with a card that reveals.
   Also powers the layered sub-page heroes (.subhero-photo) on hire/work pages. Loaded after site.js. */
(() => {
  const q = s => [...document.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scenes = q('.scene');
  if (reduceMotion) { scenes.forEach(s => s.classList.add('in')); return; }
  const items = scenes.map(s => ({ s, layers: q.call(null, '.layer').filter(l => s.contains(l)).map(el => ({ el, depth: +el.dataset.depth || 0 })) }));
  let raf = 0;
  const update = () => {
    raf = 0; const vh = innerHeight, narrow = innerWidth <= 900;
    items.forEach(({ s, layers }) => {
      const r = s.getBoundingClientRect();
      const p = narrow ? Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height))) : Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      if (r.top < vh * .85 && r.bottom > 0) s.classList.add('in');
      layers.forEach(({ el, depth }) => { el.style.transform = 'translate3d(0, ' + ((p - .5) * depth * (narrow ? 90 : 160)) + 'px, 0) scale(' + (1 + depth * .05) + ')'; });
    });
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(update); };
  if (items.length) { addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick); kick(); }
})();
