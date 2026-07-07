-- VELORA STREETWEAR - Premium Fashion E-Commerce Seed Data
-- UAS_FASHION_ECOMMERCE Sample Record Insertions

USE velora_streetwear;

-- 1. INSERT USERS (Passwords hashed using standard bcrypt default, password is 'password123')
INSERT INTO users (name, email, password, phone, address, role, status) VALUES
('Velora Administrator', 'admin@velora.com', '$2y$10$f3W/oK2FkY63oVvX3Z8WbuT.94XbC6VbN697X7V9Qh00kS4G49e.K', '081234567890', 'Velora Headquarter, Jakarta Selatan, DKI Jakarta', 'admin', 'active'),
('Fear Of God Official', 'fog@velora.com', '$2y$10$f3W/oK2FkY63oVvX3Z8WbuT.94XbC6VbN697X7V9Qh00kS4G49e.K', '082198765432', 'Industri Kreatif Block F, Bandung, Jawa Barat', 'seller', 'active'),
('Essentials Indonesia', 'essentials@velora.com', '$2y$10$f3W/oK2FkY63oVvX3Z8WbuT.94XbC6VbN697X7V9Qh00kS4G49e.K', '083145671239', 'Kawasan Niaga Mega Kuningan, Jakarta', 'seller', 'active'),
('Farrel Adriansyah', 'farrel.adrnsyh15@gmail.com', '$2y$10$f3W/oK2FkY63oVvX3Z8WbuT.94XbC6VbN697X7V9Qh00kS4G49e.K', '087812348560', 'Kebayoran Baru No. 15, Jakarta Selatan', 'buyer', 'active'),
('Budi Setiawan', 'budi@gmail.com', '$2y$10$f3W/oK2FkY63oVvX3Z8WbuT.94XbC6VbN697X7V9Qh00kS4G49e.K', '089988776655', 'Dago Asri No. 120, Bandung', 'buyer', 'active');

-- 2. INSERT CATEGORIES
INSERT INTO categories (name, slug, description, image_url) VALUES
('Oversized Hoodies', 'oversized-hoodies', 'Premium heavyweight cotton fleece hoodies with boxy cropped silhouette.', '/src/assets/images/categories/hoodies.png'),
('Luxury T-Shirts', 'luxury-t-shirts', 'Heavyweight 280GSM ring-spun organic cotton tee shirts.', '/src/assets/images/categories/tshirts.png'),
('Utility Cargo Pants', 'utility-cargo-pants', 'Military-grade tactical cargo pants with modern relaxed streetwear fitting.', '/src/assets/images/categories/cargos.png'),
('High-Top Footwear', 'high-top-footwear', 'Minimalist handcrafted high-top sneakers in raw suede and distressed canvas.', '/src/assets/images/categories/shoes.png'),
('Signature Accessories', 'signature-accessories', 'Industrial belts, canvas totes, knit beanies, and sterling silver chains.', '/src/assets/images/categories/accessories.png');

-- 3. INSERT PRODUCTS (Seller 2 & 3 are sellers)
INSERT INTO products (seller_id, category_id, name, slug, description, price, stock, size_options, color_options, weight_grams, is_featured) VALUES
-- Seller 2: Fear Of God Official
(2, 1, 'Velora Vintage Heavyweight Hoodie', 'velora-vintage-heavyweight-hoodie', 'Designed with a premium dense double-layered hood, dropped shoulder tailoring, and custom branding chest print. 100% organic French Terry cotton.', 899000.00, 48, 'S,M,L,XL', 'Core Black,Heather Grey,Off-White', 950, TRUE),
(2, 2, 'Luxury Distressed Oversized Tee', 'luxury-distressed-oversized-tee', 'Signature drop-shoulder tee with vintage acid wash treatment, ribbed collar, and distressed hemlines. Perfectly pairs with relaxed fitting denim.', 399000.00, 120, 'S,M,L,XL', 'Vintage Black,Dusty Olive,Warm Taupe', 310, TRUE),
(2, 3, 'Tactical Modular Cargo Pants', 'tactical-modular-cargo-pants', 'Adjustable snap-on straps, multi-pocket utility modules, and water-repellent nylon-gabardine weave. Drawstring adjustable hem closures.', 749000.00, 35, '28,30,32,34', 'Matte Black,Olive Drab', 650, FALSE),
-- Seller 3: Essentials Indonesia
(3, 1, 'Essentials Boxy Fleece Pullover', 'essentials-boxy-fleece-pullover', 'Fleece back cotton blend pullover detailing velvet-flocked branding on front and signature rubberized patch on hood crest.', 999000.00, 25, 'S,M,L,XL', 'Oatmeal,Carbon Black,Sand Dune', 880, TRUE),
(3, 2, 'Core Collection Embroidered Tee', 'core-collection-embroidered-tee', 'A minimal essentials luxury tee in sand beige with premium micro embroidery logo on center chest. Clean neck rib and double needle stitch hems.', 349000.00, 80, 'S,M,L,XL', 'Sand Beige,Concrete Black,Pure White', 280, FALSE),
(3, 4, 'Velora Retro Vulc High-Top Sneaker', 'velora-retro-vulc-high-top-sneaker', 'Vulc construction high-tops crafted with calf suede panels, metal eyelets, thick cotton woven cords, and natural solid crepe gum outsole.', 1299000.00, 15, '40,41,42,43,44', 'Raw Taupe,Triple Black', 1100, TRUE);

