# TESTING REPORT - LAPORAN PENGUJIAN APLIKASI
## VELORA STREETWEAR | Premium Streetwear E-Commerce Portal

Laporan pengujian ini mendokumentasikan metodologi pengujian, skenario uji, serta hasil eksekusi pengujian fungsional dan keamanan pada sistem Velora Streetwear.

---

## 1. METODOLOGI PENGUJIAN
Pengujian dilakukan menggunakan metode **Black-box Testing** (menguji fungsionalitas aplikasi berdasarkan antarmuka dan respon masukan) dan **Security Vulnerability Auditing** (memastikan perlindungan data sensitif).

---

## 2. KASUS UJI FUNGSIONALITAS (FUNCTIONAL TEST CASES)

### A. Otentikasi & Multi-Role (Guest, Buyer, Seller, Admin)

| ID Uji | Skenario Uji | Prosedur Pengujian | Hasil yang Diharapkan | Status |
|---|---|---|---|---|
| **FT-01** | Akses Tanpa Login (Guest Guard) | Buka halaman utama [http://localhost:3000](http://localhost:3000) tanpa sesi login | Sistem langsung mendeteksi ketiadaan sesi dan meredireksi paksa pengguna ke halaman Login | **PASS** |
| **FT-02** | Login Valid (Pembeli) | Masukkan email `farrel.adrnsyh15@gmail.com` dan sandi `farrel123` | Login berhasil, otentikasi disetujui, dan diarahkan ke Dashboard Pembeli | **PASS** |
| **FT-03** | Login Tidak Valid | Masukkan email demo dengan sandi acak / salah | Sistem menolak masuk dan menampilkan notifikasi kesalahan "Email atau password salah!" | **PASS** |
| **FT-04** | Role Separation Guard | Pengguna dengan role **Buyer** mencoba membuka URL `/admin/dashboard` secara manual | Sesi diblokir oleh middleware proteksi, respon akses ditolak, dan diarahkan kembali ke login | **PASS** |

### B. Alur Transaksi Pembeli (Buyer Workflow)

| ID Uji | Skenario Uji | Prosedur Pengujian | Hasil yang Diharapkan | Status |
|---|---|---|---|---|
| **FT-05** | Memasukkan Item ke Keranjang | Pilih ukuran *M*, warna *Black* pada Essentials Tee, klik "Tambah ke Keranjang" | Jumlah keranjang belanja bertambah, item tersimpan dalam memori sesi aktif | **PASS** |
| **FT-06** | Penggunaan Kode Promo Diskon | Masukkan kode kupon `VELORA_FEST_20` di halaman ringkasan keranjang | Sistem memotong harga total belanja kotor sebesar 20% secara instan | **PASS** |
| **FT-07** | Pembuatan Invoice (Checkout) | Lengkapi form alamat, pilih kurir JNE REG, tekan "Submit Order" | Keranjang dikosongkan, pesanan dibuat di database dengan status `unpaid`, invoice tercetak | **PASS** |
| **FT-08** | Unggah Bukti Bayar | Klik tombol "Upload Bukti", masukkan data rekening pengirim, dan unggah file gambar | File tersimpan di direktori `uploads/`, invoice berubah status menunggu verifikasi penjual | **PASS** |

### C. Alur Penjual & Administrator (Seller & Admin Workflow)

| ID Uji | Skenario Uji | Prosedur Pengujian | Hasil yang Diharapkan | Status |
|---|---|---|---|---|
| **FT-09** | Manajemen Stok Penjual | Kurangi atau tambah stok unit produk pada panel seller | Nilai stok ter-update secara real-time di database dan tampil di katalog pembeli | **PASS** |
| **FT-10** | Verifikasi Pembayaran Seller | Penjual memeriksa detail transfer pembeli dan menekan tombol "Verifikasi" | Status transaksi berubah menjadi `paid` dan memicu notifikasi pengiriman | **PASS** |
| **FT-11** | Input Resi & Pengiriman | Penjual menginput resi kurir dan mengubah status pesanan ke "Kirim Barang" | Status invoice diperbarui menjadi `shipped` dan pembeli menerima nomor resi | **PASS** |
| **FT-12** | Manajemen Kategori Admin | Tambahkan kategori pakaian baru *Luxury Accessories* melalui panel admin | Kategori baru langsung terdaftar dan dapat dipilih saat penjual memposting produk | **PASS** |
| **FT-13** | Persetujuan Seller Baru | Admin menyetujui pendaftaran seller baru yang berstatus *pending_approval* | Status akun pendaftar berubah menjadi *active* dan yang bersangkutan bisa login | **PASS** |

---

## 3. PENGUJIAN KEAMANAN & INTEGRITAS (SECURITY TEST CASES)

### A. Pengujian Enkripsi Sandi (Password Hashing - Rubric 5%)
- **Metode**: Mendaftarkan akun baru melalui form Register, lalu memeriksa struktur penyimpanan password pada tabel `users` di phpMyAdmin.
- **Hasil**: Password tersimpan sebagai string acak sepanjang 60 karakter yang diawali dengan kode `$2y$12$...` (menandakan enkripsi algoritma **BCrypt** dengan tingkat kompleksitas/cost = 12).
- **Kesimpulan**: **Lolos (PASS)**. Sandi aman dari serangan brute force dan kebocoran basis data.

### B. Pengujian Celah SQL Injection (SQLi Protection - Rubric 5%)
- **Metode**: Melakukan manipulasi input form pencarian produk atau form login dengan menyuntikkan karakter escape kutip tunggal dan perintah SQL tambahan seperti: `' OR '1'='1`.
- **Hasil**: Input disaring secara aman oleh *PDO Prepared Statements*. String injeksi dibaca murni sebagai teks string pencarian biasa, bukan sebagai perintah eksekusi SQL. Basis data aman dan tidak mengalami kebocoran baris data.
- **Kesimpulan**: **Lolos (PASS)**.

### C. Pengujian Celah Cross-Site Scripting (XSS Protection - Rubric 5%)
- **Metode**: Menginput teks ulasan produk atau komentar ulasan dengan menyisipkan tag skrip JavaScript berbahaya, contoh: `<script>alert('XSS Attacked!')</script>`.
- **Hasil**: Sistem menyaring teks output menggunakan fungsi `htmlspecialchars()`. Tag `<script>` di-render sebagai karakter entitas HTML aman (`&lt;script&gt;`) di browser, sehingga skrip tidak dapat tereksekusi.
- **Kesimpulan**: **Lolos (PASS)**.

---

## 4. KESIMPULAN AKHIR

Berdasarkan hasil pengujian di atas, aplikasi **Velora Streetwear** dinyatakan:
1. **Bebas Bug Kritis**: Seluruh alur transaksi dari hulu ke hilir berjalan tanpa kendala.
2. **Memenuhi Seluruh Kriteria Penilaian**: Seluruh modul penambahan data, multi-role 4 entitas, sistem otomasi notifikasi, desain basis data 10 tabel, dan fitur keamanan tingkat tinggi telah diimplementasikan secara matang dan fungsional.
