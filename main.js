// Isi pameran dan kuis ada di data.js.
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const Gerak = { on: !RM };
const LITE = matchMedia('(max-width: 700px)').matches;
const cssStr = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const cssHex = v => parseInt(cssStr(v).slice(1), 16);
const daftarLottie = [], gantiSkema = [];
const TIER = { Emas: cssStr('--emas'), Perak: cssStr('--perak'), Perunggu: cssStr('--perunggu') };
const warna = m => TIER[m.medali] || TIER.Emas;
const $ = id => document.getElementById(id);
gsap.registerPlugin(ScrollTrigger);

let lenis = null;
if (!RM) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
document.querySelectorAll('[data-scr]').forEach(a => {
  a.addEventListener('click', e => {
    const el = document.querySelector(a.getAttribute('href'));
    if (!el) return;
    e.preventDefault();
    lenis ? lenis.scrollTo(el, { offset: -70 }) : el.scrollIntoView();
  });
});

const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=?/<>';
function scramble(el, text, dur) {
  text = text || el.dataset.final;
  if (RM) { el.textContent = text; return; }
  if (el._tw) el._tw.kill();
  const o = { p: 0 };
  el._tw = gsap.to(o, {
    p: 1, duration: dur || 1.1, ease: 'none',
    onUpdate() {
      const n = Math.floor(o.p * text.length);
      let s = '';
      for (let i = 0; i < text.length; i++) s += (i < n || text[i] === ' ') ? text[i] : CH[Math.floor(Math.random() * CH.length)];
      el.textContent = s;
    },
    onComplete() { el.textContent = text; }
  });
}
document.querySelectorAll('[data-scramble]').forEach(el => {
  el.dataset.final = el.textContent;
  el.setAttribute('aria-label', el.textContent);
  el.style.minHeight = el.offsetHeight + 'px';
  if (!RM) el.textContent = el.dataset.final.replace(/[^ ]/g, '_');
  ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => scramble(el) });
});
document.querySelectorAll('[data-scramble-hover]').forEach(el => {
  el.dataset.final = el.textContent;
  el.setAttribute('aria-label', el.textContent);
  el.addEventListener('pointerenter', () => scramble(el, null, .5));
});

MEDALS.forEach(m => {
  const a = document.createElement('article');
  a.className = 'card';
  a.innerHTML = '<span class="coin" aria-hidden="true">★</span><h3 class="disp"></h3><p class="m"></p>';
  a.querySelector('.coin').style.background = warna(m);
  a.querySelector('h3').textContent = m.judul;
  a.querySelector('.m').textContent = 'Medali ' + m.medali + ', ' + m.tingkat + ', ' + m.tahun;
  if (!RM) {
    a.addEventListener('pointermove', e => {
      const r = a.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      gsap.to(a, { rotateY: x * 14, rotateX: -y * 14, transformPerspective: 900, duration: .35, ease: 'power2.out' });
    });
    a.addEventListener('pointerleave', () => gsap.to(a, { rotateX: 0, rotateY: 0, duration: .5, ease: 'power3.out' }));
  }
  $('grid').appendChild(a);
});

