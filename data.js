// Edit file ini di VS Code, simpan, lalu refresh browser.

// Peserta Islamic Youth Festival bidang Olimpiade IPS.
// Tambah atau hapus baris sesuka kamu, rak 3D ikut menyesuaikan.
const MEDALS = [
  { judul: "Fadhil Raisa Alfarizqi",       medali: "Emas",     tingkat: "Olimpiade IPS(IYF) • Tingkat Kota/Kabupaten • Kelas 8D", tahun: 2026 },
  { judul: "Husam Muhammad Saajid",        medali: "Emas",     tingkat: "Olimpiade IPS(IYF) • Tingkat Kota/Kabupaten • Kelas 8D", tahun: 2026 },
  { judul: "Iqbal Firassanie",             medali: "Emas",     tingkat: "Olimpiade IPS(IYF) • Tingkat Kota/Kabupaten • Kelas 9C", tahun: 2026 },
  { judul: "Jihan Khairunnisa",             medali: "Emas",     tingkat: "Olimpiade IPS(IYF) • Tingkat Kota/Kabupaten • Kelas 9B", tahun: 2026 },

  { judul: "M. Zahid Fatih Kusuma",        medali: "Perak",    tingkat: "Olimpiade IPS(IYF) • Tingkat Kota/Kabupaten • Kelas 8D", tahun: 2026 },

  { judul: "Muhammad Azka Saghofi P.",     medali: "Perunggu", tingkat: "Olimpiade IPS(IYF) • Tingkat Kota/Kabupaten • Kelas 8D", tahun: 2026 },

  { judul: "Jihan Khairunnisa",             medali: "Emas",     tingkat: "Olimpiade IPS(IYF) • Tingkat Provinsi • Kelas 9B", tahun: 2026 },
  { judul: "Muhammad Azzam Al Fatih Bahi",             medali: "Perak",     tingkat: "Olimpiade IPS(IYF) • Tingkat Provinsi • Kelas 9D", tahun: 2026 },
  { judul: "Iqbal Firassanie",             medali: "Perunggu",     tingkat: "Olimpiade IPS(IYF) • Tingkat Provinsi • Kelas 9C", tahun: 2026 },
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
  jumlahSoal: 10,     // jumlah soal yang tampil di setiap permainan
  acakSoal: true,     // true = soal dipilih dan diacak setiap main
  acakPilihan: true,  // true = urutan pilihan jawaban diacak
  // Persen jawaban benar untuk tiap medali (0.8 = 80%)
  ambang: { emas: 0.8, perak: 0.6, perunggu: 0.4 }
};

// Soal kuis. "jawaban" adalah nomor pilihan yang benar, mulai dari 0.
// "penjelasan" tampil setelah menjawab dan boleh dikosongkan.
// Untuk menambah soal, salin satu blok { ... } dan tempel di bawahnya.

