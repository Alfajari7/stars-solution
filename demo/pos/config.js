/* ============================================================
   PENGATURAN DEMO KASIRKU POS (versi ringan, data di browser)
   Versi lengkap KasirKu (multi-outlet, database, hak akses) tersedia lewat paket Custom.
   ============================================================ */
window.POS = {
  usaha: 'Toko Berkah Jaya',
  outlet: 'Outlet Pusat · Semarang',
  kasir: 'Nina (Kasir)',
  warna: '#D97706',
  pajak: 0,              // PPN dalam persen; 0 = tanpa pajak
  modalAwal: 200000,
  footerStruk: 'Terima kasih sudah berbelanja!\nBarang yang sudah dibeli tidak dapat ditukar.',
  kategori: ['Semua', 'Sembako', 'Minuman', 'Camilan', 'Kebutuhan rumah', 'Perawatan diri'],
  produk: [
    { sku: '8991001', nama: 'Beras Premium 5 kg',   kat: 'Sembako',         harga: 72000, stok: 24, ikon: '🍚' },
    { sku: '8991002', nama: 'Minyak Goreng 2 L',     kat: 'Sembako',         harga: 36500, stok: 30, ikon: '🫙' },
    { sku: '8991003', nama: 'Gula Pasir 1 kg',       kat: 'Sembako',         harga: 17500, stok: 40, ikon: '🍬' },
    { sku: '8991004', nama: 'Telur Ayam 1 kg',       kat: 'Sembako',         harga: 28000, stok: 18, ikon: '🥚' },
    { sku: '8991005', nama: 'Mi Instan Goreng',      kat: 'Sembako',         harga: 3500,  stok: 120, ikon: '🍜' },
    { sku: '8991006', nama: 'Air Mineral 600 ml',    kat: 'Minuman',         harga: 4000,  stok: 96, ikon: '💧' },
    { sku: '8991007', nama: 'Teh Botol 450 ml',      kat: 'Minuman',         harga: 6000,  stok: 48, ikon: '🧃' },
    { sku: '8991008', nama: 'Kopi Sachet (10 pcs)',  kat: 'Minuman',         harga: 15000, stok: 35, ikon: '☕' },
    { sku: '8991009', nama: 'Susu UHT 1 L',          kat: 'Minuman',         harga: 19500, stok: 6,  ikon: '🥛' },
    { sku: '8991010', nama: 'Keripik Kentang',       kat: 'Camilan',         harga: 11000, stok: 25, ikon: '🥔' },
    { sku: '8991011', nama: 'Biskuit Cokelat',       kat: 'Camilan',         harga: 9500,  stok: 30, ikon: '🍪' },
    { sku: '8991012', nama: 'Cokelat Batang',        kat: 'Camilan',         harga: 12000, stok: 4,  ikon: '🍫' },
    { sku: '8991013', nama: 'Sabun Cuci Piring',     kat: 'Kebutuhan rumah', harga: 14500, stok: 22, ikon: '🧴' },
    { sku: '8991014', nama: 'Deterjen 800 g',        kat: 'Kebutuhan rumah', harga: 21000, stok: 15, ikon: '🧺' },
    { sku: '8991015', nama: 'Tisu 250 lembar',       kat: 'Kebutuhan rumah', harga: 13000, stok: 28, ikon: '🧻' },
    { sku: '8991016', nama: 'Sampo 170 ml',          kat: 'Perawatan diri',  harga: 24000, stok: 12, ikon: '🧴' },
    { sku: '8991017', nama: 'Pasta Gigi',            kat: 'Perawatan diri',  harga: 12500, stok: 20, ikon: '🪥' },
    { sku: '8991018', nama: 'Sabun Mandi',           kat: 'Perawatan diri',  harga: 4500,  stok: 3,  ikon: '🧼' }
  ],
  pelanggan: ['Umum', 'Bu Sari (member)', 'Pak Joko (member)', 'Warung Mbak Ani (grosir)']
};