if (!RM) {
  document.querySelectorAll('[data-speed]').forEach(el => {
    const s = parseFloat(el.dataset.speed), sec = el.closest('section');
    if (el.closest('.hero')) {
      gsap.to(el, { y: s * 320, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: true } });
    } else {
      gsap.fromTo(el, { y: -s * 140 }, { y: s * 140, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
    }
  });
  gsap.to('.track', { xPercent: -50, ease: 'none', scrollTrigger: { trigger: '.marq', start: 'top bottom', end: 'bottom top', scrub: true } });
}

function siapScene(cv, z) {
  let R;
  try { R = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); }
  catch (e) { cv.style.display = 'none'; return null; }
  R.setPixelRatio(Math.min(devicePixelRatio, 2));
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, .1, 60);
  cam.position.z = z;
  sc.add(new THREE.AmbientLight(0xffffff, .75));
  const a = new THREE.DirectionalLight(0xffffff, 1.1); a.position.set(3, 4, 5); sc.add(a);
  const b = new THREE.PointLight(0xffe08a, 1.1); b.position.set(-4, -2, 4); sc.add(b);
  const fit = () => {
    const w = cv.clientWidth || innerWidth, h = cv.clientHeight || innerHeight;
    R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    return w;
  };
  return { R, sc, cam, fit };
}
const ndc = (e, cv) => {
  const r = cv.getBoundingClientRect();
  return new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
};
function buatMedali(hex) {
  const c = new THREE.Color(hex);
  const M = (col, m, r) => new THREE.MeshStandardMaterial({ color: col, metalness: m, roughness: r });
  const face = M(c, .5, .3), rim = M(c.clone().multiplyScalar(.8), .6, .35);
  const navy = M(cssHex('--navy'), .2, .5), bata = M(cssHex('--aksen'), .1, .6), ink = M(cssHex('--navy'), 0, .6);
  const m = new THREE.Group();
  const cg = new THREE.CylinderGeometry(1.6, 1.6, .25, 64); cg.rotateX(Math.PI / 2);
  m.add(new THREE.Mesh(cg, face), new THREE.Mesh(new THREE.TorusGeometry(1.6, .11, 16, 64), rim), new THREE.Mesh(new THREE.TorusGeometry(1.2, .045, 12, 64), ink));
  const sh = new THREE.Shape();
  for (let k = 0; k < 10; k++) {
    const a = Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? .34 : .85, x = Math.cos(a) * r, y = Math.sin(a) * r;
    k ? sh.lineTo(x, y) : sh.moveTo(x, y);
  }
  sh.closePath();
  const sg = new THREE.ExtrudeGeometry(sh, { depth: .08, bevelEnabled: false });
  const s1 = new THREE.Mesh(sg, navy); s1.position.z = .125;
  const s2 = new THREE.Mesh(sg, navy); s2.position.z = -.125; s2.rotation.y = Math.PI;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.26, .07, 12, 24), rim); ring.position.y = 1.82;
  const rb = new THREE.BoxGeometry(.72, 2.6, .08);
  const r1 = new THREE.Mesh(rb, bata); r1.position.set(-.3, 3.15, -.05); r1.rotation.z = .2;
  const r2 = new THREE.Mesh(rb, navy); r2.position.set(.3, 3.15, -.02); r2.rotation.z = -.2;
  m.add(s1, s2, ring, r1, r2);
  m.position.y = -1.45;
  const out = new THREE.Group(); out.add(m);
  return out;
}

