# 📋 Software Requirements Document (SRD)
# Wisata Edukasi Kang Bejo Balikpapan
**Versi:** 1.0.0 | **Tanggal:** Mei 2026 | **Status:** Draft

---

## 1. Project Overview

### 1.1 Gambaran Umum

**Wisata Edukasi Kang Bejo Balikpapan** adalah platform digital company profile modern untuk kawasan wisata edukasi berbasis pertanian, pangan, dan lingkungan yang berlokasi di Balikpapan, Kalimantan Timur. Website ini dirancang sebagai pusat informasi digital yang mengintegrasikan teknologi QR Code, mading digital, dan konten edukatif interaktif.

### 1.2 Latar Belakang

Wisata edukasi berbasis agrikultur menjadi salah satu solusi inovatif untuk menggabungkan sektor pariwisata dengan pemberdayaan masyarakat lokal. Kang Bejo hadir sebagai mitra inovasi sosial yang mendorong:
- **Edukasi pertanian** berbasis praktik langsung
- **Ketahanan pangan** melalui pengolahan produk lokal
- **Kesadaran lingkungan** hidup berkelanjutan
- **Digitalisasi informasi** wisata untuk aksesibilitas lebih luas

### 1.3 Konsep Digitalisasi Wisata

Website ini mengadopsi konsep *phygital* (physical + digital), di mana pengunjung fisik di lokasi wisata dapat memperdalam pengalaman mereka melalui:

| Fitur Phygital | Keterangan |
|---|---|
| QR Code Edukatif | Scan di titik wisata → akses konten edukasi |
| Mading Digital | Papan informasi digital real-time |
| Galeri Interaktif | Dokumentasi kegiatan wisata |
| Produk UMKM Digital | Katalog produk pangan lokal |

---

## 2. Website Goals

### 2.1 Bagi Pengunjung Wisata
- Mendapatkan informasi lengkap tentang paket wisata edukasi
- Mengakses konten edukasi melalui QR Code di lokasi
- Melihat galeri dan dokumentasi kegiatan
- Mengetahui produk olahan pangan yang tersedia

### 2.2 Bagi Pengelola Wisata
- Media promosi digital yang profesional
- Alat digitalisasi informasi dan mading wisata
- Pengelolaan konten mandiri melalui admin panel
- Monitoring statistik pengunjung website

### 2.3 Bagi UMKM Lokal
- Showcase produk olahan pangan lokal
- Akses pasar lebih luas secara digital
- Branding produk melalui platform wisata
- Integrasi informasi produk dengan konten edukasi

### 2.4 Bagi Edukasi Masyarakat
- Penyebaran informasi pertanian dan lingkungan
- Media pembelajaran interaktif berbasis QR
- Dokumentasi ilmu pengetahuan lokal
- Konten edukatif yang dapat diakses kapan saja

---

## 3. User Types

### 3.1 Pengunjung Umum (Guest)
- **Akses:** Semua halaman publik
- **Kebutuhan:** Informasi wisata, lokasi, produk
- **Interaksi:** Browse konten, scan QR, kontak pengelola

### 3.2 Pelajar / Rombongan Edukasi
- **Akses:** Halaman edukasi & QR Code
- **Kebutuhan:** Materi edukasi pertanian, K3, pangan, lingkungan
- **Interaksi:** Baca artikel edukasi, tonton video, kuis interaktif

### 3.3 Pengelola Wisata (Manager)
- **Akses:** Dashboard admin (terbatas)
- **Kebutuhan:** Update konten mading, galeri, produk
- **Interaksi:** CMS sederhana untuk update informasi

### 3.4 Admin Website (Super Admin)
- **Akses:** Full admin panel
- **Kebutuhan:** Kelola semua konten, user, QR, statistik
- **Interaksi:** CRUD konten, manajemen QR, monitoring traffic

---

## 4. Sitemap Website

```
/ (Home)
├── /tentang           → Tentang Kami
├── /edukasi           → Program Edukasi
│   ├── /edukasi/pertanian
│   ├── /edukasi/pangan
│   ├── /edukasi/lingkungan
│   └── /edukasi/k3
├── /qr                → QR Edukasi Hub
│   ├── /qr/hidroponik
│   ├── /qr/k3
│   ├── /qr/pangan
│   ├── /qr/lingkungan
│   └── /qr/video
├── /mading            → Digital Mading
│   ├── /mading/berita
│   ├── /mading/pengumuman
│   └── /mading/tips
├── /galeri            → Galeri Wisata
├── /produk            → Produk Olahan Pangan
│   └── /produk/:slug
└── /kontak            → Kontak & Lokasi
```

