(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('is-loading');

  function siapNavigasi() {
    const nav = document.getElementById('site-nav');
    const toggle = document.getElementById('nav-toggle');
    const panel = document.getElementById('nav-panel');
    const accordionToggle = document.getElementById('nav-accordion-toggle');
    const accordionPanel = document.getElementById('nav-accordion-panel');
    if (!nav || !toggle || !panel) return;

    let terkunci = false;
    const setTerbuka = open => {
      nav.dataset.open = String(open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Tutup navigasi' : 'Buka navigasi');
    };
    const tutup = () => { terkunci = false; setTerbuka(false); };
    nav.dataset.open = 'false';
    toggle.addEventListener('click', () => {
      terkunci = !terkunci;
      setTerbuka(terkunci);
    });
    nav.addEventListener('pointerenter', () => { if (matchMedia('(pointer: fine)').matches) setTerbuka(true); });
    nav.addEventListener('pointerleave', () => { if (!terkunci && !nav.matches(':focus-within')) setTerbuka(false); });
    nav.addEventListener('focusin', () => setTerbuka(true));
    nav.addEventListener('focusout', event => { if (!terkunci && !nav.contains(event.relatedTarget)) setTerbuka(false); });
    if (accordionToggle && accordionPanel) accordionToggle.addEventListener('click', () => {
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
    document.querySelectorAll('.hero .btn, .hero [data-magnetic]').forEach(node => {
      const xTo = gsap.quickTo(node, 'x', { duration: 1, ease: 'elastic.out(1, 0.3)' });
      const yTo = gsap.quickTo(node, 'y', { duration: 1, ease: 'elastic.out(1, 0.3)' });
      node.addEventListener('pointermove', event => {
        const rect = node.getBoundingClientRect();
        xTo((event.clientX - rect.left - rect.width / 2) * .35);
        yTo((event.clientY - rect.top - rect.height / 2) * .35);
      });
      node.addEventListener('pointerleave', () => {
        xTo(0);
        yTo(0);
      });
    });
  }

  function siapSorotanJudul() {
    if (reduceMotion || matchMedia('(pointer: coarse)').matches) return;
    document.addEventListener('pointermove', event => {
      const node = event.target.closest('h1, h2, h3');
      if (!node) return;
      node.classList.add('cursor-title', 'cursor-title--active');
      const rect = node.getBoundingClientRect();
      node.style.setProperty('--title-x', `${event.clientX - rect.left}px`);
      node.style.setProperty('--title-y', `${event.clientY - rect.top}px`);
    });
    document.addEventListener('pointerout', event => {
      if (event.target.matches('h1, h2, h3') && !event.target.contains(event.relatedTarget)) event.target.classList.remove('cursor-title--active');
    });
  }

  function siapReveal() {
    const targets = [...document.querySelectorAll('.hero .copy, .hero .hint, main > section.sec')];
    if (!targets.length) return;
    targets.forEach(node => node.classList.add('reveal-section'));
    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach(node => node.classList.add('is-revealed'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    }, { threshold: .14, rootMargin: '0px 0px -8% 0px' });
    targets.forEach(node => observer.observe(node));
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
  siapSorotanJudul();
  siapReveal();
  const tunggu = document.readyState === 'complete' ? Promise.resolve() : new Promise(resolve => addEventListener('load', resolve, { once: true }));
  tunggu.then(() => setTimeout(selesaiMemuat, reduceMotion ? 120 : 2200));
})();
