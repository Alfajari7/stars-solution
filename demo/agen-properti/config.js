/* ============================================================
   PENGATURAN DEMO WEBSITE AGEN PROPERTI · data contoh (fiktif)
   Ubah file ini saja untuk membuat website agen lain.
   ============================================================ */
window.AGEN = {
  nama: 'Rumah Kita Properti',
  agen: 'Laras Pratiwi',
  kota: 'Semarang',
  warna: '#C2410C',
  wa: '',                 // nomor WA agen, format 628xxxx. Kosong = pilih kontak sendiri
  pin: '1234',            // PIN masuk "Ruang agen"
  bunga: 7.5,             // bunga KPR per tahun (%) untuk simulasi
  sedangLive: true,       // tampilkan pita "Sedang LIVE"
  liveDi: 'TikTok @rumahkita.smg',

  // kode = nomor yang disebut saat live. label: kosong / 'Sisa 2 unit' / 'Turun harga' / 'Baru' dst.
  rumah: [
    { kode: 12, judul: 'Rumah minimalis dekat tol', lokasi: 'Banyumanik', harga: 485000000, lt: 90,  lb: 45,  kt: 2, km: 1, sertifikat: 'SHM', status: 'tersedia', label: 'Turun harga', warna: '#E9C46A', jarak: ['Tol Banyumanik 5 menit', 'SD negeri 300 m'] },
    { kode: 15, judul: 'Rumah 2 lantai siap huni',  lokasi: 'Tembalang',  harga: 780000000, lt: 105, lb: 90,  kt: 3, km: 2, sertifikat: 'SHM', status: 'tersedia', label: 'Ramai disurvei', warna: '#8AB17D', jarak: ['Kampus Undip 7 menit', 'Pasar 1 km'] },
    { kode: 21, judul: 'Rumah subsidi baru',         lokasi: 'Mijen',      harga: 166000000, lt: 60,  lb: 30,  kt: 2, km: 1, sertifikat: 'SHGB', status: 'tersedia', label: 'Sisa 2 unit', warna: '#F4A261', jarak: ['Pabrik & kawasan industri 10 menit'] },
    { kode: 7,  judul: 'Rumah hook taman luas',      lokasi: 'Ungaran',    harga: 620000000, lt: 150, lb: 70,  kt: 3, km: 2, sertifikat: 'SHM', status: 'booking',  label: '', warna: '#2A9D8F', jarak: ['Alun-alun Ungaran 4 menit'] },
    { kode: 33, judul: 'Rumah tua hitung tanah',     lokasi: 'Candisari',  harga: 950000000, lt: 210, lb: 120, kt: 4, km: 2, sertifikat: 'SHM', status: 'tersedia', label: 'Lokasi strategis', warna: '#B5838D', jarak: ['Simpang Lima 8 menit', 'RS 1,5 km'] },
    { kode: 4,  judul: 'Ruko 2 lantai pinggir jalan', lokasi: 'Pedurungan', harga: 1250000000, lt: 80, lb: 150, kt: 2, km: 2, sertifikat: 'SHM', status: 'tersedia', label: 'Cocok usaha', warna: '#6D597A', jarak: ['Jalan raya 2 arah', 'Parkir 2 mobil'] },
    { kode: 18, judul: 'Rumah cluster one gate',     lokasi: 'Gunungpati', harga: 395000000, lt: 72,  lb: 36,  kt: 2, km: 1, sertifikat: 'SHM', status: 'terjual',  label: '', warna: '#457B9D', jarak: ['Kampus Unnes 10 menit'] },
    { kode: 9,  judul: 'Rumah dekat sekolah favorit', lokasi: 'Tembalang', harga: 545000000, lt: 96,  lb: 54,  kt: 3, km: 1, sertifikat: 'SHM', status: 'tersedia', label: 'Baru', warna: '#E76F51', jarak: ['SMA negeri 500 m', 'Masjid 100 m'] }
  ],

  // Calon pembeli contoh (supaya ruang agen tidak kosong)
  calon: [
    { nama: 'Andi S.',   hp: '0813-2000-0001', rumah: 12, cicilan: 3200000, aksi: ['lihat', 'lihat', 'kpr', 'wa'], dari: 'Live TikTok', jam: -2 },
    { nama: 'Bu Ratna',  hp: '0813-2000-0002', rumah: 15, cicilan: 5100000, aksi: ['lihat', 'kpr', 'survei'], dari: 'Live TikTok', jam: -5, survei: 'Sabtu, 10.00' },
    { nama: 'Yoga P.',   hp: '0813-2000-0003', rumah: 21, cicilan: 1200000, aksi: ['lihat', 'wa'], dari: 'Grup Facebook', jam: -20 },
    { nama: 'Mas Dodi',  hp: '0813-2000-0004', rumah: 33, cicilan: 0,       aksi: ['lihat', 'lihat', 'lihat', 'wa'], dari: 'Live TikTok', jam: -26 },
    { nama: 'Fitri A.',  hp: '0813-2000-0005', rumah: 9,  cicilan: 3600000, aksi: ['lihat', 'kpr'], dari: 'Instagram', jam: -48 },
    { nama: 'Hendro',    hp: '0813-2000-0006', rumah: 4,  cicilan: 0,       aksi: ['lihat'], dari: 'Live TikTok', jam: -70 }
  ],
  // Angka kunjungan contoh per kode rumah (penonton yang hanya melihat)
  kunjungan: { 12: 148, 15: 96, 21: 211, 7: 40, 33: 63, 4: 22, 18: 35, 9: 77 }
};
