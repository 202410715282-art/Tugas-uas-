# VELORA STREETWEAR - Premium Fashion E-Commerce (UAS Project)

Velora Streetwear is a premium fashion e-commerce application developed as a full-stack semester-end project (UAS). It represents a high-end streetwear portal following the aesthetic guidelines of Fear Of God, Essentials, H&M, and Zara, built with a secure multi-role system (Admin, Seller, Buyer).

## Architecture Stack
- **Frontend**: HTML5, Responsive Tailwind CSS, Glassmorphism, AJAX interactions for Cart, Checkout, Search Autocomplete.
- **Backend**: clean PHP Native / MVC logic flow.
- **Database**: MySQL with relational indices, constraints, cascades and seed scripts.
- **Security**: SHA-256 CSRF verification, input/output sanitization filters, and BCrypt-12 secure password crypts.

## Folder Directory Structure
```
UAS_FASHION_ECOMMERCE/
├── src/
│   ├── config/              # MySQL PDO database connection
│   ├── controllers/         # Handles routing actions (Auth, Product, Cart, etc.)
│   ├── models/              # Handles PDO query calls (User, Product, Order, etc.)
│   ├── middleware/          # Multi-role route guards (Buyer, Seller, Admin)
│   ├── views/               # Multi-role view pages (Public, Buyer, Seller, Admin)
│   ├── assets/              # Premium custom CSS styling, JS and images
│   ├── uploads/             # Payment proofs, custom avatars, product images
│   └── helpers/             # Security, sessions, file uploads, sanitizers
├── database/                # MySQL Schema (database.sql) & Seeds (seed.sql)
├── docs/                    # Structural documentation, ERDs, and manuals
├── presentation/            # PowerPoint slides template (PRESENTASI_UAS.pptx)
├── TESTING_REPORT.pdf       # Black-box / white-box execution report
└── index.php                # Main router application entry point
```

## Features Roadmap
1. **Premium Authentication**: Double encrypt BCrypt password hashing, session management, and CSRF lockouts.
2. **Buyer Flow**: Interactive catalog browsing, sizing select, responsive cart recalculations, instant shipping rates, invoice auto-generation, manual receipt uploads, and item review sections.
3. **Seller Flow**: Multiple product images, stocks controls, revenue metrics, and custom visual performance analysis.
4. **Admin Flow**: Verification queues for seller submissions, order fulfillment oversight, categories manager, and downloadable system-wide CSV statistics.

## Database Setup & Deployment
1. Import `database/database.sql` into your local MySQL server (PhpMyAdmin/XAMPP).
2. Execute `database/seed.sql` to import pre-configured roles.
3. Update db details in `src/config/database.php`.
4. Run standard PHP local dev servers (e.g. `php -S localhost:8000`).
