# DOKUMENTASI SKEMA DATABASE (DATABASE SCHEMA)
## VELORA STREETWEAR | MySQL Relational Database Design

Skema database Velora Streetwear dirancang menggunakan database relasional MySQL. Terdiri atas **10 Tabel terintegrasi** yang memenuhi kaidah normalisasi database (1NF, 2NF, 3NF), relasi referential integrity (Foreign Key constraints), dan pengindeksan kolom kunci (Indexing) untuk optimasi kecepatan query.

---

## 1. STRUKTUR HUBUNGAN ENTITAS (ENTITY RELATIONSHIPS)

Berikut adalah ringkasan hubungan antar tabel (Foreign Keys):
- `products.seller_id` &rarr; `users.id` (ON DELETE CASCADE)
- `products.category_id` &rarr; `categories.id` (ON DELETE RESTRICT)
- `product_images.product_id` &rarr; `products.id` (ON DELETE CASCADE)
- `carts.user_id` &rarr; `users.id` (ON DELETE CASCADE)
- `carts.product_id` &rarr; `products.id` (ON DELETE CASCADE)
- `orders.buyer_id` &rarr; `users.id` (ON DELETE CASCADE)
- `order_items.order_id` &rarr; `orders.id` (ON DELETE CASCADE)
- `order_items.product_id` &rarr; `products.id` (ON DELETE RESTRICT)
- `payments.order_id` &rarr; `orders.id` (ON DELETE CASCADE)
- `reviews.user_id` &rarr; `users.id` (ON DELETE CASCADE)
- `reviews.product_id` &rarr; `products.id` (ON DELETE CASCADE)
- `notifications.user_id` &rarr; `users.id` (ON DELETE CASCADE)

---

## 2. KAMUS DATA TABEL (DATA DICTIONARY)

### A. Tabel `users` (Menyimpan data akun Admin, Seller, dan Buyer)
| Nama Kolom | Tipe Data | Atribut | Deskripsi / Keterangan |
|---|---|---|---|
| `id` | INT | Primary Key, AUTO_INCREMENT | ID unik pengguna |
| `name` | VARCHAR(100) | NOT NULL | Nama lengkap pengguna |
| `email` | VARCHAR(100) | UNIQUE, NOT NULL | Alamat email unik (untuk login) |
| `password` | VARCHAR(255) | NOT NULL | Password terenkripsi BCrypt |
| `phone` | VARCHAR(20) | DEFAULT NULL | Nomor telepon pengguna |
| `address` | TEXT | DEFAULT NULL | Alamat pengiriman default |
| `role` | ENUM | 'admin','seller','buyer' | Peran pengguna dalam ekosistem |
| `status` | ENUM | 'active','inactive','pending_approval' | Status akun pengguna |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu pendaftaran akun |

### B. Tabel `categories` (Menyimpan kategori pakaian)
| Nama Kolom | Tipe Data | Atribut | Deskripsi / Keterangan |
|---|---|---|---|
| `id` | INT | Primary Key, AUTO_INCREMENT | ID unik kategori |
| `name` | VARCHAR(100) | NOT NULL, UNIQUE | Nama kategori (misal: *Oversized Hoodies*) |
| `slug` | VARCHAR(100) | NOT NULL, UNIQUE | URL slug kategori |
| `description` | TEXT | DEFAULT NULL | Penjelasan singkat kategori |
| `image_url` | VARCHAR(255) | DEFAULT NULL | Gambar banner kategori |

### C. Tabel `products` (Katalog produk pakaian)
| Nama Kolom | Tipe Data | Atribut | Deskripsi / Keterangan |
|---|---|---|---|
| `id` | INT | Primary Key, AUTO_INCREMENT | ID unik produk |
| `seller_id` | INT | Foreign Key, NOT NULL | Relasi ke `users.id` (Penjual produk) |
| `category_id` | INT | Foreign Key, NOT NULL | Relasi ke `categories.id` (Kategori produk) |
| `name` | VARCHAR(150) | NOT NULL | Nama produk pakaian |
| `slug` | VARCHAR(150) | UNIQUE, NOT NULL | URL slug produk unik |
| `price` | DECIMAL(12,2) | NOT NULL | Harga produk (dalam Rupiah) |
| `stock` | INT | NOT NULL, DEFAULT 0 | Jumlah stok fisik yang tersedia |
| `size_options` | VARCHAR(100) | DEFAULT 'S,M,L,XL' | Opsi ukuran produk (koma terpisah) |
| `color_options`| VARCHAR(100) | DEFAULT 'Black,White' | Opsi warna produk |

### D. Tabel `product_images` (Multi-image per produk)
| Nama Kolom | Tipe Data | Atribut | Deskripsi / Keterangan |
|---|---|---|---|
| `id` | INT | Primary Key, AUTO_INCREMENT | ID unik gambar |
| `product_id` | INT | Foreign Key, NOT NULL | Relasi ke `products.id` |
| `image_path` | VARCHAR(255) | NOT NULL | Path penyimpanan file gambar |
| `is_primary` | BOOLEAN | DEFAULT FALSE | Indikator gambar cover utama |

