Kraton Digital: Platform Undangan Pernikahan Adat Jawa Interaktif

Website undangan pernikahan digital bertema budaya Jawa (Sogan Kraton) yang memadukan panggung animasi 2.5D dengan panel admin modular untuk mengelola banyak proyek klien tanpa mengubah kode.


FITUR UTAMA

Pengalaman Tamu Undangan (/ dan /[slug])
- Personalisasi Tamu via URL: Mendukung parameter ?to=Nama+Tamu untuk menampilkan nama tamu secara otomatis di sampul awal dan formulir RSVP.
- Panggung Pembuka 6-Lapis 2.5D: Transisi sampul naik, tirai Gunungan terbelah dengan garis cahaya tepi yang mengikuti lebar bukaan, zoom-out pemandangan Gunung Merapi dan Gapura Gebyok, ranting Beringin dan Burung Merak bergoyang lembut, serta bingkai lengkung Kraton dengan list emas yang menggambar diri dari atas ke bawah lengkap dengan kilau berjalan.
- Koreografi Scroll Berulang: Animasi scattered-to-formed menggunakan GSAP ScrollTrigger yang berjalan ulang secara halus saat scroll naik maupun turun, dan menghormati prefers-reduced-motion.
- Modul Lengkap Adat Jawa: Profil mempelai (mendukung urutan mempelai wanita lebih dahulu sesuai adat Jawa), hitung mundur (Save The Date) dengan tautan Google Calendar dan unduh file .ics, multi-prosesi adat (Siraman, Midodareni, Akad, Panggih, Resepsi) dengan Google Maps dan tooltip filosofi Jawa, kisah cinta, galeri foto dengan Lightbox, amplop digital bergaya kartu ATM (salin nomor 1-klik), RSVP dan buku tamu real-time, daftar Turut Mengundang, penutup Tancep Kayon, serta audio latar instrumen Gending Slendro (atau MP3 custom).
- Preview WhatsApp Dinamis (SSR): Metadata OpenGraph (og:title, og:description, og:image) dirender di sisi server per slug klien.

Panel Vendor (/admin)
- Autentikasi dan Proteksi Route: Halaman masuk /admin/login berbasis Supabase Auth dan Next.js Middleware.
- Manajemen Proyek Klien (/admin): Buat proyek baru, pencarian, filter status (Aktif, Draft, Arsip), duplikasi proyek 1-klik, dan ringkasan jumlah RSVP nyata dari database.
- Editor Kustomisasi 6-Tab (/admin/[id]): Ubah slug URL, metadata preview WhatsApp, data dan foto mempelai, rangkaian acara dinamis, kisah cinta, galeri foto, rekening amplop digital, daftar Turut Mengundang, toggle aktif/nonaktif 12 modul, serta unggah gambar dan MP3 langsung ke Supabase Storage (invitation-media).
- Generator Link Tamu WhatsApp dan Moderasi RSVP (/admin/[id]/tamu): Buat daftar link ?to= massal dengan 3 pilihan gaya bahasa pesan (Bahasa Indonesia Formal, Bahasa Jawa Krama Alus, Santai), tombol salin pesan dan kirim langsung via wa.me, moderasi ucapan, serta unduh rekap RSVP dalam format .csv.


TEKNOLOGI
- Framework: Next.js 15 (App Router) + TypeScript
- Styling: Tailwind CSS v4 + CSS Custom Properties
- Animasi: GSAP (ScrollTrigger) + SVG stroke-dashoffset
- Database, Auth dan Storage: Supabase (PostgreSQL, Auth SSR, Storage) dengan fallback penyimpanan JSON lokal saat variabel lingkungan Supabase belum diisi
- Deployment: Vercel


MENJALANKAN SECARA LOKAL

1. Install dependensi:
   npm install

2. Isi variabel lingkungan di file .env.local:
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=isi_publishable_atau_anon_key
   SUPABASE_SERVICE_ROLE_KEY=isi_secret_atau_service_role_key
   NEXT_PUBLIC_SITE_URL=http://localhost:3000

3. Jalankan skrip SQL supabase/schema.sql di SQL Editor Supabase untuk membuat tabel invitations, rsvps_wishes, kebijakan RLS, dan bucket storage invitation-media.

4. Buat minimal 1 akun admin di menu Authentication > Users Supabase.

5. Jalankan server pengembangan:
   npm run dev


DEPLOY KE VERCEL

1. Push repositori ke GitHub (file .env.local sudah masuk di .gitignore agar tidak ikut terunggah).
2. Import repositori di vercel.com.
3. Tambahkan Environment Variables di pengaturan proyek Vercel:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY
   - NEXT_PUBLIC_SITE_URL (opsional jika memakai custom domain)
4. Klik Deploy.
