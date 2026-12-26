# Product Requirements Document (PRD)
# Platform Website Undangan Pernikahan Adat Jawa Interaktif

**Versi Dokumen:** 1.1 (Tersinkronisasi dengan Keputusan Eksekusi MVP)  
**Tanggal:** 26 Desember 2026  
**Status:** Disetujui untuk Eksekusi Fase 1A  
**Bahasa Utama:** Indonesia (mendukung konten undangan Bahasa Indonesia, Jawa Krama Alus, dan Bilingual)

---

## 1. Ringkasan Eksekutif & Visi Produk

### 1.1 Latar Belakang
Pasar undangan pernikahan digital di Indonesia terus tumbuh karena lebih hemat biaya, ramah lingkungan, dan praktis disebarkan melalui WhatsApp. Namun, sebagian besar undangan digital bertema Jawa yang beredar saat ini masih terasa statis, generik, dan sekadar menempelkan gambar gunungan sebagai latar belakang tanpa membawa **jiwa, filosofi, dan pengalaman teatrikal budaya Jawa**.

Di sisi lain, vendor pembuat undangan membutuhkan sistem yang **mudah dikustomisasi** agar dapat memproduksi undangan untuk banyak klien secara cepat tanpa harus mengedit kode berulang kali.

### 1.2 Visi Produk
Membangun sebuah **platform website undangan pernikahan bertema budaya Jawa yang sinematik, fluid, dan penuh makna filosofis**, sekaligus dilengkapi **sistem kustomisasi modular (Admin/Vendor Engine)** sehingga pemilik produk dapat dengan mudah mengganti seluruh konten, tema, dan fitur untuk dijual kembali secara komersial.

### 1.3 Tujuan Utama
1. **Pengalaman Tamu (B2C):** Menghadirkan undangan mobile-first dengan animasi *fluid* (60fps)—dimulai dari pembukaan tirai **Gunungan**, koreografi elemen acak yang menyatu rapi saat di-scroll (*scattered-to-formed*), hingga penutupan **Tancep Kayon**.
2. **Kemudahan Produksi & Komersialisasi (B2B/Vendor):** Memungkinkan vendor membuat, mengubah, mem-preview, dan menerbitkan undangan klien baru dalam waktu **< 15 menit** melalui panel admin berbasis form tanpa menyentuh kode.
3. **Diferensiasi Pasar:** Menawarkan nilai jual premium (estetika khas keraton + interaksi modern + fitur generator link WhatsApp) yang layak dijual di segmen menengah hingga premium.

---

## 2. Target Pengguna & Persona

| Persona | Peran | Kebutuhan Utama |
| :--- | :--- | :--- |
| **Vendor / Admin (Pemilik Bisnis)** | Pembuat & penjual undangan | Mengelola banyak pesanan klien, cepat mengganti data (nama, tanggal, foto, tema), duplikasi proyek, mengatur paket fitur, dan mengirim link jadi ke klien. |
| **Klien (Calon Mempelai / WO)** | Pembeli undangan | Mendapatkan undangan adat Jawa yang elegan dan membanggakan, mudah menyebarkan link dengan nama tamu berbeda via WhatsApp, serta memantau data RSVP & ucapan. |
| **Tamu Undangan** | Penerima link undangan | Membuka undangan dengan cepat dari HP (in-app browser WhatsApp), terkesan dengan visual & animasi, mudah menemukan lokasi Maps, konfirmasi hadir (RSVP), dan mengirim doa/amplop digital. |

---

## 3. Riset Budaya Jawa & Sistem Desain (Cultural Design System)

Agar undangan tidak sekadar "bernuansa Jawa", setiap elemen visual diangkat dari filosofi asli tradisi pernikahan adat Jawa:

### 3.1 Elemen Visual & Filosofi Inti