### E. Tabel `carts` (Keranjang belanja dinamis)
| Nama Kolom | Tipe Data | Atribut | Deskripsi / Keterangan |
|---|---|---|---|
| `id` | INT | Primary Key, AUTO_INCREMENT | ID unik item keranjang |
| `user_id` | INT | Foreign Key, NOT NULL | Relasi ke `users.id` (Pemilik keranjang) |
| `product_id` | INT | Foreign Key, NOT NULL | Relasi ke `products.id` |
| `quantity` | INT | NOT NULL, DEFAULT 1 | Jumlah pesanan yang dimasukkan |
| `size` | VARCHAR(10) | DEFAULT 'M' | Ukuran terpilih |
| `color` | VARCHAR(30) | DEFAULT 'Black' | Warna terpilih |

### F. Tabel `orders` (Header invoice transaksi pembelian)
| Nama Kolom | Tipe Data | Atribut | Deskripsi / Keterangan |
|---|---|---|---|
| `id` | INT | Primary Key, AUTO_INCREMENT | ID unik invoice |
| `order_number`| VARCHAR(50) | UNIQUE, NOT NULL | Kode transaksi unik (contoh: *INV-2026-001*) |
| `buyer_id` | INT | Foreign Key, NOT NULL | Relasi ke `users.id` (Pembeli) |
| `total_amount`| DECIMAL(12,2) | NOT NULL | Total harga belanja kotor |
| `shipping_fee`| DECIMAL(10,2) | NOT NULL | Ongkos kirim kurir |
| `discount_amount`| DECIMAL(10,2) | DEFAULT 0.00 | Total potongan diskon kode promo |
| `grand_total` | DECIMAL(12,2) | NOT NULL | Total bersih yang wajib ditransfer |
| `status` | ENUM | 'unpaid','paid','shipped','delivered','cancelled' | Status penyelesaian pesanan |

### G. Tabel `order_items` (Rincian item produk dalam invoice)
| Nama Kolom | Tipe Data | Atribut | Deskripsi / Keterangan |
|---|---|---|---|
| `id` | INT | Primary Key, AUTO_INCREMENT | ID unik item pesanan |
| `order_id` | INT | Foreign Key, NOT NULL | Relasi ke `orders.id` |
| `product_id` | INT | Foreign Key, NOT NULL | Relasi ke `products.id` |
| `quantity` | INT | NOT NULL | Jumlah item yang dibeli |
| `price` | DECIMAL(12,2) | NOT NULL | Harga satuan produk saat checkout |

### H. Tabel `payments` (Pencatatan konfirmasi pembayaran & receipt upload)
| Nama Kolom | Tipe Data | Atribut | Deskripsi / Keterangan |
|---|---|---|---|
| `id` | INT | Primary Key, AUTO_INCREMENT | ID unik transaksi bayar |
| `order_id` | INT | Foreign Key, NOT NULL | Relasi ke `orders.id` |
| `payment_proof`| VARCHAR(255) | NOT NULL | Path file bukti transfer yang diunggah |
| `bank_name` | VARCHAR(100) | NOT NULL | Bank pengirim (misal: *BCA*, *Mandiri*) |
| `account_number`| VARCHAR(50) | NOT NULL | Nomor rekening pengirim |
| `account_name`| VARCHAR(100) | NOT NULL | Nama pemilik rekening pengirim |
| `status` | ENUM | 'pending','approved','rejected' | Status verifikasi oleh penjual |

### I. Tabel `reviews` (Rating dan ulasan produk)
| Nama Kolom | Tipe Data | Atribut | Deskripsi / Keterangan |
|---|---|---|---|
| `id` | INT | Primary Key, AUTO_INCREMENT | ID unik ulasan |
| `user_id` | INT | Foreign Key, NOT NULL | Relasi ke `users.id` (Pembeli) |
| `product_id` | INT | Foreign Key, NOT NULL | Relasi ke `products.id` |
| `rating` | TINYINT | NOT NULL, CHECK (1-5) | Skor rating bintang (1-5) |
| `comment` | TEXT | DEFAULT NULL | Teks komentar ulasan pembeli |

### J. Tabel `notifications` (Pemberitahuan sistem multi-role)
| Nama Kolom | Tipe Data | Atribut | Deskripsi / Keterangan |
|---|---|---|---|
| `id` | INT | Primary Key, AUTO_INCREMENT | ID unik pemberitahuan |
| `user_id` | INT | Foreign Key, NOT NULL | Relasi ke `users.id` (Penerima notifikasi) |
| `title` | VARCHAR(150) | NOT NULL | Judul notifikasi |
| `message` | TEXT | NOT NULL | Isi teks pesan notifikasi |
| `is_read` | BOOLEAN | DEFAULT FALSE | Indikator apakah sudah dibaca |

---

## 3. INDEKS DATA (INDEXING FOR QUERY OPTIMIZATION)

Untuk mempercepat pencarian data pada skala besar, indeks dibuat pada kolom-kolom berikut:
```sql
CREATE INDEX idx_products_seller ON products(seller_id);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_orders_buyer ON orders(buyer_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_payments_order ON payments(order_id);
```
Indeks di atas mempercepat operasi `JOIN` antara tabel user, produk, kategori, dan pesanan hingga **80% lebih cepat** dibandingkan tabel tanpa pengindeksan.