---

## 5. Page Detail Requirements

### 5.1 Home (`/`)

**Tujuan:** First impression & gateway utama ke semua fitur website.

**Sections:**
1. **Hero Section** — Full-screen dengan tagline, animasi, CTA button "Jelajahi Wisata" & "Scan QR Edukasi"
2. **Tentang Singkat** — Paragraf perkenalan + ikon misi wisata
3. **Program Unggulan** — 4 kartu: Pertanian, Pangan, Lingkungan, K3
4. **Statistik Wisata** — Counter animasi (pengunjung, program, produk, QR aktif)
5. **Galeri Teaser** — Grid foto wisata terbaru (6 foto)
6. **Produk Pangan** — Carousel produk unggulan UMKM
7. **Mading Terbaru** — 3 artikel/pengumuman terbaru
8. **Lokasi Singkat** — Peta embed + alamat + tombol "Lihat Rute"
9. **CTA Kontak** — Banner kontak dengan tombol WhatsApp

**Elemen Visual:** Ilustrasi pertanian, ikon eco-friendly, warna hijau alami  
**Animasi:** Fade-in on scroll, counter animasi, parallax hero

---

### 5.2 Tentang Kami (`/tentang`)

**Tujuan:** Membangun kepercayaan dan menyampaikan identitas wisata.

**Sections:**
1. **Hero Tentang** — Foto lokasi wisata + judul halaman
2. **Visi & Misi** — Cards dengan ikon dan deskripsi
3. **Sejarah Singkat** — Timeline pendirian & perkembangan
4. **Nilai-Nilai Wisata** — Grid: Edukasi, Lingkungan, Komunitas, Inovasi
5. **Tim Pengelola** — Foto + nama + jabatan
6. **Mitra & Dukungan** — Logo mitra/instansi pendukung
7. **Sertifikasi & Penghargaan** — Jika ada

---

### 5.3 Program Edukasi (`/edukasi`)

**Tujuan:** Menjelaskan semua program edukasi yang tersedia.

**Sections:**
1. **Hero Edukasi** — Tagline edukasi + ilustrasi
2. **Daftar Program** — Grid 4 program dengan deskripsi singkat
3. **Detail Program** — Tabs: Pertanian | Pangan | Lingkungan | K3
4. **Jadwal Program** — Tabel jadwal kegiatan edukasi
5. **Cara Daftar** — Step-by-step pendaftaran
6. **Testimoni** — Kutipan dari pelajar/pengunjung sebelumnya
7. **CTA** — Tombol "Daftar Sekarang" & "Hubungi Kami"

**Sub-halaman:** Setiap program memiliki halaman detail dengan materi, foto, dan QR link.

---

### 5.4 QR Edukasi Hub (`/qr`)

**Tujuan:** Landing page hub semua QR Code edukatif.

**Sections:**
1. **Hero QR** — Panduan cara scan QR di lokasi
2. **Kategori QR** — Grid kategori: Hidroponik, K3, Pangan, Lingkungan, Video
3. **QR Preview** — Tampilkan QR Code per kategori
4. **Cara Penggunaan** — Animated step guide
5. **Statistik QR** — Total scan, konten aktif

**Sub-halaman per QR** (`/qr/:kategori`): Konten edukasi lengkap, video, kuis.

---

### 5.5 Digital Mading (`/mading`)

**Tujuan:** Papan informasi digital wisata.

**Sections:**
1. **Header Mading** — Desain menyerupai papan pengumuman digital
2. **Filter Kategori** — Tabs: Semua | Berita | Pengumuman | Tips | Kegiatan
3. **Grid Artikel** — Cards artikel dengan thumbnail, tanggal, kategori
4. **Artikel Terbaru** — Highlighted di sidebar atau top
5. **Search Bar** — Pencarian artikel
6. **Pagination** — Navigasi halaman

---

### 5.6 Galeri Wisata (`/galeri`)

**Tujuan:** Showcase visual lokasi dan kegiatan wisata.

