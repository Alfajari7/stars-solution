# Undangan Digital + Buku Amplop · Template Stars Solution

Undangan pernikahan online yang elegan, ditambah halaman panitia untuk mencatat tamu dan amplop.

## Halaman tamu (`index.html?to=Nama+Tamu`)
- Sampul dengan nama tamu otomatis dari link
- Hitung mundur, ayat, profil mempelai, rangkaian acara (tombol peta & simpan ke Google Calendar)
- Cerita perjalanan, konfirmasi kehadiran (RSVP) dan ucapan
- Amplop digital (tombol salin nomor rekening) dan alamat kado
- **QR buku tamu** khusus untuk tiap tamu

## Halaman panitia (`index.html?panitia`)
- Catat tamu: nama, asal, jenis (tunai / transfer / kado), nominal
- **Scan QR tamu** pakai kamera HP (Chrome Android), nama langsung terisi
- Rekap otomatis: jumlah tamu, total tunai, transfer, dan kado
- Pencarian, jadi bisa dipakai sebagai **pengingat balas hajat**
- Unduh CSV (buka di Excel)

## Cara membuat versi sendiri
Ubah `config.js` saja: nama mempelai & orang tua, tanggal, acara, cerita, rekening, alamat kado, dan warna.
Lalu bagikan link per tamu, misalnya `.../undangan/?to=Pak+Joko`.

Catatan: di versi template, ucapan dan buku amplop tersimpan di perangkat masing-masing. Untuk ucapan yang terlihat semua tamu dan buku amplop yang bisa dibuka beberapa panitia sekaligus, pilih paket **Custom** (data disimpan online).
