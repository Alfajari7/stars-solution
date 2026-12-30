# Kalkulator SPK AHP–VIKOR · Template Stars Solution

Kalkulator sistem pendukung keputusan: bobot kriteria dihitung dengan **AHP** (lengkap dengan uji konsistensi CR), lalu alternatif diranking dengan **VIKOR**. Langkah hitungnya ditampilkan, jadi cocok untuk skripsi, laporan, atau presentasi.

## Isi folder
| File | Fungsi |
|---|---|
| `index.html` | Aplikasinya. Tidak perlu diubah |
| `config.js` | **Satu-satunya file yang perlu diubah**: judul, warna, dan data contoh |
| `../banner.js` | Pita "DEMO". Hapus baris `<script src="../banner.js">` di `index.html` untuk versi sendiri |

## Cara memakai versi sendiri
1. Buka `config.js` dengan Notepad atau VS Code.
2. Ganti `judul`, `subjudul`, dan `warna`.
3. Ganti data di `contoh`: kriteria (`benefit` = makin besar makin baik, `cost` = makin kecil makin baik), perbandingan berpasangan (skala Saaty 1–9, cukup isi bagian kanan atas), dan alternatif.
4. Klik dua kali `index.html`, maka aplikasinya langsung jalan di browser. Bisa juga di-upload ke GitHub Pages, Netlify, atau hosting apa pun.

Data yang diketik pengguna tersimpan di browser masing-masing (localStorage). Tombol **Muat contoh** mengembalikan isi ke data di `config.js`.

## Rumus yang dipakai
- AHP: normalisasi kolom → bobot = rata-rata baris; λmax, CI = (λmax − n)/(n − 1), CR = CI/RI.
- VIKOR: S, R, dan Q dengan v dari `config.js`; syarat *acceptable advantage* (DQ = 1/(m − 1)) dan *acceptable stability*.
