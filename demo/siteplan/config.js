/* ============================================================
   PENGATURAN SITEPLAN PERUMAHAN INTERAKTIF
   Ubah file ini saja untuk membuat siteplan perumahan lain.
   Koordinat memakai kanvas 1000 x 720 (x ke kanan, y ke bawah).
   ============================================================ */
window.SITEPLAN = {
  nama: 'Griya Asri Residence',
  lokasi: 'Jl. Kenanga Raya, Semarang',
  warna: '#1F7A55',
  wa: '',                       // nomor WA marketing, format 628xxxx. Kosong = pilih kontak sendiri
  pinMarketing: '1234',         // PIN untuk "Mode marketing" (ubah status kavling)

  tipe: {
    '36': { nama: 'Tipe Melati 36/72',   lt: 72,  lb: 36, kamar: 2, km: 1, harga: 385000000, atap: '#C8553A' },
    '45': { nama: 'Tipe Mawar 45/90',    lt: 90,  lb: 45, kamar: 2, km: 1, harga: 498000000, atap: '#2F6B8F' },
    '60': { nama: 'Tipe Anggrek 60/120', lt: 120, lb: 60, kamar: 3, km: 2, harga: 725000000, atap: '#7A4FA3' }
  },

  // Blok kavling: posisi kiri-atas (x, y), jumlah kolom & baris, ukuran kavling, tipe rumah
  blok: [
    { kode: 'A', x: 80,  y: 60,  kolom: 6, baris: 2, w: 60, h: 58, tipe: '45' },
    { kode: 'B', x: 560, y: 60,  kolom: 6, baris: 2, w: 60, h: 58, tipe: '45' },
    { kode: 'C', x: 80,  y: 280, kolom: 6, baris: 2, w: 60, h: 52, tipe: '36' },
    { kode: 'D', x: 560, y: 280, kolom: 6, baris: 2, w: 60, h: 52, tipe: '36' },
    { kode: 'E', x: 80,  y: 500, kolom: 5, baris: 2, w: 72, h: 64, tipe: '60' }
  ],

  // Status awal. Kavling yang tidak disebut = tersedia
  terjual: ['A1', 'A2', 'A7', 'B3', 'B4', 'B9', 'C1', 'C5', 'C8', 'C12', 'D2', 'D6', 'E1', 'E6'],
  dipesan: ['A8', 'B10', 'C3', 'D9', 'D10', 'E3'],

  jalan: [
    [470, 20, 60, 700],   // jalan utama (x, y, lebar, tinggi)
    [40, 200, 920, 44],
    [40, 420, 920, 44],
    [40, 20, 920, 24],
    [40, 20, 24, 650],
    [936, 20, 24, 650]
  ],
  fasilitas: [
    { nama: 'Taman bermain', x: 560, y: 500, w: 170, h: 130, warna: '#8CC47B', ikon: '🌳' },
    { nama: 'Masjid',        x: 750, y: 500, w: 170, h: 130, warna: '#E9D9B5', ikon: '🕌' },
    { nama: 'Gerbang utama', x: 440, y: 662, w: 120, h: 40,  warna: '#3A3F48', ikon: '🚪' }
  ]
};