| Elemen Budaya | Makna Filosofis | Implementasi pada Website |
| :--- | :--- | :--- |
| **Gunungan (Kayon)** | Simbol pohon kehidupan, puncak spiritualitas, serta penanda **awal dan akhir babak** dalam pewayangan. | Menjadi **gerbang/tirai pembuka** (*cover gate*) yang terbelah saat tombol dibuka, divider antar-babak, dan animasi **Tancep Kayon** di akhir halaman. |
| **Wayang Kulit & Cahaya Blencong** | *Kelir* (layar) dan lampu *blencong* menciptakan bayangan kehidupan. Tokoh **Kamajaya & Kamaratih** atau **Rama & Shinta** melambangkan cinta sejati & kesetiaan. | Latar bernuansa *kelir* hangat dengan pendar cahaya radial (*blencong glow*) di belakang siluet wayang; siluet tokoh pasangan muncul halus pada section Hero & Kisah Cinta. |
| **Gebyok (Ukiran Jati)** | Pintu kayu berukir khas Jawa sebagai lambang kehormatan, perlindungan, dan keterbukaan keluarga menerima tamu. | Bingkai arsitektural pada foto mempelai atau gerbang transisi menuju rincian acara. |
| **Motif Batik Klasik** | Doa yang ditenun dalam pola geometris & flora: **Sido Mukti** (kemuliaan & sejahtera), **Sido Asih** (kasih sayang abadi), **Truntum** (cinta yang terus tumbuh), **Kawung** (kesucian & kejujuran), **Parang** (ketangguhan). | Pola tekstur latar (*subtle SVG pattern*) yang bisa dipilih per klien melalui preset, berfungsi sebagai aksen tepi, bingkai kartu, dan transisi section. |
| **Janur Kuning** | *Sejatining Nur* (cahaya sejati) dan penanda resmi adanya hajatan pernikahan yang sakral. | Aksen ornamen sudut tipis dan penanda *countdown* / jadwal acara. |
| **Kembar Mayang** | Dua rangkaian hiasan simetris kanan-kiri pada upacara *Panggih*; simbol kesetaraan dan kerja sama suami-istri. | Ornamen simetris di sisi kiri dan kanan judul section Profil Mempelai & Rangkaian Acara. |
| **Ronce Melati** | Lambang kesucian, ketulusan, dan keharuman nama baik keluarga. | Partikel kelopak melati lembut yang melayang pelan di latar (*ambient particle*, bisa di-toggle ON/OFF). |
| **Aksara Jawa (Hanacaraka)** | Identitas luhur aksara Nusantara. | Elemen dekoratif halus untuk judul babak (contoh: *Atur Undhangan*, *Dinten Ageng*, *Pawiwahan*) atau inisial mempelai. |
| **Gending / Gamelan Jawa** | Musik sakral pengiring suasana (seperti *Ladrang Wilujeng*, *Kebo Giro*, atau instrumen gamelan kontemporer). | Musik latar yang otomatis mulai *fade-in* setelah tamu menekan tombol "Buka Undangan", dengan kontrol Play/Pause. |

### 3.2 Preset Tema Warna (Theme Presets)
Vendor dapat mengganti suasana warna undangan dengan 1 klik sesuai selera klien:
1. **Sogan Kraton (Default — Klasik & Megah):** Cokelat Sogan tua, Emas Pradha, Krem Kelir/Ivory.
2. **Malam Midodareni (Mewah & Dramatis):** Hitam Eboni / Hijau Zamrud Keraton, Emas Hangat, Gading.
3. **Sekar Melati (Modern Javanese Minimalist):** Putih Gading, Hijau Zaitun/Sage Lembut, Emas Sampanye.
4. **Bata Majapahit / Terracotta (Hangat & Tradisional):** Marun/Terracotta Kraton, Emas Kuno, Krem Hangat.

### 3.3 Pilihan Bahasa & Nuansa Agama
- **Preset Bahasa:** Bahasa Indonesia Formal, Bahasa Jawa Krama Alus, Bilingual (Jawa + Indonesia), atau Indonesia + Inggris.
- **Preset Kutipan Pembuka:** Fleksibel sesuai keyakinan mempelai (Islam: QS. Ar-Rum: 21; Kristen/Katolik: kutipan Alkitab; Hindu/Buddha; atau Pitutur Luhur Jawa seperti *Memayu Hayuning Bawana* / *Garwa = Sigaraning Nyawa*).

### 3.4 Spesifikasi Desain Aktif (Tema Utama MVP: Sogan Kraton)
- **Design Read:** Undangan pernikahan adat Jawa interaktif untuk tamu undangan (mobile-first, mayoritas dibuka dari WhatsApp), dengan bahasa visual *Sogan Kraton* yang sakral dan teatrikal.
- **Liveliness Dials:** `ENERGY 3 / RHYTHM 3 / MOTION 3`.
- **Palet Warna Terukur (Maksimal 3 warna inti + 1 aksen, wajib lolos WCAG AA):**
  - Latar Terang Utama: Krem Kelir (`#F6EFE2`) dengan teks Cokelat Eboni (`#1F130B`).
  - Latar Gelap Dramatis (Cover Gunungan & Penutup Tancep Kayon): Cokelat Sogan Tua (`#24160E`) dengan teks Gading (`#FAF4E8`).
  - Aksen Tunggal: Emas Pradha (`#C59B42` pada latar gelap; `#8A631A` pada latar terang agar rasio kontras teks normal minimal 4.5:1).