**Sections:**
1. **Filter Album** — Tabs: Semua | Pertanian | Kegiatan | Pangan | Lingkungan
2. **Masonry Grid** — Layout foto dinamis
3. **Lightbox** — Preview foto fullscreen
4. **Video Galeri** — Embed video dokumentasi
5. **CTA Kunjungan** — "Ingin lihat langsung? Kunjungi Kami"

---

### 5.7 Produk Olahan Pangan (`/produk`)

**Tujuan:** Katalog digital produk UMKM lokal.

**Sections:**
1. **Hero Produk** — Banner produk unggulan
2. **Filter Produk** — Kategori: Olahan Sayur | Minuman | Snack | Kemasan
3. **Grid Produk** — Cards: foto, nama, deskripsi singkat, info kontak
4. **Detail Produk** — Halaman detail per produk
5. **Cara Order** — Panduan pemesanan via WhatsApp/kontak
6. **Produk Unggulan** — Badge "Best Seller" / "Terbaru"

---

### 5.8 Kontak & Lokasi (`/kontak`)

**Tujuan:** Memudahkan komunikasi pengunjung dengan pengelola.

**Sections:**
1. **Informasi Kontak** — Telepon, WhatsApp, Email, Instagram
2. **Peta Lokasi** — Google Maps embed interaktif
3. **Jam Operasional** — Tabel hari & jam buka
4. **Form Kontak** — Nama, email, pesan, kirim
5. **CTA WhatsApp** — Tombol langsung chat WA
6. **FAQ Singkat** — Pertanyaan umum pengunjung

---

## 6. QR Code System

### 6.1 Konsep QR Code Edukatif

Setiap titik strategis di area wisata dipasang QR Code fisik yang mengarah ke halaman edukasi digital. Pengunjung cukup menggunakan kamera smartphone untuk mengakses konten.

### 6.2 Kategori QR Code

| Kode QR | Topik | Konten |
|---|---|---|
| QR-01 | Hidroponik | Teknik tanam, jenis tanaman, cara perawatan |
| QR-02 | K3 | Keselamatan kerja di area pertanian |
| QR-03 | Pangan | Pengolahan, gizi, produk lokal |
| QR-04 | Lingkungan | Kompos, daur ulang, ekosistem |
| QR-05 | Video | Playlist video edukasi YouTube |

### 6.3 Struktur URL QR

```
https://kangbejo.id/qr/hidroponik
https://kangbejo.id/qr/k3
https://kangbejo.id/qr/pangan
https://kangbejo.id/qr/lingkungan
https://kangbejo.id/qr/video
```

### 6.4 Alur Scan QR

```
Pengunjung tiba di lokasi wisata
        ↓
Melihat papan QR Code fisik di titik edukasi
        ↓
Scan menggunakan kamera smartphone
        ↓
Browser otomatis membuka halaman edukasi
        ↓
Baca artikel / tonton video / akses materi
        ↓
(Opsional) Kerjakan kuis interaktif
        ↓
(Opsional) Share ke media sosial
```

### 6.5 UX Flow QR

- **Landing cepat:** Halaman QR harus load < 3 detik
- **Mobile-first:** Desain dioptimalkan 100% untuk smartphone
- **Offline-friendly:** Konten utama di-cache untuk area sinyal lemah
- **Breadcrumb:** Navigasi jelas kembali ke Home
- **Related QR:** Rekomendasi QR lain di bagian bawah halaman

---

## 7. Digital Mading Concept

### 7.1 Definisi

Mading Digital adalah papan informasi elektronik yang menggantikan mading fisik konvensional. Dikelola oleh admin/pengelola wisata melalui CMS, konten tampil real-time di website.

### 7.2 Kategori Konten Mading

| Kategori | Contoh Konten |
|---|---|
| **Berita** | Liputan media, event wisata, kerjasama baru |
| **Pengumuman** | Jadwal tutup, promo, info kunjungan |
| **Tips Pertanian** | Cara tanam, pupuk organik, pengendalian hama |
| **Dokumentasi** | Foto/video kegiatan edukasi |
| **Update Acara** | Jadwal event mendatang, workshop |

### 7.3 Struktur Artikel Mading

```
- Judul Artikel
- Thumbnail/Gambar
- Kategori (badge warna)
- Tanggal Publikasi
- Penulis/Sumber
- Isi Artikel (rich text)
- Galeri Foto (opsional)
- Tag
- Share Button
```

### 7.4 Fitur Mading Digital

