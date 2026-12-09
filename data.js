// Edit file ini di VS Code, simpan, lalu refresh browser.

// Medali. Tambah atau hapus baris sesuka kamu, rak 3D ikut menyesuaikan.
// Isi "medali" persis dengan Emas, Perak, atau Perunggu.
// Isi di bawah hanya contoh. Ganti dengan prestasi aslimu.
const MEDALS = [
  { judul: "Juara 1 Debat Ekonomi",          medali: "Emas",     tingkat: "Tingkat kota",      tahun: 2026 },
  { judul: "Juara 2 Cerdas Cermat Sejarah",  medali: "Perak",    tingkat: "Tingkat provinsi",  tahun: 2026 },
  { judul: "Juara 1 Karya Tulis Sosiologi",  medali: "Emas",     tingkat: "Tingkat kota",      tahun: 2025 },
  { judul: "Juara 3 Lomba Peta dan Geografi", medali: "Perunggu", tingkat: "Tingkat kabupaten", tahun: 2025 },
  { judul: "Juara 2 Olimpiade Ekonomi",      medali: "Perak",    tingkat: "Tingkat provinsi",  tahun: 2024 },
  { judul: "Juara 3 Debat Kebijakan Publik", medali: "Perunggu", tingkat: "Tingkat kota",      tahun: 2024 },
  { judul: "Juara 1 Debat Kebijakan Publik", medali: "Emas", tingkat: "Tingkat kota",      tahun: 2024 },
];

// Efek visual. Ubah true atau false untuk menyalakan atau mematikan.
// lottie: isi dengan alamat file .json dari LottieFiles (misalnya "lottie/hiasan.json")
// untuk mengganti animasi bawaan. null berarti memakai animasi bawaan.
const EFEK = {
  vanta: true,
  latar3D: true,
  rough: true,
  lottie: { hiasan: null, selamat: null }
};

// Pengaturan kuis.
const QUIZ_CONFIG = {
  acakSoal: false,    // true = urutan soal diacak setiap main
  acakPilihan: true,  // true = urutan pilihan jawaban diacak
  // Persen jawaban benar untuk tiap medali (0.8 = 80%)
  ambang: { emas: 0.8, perak: 0.6, perunggu: 0.4 }
};

// Soal kuis. "jawaban" adalah nomor pilihan yang benar, mulai dari 0.
// "penjelasan" tampil setelah menjawab dan boleh dikosongkan.
// Untuk menambah soal, salin satu blok { ... } dan tempel di bawahnya.
const QUIZ = [
  {
    soal: "Proklamasi kemerdekaan Indonesia dibacakan pada tanggal berapa?",
    pilihan: ["17 Agustus 1945", "1 Juni 1945", "28 Oktober 1928", "10 November 1945"],
    jawaban: 0,
    penjelasan: "Soekarno dan Hatta membacakan proklamasi pada 17 Agustus 1945."
  },
  {
    soal: "Apa ibu kota Provinsi Jawa Timur?",
    pilihan: ["Surabaya", "Malang", "Semarang", "Madiun"],
    jawaban: 0,
    penjelasan: "Surabaya adalah ibu kota Jawa Timur sekaligus kota terbesar di provinsi itu."
  },
  {
    soal: "Menurut hukum permintaan, jika harga suatu barang naik, jumlah barang yang diminta cenderung...",
    pilihan: ["Turun", "Naik", "Tetap", "Tidak bisa diprediksi"],
    jawaban: 0,
    penjelasan: "Harga dan jumlah yang diminta bergerak berlawanan arah, dengan syarat faktor lain tetap."
  },
  {
    soal: "Garis khayal yang membagi bumi menjadi belahan utara dan selatan disebut...",
    pilihan: ["Khatulistiwa", "Meridian utama", "Garis tanggal internasional", "Garis balik utara"],
    jawaban: 0,
    penjelasan: "Khatulistiwa (ekuator) berada di lintang 0 derajat."
  },
  {
    soal: "Kenaikan harga barang secara umum dan terus-menerus disebut...",
    pilihan: ["Inflasi", "Deflasi", "Devaluasi", "Resesi"],
    jawaban: 0,
    penjelasan: "Inflasi menurunkan daya beli uang."
  },
  {
    soal: "Proses seseorang mempelajari nilai dan norma di masyarakatnya disebut...",
    pilihan: ["Sosialisasi", "Diferensiasi", "Stratifikasi", "Mobilitas"],
    jawaban: 0,
    penjelasan: "Lewat sosialisasi, seseorang belajar menjadi anggota masyarakat."
  },
  {
    soal: "Siapa tokoh Majapahit yang mengucapkan Sumpah Palapa?",
    pilihan: ["Gajah Mada", "Hayam Wuruk", "Airlangga", "Raden Wijaya"],
    jawaban: 0,
    penjelasan: "Gajah Mada bersumpah mempersatukan Nusantara."
  },
  {
    soal: "Lembaga yang berwenang menerbitkan uang rupiah adalah...",
    pilihan: ["Bank Indonesia", "Otoritas Jasa Keuangan", "Kementerian Keuangan", "Bank Mandiri"],
    jawaban: 0,
    penjelasan: "Bank Indonesia adalah bank sentral yang mengeluarkan uang rupiah."
  }
];
