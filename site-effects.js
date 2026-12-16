(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('is-loading');

  function siapNavigasi() {
    const nav = document.getElementById('site-nav');
    const toggle = document.getElementById('nav-toggle');
    const panel = document.getElementById('nav-panel');
    if (!nav || !toggle || !panel) return;

    let terkunci = false;
    const setTerbuka = open => {
      nav.dataset.open = String(open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Tutup navigasi' : 'Buka navigasi');
      panel.setAttribute('aria-hidden', String(!open));
    };
    const tutup = restoreFocus => {
      const shouldRestore = restoreFocus && panel.contains(document.activeElement);
      terkunci = false;
      setTerbuka(false);
      if (shouldRestore) toggle.focus();
    };
    nav.dataset.open = 'false';
    panel.setAttribute('aria-hidden', 'true');
    toggle.addEventListener('click', () => {
      if (terkunci) tutup(true);
      else {
        terkunci = true;
        setTerbuka(true);
      }
    });
    nav.addEventListener('pointerenter', () => { if (matchMedia('(pointer: fine)').matches) setTerbuka(true); });
    nav.addEventListener('pointerleave', () => { if (!terkunci && !nav.matches(':focus-within')) setTerbuka(false); });
    nav.addEventListener('focusin', () => setTerbuka(true));
    nav.addEventListener('focusout', event => { if (!terkunci && !nav.contains(event.relatedTarget)) setTerbuka(false); });
    panel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => tutup(false)));
    const internalChoices = [...panel.querySelectorAll('.side-choice[href^="#"]')];
    const updateActiveChoice = () => {
      if (!internalChoices.length) return;
      let current = null;
      internalChoices.forEach(link => {
        const section = document.querySelector(link.getAttribute('href'));
        if (!section) return;
        const top = section.getBoundingClientRect().top;
        if (top <= innerHeight * .36 && (!current || top > current.top)) current = { link, top };
      });
      internalChoices.forEach(link => link.removeAttribute('aria-current'));
      if (current) current.link.setAttribute('aria-current', 'location');
    };
    addEventListener('scroll', updateActiveChoice, { passive: true });
    addEventListener('resize', updateActiveChoice);
    updateActiveChoice();
    document.addEventListener('click', event => {
      if (nav.dataset.open === 'true' && !nav.contains(event.target)) tutup();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.dataset.open === 'true') tutup(true);
    });
  }

  function siapMagnetik() {
    if (reduceMotion || matchMedia('(pointer: coarse)').matches || !window.gsap || typeof window.gsap.quickTo !== 'function') return;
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

  try {
    siapNavigasi();
    siapMagnetik();
    siapSorotanJudul();
    siapReveal();
  } catch (error) {
    console.warn('Efek tambahan dilewati agar halaman tetap dapat digunakan.', error);
  }
  const tunggu = document.readyState === 'complete' ? Promise.resolve() : new Promise(resolve => addEventListener('load', resolve, { once: true }));
  tunggu.then(() => setTimeout(selesaiMemuat, reduceMotion ? 120 : 500));
})();