- Filter & search artikel
- Sorting: Terbaru / Terpopuler
- Share ke WhatsApp & media sosial
- Print-friendly mode
- Highlight artikel unggulan (pinned post)

---
## 8. UI/UX Concept

### 8.1 Konsep Desain Utama
Desain mengusung tema **Modern Eco-Tourism** yang merepresentasikan alam, inovasi digital, dan kesederhanaan.

- **Modern:** Penggunaan whitespace yang baik, layout clean, dan elemen UI terkini.
- **Eco-Tourism:** Elemen visual terinspirasi dari alam (daun, tanah, air, matahari).
- **Hijau Alami:** Palet warna dominan hijau (segar, tenang, organik).
- **Edukatif:** Ikonografi yang jelas, tipografi mudah dibaca, dan infografis.
- **Clean Minimalis:** Tidak terlalu banyak ornamen yang mengganggu fokus konten.

### 8.2 Palet Warna (Color Scheme)
- **Primary:** Forest Green (`#2d6a4f`) - *Warna utama brand, tombol CTA.*
- **Secondary:** Leaf Green (`#52b788`) - *Aksen, highlight, hover state.*
- **Accent:** Earthy Brown (`#d4a373`) - *Warna tanah/kayu untuk variasi.*
- **Background:** Off-White / Light Cream (`#f9f9f9` atau `#fdfdfd`) - *Background halaman.*
- **Text:** Dark Charcoal (`#1b263b`) - *Teks utama agar kontras tinggi.*

### 8.3 Tipografi (Font Recommendation)
- **Heading / Judul:** *Outfit* atau *Poppins* (Modern, bulat, ramah).
- **Body / Paragraf:** *Inter* atau *Roboto* (Sangat terbaca, netral, profesional).

### 8.4 Animasi (Animation Recommendation)
- **Scroll Reveal:** Elemen muncul perlahan (fade-up) saat di-scroll (menggunakan Framer Motion).
- **Hover Effects:** Kartu (card) sedikit terangkat dan diberi bayangan saat di-hover.
- **Micro-interactions:** Tombol berdenyut pelan (pulse) untuk menarik perhatian (misal: tombol Scan QR).
- **Page Transitions:** Transisi antar halaman yang mulus.

### 8.5 Responsive Layout
- **Mobile-First Approach:** Desain diprioritaskan untuk layar smartphone karena mayoritas pengguna akan mengakses via HP (terutama saat scan QR di lokasi).
- **Grid System:** Menggunakan Tailwind CSS grid/flexbox untuk menyesuaikan layout di tablet dan desktop.
- **Touch-Friendly:** Tombol dan link berukuran minimal 44x44px untuk kemudahan tap di layar sentuh.

---

## 9. Feature List

### 9.1 Fitur Utama (MVP - Minimum Viable Product)
- **Company Profile Pages:** Home, Tentang Kami, Kontak.
- **Program Edukasi:** Informasi detail program (Pertanian, Pangan, Lingkungan, K3).
- **QR Code System:** Landing page khusus untuk setiap hasil scan QR fisik.
- **Digital Mading:** Sistem artikel/berita sederhana.
- **Galeri Foto:** Menampilkan foto-foto lokasi dan kegiatan.
- **Katalog Produk:** Menampilkan daftar produk pangan lokal (tanpa sistem checkout online).

### 9.2 Fitur Tambahan (Fase 2)
- **Pencarian Global:** Mencari artikel, program, atau produk.
- **Integrasi Maps:** Navigasi interaktif ke lokasi wisata.
- **Form Pendaftaran / Kontak:** Form terintegrasi untuk pendaftaran kunjungan/edukasi.
- **Video Edukasi Khusus:** Playlist video terintegrasi di halaman edukasi.

### 9.3 Future Development (Fase 3 - Pengembangan Lanjutan)
- **Booking & Ticketing Online:** Pembelian tiket wisata dan paket edukasi langsung di website.
- **Gamifikasi QR Code:** Sistem *stamp* digital atau poin setiap kali pengunjung men-scan QR.
- **Dashboard Admin Lengkap:** CMS custom (bukan sekadar platform pihak ketiga) untuk kelola konten tingkat lanjut.
- **E-commerce Produk Lokal:** Keranjang belanja dan pembayaran online (payment gateway) untuk produk olahan pangan.
- **Multi-bahasa:** Dukungan bahasa Inggris untuk wisatawan asing.

---