- **Pairing Tipografi:**
  - *Cormorant Garamond* (Display Serif) untuk nama mempelai, judul babak, dan kutipan sakral.
  - *Plus Jakarta Sans* (Body Sans) untuk jadwal, alamat, tombol aksi, dan formulir agar tajam di layar HP.
- **Arahan Aset Ilustrasi AI:** Seluruh ornamen budaya (Gunungan, Wayang Kamajaya-Kamaratih, Ukiran Gebyok, Kembar Mayang, Batik Sido Mukti) digenerate menggunakan AI dengan gaya seni *Sogan Kraton* yang seragam (sunggingan emas pradha, kulit wayang cokelat tua, pencahayaan hangat *blencong*).
- **Kebijakan Data & Foto Demo:** Seluruh konten demo (nama, tanggal, alamat, rekening, dan foto) disimpan pada file konfigurasi terpusat `src/data/invitation.ts` dengan label demo/placeholder yang jujur sampai diganti data klien asli.

---

## 4. Koreografi Animasi & Pengalaman Interaktif (Motion Design)

Animasi menjadi daya tarik utama produk ini. Seluruh gerakan dirancang dengan prinsip **Sacred, Fluid, and Choreographed** (anggun, mengalir, terorkestrasi), dijalankan dengan properti GPU-accelerated (`transform`, `opacity`, `clip-path`) agar tetap **60fps di smartphone kelas menengah**, serta menghormati pengaturan sistem `prefers-reduced-motion`.

### 4.1 Babak 0 — Gerbang Gunungan (Opening Curtain)
1. **Kondisi Awal (Locked Scroll):** Layar penuh (`100dvh`) menampilkan ilustrasi **Gunungan** berdetail tinggi (Generated AI) di tengah layar di atas tekstur batik halus. Di belakang Gunungan terdapat pendar cahaya lembut menyerupai lampu *blencong*.
2. **Personalisasi Tamu:** Tampil sapaan *"Katur Dhumateng / Kepada Yth. [Nama Tamu]"*, nama panggilan mempelai, dan tombol **"Buka Undangan"**.
3. **Saat Tombol Diklik:**
   - Cahaya *blencong* membesar hangat.
   - Gunungan terbelah secara simetris (menggunakan teknik *clip-path* kiri-kanan berlapis) dan bergeser terbuka seperti tirai panggung wayang dengan efek *multi-layer depth parallax* (lapisan depan bergerak lebih cepat dari lapisan belakang).
   - Scroll halaman terbuka (*unlocked*), musik gending Jawa masuk secara *fade-in*, dan kelopak melati lembut mulai melayang.

### 4.2 Babak 1 s.d. Penutup — Koreografi "Scattered-to-Formed" (Scroll-Driven Assembly)
Sesuai konsep utama, saat pengguna menggulir (*scroll*) menuju setiap bagian baru, elemen-elemen visual tidak sekadar *fade-in* biasa, melainkan **berangkat dari posisi, rotasi, dan skala yang tersebar (acak terkontrol) lalu menyatu presisi ke posisi tata letaknya**:

| Section | Posisi Awal (Scattered / Sebelum Fokus) | Gerakan Koreografi saat Scroll | Posisi Akhir (Formed / Terkunci) |
| :--- | :--- | :--- | :--- |
| **Hero / Pembuka** | Inisial mempelai, siluet wayang kiri-kanan, dan aksen janur terpisah di sudut berlawanan dengan sedikit rotasi. | Meluncur secara sinkron (*scroll-scrubbed* / *spring*) mendekat ke pusat kanvas. | Komposisi simetris layaknya panggung keraton yang utuh. |
| **Profil Mempelai** | Potongan bingkai Gebyok kiri & kanan terpisah keluar; ornamen Kembar Mayang di sudut atas/bawah; foto tertutup *clip-path*. | Potongan bingkai menyatu mengapit foto mempelai; foto terbuka perlahan seperti gulungan kain; teks biodata masuk berurutan (*stagger*). | Kartu profil pengantin pria & wanita terbingkai rapi dan seimbang. |
| **Rangkaian Acara (Prosesi)** | Kartu-kartu acara (Siraman, Akad, Panggih, Resepsi) berada pada offset X/Y dan sudut kemiringan berbeda. | Saat masuk viewport, tiap kartu meluruskan sudutnya (`rotate: 0deg`) dan mengunci ke grid vertikal secara bergantian seperti pergantian adegan (*jejer*) wayang. | Daftar jadwal acara rapi, mudah dibaca, dengan tombol Maps yang menonjol. |
| **Kisah Cinta (Lakon Tresna)** | Titik-titik cerita dan foto kenangan tersebar zig-zag di luar garis tengah. | Garis waktu berbentuk berkas cahaya *blencong* "menyala" memanjang ke bawah mengikuti scroll; tiap kartu cerita tertarik masuk menempel ke garis waktu. | Timeline kisah cinta kronologis yang mengalir mulus. |
| **Galeri Foto (Klangenan)** | Foto-foto prewedding tersebar seperti tumpukan kolase foto di atas meja (offset acak + rotasi tipis `±6°`). | Begitu area galeri mencapai fokus layar, foto-foto bergerak halus mengunci ke dalam layout Bento/Masonry yang simetris. | Galeri rapi & interaktif (ketuk untuk Lightbox zoom). |
| **Penutup (Tancep Kayon)** | Gunungan berada di bagian bawah tersembunyi. | Saat mencapai akhir halaman, Gunungan naik perlahan dan **menancap mantap di tengah layar** (*Tancep Kayon* — simbol selesainya lakon dengan selamat dan berkah). | Ucapan terima kasih yang berkesan dan tak terlupakan. |

### 4.3 Inovasi Interaksi Mikro
- **Wayang Scroll Progress Bar:** Garis emas tipis di tepi atas/samping dengan ikon Gunungan mini yang bergerak menunjukkan progres baca undangan.
- **Interactive Philosophy Tooltip (Opsional):** Ikon informasi kecil pada motif batik, Gunungan, atau nama prosesi adat (misal *Balangan Gantal*, *Sungkeman*) yang saat diketuk memunculkan *popover* singkat 1–2 kalimat berisi makna filosofinya.
- **Parallax Kedalaman (Mobile & Desktop):** Lapisan ornamen latar bergerak dengan kecepatan berbeda terhadap konten utama saat di-scroll.

---

## 5. Arsitektur Halaman & Daftar Fitur Undangan (Guest Experience)

Seluruh section di bawah ini bersifat **modular** (dapat diaktifkan/dinonaktifkan dan diubah urutannya oleh vendor per klien):

1. **Cover / Gerbang Gunungan:** Nama tamu dinamis dari parameter URL (`?to=Bapak+Budi+Santoso`), judul acara, nama panggilan pengantin, tanggal singkat, tombol buka.
2. **Hero & Doa Pembuka:** Foto utama / siluet wayang, nama pengantin, tanggal hari H, dan kutipan kitab suci / pitutur Jawa.
3. **Profil Mempelai:** Foto mempelai pria & wanita, nama lengkap beserta gelar, nama panggilan, urutan anak (*Putra/Putri ke-...*), nama lengkap orang tua (mendukung label `Alm.` / `Almh.`), kota asal, dan tautan Instagram (opsional).
4. **Countdown Timer & Simpan Tanggal:** Hitung mundur real-time (Hari, Jam, Menit, Detik) + tombol **Tambah ke Google Calendar** dan unduh file `.ics` (Apple Calendar).
5. **Rangkaian Acara & Prosesi Adat (Multi-Event):** Mendukung jumlah sesi tak terbatas sesuai adat klien:
   - Contoh sesi: *Siraman*, *Midodareni*, *Akad Nikah / Pemberkatan*, *Upacara Panggih*, *Resepsi Sesi 1*, *Resepsi Sesi 2*, *Ngunduh Mantu*.
   - Setiap sesi memuat: nama acara, hari & tanggal, jam mulai–selesai (WIB/WITA/WIT), nama gedung/rumah, alamat lengkap, tombol **Buka Google Maps**, serta info **Dresscode** (opsional).
6. **Kisah Cinta (Lakon Tresna):** Timeline cerita pasangan (tahun/momen, judul, narasi singkat, foto opsional).
7. **Galeri Foto & Video:** Grid foto prewedding + Lightbox layar penuh (swipeable di HP) + embed video YouTube/Vimeo (opsional).
8. **Live Streaming (Opsional):** Informasi siaran langsung (YouTube / Instagram Live / Zoom) dengan tombol langsung bergabung dan jadwal jam tayang.
9. **Amplop Digital & Kirim Kado (Tanda Kasih):**
   - Daftar rekening bank (BCA, Mandiri, BRI, BNI, BSI, dll.) & e-wallet (GoPay, OVO, DANA, ShopeePay) dengan tombol **Salin Nomor 1-Klik** + notifikasi *toast*.
   - Gambar QRIS (opsional).
   - Alamat pengiriman kado fisik + tombol salin alamat & nama penerima.
