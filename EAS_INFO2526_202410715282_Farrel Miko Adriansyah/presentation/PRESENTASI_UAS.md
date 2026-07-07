# BLUEPRINT PRESENTASI UAS (PPT OUTLINE)
## VELORA STREETWEAR | Premium Fashion E-Commerce (16 Slides)

Berikut adalah cetak biru bahan presentasi slide PPT Anda sesuai dengan struktur tabel **Outline Presentasi UAS (15-20 Slide)**. Gunakan panduan teks di bawah ini untuk dimasukkan langsung ke PowerPoint / Google Slides Anda:

---

### SLIDE 1: COVER
- **Bagian**: COVER
- **Konten Utama**:
  - Judul: *VELORA STREETWEAR - Premium Fashion E-Commerce Portal*
  - Sub-judul: *Proyek Mandiri Akhir Semester (UAS) INFO2425*
  - Nama Mahasiswa: **[Masukkan Nama Anda]**
  - NIM/NPM: **[Masukkan NPM Anda]**
  - Logo Kampus / Logo Velora
- **Tips Visual**: Desain gelap premium, minimalis, dengan aksen warna emas/creme `#c19a6b`.

---

### SLIDE 2: LATAR BELAKANG (BACKGROUND)
- **Bagian**: LATAR BELAKANG
- **Konten Utama**:
  - Pertumbuhan pesat industri fashion streetwear di Indonesia.
  - Masalah belanja online konvensional: antarmuka yang membingungkan (*margin clutter*), kurangnya otentikasi peran yang jelas, dan risiko keamanan data pembeli.
  - Kebutuhan akan platform e-commerce butik eksklusif dengan visual modern (mengikuti Fear of God, Zara, H&M) namun tetap aman dan tangguh di sisi teknis.

---

### SLIDE 3: TUJUAN & MANFAAT
- **Bagian**: TUJUAN & MANFAAT
- **Konten Utama**:
  - **Tujuan Proyek**: Membangun website e-commerce fashion streetwear premium berbasis arsitektur full-stack PHP Native & MySQL dengan mengintegrasikan 4 peran pengguna secara aman.
  - **Manfaat**:
    - *Bagi Pembeli*: Pengalaman berbelanja pakaian eksklusif yang mulus, cepat, dan aman.
    - *Bagi Penjual & Admin*: Panel kontrol operasional inventaris, transaksi, dan audit sistem yang transparan dan otomatis.

---

### SLIDE 4: FITUR UTAMA (4 ROLES OVERVIEW)
- **Bagian**: FITUR UTAMA
- **Konten Utama**:
  - **Guest / Publik**: Penjelajahan katalog interaktif, membaca ulasan, halaman About.
  - **Buyer (Pembeli)**: Manajemen keranjang, penggunaan kupon diskon kuantitatif, kalkulator checkout, invoice otomatis, unggah bukti bayar.
  - **Seller (Penjual)**: Pengendalian stok produk, riwayat pesanan masuk, verifikasi transfer, konfirmasi resi pengiriman.
  - **Admin (Sistem)**: Manajemen kategori utama, verifikasi akun penjual baru (anti-fraud), pengawasan data ekosistem.

---

### SLIDE 5: ARSITEKTUR SISTEM
- **Bagian**: ARSITEKTUR SISTEM
- **Konten Utama**:
  - Pola Arsitektur **Model-View-Controller (MVC)**:
    - **Models**: Logika basis data dengan driver PHP PDO.
    - **Views**: Antarmuka responsif dengan Tailwind CSS (UI/UX).
    - **Controllers**: Mengatur alur logika dari input pengguna menuju ke basis data.
  - Routing terpusat di `index.php` sebagai pintu gerbang utama aplikasi.

---

### SLIDE 6: SKEMA DATABASE (DATABASE SCHEMA)
- **Bagian**: DATABASE SCHEMA
- **Konten Utama**:
  - **10 Tabel Relasional Terintegrasi**: `users`, `categories`, `products`, `product_images`, `carts`, `orders`, `order_items`, `payments`, `reviews`, `notifications`.
  - Hubungan referensial ketat (*Foreign Keys*) dengan perlindungan cascading (`ON DELETE CASCADE` / `ON DELETE RESTRICT`).
  - Struktur indeks pada field kritis (`seller_id`, `category_id`, `buyer_id`, `status`) untuk mempercepat rendering data.

---

### SLIDE 7: TEKNOLOGI YANG DIGUNAKAN (TECH STACK)
- **Bagian**: TEKNOLOGI
- **Konten Utama**:
  - **Frontend**: HTML5, Responsive Tailwind CSS, CSS Custom Grid, Modern Fonts (Inter, JetBrains Mono).
  - **Backend**: Native PHP 8+ PDO (Clean Code, OOP Concepts).
  - **Database**: MySQL (MariaDB).
  - **Library Pendukung**: Lucide Icons (ikon antarmuka), AJAX Fetch untuk interaksi nir-sentuh.

---