## 10. Tech Stack Recommendation

Untuk memastikan website modern, cepat, dan mudah di-maintain, berikut adalah rekomendasi *tech stack* (teknologi yang digunakan):

### 10.1 Frontend (Sisi Pengguna)
- **Framework:** React.js + Vite (Cepat, efisien, ekosistem besar).
- **Styling:** Tailwind CSS (Pengembangan UI super cepat, konsisten, ukuran file kecil).
- **Animasi:** Framer Motion (Animasi halus dan mudah diimplementasikan di React).
- **Routing:** React Router DOM.
- **Icons:** Lucide React / Phosphor Icons.

### 10.2 Backend & Database (Sisi Server - BaaS)
Untuk fase awal, disarankan menggunakan *Backend-as-a-Service* (BaaS) agar pengembangan lebih cepat dan fokus pada frontend:
- **Platform:** Supabase (Alternatif open-source Firebase, berbasis PostgreSQL, sangat direkomendasikan) atau Firebase.
- **Fungsi Utama:**
    - Autentikasi (jika nanti ada fitur login admin/user).
    - Database (menyimpan data artikel mading, galeri, daftar produk, program).
    - Storage (menyimpan gambar, PDF, video pendukung).

### 10.3 Hosting & Deployment
- **Frontend Hosting:** Vercel atau Netlify (Optimasi khusus untuk React/Vite, CI/CD otomatis dari GitHub).
- **Backend/DB:** Bawaan dari Supabase (cloud).
- **Domain:** Menggunakan domain kustom (misal: `kangbejo.id` atau `wisatakangbejo.com`).

### 10.4 Tools Pendukung
- **QR Code Generator:** Pustaka seperti `qrcode.react` untuk *generate* QR dinamis di dashboard admin, atau menggunakan layanan pihak ketiga jika hanya butuh *static QR*.
- **CMS/Admin Panel:** Jika tidak ingin membangun admin panel dari nol dengan React/Supabase, bisa menggunakan *Headless CMS* seperti Strapi atau Sanity.io.

---

## 11. Content Strategy

Strategi konten sangat penting untuk menarik pengunjung dan menjaga website tetap relevan.

- **Foto & Video Visual:**
    - Gunakan foto resolusi tinggi, asli (bukan sekadar *stock photo*), menampilkan wajah bahagia pengunjung, keindahan alam, dan detail kegiatan edukasi.
    - Video profil singkat (1-2 menit) diletakkan di Homepage.
- **Artikel Edukatif (Digital Mading):**
    - Posting minimal 1x seminggu. Fokus pada tips praktis (misal: "Cara Membuat Pupuk Kompos Sendiri di Rumah", "Mengenal Tanaman Hidroponik").
- **Katalog Produk:**
    - Foto produk yang jernih dengan *lighting* baik. Deskripsi menonjolkan nilai lokal, organik, dan manfaat kesehatan.
- **Micro-copy (Teks Singkat):**
    - Gunakan bahasa yang ramah, mengajak, dan informatif (misal: "Ayo Belajar Bertani!", bukan "Klik Di Sini Untuk Program Pertanian").
- **Konten Media Sosial:**
    - Integrasikan *feed* Instagram Kang Bejo di website, dan pastikan setiap artikel website mudah di-*share* ke Facebook/Twitter/WhatsApp.

---

## 12. SEO & Branding

### 12.1 Strategi Branding Wisata
- **Tagline yang Kuat:** Buat *tagline* yang mudah diingat (misal: "Kang Bejo: Wisata Alam, Edukasi Pangan").
- **Konsistensi Visual:** Logo, warna hijau khas, dan gaya bahasa konsisten di website, media sosial, dan materi cetak (brosur, papan QR fisik).

### 12.2 SEO Lokal (Local SEO)
- **Google My Business:** Pastikan Kang Bejo terdaftar dan terverifikasi di Google Maps. Link website harus disertakan di profil GMB.
- **Keyword Targeting:** Gunakan kata kunci relevan di konten website: "Wisata Edukasi Balikpapan", "Agrowisata Balikpapan", "Wisata Pertanian Kalimantan Timur".

