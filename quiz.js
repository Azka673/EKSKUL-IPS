const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);
const box = $('quiz');
const materiView = $('materi-view');
const quizView = $('quiz-view');
const mulaiKuis = $('mulai-kuis');
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};
const acak = array => {
  const copy = array.slice();
  for (let k = copy.length - 1; k > 0; k--) {
    const j = Math.floor(Math.random() * (k + 1));
    [copy[k], copy[j]] = [copy[j], copy[k]];
  }
  return copy;
};

const jumlahSoal = Math.min(Number(QUIZ_CONFIG.jumlahSoal) || 10, QUIZ.length);
let qs = [], indeks = 0, skor = 0;

function mulai() {
  qs = acak(QUIZ).slice(0, jumlahSoal);
  indeks = 0;
  skor = 0;
  materiView.hidden = true;
  quizView.hidden = false;
  tampilkanSoal();
  $('judul-kuis').focus({ preventScroll: true });
}

function tampilkanSoal() {
  const q = qs[indeks];
  const pilihan = QUIZ_CONFIG.acakPilihan
    ? acak(q.pilihan.map((teks, nomor) => ({ teks, benar: nomor === q.jawaban })))
    : q.pilihan.map((teks, nomor) => ({ teks, benar: nomor === q.jawaban }));
  const bar = el('div', 'prog');
  const isiBar = el('span');
  const judul = el('h2', 'qt', q.soal);
  const daftar = el('div', 'opts');
  const umpanBalik = el('p', 'fb');
  const berikutnya = el('button', 'btn nx', indeks + 1 < qs.length ? 'Soal berikutnya' : 'Lihat hasil');

  isiBar.style.width = (indeks / qs.length * 100) + '%';
  bar.append(isiBar);
  berikutnya.type = 'button';
  berikutnya.hidden = true;

  pilihan.forEach(pilihanJawaban => {
    const tombol = el('button', 'opt', pilihanJawaban.teks);
    tombol.type = 'button';
    tombol.addEventListener('click', () => {
      [...daftar.children].forEach(node => { node.disabled = true; });
      if (pilihanJawaban.benar) {
        skor++;
        tombol.classList.add('ok');
      } else {
        tombol.classList.add('no');
        [...daftar.children].forEach((node, nomor) => {
          if (pilihan[nomor].benar) node.classList.add('ok');
        });
      }
      umpanBalik.textContent = (pilihanJawaban.benar ? 'Benar. ' : 'Belum tepat. ') + (q.penjelasan || '');
      berikutnya.hidden = false;
      berikutnya.focus();
    });
    daftar.append(tombol);
  });

  berikutnya.addEventListener('click', () => {
    indeks++;
    indeks < qs.length ? tampilkanSoal() : tampilkanHasil();
  });

  box.replaceChildren(
    bar,
    el('p', 'qn', 'Soal ' + (indeks + 1) + ' dari ' + qs.length),
    judul,
    daftar,
    umpanBalik,
    berikutnya
  );
  if (!RM) judul.animate(
    [{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'translateY(0)' }],
    { duration: 400, easing: 'ease-out' }
  );
}

function tampilkanHasil() {
  const ambang = QUIZ_CONFIG.ambang;
  const persentase = skor / qs.length;
  const tier = persentase >= ambang.emas ? 'Emas'
    : persentase >= ambang.perak ? 'Perak'
    : persentase >= ambang.perunggu ? 'Perunggu' : null;
  const koin = el('div', 'coin lg', tier ? '★' : '?');
  const teksSkor = skor + ' dari ' + qs.length + ' benar';
  const judul = el('h2', 'qt', teksSkor);
  const ulangi = el('button', 'btn', 'Ulangi kuis');

  koin.style.background = tier ? 'var(--' + tier.toLowerCase() + ')' : 'var(--paper)';
  ulangi.type = 'button';
  ulangi.addEventListener('click', mulai);
  box.replaceChildren(
    koin,
    judul,
    el('p', 'fb', tier ? 'Kamu mendapat medali ' + tier + '.' : 'Belum dapat medali. Coba lagi.'),
    ulangi
  );
  if (!RM) koin.animate(
    [{ transform: 'rotateY(0) scale(.4)' }, { transform: 'rotateY(720deg) scale(1)' }],
    { duration: 1200, easing: 'cubic-bezier(.22,.61,.36,1)' }
  );
}

function siapkanGerbang() {
  const gerbang = $('gerbang-kuis');
  const isi = [...document.querySelectorAll('body > header, body > main')];
  const tengah = gerbang.querySelector('.tengah');
  const kiri = gerbang.querySelector('.kiri');
  const kanan = gerbang.querySelector('.kanan');
  let terbuka = false;

  isi.forEach(node => { node.inert = true; });
  document.documentElement.classList.add('terkunci');
  $('masuk-kuis').focus({ preventScroll: true });

  const buka = () => {
    if (terbuka) return;
    terbuka = true;
    const selesai = () => {
      gerbang.remove();
      isi.forEach(node => { node.inert = false; });
      document.documentElement.classList.remove('terkunci');
      $('judul-materi').focus({ preventScroll: true });
    };
    if (RM) { selesai(); return; }
    gerbang.classList.add('membuka');
    setTimeout(selesai, 950);
  };

  $('masuk-kuis').addEventListener('click', buka);
  addEventListener('keydown', event => {
    if (event.key === 'Enter' && document.activeElement === $('masuk-kuis')) buka();
  });
}

mulaiKuis.addEventListener('click', mulai);
siapkanGerbang();