### SLIDE 8: DEMO: FITUR PEMBELI (BUYER DEMO)
- **Bagian**: DEMO: PEMBELI
- **Konten Utama**:
  - *Skenario Live Demo*:
    1. Pengguna membuka katalog, memilih ukuran dan warna, lalu menambah produk ke keranjang.
    2. Mengisi kode diskon `VELORA_FEST_20` dan melihat potongan harga 20% langsung dihitung secara real-time.
    3. Mengisi alamat, menekan checkout, dan mengunggah gambar bukti bayar (*proof of payment*) ke server.

---

### SLIDE 9: DEMO: FITUR PENJUAL (SELLER DEMO)
- **Bagian**: DEMO: PENJUAL
- **Konten Utama**:
  - *Skenario Live Demo*:
    1. Penjual membuka Dashboard Partner untuk memantau grafik penjualan dan total pendapatan rupiah.
    2. Meng-update sisa stok pakaian untuk produk populer.
    3. Membuka detail order, memverifikasi kesesuaian gambar bukti transfer, menyetujui transaksi, lalu menginput resi kurir.

---

### SLIDE 10: DEMO: OTOMATISASI SISTEM (SYSTEM AUTOMATION)
- **Bagian**: DEMO: SYSTEM AUTOMATION
- **Konten Utama**:
  - *Sistem Otomatisasi Terintegrasi*:
    - **Pengurangan Stok Otomatis**: Stok produk otomatis berkurang setelah checkout disetujui.
    - **Invoice Generator**: Nomor seri invoice unik dibuat secara algoritmik (misal: `#INV-2026-001`).
    - **Notifikasi Multi-role**: Penjual langsung mendapat notifikasi pesanan baru, dan pembeli mendapat notifikasi instan saat resi pengiriman telah diinput oleh seller.

---

### SLIDE 11: DEMO: FITUR ADMINISTRATOR (ADMIN DEMO)
- **Bagian**: DEMO: ADMIN
- **Konten Utama**:
  - *Skenario Live Demo*:
    1. Admin melihat antrian akun penjual baru yang mendaftar.
    2. Menekan tombol "Approve" untuk mengaktifkan akun seller tersebut agar bisa login.
    3. Membuat kategori produk baru untuk mengorganisir katalog musiman.

---

### SLIDE 12: FITUR KEAMANAN (SECURITY FEATURES)
- **Bagian**: SECURITY FEATURES
- **Konten Utama**:
  - **Password Hashing**: Menggunakan `PASSWORD_BCRYPT` dengan cost 12 untuk mengenkripsi password akun.
  - **SQL Injection Defense**: Seluruh query SQL menggunakan parameter binding PDO Prepared Statements.
  - **XSS Sanitization**: Pemanfaatan `htmlspecialchars()` untuk memfilter input data agar tidak mengeksekusi skrip berbahaya.
  - **CSRF Protection**: Token sesi acak untuk menjaga keamanan transaksi sensitif.

---

### SLIDE 13: HASIL PENGUJIAN (TESTING RESULTS)
- **Bagian**: TESTING
- **Konten Utama**:
  - Pengujian Black-box fungsionalitas dan keamanan (100% PASS).
  - Seluruh tombol, upload bukti gambar, verifikasi dashboard, otentikasi login, pengurangan stok berjalan mulus tanpa bug kritis.
  - Laporan uji lengkap didokumentasikan di `TESTING_REPORT.pdf` / `TESTING_REPORT.md`.

---

### SLIDE 14: KENDALA DAN SOLUSI (CHALLENGES & SOLUTIONS)
- **Bagian**: KENDALA & SOLUSI
- **Konten Utama**:
  - **Kendala 1**: Hambatan sinkronisasi data antar role secara real-time di PHP Native.
    - *Solusi*: Menggunakan modular query terpusat dan sesi yang disimpan dinamis di server.
  - **Kendala 2**: Proteksi bypass URL (buyer membuka dashboard admin).
    - *Solusi*: Membangun middleware `check_role()` yang ditaruh di setiap header view kritis untuk menolak akses role tidak resmi.

---

### SLIDE 15: KESIMPULAN & ARAH PENGEMBANGAN FUTURE
- **Bagian**: KESIMPULAN
- **Konten Utama**:
  - **Kesimpulan**: Velora Streetwear telah sukses dideploy dan diuji coba, memenuhi seluruh standar rubrik penilaian UAS baik dari sisi fungsionalitas, desain database, keamanan, kualitas kode, hingga dokumentasi.
  - **Rencana Mendatang (Future Work)**:
    - Integrasi payment gateway otomatis (seperti Midtrans) untuk pembayaran otomatis tanpa verifikasi manual.
    - Pengiriman notifikasi langsung via WhatsApp API.

---

### SLIDE 16: Q&A (TANYA JAWAB)
- **Bagian**: Q&A
- **Konten Utama**:
  - *Sesi Tanya Jawab*
  - *"Terima kasih atas perhatian Bapak/Ibu Dosen Penguji dan rekan-rekan mahasiswa."*
  - Halaman penutup dengan info kontak dan link Github/Deploy proyek Anda.
