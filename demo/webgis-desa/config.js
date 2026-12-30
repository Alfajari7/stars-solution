/* ============================================================
   PENGATURAN WEBGIS PROFIL DESA
   Desa, koordinat, dan data di bawah adalah CONTOH (fiktif).
   Koordinat: [lintang, bujur]
   ============================================================ */
window.DESA = {
  nama: 'Desa Sukamaju',
  wilayah: 'Kec. Sumberrejo, Kab. Semarang',
  warna: '#1F6F8B',
  pusat: [-7.1505, 110.4010], zoom: 15,
  profil: { luas: '312 ha', penduduk: 4826, kk: 1512, dusun: 3, rw: 6, rt: 24 },

  batas: [[-7.1405,110.3895],[-7.1392,110.4050],[-7.1440,110.4142],[-7.1555,110.4160],[-7.1622,110.4085],[-7.1610,110.3940],[-7.1520,110.3870]],
  dusun: [
    { nama: 'Dusun Krajan',  penduduk: 2104, warna: '#E9A23B', poli: [[-7.1405,110.3895],[-7.1392,110.4050],[-7.1470,110.4040],[-7.1485,110.3880]] },
    { nama: 'Dusun Ngasem',  penduduk: 1532, warna: '#5BB27A', poli: [[-7.1392,110.4050],[-7.1440,110.4142],[-7.1555,110.4160],[-7.1545,110.4035],[-7.1470,110.4040]] },
    { nama: 'Dusun Watugede',penduduk: 1190, warna: '#7A86D9', poli: [[-7.1485,110.3880],[-7.1470,110.4040],[-7.1545,110.4035],[-7.1555,110.4160],[-7.1622,110.4085],[-7.1610,110.3940],[-7.1520,110.3870]] }
  ],
  jalan: [
    { nama: 'Jalan Desa Utama', poli: [[-7.1398,110.3960],[-7.1450,110.3985],[-7.1500,110.4010],[-7.1560,110.4030],[-7.1615,110.4050]] },
    { nama: 'Jalan Ngasem',     poli: [[-7.1500,110.4010],[-7.1490,110.4070],[-7.1470,110.4120]] },
    { nama: 'Jalan Watugede',   poli: [[-7.1560,110.4030],[-7.1555,110.3960],[-7.1540,110.3900]] }
  ],
  sungai: [[-7.1395,110.4110],[-7.1460,110.4095],[-7.1520,110.4105],[-7.1580,110.4125],[-7.1620,110.4110]],

  // Kategori titik: ikon, warna, nama layer
  kategori: {
    fasilitas: { nama: 'Fasilitas umum', ikon: '🏛', warna: '#1F6F8B' },
    umkm:      { nama: 'UMKM',           ikon: '🛍', warna: '#E07A3F' },
    wisata:    { nama: 'Wisata',         ikon: '🌄', warna: '#3E9B5F' },
    aset:      { nama: 'Aset desa',      ikon: '📦', warna: '#8A5FBF' }
  },
  titik: [
    { k: 'fasilitas', nama: 'Balai Desa Sukamaju',  ket: 'Kantor kepala desa dan pelayanan surat', jam: 'Senin–Jumat 08.00–14.00', pos: [-7.1497,110.4002], ikon: '🏛' },
    { k: 'fasilitas', nama: 'Masjid Al-Ikhlas',     ket: 'Masjid jami desa', pos: [-7.1478,110.3990], ikon: '🕌' },
    { k: 'fasilitas', nama: 'SD Negeri Sukamaju 1', ket: '214 siswa, 9 guru', pos: [-7.1455,110.3975], ikon: '🏫' },
    { k: 'fasilitas', nama: 'Posyandu Melati',      ket: 'Setiap tanggal 10', pos: [-7.1535,110.4025], ikon: '🩺' },
    { k: 'fasilitas', nama: 'Polindes',             ket: 'Bidan desa, buka 24 jam untuk persalinan', pos: [-7.1518,110.4050], ikon: '🏥' },
    { k: 'umkm', nama: 'Keripik Singkong Bu Darmi', ket: 'Keripik pedas & original, kirim ke luar kota', kontak: '0812-0000-1111', pos: [-7.1440,110.3998], ikon: '🥔' },
    { k: 'umkm', nama: 'Batik Tulis Ngasem',        ket: 'Batik motif kopi khas desa', kontak: '0812-0000-2222', pos: [-7.1470,110.4085], ikon: '🧵' },
    { k: 'umkm', nama: 'Kopi Robusta Watugede',     ket: 'Kopi bubuk & biji sangrai', kontak: '0812-0000-3333', pos: [-7.1582,110.3985], ikon: '☕' },
    { k: 'umkm', nama: 'Bengkel Las Pak Narto',     ket: 'Las pagar, kanopi, teralis', kontak: '0812-0000-4444', pos: [-7.1528,110.3955], ikon: '🔧' },
    { k: 'umkm', nama: 'Warung Makan Mbok Sri',     ket: 'Nasi pecel & sayur lodeh', kontak: '0812-0000-5555', pos: [-7.1508,110.4038], ikon: '🍛' },
    { k: 'wisata', nama: 'Curug Watugede',          ket: 'Air terjun 12 m, tiket Rp5.000', jam: '07.00–17.00', pos: [-7.1600,110.4065], ikon: '💦' },
    { k: 'wisata', nama: 'Bukit Pandang Ngasem',    ket: 'Spot matahari terbit dan kemah', jam: '24 jam', pos: [-7.1430,110.4125], ikon: '⛰' },
    { k: 'aset', nama: 'Embung Desa',               ket: 'Kapasitas 2.000 m³ untuk irigasi', pos: [-7.1565,110.4110], ikon: '💧' },
    { k: 'aset', nama: 'Tanah Kas Desa (bengkok)',  ket: '4,2 ha sawah, disewakan', pos: [-7.1420,110.3925], ikon: '🌾' },
    { k: 'aset', nama: 'Gedung Serbaguna',          ket: 'Kapasitas 300 orang, bisa disewa warga', pos: [-7.1490,110.4022], ikon: '🏢' }
  ],

  // Analisis lokasi (SPK sederhana): kandidat lokasi pasar desa baru
  analisis: {
    judul: 'Lokasi terbaik untuk pasar desa baru',
    kriteria: [ { nama: 'Dekat jalan utama', bobot: 0.40 }, { nama: 'Kepadatan penduduk', bobot: 0.35 }, { nama: 'Harga lahan murah', bobot: 0.25 } ],
    kandidat: [
      { nama: 'Lahan A · utara balai desa', pos: [-7.1470,110.3995], nilai: [9, 8, 5] },
      { nama: 'Lahan B · simpang Ngasem',   pos: [-7.1495,110.4075], nilai: [7, 7, 8] },
      { nama: 'Lahan C · Watugede',         pos: [-7.1572,110.3940], nilai: [5, 5, 9] }
    ]
  }
};