(function () {
  const cv = $('stage'), S = siapScene(cv, 10);
  if (!S) return;
  const { R, sc, cam } = S, RC = new THREE.Raycaster();
  const G = new THREE.Group(), medal = buatMedali(cssHex('--emas'));
  G.add(medal); sc.add(G);
  const st = { ry: 0 }, dr = { y: 0, v: 0 }, fl = { y: 0, hop: 0 };
  let mx = 0, my = 0, vis = true, wide = true, down = false, moved = 0, lx = 0;
  const fit = () => { const w = S.fit(); wide = w > 900; G.scale.setScalar(wide ? .8 : .9); G.position.x = wide ? 3 : 0; };
  fit(); addEventListener('resize', fit);
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  cv.addEventListener('pointerdown', e => { down = true; moved = 0; lx = e.clientX; dr.v = 0; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
  cv.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - lx; lx = e.clientX; moved += Math.abs(dx); dr.y += dx * .012; dr.v = dx * .012; });
  const up = e => {
    if (!down) return;
    down = false; cv.style.cursor = 'grab';
    if (moved < 5 && !RM) {
      RC.setFromCamera(ndc(e, cv), cam);
      if (RC.intersectObject(medal, true).length) {
        gsap.to(fl, { y: fl.y + Math.PI * 4, duration: 1.4, ease: 'power3.out' });
        gsap.fromTo(fl, { hop: 0 }, { hop: 1, duration: .7, ease: 'sine.inOut', yoyo: true, repeat: 1 });
      }
    }
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(cv);
  if (!RM) gsap.to(st, { ry: Math.PI * 2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
  gsap.ticker.add(() => {
    if (!vis) return;
    const t = performance.now() / 1000;
    if (!down) { dr.y += dr.v; dr.v *= .94; }
    G.rotation.y = st.ry + dr.y + fl.y + mx * .5 + (Gerak.on ? Math.sin(t * .8) * .2 : 0);
    G.rotation.x = my * .3;
    G.position.y = (Gerak.on ? Math.sin(t * 1.2) * .12 : 0) + fl.hop * 1.2;
    R.render(sc, cam);
  });
})();

(function () {
  const cv = $('rak'), S = siapScene(cv, 11);
  if (!S) return;
  const { R, sc, cam } = S, RC = new THREE.Raycaster();
  cam.position.y = 1; cam.lookAt(0, 0, 0);
  const n = MEDALS.length, step = Math.PI * 2 / n, rad = 4.2, ring = new THREE.Group(), items = [];
  sc.add(ring);
  MEDALS.forEach((m, i) => {
    const h = new THREE.Group(), g = buatMedali(parseInt(warna(m).slice(1), 16));
    g.scale.setScalar(.6); h.add(g);
    h.userData.i = i;
    h.position.set(Math.sin(i * step) * rad, 0, Math.cos(i * step) * rad);
    h.rotation.y = i * step;
    ring.add(h); items.push(h);
  });
  const S2 = { rot: 0 };
  let down = false, lx = 0, moved = 0, vel = 0, hov = -1, front = -1, vis = true;
  const fit = () => { const w = S.fit(); ring.scale.setScalar(w > 700 ? 1 : .8); };
  fit(); addEventListener('resize', fit);
  new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(cv);
  const to = r => gsap.to(S2, { rot: r, duration: 1, ease: 'power3.out', overwrite: true });
  const pick = () => {
    const h = RC.intersectObjects(items, true)[0];
    if (!h) return -1;
    let o = h.object;
    while (o && o.userData.i === undefined) o = o.parent;
    return o ? o.userData.i : -1;
  };
  const go = d => to(Math.round(S2.rot / step) * step - d * step);
  cv.addEventListener('pointerdown', e => { down = true; moved = 0; lx = e.clientX; vel = 0; gsap.killTweensOf(S2); cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
  cv.addEventListener('pointermove', e => {
    if (down) { const dx = e.clientX - lx; lx = e.clientX; moved += Math.abs(dx); S2.rot += dx * .007; vel = dx * .056; return; }
    RC.setFromCamera(ndc(e, cv), cam); hov = pick(); cv.style.cursor = hov >= 0 ? 'pointer' : 'grab';
  });
  const up = e => {
    if (!down) return;
    down = false; cv.style.cursor = 'grab';
    if (moved < 5) {
      RC.setFromCamera(ndc(e, cv), cam);
      const i = pick();
      if (i >= 0) { let r = -i * step; r += Math.round((S2.rot - r) / (Math.PI * 2)) * Math.PI * 2; to(r); }
      else to(Math.round(S2.rot / step) * step);
    } else to(Math.round((S2.rot + vel) / step) * step);
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('pointerleave', () => { hov = -1; });
  cv.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });
  $('prev').onclick = () => go(-1);
  $('next').onclick = () => go(1);
  function caption(i) {
    const m = MEDALS[i], g = $('cap-g');
    g.textContent = 'Medali ' + m.medali; g.style.background = warna(m);
    scramble($('cap-t'), m.judul, .5);
    $('cap-m').textContent = m.tingkat + ', ' + m.tahun;
    $('cap-n').textContent = (i + 1) + ' dari ' + n;
    $('cap-sr').textContent = 'Medali ' + m.medali + ': ' + m.judul + ', ' + m.tingkat + ', ' + m.tahun;
  }
  gsap.ticker.add(() => {
    if (!vis) return;
    const t = performance.now() / 1000;
    ring.rotation.y = S2.rot;
    const f = ((Math.round(-S2.rot / step) % n) + n) % n;
    if (f !== front) { front = f; caption(f); }
    items.forEach((h, i) => {
      const s = 1 + (i === hov ? .12 : 0) + (i === front ? .08 : 0);
      h.scale.setScalar(h.scale.x + (s - h.scale.x) * .15);
      const g = h.children[0];
      g.rotation.y = (i === front && Gerak.on) ? Math.sin(t * 1.5) * .3 : 0;
      g.position.y = (i === front && Gerak.on) ? Math.sin(t * 2) * .1 : 0;
    });
    R.render(sc, cam);
  });
})();

(function () {
  const box = $('quiz');
  let qs, i, score;
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
  const acak = a => { a = a.slice(); for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
  function mulai() { qs = QUIZ_CONFIG.acakSoal ? acak(QUIZ) : QUIZ.slice(); i = 0; score = 0; tampil(); }
  function tampil() {
    const q = qs[i], o = q.pilihan.map((t, k) => ({ t, ok: k === q.jawaban })), pil = QUIZ_CONFIG.acakPilihan ? acak(o) : o;
    box.replaceChildren();
    const bar = el('div', 'prog'), fill = el('span');
    fill.style.width = (i / qs.length * 100) + '%'; bar.append(fill);
    const h = el('h3', 'qt', q.soal), list = el('div', 'opts'), fb = el('p', 'fb');
    const nx = el('button', 'btn nx', i + 1 < qs.length ? 'Soal berikutnya' : 'Lihat hasil');
    nx.type = 'button'; nx.hidden = true;
    pil.forEach(p => {
      const b = el('button', 'opt', p.t); b.type = 'button';
      b.onclick = () => {
        [...list.children].forEach(x => { x.disabled = true; });
        if (p.ok) { score++; b.classList.add('ok'); }
        else { b.classList.add('no'); [...list.children].forEach((x, k) => { if (pil[k].ok) x.classList.add('ok'); }); }
        fb.textContent = (p.ok ? 'Benar. ' : 'Belum tepat. ') + (q.penjelasan || '');
        nx.hidden = false; nx.focus();
        if (!RM) gsap.fromTo(b, p.ok ? { scale: .96 } : { x: -10 }, { scale: 1, x: 0, duration: .5, ease: p.ok ? 'back.out(3)' : 'elastic.out(1,.3)' });
      };
      list.append(b);
    });
    nx.onclick = () => { i++; i < qs.length ? tampil() : hasil(); };
    box.append(bar, el('p', 'qn', 'Soal ' + (i + 1) + ' dari ' + qs.length), h, list, fb, nx);
    if (!RM) gsap.from(h, { y: 20, opacity: 0, duration: .4 });
  }
  function hasil() {
    const A = QUIZ_CONFIG.ambang, p = score / qs.length;
    const tier = p >= A.emas ? 'Emas' : p >= A.perak ? 'Perak' : p >= A.perunggu ? 'Perunggu' : null;
    box.replaceChildren();
    const lot = !!(tier && window.lottie);
    const coin = lot ? el('div', 'lot lot-hasil') : el('div', 'coin lg', tier ? '★' : '?');
    if (lot) { coin.setAttribute('aria-hidden', 'true'); pasangLottie(coin, 'selamat', TIER[tier]); }
    else coin.style.background = tier ? TIER[tier] : 'var(--paper)';
    const txt = score + ' dari ' + qs.length + ' benar', h = el('h3', 'qt', txt);
    h.setAttribute('aria-label', txt);
    const btn = el('button', 'btn', 'Ulangi kuis'); btn.type = 'button'; btn.onclick = mulai;
    box.append(coin, h, el('p', 'fb', tier ? 'Kamu mendapat medali ' + tier + '.' : 'Belum dapat medali. Coba lagi.'), btn);
    scramble(h, txt, .9);
    if (!RM) gsap.fromTo(coin, { rotateY: 0, scale: .4, transformPerspective: 700 }, { rotateY: 720, scale: 1, duration: 1.2, ease: 'power3.out' });
  }
  mulai();
})();

// Animasi Lottie bawaan dibuat dari kode supaya halaman tetap jalan tanpa file .json.
function lottieMedali(hex) {
  const ink = cssStr('--ink'), navy = cssStr('--navy');
  const k = v => ({ a: 0, k: v });
  const ease = { i: { x: [.5], y: [1] }, o: { x: [.5], y: [0] } };
  const anim = (vals, times) => ({ a: 1, k: vals.map((s, n) => Object.assign({ t: times[n], s }, ease)) });
  const rgb = h => [1, 3, 5].map(n => parseInt(h.slice(n, n + 2), 16) / 255).concat(1);
  const grp = it => ({ ty: 'gr', nm: 'g', it: it.concat({ ty: 'tr', p: k([0, 0]), a: k([0, 0]), s: k([100, 100]), r: k(0), o: k(100), sk: k(0), sa: k(0) }) });
  const fill = h => ({ ty: 'fl', c: k(rgb(h)), o: k(100), r: 1 });
  const line = (h, w) => ({ ty: 'st', c: k(rgb(h)), o: k(100), w: k(w), lc: 2, lj: 2 });
  const disc = d => ({ ty: 'el', d: 1, s: k([d, d]), p: k([0, 0]) });
  const bintang = () => ({ ty: 'sr', sy: 1, d: 1, pt: k(5), p: k([0, 0]), r: k(0), ir: k(17), is: k(0), or: k(38), os: k(0) });
  const cincin = () => [grp([disc(150), line(ink, 5)])];
  const layer = (ind, shapes, ks) => ({
    ddd: 0, ind, ty: 4, nm: 'l' + ind, sr: 1, ao: 0, ip: 0, op: 90, st: 0, bm: 0, shapes,
    ks: Object.assign({ o: k(100), r: k(0), p: k([100, 100, 0]), a: k([0, 0, 0]), s: k([100, 100, 100]) }, ks)
  });
  return {
    v: '5.7.4', fr: 30, ip: 0, op: 90, w: 200, h: 200, nm: 'medali', ddd: 0, assets: [],
    layers: [
      layer(1, [grp([bintang(), fill(navy), line(navy, 4)])], { r: anim([[0], [360]], [0, 90]) }),
      layer(2, [grp([disc(96), fill(hex), line(navy, 6)])], { s: anim([[100, 100, 100], [108, 108, 100], [100, 100, 100]], [0, 45, 90]) }),
      layer(3, cincin(), { s: anim([[40, 40, 100], [40, 40, 100], [130, 130, 100]], [0, 45, 90]), o: anim([[0], [0], [100], [0]], [0, 45, 46, 90]) }),
      layer(4, cincin(), { s: anim([[40, 40, 100], [130, 130, 100]], [0, 90]), o: anim([[100], [0]], [0, 90]) })
    ]
  };
}

// Jika EFEK.lottie[kunci] berisi alamat file .json, file itu dipakai menggantikan animasi bawaan.
function pasangLottie(el, kunci, hex) {
  if (!window.lottie) return null;
  for (let i = daftarLottie.length - 1; i >= 0; i--) {
    if (!daftarLottie[i].wrapper.isConnected) { daftarLottie[i].destroy(); daftarLottie.splice(i, 1); }
  }
  const path = (EFEK.lottie || {})[kunci];
  const opsi = { container: el, renderer: 'svg', loop: true, autoplay: Gerak.on };
  const a = lottie.loadAnimation(path ? Object.assign(opsi, { path }) : Object.assign(opsi, { animationData: lottieMedali(hex) }));
  daftarLottie.push(a);
  return a;
}
pasangLottie($('lot-hiasan'), 'hiasan', TIER.Emas);

// Vanta tidak punya API jeda, jadi efeknya dihancurkan saat dijeda atau saat hero di luar layar.
let vanta = null, heroTampak = true;
function vantaSelaras() {
  const mau = EFEK.vanta && Gerak.on && heroTampak && window.VANTA;
  if (mau && !vanta) {
    try {
      vanta = VANTA.NET({
        el: '#vanta', mouseControls: false, touchControls: false, gyroControls: false,
        minHeight: 200, minWidth: 200, scale: 1, scaleMobile: 1,
        color: cssHex('--aksen'), backgroundColor: cssHex('--paper'),
        points: LITE ? 4 : 7, maxDistance: LITE ? 18 : 22, spacing: LITE ? 22 : 18, showDots: true
      });
    } catch (e) { vanta = null; }
  } else if (!mau && vanta) { vanta.destroy(); vanta = null; }
}
new IntersectionObserver(e => { heroTampak = e[0].isIntersecting; vantaSelaras(); }).observe(document.querySelector('.hero'));

// Latar 3D tetap di belakang seluruh halaman, kamera ikut bergeser saat scroll.
(function () {
  if (!EFEK.latar3D || LITE) return;
  const cv = $('latar'), S = siapScene(cv, 12);
  if (!S) return;
  const { R, sc, cam } = S;
  const geos = [new THREE.IcosahedronGeometry(1, 0), new THREE.OctahedronGeometry(1.1), new THREE.TorusGeometry(.8, .28, 8, 16),
    new THREE.BoxGeometry(1.3, 1.3, 1.3), new THREE.TetrahedronGeometry(1.2), new THREE.DodecahedronGeometry(1)];
  const aksen = [null, cssHex('--aksen'), cssHex('--perak'), cssHex('--emas')], bentuk = [];
  for (let i = 0; i < 12; i++) {
    const g = geos[i % geos.length], c = aksen[i % 4];
    const isi = new THREE.MeshBasicMaterial({ color: c || cssHex('--ink'), transparent: true, opacity: .07 });
    const tepi = new THREE.LineBasicMaterial({ color: c || cssHex('--ink'), transparent: true, opacity: .4 });
    const m = new THREE.Mesh(g, isi);
    m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), tepi));
    m.position.set((Math.random() - .5) * 20, 6 - Math.random() * 28, -Math.random() * 9);
    m.rotation.set(Math.random() * 3, Math.random() * 3, 0);
    m.userData = { v: .002 + Math.random() * .004, ink: !c, isi, tepi };
    sc.add(m); bentuk.push(m);
  }
  const tint = () => {
    const h = cssHex('--ink');
    bentuk.forEach(m => { if (m.userData.ink) { m.userData.isi.color.setHex(h); m.userData.tepi.color.setHex(h); } });
  };
  tint(); gantiSkema.push(tint);
  let prog = 0, cur = 0, mx = 0;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => { prog = s.progress; } });
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; });
  addEventListener('resize', S.fit);
  S.fit();
  gsap.ticker.add(() => {
    cur += (prog - cur) * .08;
    cam.position.y = RM ? 4 : 4 - cur * 24;
    cam.position.x += ((RM ? 0 : mx * 1.5) - cam.position.x) * .05;
    if (Gerak.on) bentuk.forEach(m => { m.rotation.x += m.userData.v; m.rotation.y += m.userData.v * 1.3; });
    R.render(sc, cam);
  });
})();