### 12.3 Optimasi Google Search
- **Meta Tags:** Setiap halaman (terutama artikel mading) harus memiliki Meta Title dan Meta Description yang spesifik.
- **Struktur URL SEO-friendly:** Gunakan *slug* yang mudah dibaca (misal: `kangbejo.id/mading/tips-hidroponik-pemula`).
- **Sitemap XML:** Buat dan daftarkan sitemap XML ke Google Search Console.
- **Kecepatan Website:** Optimasi gambar dan manfaatkan *caching* (Vercel sangat membantu di sini) untuk memastikan website memuat dengan sangat cepat, yang merupakan faktor penting *ranking* Google.

---

## 13. User Flow

Berikut adalah contoh alur perjalanan pengguna (*user journey*) yang ideal:

### 13.1 Flow Pengunjung Fisik di Lokasi (QR Code Flow)
1. **Trigger:** Pengunjung sedang berkeliling wisata dan melihat papan informasi dengan QR Code bertuliskan "Scan untuk Info Lebih Lanjut".
2. **Action:** Pengunjung membuka kamera HP dan memindai QR Code.
3. **Landing:** HP membuka URL spesifik (misal: `kangbejo.id/qr/hidroponik`).
4. **Engagement:** Pengunjung membaca artikel, melihat infografis, atau menonton video edukasi singkat tentang hidroponik di layar HP-nya.
5. **Next Step:** Di bagian bawah halaman edukasi, terdapat tombol: "Lihat Program Lainnya" atau "Jelajahi Berita Mading".

### 13.2 Flow Pengguna Internet (Mencari Info Wisata)
1. **Trigger:** Pengguna mencari "Wisata Edukasi di Balikpapan" di Google.
2. **Action:** Mengklik hasil pencarian web Kang Bejo.
3. **Landing (Home):** Masuk ke Homepage. Melihat video profil singkat dan hero banner.
4. **Exploration:** Scroll ke bawah, melihat daftar program edukasi, galeri foto yang menarik.
5. **Detail:** Mengklik salah satu program (misal: "Program Edukasi Pangan"). Membaca detail kegiatan dan jadwal.
6. **Conversion (CTA):** Mengklik tombol "Hubungi Kami" yang mengarah langsung ke chat WhatsApp admin pengelola wisata untuk bertanya lebih lanjut atau mendaftar kunjungan.

---

## 14. Future Development (Pengembangan Lanjutan)

Bagian ini berisi ide-ide visioner untuk mengembangkan platform digital Kang Bejo di masa depan, ketika fase awal website telah berjalan stabil.

- **Booking Wisata Terintegrasi:** Memungkinkan sekolah atau rombongan untuk memilih tanggal, paket edukasi, jumlah peserta, dan melakukan pembayaran *down payment* (DP) langsung melalui *payment gateway* di website.
- **Gamifikasi QR (Digital Badge):** Pengunjung yang berhasil men-scan semua (misal 5) QR code di lokasi berbeda akan mendapatkan "Lencana Penjelajah Digital" atau diskon untuk pembelian produk lokal di toko suvenir.
- **E-commerce Produk Pangan:** Transisi dari sekadar *showcase* katalog menjadi toko online penuh (keranjang belanja, cek ongkir, pembayaran, pelacakan pesanan) untuk mendukung UMKM lokal menjangkau pasar nasional.
- **Portal Edukasi Online:** Akses khusus (login) bagi sekolah mitra untuk mengunduh modul pembelajaran, presentasi, dan materi K3 atau pertanian.

---

## 15. Final Conclusion

Pengembangan website **Wisata Edukasi Kang Bejo Balikpapan** bukan sekadar pembuatan profil perusahaan *online*, melainkan langkah strategis menuju **digitalisasi ekosistem wisata**.

Dengan mengintegrasikan teknologi QR Code yang menjembatani pengalaman fisik dan digital, mading digital untuk penyebaran informasi *real-time*, serta etalase produk UMKM lokal, website ini akan menjadi alat ampuh untuk:

1. **Memperluas jangkauan promosi** wisata secara nasional.
2. **Meningkatkan nilai tambah (value)** kunjungan melalui edukasi interaktif.
3. **Memberdayakan ekonomi masyarakat lokal** melalui eksposur produk pangan olahan.
4. **Membangun citra (branding) modern, inovatif, dan peduli lingkungan** bagi Kang Bejo.

Penerapan *tech stack* modern (React, Tailwind, Supabase) memastikan website ini tidak hanya tampil cantik dan fungsional saat ini, tetapi juga siap dan mudah dikembangkan (*scalable*) untuk fitur-fitur canggih di masa depan.
