/* ============================================================
   PENGATURAN KALKULATOR SPK AHP–VIKOR
   Ubah isi file ini saja untuk membuat versi sendiri.
   ============================================================ */
window.SPK_CONFIG = {
  judul: 'Kalkulator SPK AHP–VIKOR',
  subjudul: 'Contoh: memilih lokasi usaha terbaik',
  warna: '#6B4BE0',          // warna utama
  v: 0.5,                     // bobot strategi VIKOR (0–1). 0,5 = seimbang

  // Data contoh yang muncul pertama kali / saat tombol "Muat contoh" ditekan
  contoh: {
    kriteria: [
      { nama: 'Harga sewa',      jenis: 'cost'    },
      { nama: 'Keramaian',       jenis: 'benefit' },
      { nama: 'Akses jalan',     jenis: 'benefit' },
      { nama: 'Jarak pesaing',   jenis: 'benefit' },
      { nama: 'Keamanan',        jenis: 'benefit' }
    ],
    // Perbandingan berpasangan (skala Saaty). Baris i dibanding kolom j.
    // Cukup isi bagian kanan atas; sisanya dihitung otomatis.
    perbandingan: [
      [1, 1/2, 3, 4, 2],
      [0, 1,   4, 5, 3],
      [0, 0,   1, 2, 1/2],
      [0, 0,   0, 1, 1/3],
      [0, 0,   0, 0, 1]
    ],
    alternatif: [
      { nama: 'Lokasi A · Jl. Pemuda',     nilai: [25, 8, 7, 3, 7] },
      { nama: 'Lokasi B · Dekat kampus',   nilai: [18, 9, 6, 2, 6] },
      { nama: 'Lokasi C · Perumahan',      nilai: [12, 5, 8, 8, 9] },
      { nama: 'Lokasi D · Pasar lama',     nilai: [10, 7, 4, 4, 5] },
      { nama: 'Lokasi E · Jalan provinsi', nilai: [20, 6, 9, 6, 7] }
    ],
    satuan: ['juta/tahun', 'skor 1–10', 'skor 1–10', 'skor 1–10', 'skor 1–10']
  }
};