10. **RSVP & Konfirmasi Kehadiran:** Form bagi tamu untuk mengisi nama, status kehadiran (*Hadir / Tidak Hadir / Masih Ragu*), jumlah orang (*pax*), pilihan sesi kehadiran (jika resepsi dibagi beberapa sesi), serta pesan/doa.
11. **Buku Tamu & Doa Restu (Wishes Wall):** Daftar ucapan tamu secara real-time dengan waktu kirim, badge status kehadiran, dan paginasi agar halaman tetap ringan.
12. **Turut Mengundang (Opsional):** Daftar nama keluarga besar / sesepuh dari pihak pria dan wanita (sangat umum pada undangan adat Jawa).
13. **Penutup (Tancep Kayon):** Ucapan terima kasih, nama kedua mempelai & keluarga besar, serta footer branding vendor (dapat disembunyikan pada paket *White-Label/Premium*).
14. **Floating Controls:** Tombol kontrol audio (Play/Pause) + Bottom Floating Navigation Dock (lompat cepat ke Mempelai, Acara, Galeri, RSVP, Amplop).

---

## 6. Sistem Kustomisasi & Manajemen Vendor (Commercial Engine)

Agar website ini siap dijual ke banyak klien dengan cepat dan minim kesalahan, seluruh konten undangan dipisahkan dari kode tampilan (**Data-Driven Architecture**) dan dikelola melalui **Admin Dashboard**.

### 6.1 Inventaris Lengkap Elemen yang Dapat Dikustomisasi (Customizable Schema)

| Kategori | Field / Pengaturan yang Bisa Diubah Vendor |
| :--- | :--- |
| **1. Identitas & SEO / WA Preview** | Slug URL unik (contoh: `domain.com/budi-siti`), Judul Tab Browser, **OG Title, OG Description, OG Image (Thumbnail Preview saat link dikirim ke WhatsApp)**, Tanggal Kedaluwarsa / Masa Aktif, Status Publikasi (`Draft` / `Published` / `Archived`). |
| **2. Tema Visual & Budaya** | Preset Warna (4 tema + custom accent color), Pilihan Motif Batik Latar (Sido Mukti, Sido Asih, Truntum, Kawung, Parang, Polos), Gaya Gunungan (Klasik Emas / Wayang Siluet / Minimalis), Toggle Ornamen Wayang, Toggle Partikel Melati, Level Intensitas Animasi (`Full` / `Ringan`), Pilihan Bahasa & Preset Agama. |
| **3. Audio / Musik** | Pilih dari pustaka musik bawaan (Gending Jawa / Instrumen Romantis), Upload MP3 custom, atau tempel link audio; toggle Auto-play saat buka undangan. |
| **4. Pengaturan Modul (Section Manager)** | Switch ON/OFF untuk setiap section (Kisah Cinta, Galeri, Video, Live Streaming, Amplop Digital, RSVP, Buku Tamu, Turut Mengundang, Tooltip Filosofi), serta **ubah urutan section** (*drag & drop* atau panah naik-turun). |
| **5. Data Mempelai** | Pengaturan urutan tampil (Wanita dulu atau Pria dulu — di adat Jawa umumnya **Pengantin Wanita disebut terlebih dahulu**), Nama Panggilan, Nama Lengkap + Gelar, Urutan Anak, Nama Ayah & Ibu (+ checkbox Alm./Almh.), Kota Asal, Foto Profil, Username Instagram. |
| **6. Kutipan & Teks Sambutan** | Teks judul cover, sapaan tamu default, kutipan ayat/pitutur + sumbernya, paragraf salam pembuka, paragraf penutup, serta label tombol. |
| **7. Rangkaian Acara (Dynamic List)** | Tambah/Hapus/Edit sesi acara tanpa batas: Nama Sesi, Tanggal, Waktu Mulai & Selesai, Zona Waktu, Nama Lokasi, Alamat Lengkap, Link Google Maps, Info Dresscode, Flag "Acara Utama untuk Countdown". |
| **8. Kisah Cinta (Dynamic List)** | Tambah/Hapus/Edit item cerita: Tahun/Tanggal, Judul Babak, Narasi, Foto (opsional). |
| **9. Media (Foto & Video)** | Upload Foto Cover, Foto Hero, Foto Mempelai (Pria & Wanita), Galeri Prewedding (multi-upload + atur urutan + auto-compress WebP), Link Embed Video YouTube/Vimeo. |
| **10. Amplop Digital & Kado (Dynamic List)** | Tambah/Hapus/Edit rekening/e-wallet (Logo Bank/E-wallet, Nomor Rekening, Atas Nama), Upload QRIS, Alamat Kirim Kado Fisik (Nama Penerima, No HP, Alamat). |
| **11. Turut Mengundang** | Daftar teks/nama keluarga besar pihak wanita & pihak pria. |
| **12. Pengaturan RSVP & Branding** | Maksimal pax per tamu, opsi pilih sesi, toggle moderasi ucapan, toggle tampilkan/sembunyikan Watermark Vendor (untuk paket *tiering*). |

