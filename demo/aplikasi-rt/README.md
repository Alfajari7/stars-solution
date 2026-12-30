# Template Aplikasi RT

Kas RT transparan, iuran warga, data KK, surat pengantar, serta kegiatan dan panitia karang taruna.

## Cara pakai
1. Ubah `config.js`: nama RT, kelurahan, ketua, warna, besar iuran, daftar KK, kas awal, pengumuman, kegiatan.
2. Buka `index.html` di browser. Data tersimpan di browser (localStorage).
3. Pilih "Lihat sebagai" untuk mencoba hak akses Warga, Bendahara, dan Ketua RT.

## Fitur
- Beranda: saldo kas, pemasukan/pengeluaran, status iuran keluarga, pengumuman, agenda.
- Kas RT: buku kas, grafik arus kas, unduh laporan CSV (bendahara bisa menambah/menghapus).
- Iuran: tabel KK × bulan; centang lunas otomatis masuk kas; tombol pengingat WhatsApp.
- Data warga: cari KK, nomor HP disembunyikan untuk warga biasa.
- Kegiatan: panitia, anggaran vs realisasi, checklist persiapan.
- Surat pengantar: otomatis bernomor, siap cetak.

## Versi custom
Versi asli memakai database online (login per warga, data tersinkron, NIK terenkripsi, bukti transfer). Pesan lewat Stars Solution.
