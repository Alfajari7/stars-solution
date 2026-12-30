# Siteplan Perumahan Interaktif · Template Stars Solution

Peta kavling perumahan yang bisa diklik. Calon pembeli langsung melihat kavling yang **tersedia (hijau)**, **dipesan (kuning)**, dan **terjual (merah)**, lengkap dengan tipe rumah, harga, simulasi KPR, dan tombol tanya lewat WhatsApp.

## Fitur
- Peta bisa digeser dan di-zoom (mouse, layar sentuh, atau tombol + / −)
- Saring berdasarkan status dan tipe rumah
- Panel detail kavling: ilustrasi tipe, luas, kamar, harga, dan simulasi cicilan KPR
- **Mode marketing** (pakai PIN): ubah status kavling langsung dari halaman

## Cara membuat versi sendiri
Ubah `config.js` saja:
1. `nama`, `lokasi`, `warna`, dan `wa` (nomor WhatsApp marketing, format 628…).
2. `tipe`: daftar tipe rumah beserta harga.
3. `blok`: posisi dan ukuran tiap blok kavling di kanvas 1000 × 720.
4. `terjual` dan `dipesan`: daftar kode kavling.
5. `jalan` dan `fasilitas`: posisi jalan, taman, masjid, gerbang.

Catatan: perubahan dari Mode marketing tersimpan di browser yang dipakai saja. Untuk status yang sama di semua perangkat, pilih paket **Custom + Rawat** (status disimpan di database online).
