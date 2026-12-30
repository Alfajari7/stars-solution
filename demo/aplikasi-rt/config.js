/* ============================================================
   PENGATURAN DEMO APLIKASI RT · data contoh (fiktif)
   ============================================================ */
window.RT = {
  nama: 'RT 05 / RW 02',
  kelurahan: 'Kel. Sukamaju, Kec. Banyumanik, Semarang',
  ketua: 'Bapak Hendra Wijaya',
  warna: '#2E8B57',
  iuran: 25000,                      // iuran per KK per bulan
  bulan: ['Okt', 'Nov', 'Des'],      // bulan yang ditampilkan di tabel iuran
  saldoAwal: 3150000,
  kk: [
    { no: 'A-01', nama: 'Hendra Wijaya',   anggota: 4, status: 'Tetap',   hp: '0812-1000-0001', lunas: [1,1,1] },
    { no: 'A-02', nama: 'Siti Aminah',     anggota: 3, status: 'Tetap',   hp: '0812-1000-0002', lunas: [1,1,1] },
    { no: 'A-03', nama: 'Bambang Susilo',  anggota: 5, status: 'Tetap',   hp: '0812-1000-0003', lunas: [1,1,0] },
    { no: 'A-04', nama: 'Dewi Lestari',    anggota: 2, status: 'Kontrak', hp: '0812-1000-0004', lunas: [1,0,0] },
    { no: 'A-05', nama: 'Agus Salim',      anggota: 4, status: 'Tetap',   hp: '0812-1000-0005', lunas: [1,1,1] },
    { no: 'B-01', nama: 'Rina Marlina',    anggota: 3, status: 'Tetap',   hp: '0812-1000-0006', lunas: [1,1,1] },
    { no: 'B-02', nama: 'Joko Purnomo',    anggota: 6, status: 'Tetap',   hp: '0812-1000-0007', lunas: [1,1,0] },
    { no: 'B-03', nama: 'Wulan Sari',      anggota: 2, status: 'Kontrak', hp: '0812-1000-0008', lunas: [0,0,0] },
    { no: 'B-04', nama: 'Teguh Santoso',   anggota: 4, status: 'Tetap',   hp: '0812-1000-0009', lunas: [1,1,1] },
    { no: 'B-05', nama: 'Yuni Astuti',     anggota: 3, status: 'Tetap',   hp: '0812-1000-0010', lunas: [1,1,1] },
    { no: 'C-01', nama: 'Fajar Nugroho',   anggota: 4, status: 'Tetap',   hp: '0812-1000-0011', lunas: [1,1,1] },
    { no: 'C-02', nama: 'Lina Kartika',    anggota: 2, status: 'Kontrak', hp: '0812-1000-0012', lunas: [1,1,0] }
  ],
  kas: [
    { tgl: '2026-12-02', ket: 'Iuran warga November',         jenis: 'masuk',  nominal: 250000, kat: 'Iuran' },
    { tgl: '2026-12-05', ket: 'Beli lampu jalan 3 buah',       jenis: 'keluar', nominal: 135000, kat: 'Fasilitas' },
    { tgl: '2026-12-08', ket: 'Donasi Pak Hendra untuk 17-an', jenis: 'masuk',  nominal: 500000, kat: 'Donasi' },
    { tgl: '2026-12-12', ket: 'Konsumsi kerja bakti',           jenis: 'keluar', nominal: 180000, kat: 'Kegiatan' },
    { tgl: '2026-12-15', ket: 'Bayar petugas sampah Desember', jenis: 'keluar', nominal: 300000, kat: 'Kebersihan' },
    { tgl: '2026-12-20', ket: 'Iuran warga Desember',          jenis: 'masuk',  nominal: 200000, kat: 'Iuran' }
  ],
  pengumuman: [
    { tgl: '2026-12-27', judul: 'Kerja bakti Minggu, 3 Januari', isi: 'Kumpul jam 06.30 di pos ronda. Bawa sapu dan cangkul ya, Bapak-Ibu.' },
    { tgl: '2026-12-20', judul: 'Jadwal ronda Januari sudah keluar', isi: 'Silakan cek di menu Kegiatan. Yang berhalangan, tukar jadwal dengan tetangga.' }
  ],
  kegiatan: [
    { nama: 'Kerja bakti awal tahun', tgl: '2027-01-03', status: 'Persiapan', anggaran: 300000, realisasi: 0,
      panitia: { Ketua: 'Dimas (Karang Taruna)', Bendahara: 'Ayu', Anggota: 'Rizky, Bayu, Salsa' },
      tugas: [ ['Sewa mobil bak sampah', true], ['Konsumsi 40 porsi', false], ['Pengumuman ke grup', true] ] },
    { nama: 'Lomba 17 Agustus', tgl: '2026-08-17', status: 'Selesai', anggaran: 2500000, realisasi: 2380000,
      panitia: { Ketua: 'Rizky (Karang Taruna)', Bendahara: 'Salsa', Anggota: 'Dimas, Ayu, Bayu, Nanda' },
      tugas: [ ['Hadiah lomba', true], ['Panggung & sound', true], ['Laporan foto', true] ] },
    { nama: 'Santunan anak yatim', tgl: '2027-03-20', status: 'Rencana', anggaran: 1500000, realisasi: 0,
      panitia: { Ketua: 'Bu Siti Aminah', Bendahara: 'Bu Yuni', Anggota: 'Ibu-ibu PKK' },
      tugas: [ ['Pendataan penerima', false], ['Penggalangan dana', false] ] }
  ]
};