const QUIZ = [
  {
    soal: "Sebuah desa berada di daerah pegunungan dengan tanah vulkanik yang subur, tetapi memiliki akses jalan terbatas. Faktor yang paling menghambat perkembangan ekonomi desa tersebut adalah...",
    pilihan: [
      "Rendahnya kesuburan tanah",
      "Keterbatasan konektivitas dengan wilayah lain",
      "Tingginya jumlah sumber daya alam",
      "Rendahnya curah hujan"
    ],
    jawaban: 1,
    penjelasan: "Konektivitas yang terbatas menghambat distribusi hasil pertanian, akses pasar, dan mobilitas penduduk."
  },
  {
    soal: "Kota A memiliki banyak lapangan pekerjaan, fasilitas pendidikan, dan layanan kesehatan. Akibatnya, penduduk desa berpindah ke kota. Fenomena ini disebut...",
    pilihan: [
      "Transmigrasi",
      "Urbanisasi",
      "Emigrasi",
      "Remigrasi"
    ],
    jawaban: 1,
    penjelasan: "Urbanisasi adalah perpindahan penduduk dari desa menuju kota karena faktor ekonomi dan fasilitas."
  },
  {
    soal: "Alih fungsi lahan pertanian menjadi kawasan industri secara terus-menerus dapat menimbulkan dampak jangka panjang berupa...",
    pilihan: [
      "Meningkatnya luas lahan pertanian",
      "Menurunnya potensi produksi pangan",
      "Berkurangnya kebutuhan bahan pangan",
      "Meningkatnya kesuburan seluruh tanah"
    ],
    jawaban: 1,
    penjelasan: "Berkurangnya lahan pertanian dapat menurunkan kapasitas produksi pangan dan mengancam ketahanan pangan."
  },
  {
    soal: "Masyarakat yang tinggal di wilayah rawan gempa membangun rumah dengan konstruksi tahan gempa. Tindakan tersebut termasuk...",
    pilihan: [
      "Rehabilitasi",
      "Rekonstruksi",
      "Mitigasi bencana",
      "Distribusi bencana"
    ],
    jawaban: 2,
    penjelasan: "Mitigasi merupakan upaya mengurangi risiko bencana sebelum bencana terjadi."
  },
  {
    soal: "Dua kelompok masyarakat bekerja sama membangun jembatan meskipun memiliki perbedaan suku dan agama. Interaksi tersebut merupakan bentuk...",
    pilihan: [
      "Kontravensi",
      "Persaingan",
      "Kerja sama",
      "Konflik"
    ],
    jawaban: 2,
    penjelasan: "Kerja sama merupakan proses sosial asosiatif karena mengarah pada hubungan harmonis dan tujuan bersama."
  },
  {
    soal: "Dua kelompok budaya berinteraksi dalam waktu lama hingga menghasilkan kebudayaan baru dan ciri budaya lama semakin menghilang. Proses ini disebut...",
    pilihan: [
      "Akulturasi",
      "Asimilasi",
      "Koalisi",
      "Akomodasi"
    ],
    jawaban: 1,
    penjelasan: "Asimilasi merupakan peleburan dua kebudayaan atau lebih sehingga membentuk budaya baru dan ciri budaya asal berkurang atau menghilang."
  },
  {
    soal: "Seorang pegawai dipromosikan dari staf menjadi kepala bagian. Perubahan kedudukan sosial tersebut termasuk...",
    pilihan: [
      "Mobilitas horizontal",
      "Mobilitas vertikal naik",
      "Mobilitas vertikal turun",
      "Diferensiasi sosial"
    ],
    jawaban: 1,
    penjelasan: "Promosi jabatan meningkatkan status sosial seseorang sehingga termasuk mobilitas vertikal naik."
  },
  {
    soal: "Seorang siswa mendapatkan perlakuan tidak adil di sekolah karena berasal dari suku tertentu. Peristiwa tersebut merupakan contoh...",
    pilihan: [
      "Integrasi sosial",
      "Toleransi sosial",
      "Diskriminasi",
      "Asimilasi"
    ],
    jawaban: 2,
    penjelasan: "Diskriminasi adalah perlakuan berbeda atau tidak adil terhadap seseorang berdasarkan identitas tertentu."
  },
  {
    soal: "Keluarga mengajarkan anak mengenai sopan santun, tanggung jawab, dan cara berperilaku di masyarakat. Dalam hal ini keluarga berfungsi sebagai...",
    pilihan: [
      "Lembaga politik",
      "Agen sosialisasi primer",
      "Lembaga ekonomi",
      "Agen mobilitas sosial"
    ],
    jawaban: 1,
    penjelasan: "Keluarga merupakan agen sosialisasi primer karena menjadi lingkungan pertama tempat anak mempelajari nilai dan norma."
  },
  {
    soal: "Masuknya teknologi digital ke dalam kegiatan perdagangan menyebabkan transaksi dapat dilakukan tanpa bertemu langsung. Perubahan ini merupakan contoh...",
    pilihan: [
      "Globalisasi dan digitalisasi",
      "Isolasi sosial",
      "Tradisionalisasi",
      "Disintegrasi wilayah"
    ],
    jawaban: 0,
    penjelasan: "Digitalisasi memanfaatkan teknologi digital untuk mengubah kegiatan, sedangkan globalisasi memperluas hubungan antarwilayah."
  },
  {
    soal: "Letak Indonesia di antara Benua Asia dan Australia serta Samudra Hindia dan Pasifik menyebabkan Indonesia memiliki...",
    pilihan: [
      "Posisi strategis dalam perdagangan internasional",
      "Iklim subtropis sepanjang tahun",
      "Wilayah yang bebas dari bencana alam",
      "Kesamaan budaya di seluruh daerah"
    ],
    jawaban: 0,
    penjelasan: "Posisi geografis Indonesia sangat strategis karena menjadi jalur penghubung perdagangan dan pelayaran internasional."
  },
  {
    soal: "Masyarakat pesisir mengembangkan kegiatan ekonomi berupa perikanan dan wisata bahari. Faktor geografis yang paling memengaruhi kegiatan tersebut adalah...",
    pilihan: [
      "Ketinggian wilayah",
      "Kondisi wilayah pesisir dan sumber daya laut",
      "Jenis batuan pegunungan",
      "Jarak dari garis khatulistiwa saja"
    ],
    jawaban: 1,
    penjelasan: "Kondisi geografis pesisir menyediakan sumber daya laut yang mendukung perikanan dan pariwisata bahari."
  },
  {
    soal: "Pembangunan jalan tol menghubungkan dua kota yang sebelumnya sulit dijangkau. Dampak ekonomi yang paling mungkin terjadi adalah...",
    pilihan: [
      "Distribusi barang menjadi lebih lambat",
      "Biaya transportasi selalu meningkat",
      "Konektivitas dan kegiatan perdagangan meningkat",
      "Interaksi antardaerah menghilang"
    ],
    jawaban: 2,
    penjelasan: "Infrastruktur transportasi meningkatkan konektivitas, mempercepat distribusi, dan membuka peluang perdagangan."
  },
  {
    soal: "Peningkatan aktivitas penebangan hutan di daerah hulu dapat menyebabkan banjir di wilayah hilir. Hubungan tersebut terjadi karena...",
    pilihan: [
      "Berkurangnya kemampuan tanah menyerap air",
      "Meningkatnya jumlah mata air",
      "Bertambahnya vegetasi hutan",
      "Menurunnya aliran permukaan"
    ],
    jawaban: 0,
    penjelasan: "Hilangnya vegetasi mengurangi infiltrasi air dan meningkatkan aliran permukaan sehingga risiko banjir meningkat."
  },
  {
    soal: "Kerajaan Sriwijaya berkembang menjadi pusat perdagangan dan pelayaran karena...",
    pilihan: [
      "Memiliki wilayah gurun yang luas",
      "Berada di jalur perdagangan strategis dan menguasai pelayaran",
      "Menghindari hubungan dengan pedagang asing",
      "Mengandalkan pertanian di dataran tinggi"
    ],
    jawaban: 1,
    penjelasan: "Sriwijaya berkembang karena letaknya strategis di jalur perdagangan Selat Malaka dan kekuatan maritimnya."
  },
  {
    soal: "Bangunan masjid kuno di Indonesia memiliki bentuk atap bertingkat yang menyerupai unsur arsitektur lokal sebelum Islam. Hal tersebut merupakan contoh...",
    pilihan: [
      "Kolonialisme",
      "Westernisasi",
      "Akulturasi budaya",
      "Konflik budaya"
    ],
    jawaban: 2,
    penjelasan: "Akulturasi terjadi ketika unsur budaya baru berpadu dengan budaya lokal tanpa menghilangkan seluruh unsur asli."
  },
  {
    soal: "VOC menerapkan kebijakan monopoli perdagangan rempah-rempah di Nusantara. Tujuan utama kebijakan tersebut adalah...",
    pilihan: [
      "Meningkatkan kebebasan perdagangan rakyat",
      "Mengendalikan harga dan keuntungan perdagangan rempah",
      "Mendorong persaingan bebas antarpedagang",
      "Meningkatkan kesejahteraan petani secara merata"
    ],
    jawaban: 1,
    penjelasan: "Monopoli bertujuan menguasai perdagangan dan memperoleh keuntungan sebesar-besarnya bagi VOC."
  },
  {
    soal: "Salah satu dampak negatif sistem tanam paksa bagi rakyat Indonesia adalah...",
    pilihan: [
      "Petani bebas menentukan seluruh jenis tanaman",
      "Beban kerja dan penderitaan rakyat meningkat",
      "Pendapatan petani selalu meningkat",
      "Seluruh lahan pertanian menjadi milik rakyat"
    ],
    jawaban: 1,
    penjelasan: "Tanam paksa membebani rakyat dengan kewajiban menanam tanaman ekspor dan menyerahkan hasilnya kepada pemerintah kolonial."
  },
  {
    soal: "Politik Etis yang diterapkan pemerintah kolonial Belanda mencakup tiga program utama, yaitu...",
    pilihan: [
      "Edukasi, irigasi, transmigrasi",
      "Edukasi, irigasi, emigrasi",
      "Ekonomi, industri, perdagangan",
      "Pendidikan, militer, monopoli"
    ],
    jawaban: 1,
    penjelasan: "Tiga program Politik Etis dikenal sebagai edukasi, irigasi, dan emigrasi."
  },
  {
    soal: "Organisasi Budi Utomo yang berdiri pada tahun 1908 dianggap penting dalam sejarah Indonesia karena...",
    pilihan: [
      "Langsung memproklamasikan kemerdekaan",
      "Menandai kebangkitan organisasi pergerakan nasional modern",
      "Mengakhiri seluruh kekuasaan kolonial Belanda",
      "Membentuk pemerintahan Indonesia merdeka"
    ],
    jawaban: 1,
    penjelasan: "Budi Utomo menjadi salah satu tonggak Kebangkitan Nasional melalui perjuangan terorganisasi di bidang pendidikan dan kebudayaan."
  }
];