// Rough Notation menandai kata kunci saat masuk layar.
(function () {
  if (!EFEK.rough || !window.RoughNotation) return;
  const WARNA = { highlight: cssStr('--emas'), underline: cssStr('--aksen'), box: cssStr('--ink'), circle: cssStr('--aksen') };
  document.querySelectorAll('[data-rn]').forEach(el => {
    const tipe = el.dataset.rn;
    const a = RoughNotation.annotate(el, { type: tipe, color: WARNA[tipe], animate: !RM, animationDuration: 700, strokeWidth: 3, multiline: true, padding: tipe === 'box' ? 4 : 2, iterations: 2 });
    ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => { el.classList.add('on'); a.show(); } });
  });
})();

const tombolJeda = $('jeda');
tombolJeda.setAttribute('aria-pressed', String(!Gerak.on));
tombolJeda.addEventListener('click', () => {
  Gerak.on = !Gerak.on;
  tombolJeda.setAttribute('aria-pressed', String(!Gerak.on));
  daftarLottie.forEach(a => (Gerak.on ? a.play() : a.pause()));
  vantaSelaras();
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  if (vanta) { vanta.destroy(); vanta = null; vantaSelaras(); }
  gantiSkema.forEach(f => f());
});

function parallaxKursor() {
  if (RM) return;
  const lapis = [...document.querySelectorAll('.hero [data-depth]')].map(el => ({
    x: gsap.quickTo(el, 'x', { duration: .8, ease: 'power3.out' }),
    y: gsap.quickTo(el, 'yPercent', { duration: .8, ease: 'power3.out' }),
    d: parseFloat(el.dataset.depth)
  }));
  addEventListener('pointermove', e => {
    if (!Gerak.on || !heroTampak) return;
    const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
    lapis.forEach(l => { l.x(-nx * l.d * innerWidth); l.y(-ny * l.d * 100); });
  });
}
parallaxKursor();

