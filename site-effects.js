(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('is-loading');

  function siapNavigasi() {
    const nav = document.getElementById('site-nav');
    const toggle = document.getElementById('nav-toggle');
    const panel = document.getElementById('nav-panel');
    const accordionToggle = document.getElementById('nav-accordion-toggle');
    const accordionPanel = document.getElementById('nav-accordion-panel');
    if (!nav || !toggle || !panel || !accordionToggle || !accordionPanel) return;

    const tutup = () => {
      nav.dataset.open = 'false';
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Buka navigasi');
    };
    toggle.addEventListener('click', () => {
      const open = nav.dataset.open === 'true';
      nav.dataset.open = String(!open);
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Buka navigasi' : 'Tutup navigasi');
    });
    accordionToggle.addEventListener('click', () => {
      const open = accordionToggle.getAttribute('aria-expanded') === 'true';
      accordionToggle.setAttribute('aria-expanded', String(!open));
      accordionPanel.hidden = open;
    });
    panel.querySelectorAll('a').forEach(link => link.addEventListener('click', tutup));
    document.addEventListener('click', event => {
      if (nav.dataset.open === 'true' && !nav.contains(event.target)) tutup();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') tutup();
    });
  }

  function siapMagnetik() {
    if (reduceMotion || matchMedia('(pointer: coarse)').matches) return;
    const terpasang = new WeakSet();
    const pasang = () => {
      document.querySelectorAll('.btn, .side-toggle, .side-brand, .quiz-back').forEach(node => {
        if (terpasang.has(node)) return;
        terpasang.add(node);
        node.addEventListener('pointermove', event => {
          const rect = node.getBoundingClientRect();
          const x = (event.clientX - rect.left - rect.width / 2) * .12;
          const y = (event.clientY - rect.top - rect.height / 2) * .12;
          node.style.setProperty('--mag-x', x.toFixed(1) + 'px');
          node.style.setProperty('--mag-y', y.toFixed(1) + 'px');
          node.classList.add('is-magnetic');
        });
        node.addEventListener('pointerleave', () => {
          node.style.setProperty('--mag-x', '0px');
          node.style.setProperty('--mag-y', '0px');
          node.classList.remove('is-magnetic');
        });
      });
    };
    pasang();
    new MutationObserver(pasang).observe(document.body, { childList: true, subtree: true });
  }

  function selesaiMemuat() {
    const loading = document.getElementById('loading-screen');
    if (!loading) return;
    loading.classList.add('is-done');
    document.documentElement.classList.remove('is-loading');
    setTimeout(() => loading.remove(), reduceMotion ? 0 : 480);
  }

  siapNavigasi();
  siapMagnetik();
  const tunggu = document.readyState === 'complete' ? Promise.resolve() : new Promise(resolve => addEventListener('load', resolve, { once: true }));
  tunggu.then(() => setTimeout(selesaiMemuat, reduceMotion ? 120 : 900));
})();