### 6.2 Fitur Produktivitas di Admin Dashboard (Untuk Vendor)
1. **Manajemen Daftar Klien:** Pencarian, filter status (*Draft, Aktif, Kedaluwarsa*), statistik ringkas (total kunjungan & total RSVP per undangan).
2. **Duplikasi Proyek (Clone Invitation):** Membuat undangan baru dari template/proyek sebelumnya dalam 1 klik.
3. **Live Split-Screen Preview:** Panel form di sebelah kiri dan pratinjau langsung ukuran layar HP (*mobile frame*) di sebelah kanan yang otomatis berubah saat vendor mengetik atau mengganti tema.
4. **WhatsApp Guest Link Generator (Nilai Jual Utama):**
   - Vendor atau klien dapat memasukkan daftar nama tamu (banyak baris sekaligus atau import CSV/Excel).
   - Sistem otomatis membuat link personal (`https://domain.com/budi-siti?to=Bapak+Hendra+Sekeluarga`) beserta **teks pengantar WhatsApp siap kirim** (tersedia pilihan template: *Bahasa Jawa Krama Alus*, *Indonesia Formal*, *Santai/Teman*).
   - Tombol *Copy Text* dan *Kirim Langsung via WhatsApp* (`wa.me`).
5. **Portal Klien (Client RSVP Dashboard):** Tautan khusus ber-PIN untuk diserahkan ke mempelai agar mereka bisa memantau siapa saja yang konfirmasi hadir, melihat rekap jumlah tamu (*pax*), mengunduh daftar tamu ke **Excel/CSV**, serta menghapus ucapan spam secara mandiri.

### 6.3 Alur Kerja End-to-End (System Flow)

```mermaid
flowchart LR
    A["Vendor Login ke Admin Panel"] --> B["Buat / Duplikasi Proyek Undangan"]
    B --> C["Isi Data Klien, Pilih Tema & Batik"]
    C --> D["Live Preview Mobile & Publish Slug"]
    D --> E["Generate Link Tamu via WA Generator"]
    E --> F["Klien Sebar Link ke Tamu via WhatsApp"]
    F --> G["Tamu Buka Undangan (Gerbang Gunungan & Animasi)"]
    G --> H["Tamu Isi RSVP & Ucapan"]
    H --> I["Data Masuk Real-Time ke Portal Klien & Admin"]
```

---

## 7. Rekomendasi Arsitektur Teknis & Tech Stack

Pemilihan teknologi difokuskan pada **kelancaran animasi 60fps**, **preview WhatsApp yang sempurna (SSR)**, **biaya operasional rendah saat mulai berjualan**, dan **skalabilitas**.