function siapGerbang() {
  const g = $('gerbang');
  if (!g) return;
  const isi = [...document.querySelectorAll('body > header, main, body > footer')];
  const tengah = g.querySelector('.tengah'), kiri = g.querySelector('.kiri'), kanan = g.querySelector('.kanan'), koin = $('g-koin');
  isi.forEach(e => { e.inert = true; });
  document.documentElement.classList.add('terkunci');
  if (lenis) lenis.stop();
  $('masuk').focus({ preventScroll: true });
  if (!RM) {
    gsap.set(koin, { transformPerspective: 800 });
    gsap.from(koin, {
      rotateY: 720, scale: .4, duration: 1.2, ease: 'power3.out',
      onComplete: () => {
        const ry = gsap.quickTo(koin, 'rotateY', { duration: .6, ease: 'power3.out' });
        const rx = gsap.quickTo(koin, 'rotateX', { duration: .6, ease: 'power3.out' });
        g.addEventListener('pointermove', e => {
          ry((e.clientX / innerWidth - .5) * 50);
          rx(-(e.clientY / innerHeight - .5) * 50);
        });
      }
    });
  }
  let terbuka = false;
  const buka = () => {
    if (terbuka) return;
    terbuka = true;
    const selesai = () => {
      g.remove();
      isi.forEach(e => { e.inert = false; });
      document.documentElement.classList.remove('terkunci');
      if (lenis) lenis.start();
      const h = $('judul');
      h.tabIndex = -1;
      h.focus({ preventScroll: true });
      scramble(h);
    };
    if (RM) { selesai(); return; }
    gsap.timeline({ onComplete: selesai })
      .to(tengah, { opacity: 0, y: -20, duration: .25, ease: 'power2.in' })
      .to(kiri, { rotateY: -100, duration: 1, ease: 'power3.inOut' }, '>-0.05')
      .to(kanan, { rotateY: 100, duration: 1, ease: 'power3.inOut' }, '<');
  };
  $('masuk').addEventListener('click', buka);
  addEventListener('keydown', e => { if (e.key === 'Escape') buka(); });
}
siapGerbang();
