# Menu Digital QR · Template Stars Solution

Menu online untuk warung, kafe, dan restoran. Pembeli scan QR di meja, menu terbuka dengan nomor meja terisi otomatis, pilih pesanan, lalu kirim ke kasir lewat WhatsApp. Tanpa aplikasi dan tanpa biaya bulanan.

## Fitur
- Kategori, pencarian, label (Terlaris, Pedas, Baru), dan status buka/tutup otomatis dari jam operasional
- Keranjang dengan subtotal, pajak, dan total
- Pilihan makan di tempat atau bawa pulang, plus catatan pesanan
- Pesanan terkirim ke WhatsApp kasir dalam format rapi
- **Halaman cetak QR meja**: buka `index.html?admin`, lalu cetak QR untuk semua meja

## Cara membuat versi sendiri
Ubah `config.js` saja: `nama`, `tagline`, `alamat`, `jam`, `warna`, `wa` (format 628…), `jumlahMeja`, `pajak`, dan daftar `kategori` beserta menunya (`ikon` boleh emoji).

Upload foldernya ke hosting gratis (GitHub Pages / Netlify), buka `?admin`, lalu cetak QR-nya. Selesai.
