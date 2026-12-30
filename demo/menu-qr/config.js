/* ============================================================
   PENGATURAN MENU DIGITAL QR
   Ubah file ini saja: nama warung, warna, nomor WA, dan daftar menu.
   ============================================================ */
window.MENU = {
  nama: 'Kopi Senja',
  tagline: 'Kopi, makanan rumahan, dan tempat nongkrong',
  alamat: 'Jl. Pandanaran No. 12, Semarang',
  jam: '08.00 – 22.00',
  warna: '#B5562E',
  wa: '',               // nomor WA kasir, format 628xxxx. Kosong = pilih kontak sendiri
  jumlahMeja: 12,       // untuk halaman cetak QR (?admin)
  pajak: 10,            // persen. Isi 0 kalau tidak ada
  kategori: [
    { nama: 'Kopi', ikon: '☕', menu: [
      { nama: 'Es Kopi Susu Senja', harga: 22000, ket: 'Espresso, susu segar, gula aren', ikon: '🧋', label: 'Terlaris' },
      { nama: 'Americano',          harga: 18000, ket: 'Panas atau dingin', ikon: '☕' },
      { nama: 'Cappuccino',         harga: 24000, ket: 'Espresso dengan busa susu lembut', ikon: '☕' },
      { nama: 'Kopi Tubruk',        harga: 12000, ket: 'Robusta Temanggung', ikon: '🫖' }
    ]},
    { nama: 'Non-kopi', ikon: '🍵', menu: [
      { nama: 'Matcha Latte',   harga: 25000, ket: 'Matcha Jepang dan susu', ikon: '🍵', label: 'Baru' },
      { nama: 'Cokelat Panas',  harga: 20000, ket: 'Cokelat pekat, tidak terlalu manis', ikon: '🍫' },
      { nama: 'Es Teh Leci',    harga: 15000, ket: 'Teh melati dan buah leci', ikon: '🧊' }
    ]},
    { nama: 'Makanan', ikon: '🍛', menu: [
      { nama: 'Nasi Goreng Kampung', harga: 28000, ket: 'Telur ceplok, kerupuk, acar', ikon: '🍳', label: 'Terlaris' },
      { nama: 'Mie Nyemek',          harga: 26000, ket: 'Pedas manis, bisa level 1–5', ikon: '🍜', label: 'Pedas' },
      { nama: 'Ayam Geprek',         harga: 25000, ket: 'Sambal bawang, nasi, lalapan', ikon: '🍗', label: 'Pedas' },
      { nama: 'Roti Bakar Keju',     harga: 18000, ket: 'Keju dan susu kental manis', ikon: '🍞' }
    ]},
    { nama: 'Camilan', ikon: '🍟', menu: [
      { nama: 'Kentang Goreng', harga: 17000, ket: 'Saus sambal dan mayones', ikon: '🍟' },
      { nama: 'Pisang Goreng',  harga: 15000, ket: 'Topping cokelat dan keju', ikon: '🍌' },
      { nama: 'Tahu Crispy',    harga: 14000, ket: 'Bumbu cabai garam', ikon: '🧆' }
    ]}
  ]
};
