// Edit file ini di VS Code, simpan, lalu refresh browser.

// Peserta Islamic Youth Festival bidang Olimpiade IPS.
// Tambah atau hapus baris sesuka kamu, rak 3D ikut menyesuaikan.
const MEDALS = [
  { id: "medal-01", judul: "Fadhil Raisa Alfarizqi",       medali: "Emas",     tingkat: "Olimpiade IPS(IYF) • Tingkat Kota/Kabupaten • Kelas 8D", tahun: 2026, description: "Deskripsi pencapaian belum tersedia.", image: null, color: "#FFD23F" },
  { id: "medal-02", judul: "Husam Muhammad Saajid",        medali: "Emas",     tingkat: "Olimpiade IPS(IYF) • Tingkat Kota/Kabupaten • Kelas 8D", tahun: 2026, description: "Deskripsi pencapaian belum tersedia.", image: null, color: "#FFD23F" },
  { id: "medal-03", judul: "Iqbal Firassanie",             medali: "Emas",     tingkat: "Olimpiade IPS(IYF) • Tingkat Kota/Kabupaten • Kelas 9C", tahun: 2026, description: "Deskripsi pencapaian belum tersedia.", image: null, color: "#FFD23F" },
  { id: "medal-04", judul: "Jihan Khairunnisa",             medali: "Emas",     tingkat: "Olimpiade IPS(IYF) • Tingkat Kota/Kabupaten • Kelas 9B", tahun: 2026, description: "Deskripsi pencapaian belum tersedia.", image: null, color: "#FFD23F" },

  { id: "medal-05", judul: "M. Zahid Fatih Kusuma",        medali: "Perak",    tingkat: "Olimpiade IPS(IYF) • Tingkat Kota/Kabupaten • Kelas 8D", tahun: 2026, description: "Deskripsi pencapaian belum tersedia.", image: null, color: "#A9E7FF" },

  { id: "medal-06", judul: "Muhammad Azka Saghofi P.",     medali: "Perunggu", tingkat: "Olimpiade IPS(IYF) • Tingkat Kota/Kabupaten • Kelas 8D", tahun: 2026, description: "Deskripsi pencapaian belum tersedia.", image: null, color: "#C18452" },

  { id: "medal-07", judul: "Jihan Khairunnisa",             medali: "Emas",     tingkat: "Olimpiade IPS(IYF) • Tingkat Nasional • Kelas 9B", tahun: 2026, description: "Deskripsi pencapaian belum tersedia.", image: null, color: "#FFD23F" },
  { id: "medal-08", judul: "Muhammad Azzam Al Fatih Bahi",             medali: "Perak",     tingkat: "Olimpiade IPS(IYF) • Tingkat Nasional • Kelas 9D", tahun: 2026, description: "Deskripsi pencapaian belum tersedia.", image: null, color: "#A9E7FF" },
  { id: "medal-09", judul: "Iqbal Firassanie",             medali: "Perunggu",     tingkat: "Olimpiade IPS(IYF) • Tingkat Nasional • Kelas 9C", tahun: 2026, description: "Deskripsi pencapaian belum tersedia.", image: null, color: "#C18452" },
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
  // ==========================================
  // A. KONDISI GEOGRAFIS DAN SDA INDONESIA
  // ==========================================

  {
    soal: "Sebuah desa berada di daerah pegunungan dengan tanah yang subur. Sebagian besar penduduknya bekerja sebagai petani sayuran. Namun, hasil panen sering terlambat sampai ke pasar karena kondisi jalan yang kurang baik. Upaya yang paling tepat untuk mengatasi masalah tersebut adalah...",
    pilihan: [
      "Mengurangi jumlah lahan pertanian agar hasil panen lebih sedikit",
      "Membangun akses jalan yang menghubungkan desa dengan pusat perdagangan",
      "Mengganti seluruh tanaman sayuran dengan tanaman perkebunan",
      "Memindahkan seluruh kegiatan pertanian menuju wilayah perkotaan"
    ],
    jawaban: 1,
    penjelasan: "Pembangunan akses jalan dapat memperlancar distribusi hasil pertanian sehingga produk lebih mudah dipasarkan dan kerugian akibat keterlambatan pengiriman dapat dikurangi."
  },

  {
    soal: "Indonesia memiliki wilayah laut yang luas dan sumber daya perikanan yang melimpah. Namun, sebagian masyarakat pesisir masih mengalami kesulitan ekonomi. Langkah yang paling tepat untuk meningkatkan kesejahteraan mereka adalah...",
    pilihan: [
      "Meningkatkan penangkapan ikan tanpa mempertimbangkan kelestarian laut",
      "Mengurangi kegiatan perikanan dan menggantinya dengan pekerjaan lain",
      "Mengembangkan pengolahan hasil laut serta memperbaiki fasilitas pemasaran",
      "Membatasi penjualan hasil laut hanya kepada masyarakat sekitar"
    ],
    jawaban: 2,
    penjelasan: "Pengolahan hasil laut dapat meningkatkan nilai jual produk, sedangkan fasilitas pemasaran membantu nelayan memperoleh akses pasar yang lebih luas."
  },

  {
    soal: "Suatu daerah memiliki hutan yang luas dan menjadi sumber mata pencaharian masyarakat. Jika penebangan dilakukan terus-menerus tanpa penanaman kembali, dampak yang paling mungkin terjadi adalah...",
    pilihan: [
      "Berkurangnya kemampuan hutan dalam menjaga keseimbangan lingkungan",
      "Meningkatnya jumlah habitat alami bagi berbagai jenis hewan",
      "Bertambahnya kemampuan tanah dalam menahan aliran air hujan",
      "Meningkatnya ketersediaan sumber daya hutan untuk masa depan"
    ],
    jawaban: 0,
    penjelasan: "Penebangan berlebihan dapat menyebabkan kerusakan hutan, hilangnya habitat hewan, erosi, dan meningkatnya risiko banjir serta tanah longsor."
  },

  {
    soal: "Indonesia memiliki kondisi geografis yang beragam, mulai dari dataran rendah, pegunungan, hingga wilayah pesisir. Perbedaan tersebut menyebabkan...",
    pilihan: [
      "Seluruh penduduk memiliki pekerjaan yang hampir sama",
      "Setiap daerah hanya dapat mengembangkan satu jenis kegiatan ekonomi",
      "Kegiatan ekonomi masyarakat tidak dipengaruhi kondisi alam",
      "Jenis mata pencaharian berkembang sesuai potensi wilayah"
    ],
    jawaban: 3,
    penjelasan: "Kondisi geografis memengaruhi kegiatan ekonomi. Masyarakat pesisir banyak bekerja di bidang perikanan, sedangkan daerah pegunungan dapat mengembangkan pertanian dan perkebunan."
  },

  {
    soal: "Sebuah daerah memiliki cadangan batu bara yang cukup besar. Pemerintah ingin memanfaatkannya untuk meningkatkan perekonomian, tetapi tetap memperhatikan lingkungan. Kebijakan yang paling tepat adalah...",
    pilihan: [
      "Meningkatkan penambangan tanpa membatasi jumlah produksi",
      "Mengatur kegiatan tambang serta melakukan pemulihan lahan setelah penambangan",
      "Mengizinkan seluruh perusahaan menggunakan kawasan hutan untuk tambang",
      "Menghentikan seluruh kegiatan ekonomi masyarakat di sekitar tambang"
    ],
    jawaban: 1,
    penjelasan: "Pemanfaatan sumber daya alam harus disertai pengelolaan yang bertanggung jawab, termasuk pengawasan penambangan dan reklamasi lahan."
  },

  // ==========================================
  // B. KUALITAS SUMBER DAYA MANUSIA
  // ==========================================

  {
    soal: "Dua daerah memiliki sumber daya alam yang hampir sama. Namun, daerah pertama memiliki pendidikan dan keterampilan penduduk yang lebih baik sehingga kegiatan ekonominya berkembang lebih pesat. Hal tersebut menunjukkan bahwa...",
    pilihan: [
      "Sumber daya alam tidak memiliki pengaruh terhadap kegiatan ekonomi",
      "Jumlah penduduk selalu menjadi penentu utama kemajuan daerah",
      "Kualitas sumber daya manusia memengaruhi pemanfaatan sumber daya alam",
      "Daerah dengan sumber daya alam terbatas selalu lebih berkembang"
    ],
    jawaban: 2,
    penjelasan: "Sumber daya manusia yang berkualitas mampu mengelola sumber daya alam secara lebih efektif sehingga dapat meningkatkan kegiatan ekonomi."
  },

  {
    soal: "Sebuah perusahaan mulai menggunakan mesin modern dalam proses produksinya. Agar tidak tertinggal, para pekerja perlu mengikuti pelatihan. Tujuan utama kegiatan tersebut adalah...",
    pilihan: [
      "Meningkatkan keterampilan pekerja agar mampu menggunakan teknologi",
      "Mengurangi kemampuan pekerja dalam menjalankan tugasnya",
      "Menggantikan seluruh pekerjaan manusia dengan mesin produksi",
      "Membatasi kesempatan pekerja untuk memperoleh pengalaman baru"
    ],
    jawaban: 0,
    penjelasan: "Pelatihan meningkatkan keterampilan dan kemampuan pekerja sehingga mereka dapat menyesuaikan diri dengan perkembangan teknologi."
  },

  {
    soal: "Di suatu wilayah, banyak anak tidak dapat melanjutkan pendidikan karena jarak sekolah yang jauh dan keterbatasan fasilitas. Dampak jangka panjang yang mungkin terjadi adalah...",
    pilihan: [
      "Meningkatnya kemampuan penduduk dalam menguasai teknologi",
      "Bertambahnya kesempatan kerja bagi seluruh masyarakat",
      "Meningkatnya kualitas tenaga kerja tanpa pendidikan tambahan",
      "Terbatasnya pengetahuan dan keterampilan penduduk usia produktif"
    ],
    jawaban: 3,
    penjelasan: "Keterbatasan akses pendidikan dapat menghambat perkembangan pengetahuan dan keterampilan yang diperlukan untuk meningkatkan kualitas sumber daya manusia."
  },

  {
    soal: "Pemerintah daerah mengadakan program pemeriksaan kesehatan dan penyuluhan gizi bagi masyarakat. Program tersebut dapat membantu meningkatkan kualitas sumber daya manusia karena...",
    pilihan: [
      "Mengurangi kebutuhan masyarakat terhadap pendidikan formal",
      "Mendukung kesehatan penduduk agar dapat beraktivitas secara optimal",
      "Menghilangkan seluruh permasalahan ekonomi dalam masyarakat",
      "Meningkatkan jumlah penduduk tanpa memperhatikan kesejahteraan"
    ],
    jawaban: 1,
    penjelasan: "Kesehatan merupakan salah satu faktor penting kualitas sumber daya manusia. Penduduk yang sehat cenderung lebih mampu belajar dan bekerja secara produktif."
  },

  // ==========================================
  // C. INTERAKSI SOSIAL
  // ==========================================

  {
    soal: "Warga dari dua desa yang berbeda bekerja sama membersihkan sungai karena sering terjadi banjir. Meskipun memiliki kebiasaan yang berbeda, mereka tetap menjalankan kegiatan tersebut. Interaksi ini termasuk...",
    pilihan: [
      "Persaingan karena setiap kelompok berusaha memperoleh keuntungan",
      "Kontravensi karena muncul penolakan terhadap kelompok lain",
      "Kerja sama karena terdapat tujuan bersama yang ingin dicapai",
      "Konflik karena terdapat perbedaan kepentingan antarkelompok"
    ],
    jawaban: 2,
    penjelasan: "Kerja sama merupakan interaksi sosial asosiatif yang terjadi ketika individu atau kelompok melakukan kegiatan bersama untuk mencapai tujuan tertentu."
  },

  {
    soal: "Dua kelompok masyarakat memiliki kebiasaan budaya yang berbeda. Setelah berinteraksi cukup lama, mereka mulai menggunakan beberapa unsur budaya satu sama lain tanpa meninggalkan budaya asal. Proses tersebut disebut...",
    pilihan: [
      "Akulturasi",
      "Asimilasi",
      "Persaingan",
      "Kontravensi"
    ],
    jawaban: 0,
    penjelasan: "Akulturasi merupakan perpaduan unsur budaya yang berbeda tanpa menghilangkan identitas budaya asli sepenuhnya."
  },

  {
    soal: "Dalam suatu pertandingan olahraga antarkelas, setiap kelompok berusaha menunjukkan kemampuan terbaiknya untuk memperoleh kemenangan. Bentuk interaksi sosial tersebut adalah...",
    pilihan: [
      "Akomodasi karena setiap kelompok berusaha menyesuaikan kepentingan",
      "Asimilasi karena seluruh kelompok membentuk kebiasaan yang sama",
      "Konflik karena pertandingan selalu menyebabkan pertentangan",
      "Persaingan karena setiap kelompok berusaha mencapai hasil terbaik"
    ],
    jawaban: 3,
    penjelasan: "Persaingan merupakan proses sosial disosiatif ketika individu atau kelompok berusaha mencapai tujuan yang sama tanpa harus melakukan kekerasan."
  },

  {
    soal: "Dua kelompok warga berselisih karena perbedaan pendapat mengenai penggunaan fasilitas umum. Setelah berdiskusi dengan bantuan ketua RT, keduanya mencapai kesepakatan. Proses penyelesaian tersebut termasuk...",
    pilihan: [
      "Kompetisi karena kedua kelompok berusaha mempertahankan pendapat",
      "Akomodasi karena pertentangan diselesaikan melalui kesepakatan",
      "Asimilasi karena kedua kelompok melebur menjadi satu kebudayaan",
      "Kontravensi karena kedua kelompok menyembunyikan ketidaksetujuan"
    ],
    jawaban: 1,
    penjelasan: "Akomodasi merupakan proses penyesuaian untuk menyelesaikan pertentangan dan menciptakan hubungan sosial yang lebih baik."
  },

  // ==========================================
  // D. LEMBAGA SOSIAL
  // ==========================================

  {
    soal: "Seorang anak mempelajari cara berbicara, sopan santun, dan tanggung jawab pertama kali melalui orang tuanya. Peristiwa tersebut menunjukkan fungsi keluarga sebagai...",
    pilihan: [
      "Lembaga ekonomi yang mengatur kegiatan produksi masyarakat",
      "Lembaga politik yang mengatur kekuasaan dalam pemerintahan",
      "Lembaga sosial yang berperan dalam proses sosialisasi awal",
      "Lembaga pendidikan formal yang memberikan ijazah kepada anak"
    ],
    jawaban: 2,
    penjelasan: "Keluarga merupakan lingkungan pertama bagi anak untuk mempelajari nilai, norma, kebiasaan, dan perilaku dalam masyarakat."
  },

  {
    soal: "Sekolah tidak hanya memberikan pengetahuan kepada siswa, tetapi juga mengajarkan kedisiplinan dan tanggung jawab. Hal tersebut menunjukkan bahwa lembaga pendidikan berfungsi untuk...",
    pilihan: [
      "Mengembangkan pengetahuan serta membentuk perilaku peserta didik",
      "Mengatur kegiatan perdagangan dan distribusi barang masyarakat",
      "Menentukan seluruh pekerjaan yang harus dilakukan setiap siswa",
      "Menggantikan seluruh peran keluarga dalam kehidupan sehari-hari"
    ],
    jawaban: 0,
    penjelasan: "Lembaga pendidikan berfungsi mengembangkan pengetahuan, keterampilan, serta membentuk sikap dan karakter peserta didik."
  },

  {
    soal: "Masyarakat menggunakan pasar untuk melakukan kegiatan jual beli dan memenuhi kebutuhan sehari-hari. Dalam hal ini, pasar merupakan bagian dari lembaga...",
    pilihan: [
      "Politik yang mengatur pembagian kekuasaan masyarakat",
      "Agama yang mengatur hubungan manusia dengan Tuhan",
      "Pendidikan yang mengembangkan kemampuan masyarakat",
      "Ekonomi yang mengatur kegiatan pemenuhan kebutuhan"
    ],
    jawaban: 3,
    penjelasan: "Lembaga ekonomi berkaitan dengan kegiatan produksi, distribusi, dan konsumsi barang maupun jasa untuk memenuhi kebutuhan masyarakat."
  },

  // ==========================================
  // E. PERDAGANGAN ANTARDAERAH DAN INTERNASIONAL
  // ==========================================

  {
    soal: "Daerah A menghasilkan beras dalam jumlah besar, sedangkan daerah B memiliki hasil perkebunan yang melimpah. Kedua daerah melakukan perdagangan untuk memenuhi kebutuhan masing-masing. Faktor yang mendorong kegiatan tersebut adalah...",
    pilihan: [
      "Kesamaan seluruh sumber daya yang dimiliki kedua daerah",
      "Perbedaan potensi dan hasil produksi antardaerah",
      "Keinginan setiap daerah untuk menghentikan kegiatan ekonomi",
      "Keterbatasan kebutuhan masyarakat terhadap barang produksi"
    ],
    jawaban: 1,
    penjelasan: "Perbedaan sumber daya dan hasil produksi mendorong perdagangan antardaerah karena setiap wilayah dapat memenuhi kebutuhan melalui pertukaran barang."
  },

  {
    soal: "Indonesia menjual kopi ke Jepang, sedangkan Indonesia membeli mesin dari Jepang. Berdasarkan kegiatan tersebut, penjualan kopi oleh Indonesia disebut...",
    pilihan: [
      "Impor karena barang dipasarkan kepada negara lain",
      "Distribusi karena barang dipindahkan menuju konsumen",
      "Ekspor karena barang dijual ke luar negeri",
      "Konsumsi karena barang digunakan untuk memenuhi kebutuhan"
    ],
    jawaban: 2,
    penjelasan: "Ekspor adalah kegiatan menjual barang atau jasa ke luar negeri, sedangkan impor merupakan kegiatan membeli barang atau jasa dari luar negeri."
  },

  {
    soal: "Sebuah perusahaan Indonesia mampu menghasilkan produk dengan kualitas baik dan harga bersaing. Produk tersebut kemudian diminati oleh konsumen di luar negeri. Keuntungan yang dapat diperoleh Indonesia adalah...",
    pilihan: [
      "Meningkatnya peluang pendapatan negara melalui perdagangan luar negeri",
      "Berkurangnya kebutuhan perusahaan untuk meningkatkan kualitas produk",
      "Menurunnya hubungan ekonomi dengan negara tujuan perdagangan",
      "Berkurangnya kesempatan kerja pada sektor produksi dalam negeri"
    ],
    jawaban: 0,
    penjelasan: "Produk yang berhasil memasuki pasar internasional dapat meningkatkan pendapatan melalui kegiatan ekspor serta membuka peluang kerja dan usaha."
  },

  {
    soal: "Ketika harga barang impor meningkat akibat perubahan nilai tukar mata uang, perusahaan yang menggunakan bahan baku dari luar negeri dapat mengalami kenaikan biaya produksi. Hal ini menunjukkan bahwa...",
    pilihan: [
      "Perdagangan internasional tidak memiliki hubungan dengan kondisi ekonomi",
      "Kegiatan impor selalu memberikan keuntungan bagi seluruh perusahaan",
      "Perubahan nilai tukar tidak memengaruhi harga barang di dalam negeri",
      "Perdagangan internasional dapat dipengaruhi perubahan kondisi ekonomi"
    ],
    jawaban: 3,
    penjelasan: "Perubahan nilai tukar dapat memengaruhi harga barang impor dan biaya produksi perusahaan yang menggunakan bahan baku dari luar negeri."
  },

  {
    soal: "Pemerintah menerapkan tarif terhadap beberapa barang impor agar produk dalam negeri dapat bersaing di pasar nasional. Kebijakan tersebut merupakan salah satu bentuk...",
    pilihan: [
      "Perdagangan bebas tanpa campur tangan pemerintah",
      "Perlindungan terhadap produk dalam negeri",
      "Penghapusan seluruh kegiatan perdagangan internasional",
      "Pembatasan produksi barang oleh perusahaan lokal"
    ],
    jawaban: 1,
    penjelasan: "Tarif impor merupakan salah satu kebijakan perdagangan yang dapat digunakan untuk melindungi produk dalam negeri dari persaingan barang luar negeri."
  },

  // ==========================================
  // F. MOBILITAS SOSIAL
  // ==========================================

  {
    soal: "Seorang pegawai yang sebelumnya bekerja sebagai staf berhasil dipromosikan menjadi kepala bagian karena kinerjanya yang baik. Peristiwa tersebut termasuk...",
    pilihan: [
      "Mobilitas horizontal karena pekerjaan tetap berada dalam perusahaan",
      "Mobilitas vertikal turun karena posisi pekerjaan mengalami perubahan",
      "Mobilitas vertikal naik karena kedudukan sosialnya meningkat",
      "Diferensiasi sosial karena terdapat perbedaan jenis pekerjaan"
    ],
    jawaban: 2,
    penjelasan: "Promosi jabatan merupakan mobilitas vertikal naik karena seseorang mengalami peningkatan kedudukan atau status sosial."
  },

  {
    soal: "Seorang guru pindah mengajar dari sekolah A ke sekolah B dengan jabatan dan tingkat tanggung jawab yang sama. Perubahan tersebut termasuk...",
    pilihan: [
      "Mobilitas horizontal karena kedudukan sosialnya relatif tetap",
      "Mobilitas vertikal naik karena lingkungan pekerjaannya berubah",
      "Mobilitas vertikal turun karena tempat kerjanya berbeda",
      "Mobilitas antargenerasi karena terjadi perpindahan pekerjaan"
    ],
    jawaban: 0,
    penjelasan: "Mobilitas horizontal merupakan perpindahan posisi sosial yang sederajat sehingga tidak menyebabkan perubahan tingkat status sosial."
  },

  {
    soal: "Seorang anak dari keluarga sederhana berhasil memperoleh pendidikan tinggi dan menjadi dokter. Keberhasilan tersebut menunjukkan bahwa pendidikan dapat menjadi...",
    pilihan: [
      "Penghambat seseorang dalam memperoleh kedudukan sosial",
      "Faktor yang membatasi perubahan status dalam masyarakat",
      "Penyebab hilangnya seluruh perbedaan sosial antarkelompok",
      "Saluran mobilitas sosial untuk meningkatkan kedudukan seseorang"
    ],
    jawaban: 3,
    penjelasan: "Pendidikan merupakan salah satu saluran mobilitas sosial karena dapat meningkatkan pengetahuan, keterampilan, dan kesempatan memperoleh kedudukan yang lebih tinggi."
  },

  {
    soal: "Seorang pengusaha mengalami kebangkrutan sehingga harus menutup usahanya dan kehilangan sebagian besar sumber penghasilannya. Peristiwa tersebut dapat digolongkan sebagai...",
    pilihan: [
      "Mobilitas horizontal karena jenis pekerjaan mengalami perubahan",
      "Mobilitas vertikal turun karena kedudukan sosialnya mengalami penurunan",
      "Mobilitas vertikal naik karena seseorang memperoleh pengalaman baru",
      "Mobilitas antargenerasi karena terjadi perubahan status keluarga"
    ],
    jawaban: 1,
    penjelasan: "Mobilitas vertikal turun terjadi ketika seseorang mengalami penurunan kedudukan sosial, misalnya akibat kehilangan pekerjaan atau usaha."
  }
];
