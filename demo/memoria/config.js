/* ============================================================
   PENGATURAN DEMO MEMORIA · data contoh (fiktif)
   ============================================================ */
window.MEMORIA = {
  pengguna: 'Raka',
  pasangan: 'Nadia',
  asisten: 'Mira',
  kota: 'Semarang',
  sholat: { Subuh: '04:12', Dzuhur: '11:42', Ashar: '15:06', Maghrib: '17:58', Isya: '19:10' },
  pengingat: [
    { jam: '07:00', teks: 'Minum vitamin', selesai: true },
    { jam: '13:00', teks: 'Kirim laporan ke dosen', selesai: false },
    { jam: '16:00', teks: 'Jemput adik les', selesai: false },
    { jam: '21:00', teks: 'Baca buku 15 menit', selesai: false }
  ],
  album: [
    { judul: 'Pantai Marina',          tanggal: '2026-08-17', ket: 'Lihat matahari terbenam bareng', ikon: '🌅', warna: ['#F6A57E', '#C46C7A'], fav: true },
    { judul: 'Wisuda',                 tanggal: '2026-10-05', ket: 'Akhirnya toga juga!', ikon: '🎓', warna: ['#8B6FD0', '#4A3A8A'], fav: true },
    { judul: 'Masak pertama',          tanggal: '2026-11-20', ket: 'Nasi goreng agak gosong, tapi enak', ikon: '🍳', warna: ['#F2C14E', '#E07A3F'] },
    { judul: 'Hujan di Kota Lama',     tanggal: '2026-12-02', ket: 'Berteduh di kafe, ngobrol sampai malam', ikon: '☔', warna: ['#7FB6D0', '#3D6E8C'] },
    { judul: 'Naik gunung Ungaran',    tanggal: '2025-12-30', ket: 'Kabut tebal, kaki pegal, hati senang', ikon: '⛰️', warna: ['#7BB86B', '#2F5D47'] },
    { judul: 'Ulang tahun Nadia',      tanggal: '2026-03-14', ket: 'Kue stroberi dan lilin angka 23', ikon: '🎂', warna: ['#F28FA2', '#C46C7A'] }
  ],
  tabungan: [
    { nama: 'Laptop baru',   target: 9000000, terkumpul: 5400000, ikon: '💻', bersama: false },
    { nama: 'Liburan ke Bali', target: 6000000, terkumpul: 2350000, ikon: '🏝️', bersama: true, porsi: { Raka: 1300000, Nadia: 1050000 } },
    { nama: 'Dana darurat',  target: 5000000, terkumpul: 3900000, ikon: '🛟', bersama: false }
  ],
  misi: [
    { teks: 'Bangun sebelum Subuh', bintang: 2 },
    { teks: 'Minum 8 gelas air',    bintang: 1 },
    { teks: 'Jalan kaki 20 menit',  bintang: 2 },
    { teks: 'Tulis 1 kenangan',     bintang: 1 },
    { teks: 'Tidak buka medsos sebelum jam 9', bintang: 3 }
  ],
  layar: [3.2, 4.1, 2.6, 5.0, 3.8, 2.9, 3.4]   // jam pemakaian HP 7 hari terakhir
};
