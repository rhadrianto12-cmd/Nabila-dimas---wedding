# Undangan Pernikahan Digital — Nabila & Dimas

Web app undangan pernikahan digital dengan tema **Royal Floral Pink & Champagne Gold** yang terinspirasi dari ilustrasi pilar marmer klasik, dilengkapi animasi lembut, musik latar instrumen romantis (Web Audio API tanpa file MP3 eksternal), dan seluruh 10 struktur utama undangan.

## Struktur Halaman
1. **Cover & Sapaan Tamu** — Mendukung parameter URL `?to=Nama+Tamu` secara otomatis.
2. **Salam Pembuka & Kutipan** — Bismillah, salam pembuka, dan kutipan Q.S. Ar-Rum : 21.
3. **Profil Mempelai** — Foto berbingkai lengkung klasik, nama lengkap, nama orang tua, dan tautan Instagram.
4. **Detail Acara** — Akad Nikah & Resepsi, tombol simpan ke Google Calendar / unduh `.ics`, serta panduan nuansa busana (*dress code*).
5. **Peta Lokasi** — Ilustrasi peta elegan, petunjuk arah & parkir, tombol buka Google Maps, dan salin alamat.
6. **RSVP & Batas Konfirmasi + Countdown** — Hitung mundur real-time, tenggat konfirmasi, form interaktif tersimpan di `localStorage`, rekap statistik, dan kirim via WhatsApp.
7. **Amplop Digital** — Tab Transfer Bank (BCA & Mandiri), E-Wallet & placeholder QRIS, serta alamat kirim kado fisik dengan tombol salin sekali klik.
8. **Galeri & Cerita Singkat** — Linimasa kisah cinta (*Love Story*) dan galeri foto dengan *lightbox* interaktif (mendukung tombol panah & `ESC`).
9. **Ucapan & Doa** — Form doa restu, filter berdasarkan kehadiran, hitung total ucapan, dan tombol suka/Aamiin.
10. **Penutup** — Ucapan terima kasih, keluarga besar, hiasan bunga pink, dan fitur bonus **Buat Link Undangan Personal**.

## Cara Mengubah Data
Cukup edit file [`config.js`](config.js) untuk memperbarui:
- Nama lengkap mempelai, orang tua, bio, dan Instagram
- Tanggal acara & batas konfirmasi RSVP
- Lokasi, alamat, tautan Google Maps, & nomor WhatsApp
- Nomor rekening bank, E-Wallet, & alamat pengiriman kado fisik
- Cerita singkat (*Love Story*) & daftar foto galeri

Untuk mengganti foto, timpa file gambar di dalam folder `assets/` dengan nama yang sama (atau sesuaikan path di `config.js`).

## Cara Menjalankan / Deploy
- Buka langsung `index.html` di browser, atau unggah seluruh folder ini ke **GitHub Pages**, **Netlify**, atau **Vercel**.
- Untuk mengirim undangan personal kepada tamu, tambahkan `?to=Nama+Tamu` di akhir URL (atau gunakan tombol **"Buat Link Undangan Personal"** di bagian footer).

# Nabila-dimas---wedding
