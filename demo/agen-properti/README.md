# Template Website Agen Properti (Mode Live)

Katalog rumah untuk agen properti yang jualan lewat live, Instagram, dan grup WA/Facebook.

## Cara pakai
1. Ubah `config.js`: nama agen, warna, nomor WA, PIN, daftar rumah (kode, harga, luas, foto/warna, label).
2. Buka `index.html`. Data tersimpan di browser (localStorage).
3. Tombol "Ruang agen" (PIN demo 1234) membuka dasbor agen.

## Fitur
- Halaman pembeli: filter lokasi/harga/kamar, kode rumah untuk live (`?r=12`), simulasi KPR, tanya via WA, jadwal survei.
- Daftar calon pembeli otomatis dengan skor panas/hangat/dingin dari jejak (lihat, hitung KPR, klik WA, survei).
- "Hari ini hubungi": daftar follow-up dengan pesan WA siap kirim.
- Laporan minat per rumah dan saran (rumah ramai dilihat tapi sepi klik WA).
- Mode Live: layar besar berisi kode, harga, cicilan, dan QR untuk ditampilkan saat live.
- Kelola status (tersedia/booking/terjual) dan label.

## Versi custom
Versi asli memakai database online supaya data calon pembeli dari semua pengunjung masuk ke HP agen secara real-time.