| Lapisan | Rekomendasi Teknologi | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Framework Frontend** | **Next.js (App Router) + TypeScript** | Mendukung *Server-Side Rendering (SSR)* untuk metadata OpenGraph dinamis (wajib agar thumbnail, judul, dan nama mempelai muncul sempurna saat link disebar di WhatsApp). |
| **Styling & Theming** | **Tailwind CSS + CSS Custom Properties** | Perubahan preset tema warna & motif batik cukup mengubah variabel CSS di root tanpa reload halaman. |
| **Animation Engine** | **GSAP (ScrollTrigger) + Motion (Framer Motion)** | GSAP `ScrollTrigger` unggul untuk koreografi *scroll-scrubbing* (scattered-to-formed & tirai Gunungan) dengan performa tinggi; Motion sangat rapi untuk transisi UI, modal, dan micro-interactions. |
| **Aset Grafis Budaya** | **Ilustrasi Generated AI (WebP/PNG) + CSS/SVG Aksen** | Ilustrasi Gunungan, Wayang Kamajaya-Kamaratih, Ukiran Gebyok, Kembar Mayang, dan Batik Sido Mukti yang digenerate AI memberi detail, tekstur, dan kedalaman visual jauh lebih hidup dibanding SVG polos, dipadukan dengan *clip-path* dan efek cahaya CSS agar tetap mulus 60fps. |
| **Data & Backend** | **Fase 1A: Lokal (`src/data/invitation.ts` + Local RSVP)**<br>**Fase 1B: Supabase (PostgreSQL + Auth + Storage)** | Memulai secara lokal dengan skema data yang sudah identik dengan database mempercepat iterasi visual dan animasi. Di Fase 1B tinggal menyambungkan ke Supabase tanpa membongkar komponen tampilan. |
| **Optimasi Media** | **Next.js Image / Cloudflare R2 / Image Transform** | Konversi otomatis foto prewedding ke WebP/AVIF agar ringan dibuka di jaringan seluler. |
| **Hosting & Deployment** | **Vercel** | Deployment cepat, CDN global (Edge), dan mudah menghubungkan domain utama maupun custom domain klien. |

### Gambaran Struktur Data (Konsep Ringkas)
- Tabel `invitations`: `id`, `slug` (unique), `status`, `tier`, `theme_config` (JSONB), `content_data` (JSONB — mempelai, acara, galeri, amplop, dll.), `sections_config` (JSONB — urutan & toggle), `client_pin`, `expires_at`, `created_at`.
- Tabel `rsvps_wishes`: `id`, `invitation_id`, `guest_name`, `attendance` (`hadir` / `tidak_hadir` / `ragu`), `pax`, `session_choice`, `message`, `is_visible`, `created_at`.
- Tabel `music_library`: `id`, `title`, `category` (`gending_jawa` / `akustik` / `orkestra`), `audio_url`.

---

## 8. Kebutuhan Non-Fungsional (Kualitas, Performa & Mobile UX)

1. **Mobile-First & Kompatibilitas In-App Browser WhatsApp:**
   - Mayoritas tamu (85–95%) membuka undangan dari browser internal WhatsApp di Android & iOS.
   - Menggunakan satuan tinggi layar `100dvh` agar Gerbang Gunungan tidak terpotong oleh *address bar* mobile.
   - Audio latar **wajib** dipicu pada *user gesture* (klik tombol "Buka Undangan") untuk mematuhi kebijakan *autoplay* browser mobile.
2. **Target Performa:**
   - **LCP (Largest Contentful Paint):** < 2,5 detik pada koneksi 4G.
   - **Animasi:** Stabil 60fps; gunakan *lazy loading* untuk foto galeri dan batasi jumlah partikel melati agar tidak membebani GPU HP kelas menengah.
   - **Ukuran Audio:** File MP3 latar dikompresi (96–128 kbps) dan di-stream hanya setelah tombol buka ditekan.
3. **OpenGraph / WhatsApp Link Preview:**
   - Setiap slug undangan wajib merender `<meta property="og:title">`, `og:description`, dan `og:image` (< 300 KB, rasio 1.91:1 atau 1:1) secara dinamis dari server.
4. **Keamanan & Anti-Spam:**
   - Admin Dashboard dilindungi autentikasi (Supabase Auth).
   - Form RSVP & Buku Tamu dilengkapi *rate-limiting* dan *honeypot field* untuk mencegah spam bot, serta sanitasi teks (anti-XSS).
5. **Aksesibilitas:**
   - Kontras teks terhadap latar gelap/terang minimal memenuhi standar WCAG AA.
   - Mendukung `prefers-reduced-motion` (mengubah animasi gerak kompleks menjadi *fade* halus bagi pengguna yang sensitif terhadap gerakan).

---

## 9. Strategi Komersialisasi & Paket Fitur (Siap Jual)

Arsitektur modular memudahkan pemilik bisnis membagi produk menjadi beberapa paket harga:

| Fitur | Paket Madya (Silver) | Paket Utama (Gold) | Paket Kraton (Platinum) |
| :--- | :---: | :---: | :---: |
| Tema Adat Jawa + Animasi Gunungan & Scroll | ✅ (2 Preset) | ✅ (Semua Preset) | ✅ (Semua + Custom Warna) |
| Multi-Acara & Google Maps | Maks. 2 Acara | Tak Terbatas | Tak Terbatas |
| Galeri Foto & Lightbox | Maks. 8 Foto | Maks. 20 Foto | Maks. 40 Foto + Video |
| Kisah Cinta & Turut Mengundang | ❌ | ✅ | ✅ |
| Amplop Digital, RSVP & Buku Tamu | ✅ | ✅ | ✅ + Export Excel |
| Musik Latar | Pustaka Bawaan | Bawaan + Custom MP3 | Bawaan + Custom MP3 |
| WhatsApp Guest Link Generator | ✅ | ✅ | ✅ + Bulk CSV |
| Masa Aktif Undangan | 3 Bulan | 6 Bulan | 1 Tahun / Selamanya |
| Tanpa Watermark Vendor (*White-Label*) | ❌ | ❌ | ✅ |

---

## 10. Roadmap Pengembangan (Phased Delivery)

### Fase 1A — MVP Halaman Undangan & Koreografi Animasi (Prioritas Saat Ini)
- [ ] Inisialisasi proyek Next.js (App Router, TypeScript, Tailwind CSS, GSAP `ScrollTrigger`, Motion) + skema konfigurasi lokal terpusat (`src/data/invitation.ts`).
- [ ] Generate aset ilustrasi AI bergaya *Sogan Kraton* (Gunungan Utama, Wayang Kamajaya-Kamaratih, Ukiran Gebyok & Kembar Mayang, Tekstur Batik Sido Mukti) dan optimasi ke `public/images/`.
- [ ] Implementasi halaman undangan publik (`/` dan `/[slug]`) bertema **Sogan Kraton** dengan animasi **Gerbang Gunungan**, **Scattered-to-Formed**, dan **Tancep Kayon**.
- [ ] Seluruh section inti (Cover + `?to=` nama tamu, Hero, Profil Mempelai, Countdown + Simpan Kalender, Multi-Prosesi Adat + Google Maps, Kisah Cinta, Galeri + Lightbox, Amplop Digital 1-klik salin, RSVP & Buku Tamu lokal dengan state kosong/loading/error, Turut Mengundang, Penutup).
- [ ] Floating Music Control + Bottom Floating Navigation Dock (mobile-first, WCAG AA, keyboard navigable, dukung `prefers-reduced-motion`).
- [ ] Dynamic OpenGraph Preview (`generateMetadata`) untuk WhatsApp.

### Fase 1B — Mesin Kustomisasi Vendor & Backend Supabase
- [ ] Integrasi database & storage **Supabase** (migrasi mulus dari skema `src/data/invitation.ts`).
- [ ] Admin Dashboard v1 (autentikasi vendor, CRUD proyek undangan, form kustomisasi lengkap, upload media, duplikasi proyek).
- [ ] WhatsApp Guest Link Generator (input massal nama tamu + template pesan Krama Alus / Formal).
- [ ] RSVP & Buku Tamu tersimpan real-time di database.

### Fase 2 — Enhancement & Skala Bisnis
- [ ] Live Split-Screen Preview (Mobile/Desktop) di Admin Dashboard.
- [ ] Penambahan semua 4 Preset Tema Warna & 5 Motif Batik + Interactive Philosophy Tooltip.
- [ ] Portal Klien ber-PIN untuk pantau RSVP, moderasi ucapan, dan Export Excel/CSV.
- [ ] Section Manager (*drag-and-drop* urutan section).
- [ ] Optimasi performa lanjutan & pustaka musik gending Jawa.

### Fase 3 — Otomasi / SaaS (Opsional Jangka Panjang)
- [ ] Form *self-service* agar klien bisa mengisi data sendiri lalu diverifikasi vendor.
- [ ] Integrasi Payment Gateway (Midtrans / Xendit) untuk pembelian otomatis.
- [ ] Dukungan Custom Domain per klien (contoh: `budi-siti.com`).

---

## 11. Metrik Keberhasilan (Success Metrics)

- **Efisiensi Vendor:** Waktu rata-rata pembuatan undangan baru dari nol hingga siap kirim **≤ 15 menit**.
- **Performa Teknis:** Skor Lighthouse Mobile ≥ 85 untuk Performance & Accessibility; 0 error di in-app browser WhatsApp (Android & iOS).
- **Keterlibatan Tamu:** Minimal 70% tamu yang membuka link menekan tombol "Buka Undangan" dan menggulir hingga bagian Rangkaian Acara / RSVP.
- **Kualitas Komersial:** Nol kebutuhan edit kode (*zero code edits*) untuk menangani 95% permintaan kustomisasi klien sehari-hari.
