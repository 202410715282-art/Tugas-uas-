# USER MANUAL - PANDUAN PENGGUNAAN APLIKASI
## VELORA STREETWEAR | Premium Fashion E-Commerce Portal

Panduan ini menjelaskan instruksi instalasi dan cara mengoperasikan aplikasi Velora Streetwear untuk seluruh peran pengguna (Guest, Buyer, Seller, dan Admin).

---

## 1. PENYIAPAN DATABASE & LOKAL (XAMPP / PHP Native)

Untuk menjalankan proyek backend PHP native secara lokal, ikuti langkah-langkah berikut:

1. **Aktifkan Apache dan MySQL** di control panel XAMPP Anda.
2. **Pindahkan folder proyek** `UAS_FASHION_ECOMMERCE` (disarankan rename menjadi format `UAS_INFO2425_NPM_NAMA`) ke dalam direktori `C:/xampp/htdocs/`.
3. **Import Database**:
   - Buka browser dan ketik [http://localhost/phpmyadmin/](http://localhost/phpmyadmin/).
   - Buat database baru dengan nama `velora_streetwear`.
   - Pilih menu **Import**, lalu pilih file `database/database.sql` yang terletak di dalam folder proyek Anda. Klik **Go** / **Import**.
   - Setelah selesai, lakukan import file `database/seed.sql` untuk mengisi data awal (akun demo, kategori, produk, dan transaksi).
4. **Konfigurasi Koneksi Database**:
   - Buka file `src/config/database.php`.
   - Sesuaikan `$host`, `$username` (biasanya `root`), `$password` (biasanya kosong `""`), dan `$db_name` (`velora_streetwear`) sesuai kredensial lokal Anda.
5. **Jalankan Aplikasi**:
   - Buka terminal / command prompt pada folder proyek.
   - Jalankan server bawaan PHP:
     ```bash
     php -S localhost:3000
     ```
   - Buka browser dan akses [http://localhost:3000](http://localhost:3000).

---

## 2. PANDUAN PERAN PENGGUNA (MULTI-ROLE SHOWCASE)

Aplikasi Velora memiliki sistem keamanan berbasis otentikasi ketat. Untuk masuk ke dalam sistem, silakan gunakan akun demo terenkripsi berikut:

| No | Peran (Role) | Email Demo | Password Demo | Hak Akses Utama |
|---|---|---|---|---|
| 1 | **Admin** | `farrel.admin@gmail.com` | `admin123` | Manajemen Kategori, Verifikasi Seller, Log Sistem |
| 2 | **Seller** | `farrel.seller@gmail.com` | `seller123` | Kelola Produk, Stok, Kirim Pesanan, Grafik Keuntungan |
| 3 | **Buyer** | `farrel.adrnsyh15@gmail.com` | `farrel123` | Keranjang Belanja, Checkout, Upload Bukti, Ulasan Produk |

---

### A. Fitur Pengunjung Umum (Guest / Public)
Saat pertama kali mengakses web, pengunjung akan diarahkan ke halaman login yang aman untuk menjaga kerahasiaan platform komersial. Namun, setelah melakukan login, pengguna dapat:
- Menjelajahi katalog utama streetwear premium dengan estetika modern yang konsisten.
- Melihat ulasan bintang dari pembeli lain untuk setiap produk.
- Membaca filosofi brand di halaman About.

### B. Fitur Pembeli (Buyer)
1. **Belanja**: Pilih ukuran (S, M, L, XL) dan warna, lalu klik "Tambah ke Keranjang".
2. **Keranjang & Checkout**: Klik ikon keranjang di navigasi, periksa kuantitas, masukkan kode promo `VELORA_FEST_20` untuk diskon 20%, lalu tekan "Proceed to Checkout".
3. **Konfirmasi Pesanan**: Pada halaman checkout, isi alamat pengiriman, pilih kurir (JNE/TIKI/POS), lalu klik "Submit Order" untuk menghasilkan invoice otomatis.
4. **Konfirmasi Pembayaran**: Buka dashboard pembeli, klik "Upload Bukti" pada invoice unpaid, masukkan detail bank pengirim, dan unggah foto bukti transfer.
5. **Ulasan**: Setelah pesanan dikirim oleh penjual, pembeli dapat memberikan rating bintang (1-5) dan komentar ulasan di halaman produk.

### C. Fitur Penjual (Seller)
1. **Manajemen Produk**: Tambah produk baru dengan detail nama, harga, stok awal, ukuran, warna, deskripsi, dan upload gambar produk.
2. **Kelola Stok**: Lakukan update stok secara instan jika ada penambahan inventaris.
3. **Verifikasi & Kirim**:
   - Terima notifikasi pesanan masuk.
   - Periksa bukti transfer yang diunggah pembeli di tab pesanan.
   - Klik "Kirim Barang" dan input nomor resi pengiriman untuk merubah status menjadi *Shipped*.
4. **Analisis Pendapatan**: Pantau grafik total keuntungan penjualan real-time di dashboard.

### D. Fitur Administrator (Admin)
1. **Persetujuan Registrasi**: Verifikasi pendaftaran penjual baru untuk mencegah seller fiktif. Admin berhak menyetujui (*Approve*) atau menolak (*Reject*) status seller.
2. **Manajemen Kategori**: Tambah atau hapus kategori utama (seperti *T-Shirts*, *Outerwear*, *Accessories*) untuk mengorganisir katalog.
3. **Laporan Audit**: Mengawasi seluruh pengguna terdaftar, status pesanan, dan review yang masuk guna memastikan keamanan ekosistem Velora.

---

## 3. FITUR KEAMANAN SISTEM (SECURITY FEATURES)

Sesuai dengan rubrik penilaian proyek, sistem kami dilengkapi dengan:
- **BCrypt-12 Password Hashing**: Sandi pengguna di-hash menggunakan algoritma BCrypt berbiaya tinggi sehingga tidak dapat didekripsi jika database bocor.
- **SQL Injection Prevention**: Seluruh query database menggunakan driver PDO dengan *Prepared Statements* dan parameter binding.
- **XSS Filter Defense**: Output teks dari database disaring menggunakan `htmlspecialchars()` sebelum dicetak ke layar browser untuk mencegah eksekusi skrip jahat.
- **CSRF Token Lockout**: Formulir post kritis dilindungi dengan token sesi unik untuk mencegah serangan pemalsuan permintaan lintas situs.