-- 4. INSERT PRODUCT IMAGES (Multi-image)
-- Since we emulate images, we point them to robust Unsplash URLs or local mock paths
INSERT INTO product_images (product_id, image_path, is_primary) VALUES
(1, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop', TRUE),
(2, 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop', TRUE),
(3, 'https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=600&auto=format&fit=crop', TRUE),
(4, 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop', TRUE),
(5, 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop', TRUE),
(6, 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop', TRUE);

-- 5. INSERT CART ENTRIES (For testing)
INSERT INTO carts (user_id, product_id, quantity, size, color) VALUES
(4, 1, 1, 'L', 'Core Black'),
(4, 5, 2, 'M', 'Sand Beige');

-- 6. INSERT ORDERS
INSERT INTO orders (order_number, buyer_id, total_amount, shipping_fee, discount_amount, grand_total, shipping_address, shipping_courier, payment_method, status) VALUES
('VS-20260528-091', 4, 1547000.00, 35000.00, 50000.00, 1532000.00, 'Jl. Kebayoran Baru No. 15, RT/RW 04/02, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12110', 'JNE YES', 'Bank Transfer', 'unpaid'),
('VS-20260527-023', 5, 1299000.00, 25000.00, 0.00, 1324000.00, 'Komp. Dago Asri No. 120, Bandung, Jawa Barat 40135', 'JNE REG', 'Bank Transfer', 'delivered');

-- 7. INSERT ORDER ITEMS
INSERT INTO order_items (order_id, product_id, quantity, price, size, color) VALUES
-- Items for order 1
(1, 2, 1, 399000.00, 'S', 'Vintage Black'),
(1, 4, 1, 999000.00, 'L', 'Oatmeal'),
-- Items for order 2
(2, 6, 1, 1299000.00, '42', 'Raw Taupe');

-- 8. INSERT PAYMENTS (For order 2, already verified and completed)
INSERT INTO payments (order_id, payment_proof, bank_name, account_number, account_name, amount, verified_at, status) VALUES
(2, 'payments/receipt_vs023.jpg', 'Bank Central Asia (BCA)', '8410294109', 'BUDI SETIAWAN', 1324000.00, '2026-05-27 10:30:00', 'approved');

-- 9. INSERT REVIEWS
INSERT INTO reviews (user_id, product_id, rating, comment) VALUES
(5, 6, 5, 'Sneakers modelnya sangat minimalist premium, bahannya rough suede tebal sekali khas apparel luxury streetwear. Pas di kaki dan finishing sol sangat rapi.');

-- 10. INSERT NOTIFICATIONS
INSERT INTO notifications (user_id, title, message) VALUES
(4, 'Pesanan Berhasil Dibuat', 'Pesanan Anda VS-20260528-091 berhasil dibuat. Silakan unggah bukti pembayaran agar pesanan segera diproses.'),
(5, 'Pesanan Selesai!', 'Pesanan Anda VS-20260527-023 telah berhasil dikirimkan dan diterima. Terima kasih sudah berbelanja di Velora Streetwear!');
