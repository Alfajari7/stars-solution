/* ============================================================
   PENGATURAN UNDANGAN DIGITAL + BUKU AMPLOP
   Ubah file ini saja. Nama tamu otomatis dari link: index.html?to=Nama+Tamu
   Halaman panitia (buku tamu & rekap amplop): index.html?panitia
   ============================================================ */
window.UNDANGAN = {
  warna: '#A92E49',
  emas: '#C9A24A',
  pria:   { panggilan: 'Dimas', lengkap: 'Dimas Prasetyo, S.T.',  ortu: 'Putra kedua Bapak Hartono & Ibu Sulastri' },
  wanita: { panggilan: 'Rani',  lengkap: 'Rani Aulia Putri, S.E.', ortu: 'Putri pertama Bapak Suryadi & Ibu Wahyuni' },
  tanggal: '2027-04-12T08:00:00+07:00',
  ayat: '“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya.” (QS. Ar-Rum: 21)',
  acara: [
    { nama: 'Akad Nikah', tanggal: 'Senin, 12 April 2027', jam: '08.00 – 10.00 WIB', tempat: 'Masjid Agung Baiturrahman', alamat: 'Jl. Pandanaran, Semarang', peta: 'https://maps.google.com/?q=Masjid+Baiturrahman+Semarang' },
    { nama: 'Resepsi',    tanggal: 'Senin, 12 April 2027', jam: '11.00 – 14.00 WIB', tempat: 'Gedung Serbaguna Graha Santika', alamat: 'Jl. Pemuda No. 116, Semarang', peta: 'https://maps.google.com/?q=Jl+Pemuda+116+Semarang' }
  ],
  cerita: [
    { tahun: '2021', judul: 'Pertama bertemu', isi: 'Satu kelompok KKN di desa yang sama.' },
    { tahun: '2023', judul: 'Mulai serius',    isi: 'Setelah wisuda, kami memutuskan melangkah bersama.' },
    { tahun: '2026', judul: 'Lamaran',         isi: 'Kedua keluarga bertemu dan merestui.' }
  ],
  amplop: [
    { bank: 'BCA',     norek: '1234567890', nama: 'Rani Aulia Putri' },
    { bank: 'DANA',    norek: '081234567890', nama: 'Dimas Prasetyo' }
  ],
  alamatKado: 'Jl. Kenanga Raya No. 8, Semarang 50241',
  // Data contoh untuk halaman panitia (demo)
  contohAmplop: [
    { nama: 'Pak Joko & keluarga', asal: 'Tetangga',  jenis: 'Tunai',    nominal: 200000 },
    { nama: 'Bu Sari',             asal: 'Kantor',    jenis: 'Transfer', nominal: 150000 },
    { nama: 'Andi Wijaya',         asal: 'Teman SMA', jenis: 'Tunai',    nominal: 100000 },
    { nama: 'Keluarga Pak RT',     asal: 'RT 05',     jenis: 'Kado',     nominal: 0, ket: 'Rice cooker' }
  ],
  contohUcapan: [
    { nama: 'Andi Wijaya', hadir: 'Hadir', isi: 'Selamat ya Dimas & Rani! Semoga samawa sampai kakek nenek.' },
    { nama: 'Bu Sari',     hadir: 'Hadir', isi: 'Barakallahu lakuma wa baraka alaikuma. Bahagia selalu.' }
  ]
};
