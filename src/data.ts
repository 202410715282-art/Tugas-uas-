import { User, Category, Product, Order, Review, Notification } from './types';

export const INITIAL_USERS: User[] = [
  {
    id: 1,
    name: "Velora Administrator",
    email: "admin@velora.com",
    phone: "081234567890",
    address: "Velora HQ Block C, SCBD Jakarta Selatan, DKI Jakarta 12190",
    role: "admin",
    status: "active",
    joined_date: "2026-01-15"
  },
  {
    id: 2,
    name: "Fear Of God Official",
    email: "fog@velora.com",
    phone: "082198765432",
    address: "Creative Hub Street 14, Bandung, Jawa Barat",
    role: "seller",
    status: "active",
    joined_date: "2026-02-10"
  },
  {
    id: 3,
    name: "Essentials Indonesia",
    email: "essentials@velora.com",
    phone: "083145671239",
    address: "Kawasan Mega Kuningan Lot 5, Jakarta",
    role: "seller",
    status: "active",
    joined_date: "2026-03-01"
  },
  {
    id: 4,
    name: "Farrel Adriansyah",
    email: "farrel.adrnsyh15@gmail.com",
    phone: "087812348560",
    address: "Jl. Kebayoran Baru No. 15, RT 04 / RW 02, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12110",
    role: "buyer",
    status: "active",
    joined_date: "2026-04-20"
  },
  {
    id: 5,
    name: "Ahmad Subarjo (Pending Seller)",
    email: "subarjo@velora.com",
    phone: "082155459312",
    address: "Jl. Jenderal Sudirman No. 89, Semarang, Jawa Tengah",
    role: "seller",
    status: "inactive", // For verification workflow testing
    joined_date: "2026-05-24"
  }
];

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 1,
    name: "Oversized Hoodies",
    slug: "oversized-hoodies",
    description: "Premium heavyweight cotton fleece hoodies with boxy cropped silhouette.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Luxury T-Shirts",
    slug: "luxury-t-shirts",
    description: "Heavyweight 280GSM ring-spun organic cotton tee shirts.",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Utility Cargo Pants",
    slug: "utility-cargo-pants",
    description: "Military-grade tactical cargo pants with modern relaxed streetwear fitting.",
    image: "https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "High-Top Footwear",
    slug: "high-top-footwear",
    description: "Minimalist handcrafted high-top sneakers in raw suede.",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Signature Accessories",
    slug: "signature-accessories",
    description: "Industrial belts, heavyweight sterling silver jewelry, tactical beanies.",
    image: "https://images.unsplash.com/photo-1627225924765-552d49cf47ad?q=80&w=600&auto=format&fit=crop"
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    seller_id: 2,
    category_id: 1,
    name: "Fear Of God Vintage Heavyweight Hoodie",
    slug: "fog-vintage-heavyweight-hoodie",
    description: "Engineered with a doubleylayered crossover hood structure, drop-shoulder arm seams, and central signature screenprint. Handcrafted in Los Angeles from 100% pre-shrunk organic French Terry cotton (460GSM) for an structured boxy wear.",
    price: 899000,
    stock: 48,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Core Black", "Heather Grey", "Off-White"],
    weight_grams: 950,
    is_featured: true,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop"
    ]
  },
  {
    id: 2,
    seller_id: 2,
    category_id: 2,
    name: "Luxury Distressed Acid Oversized Tee",
    slug: "luxury-distressed-acid-oversized-tee",
    description: "Features a modern dropped hem pattern, extreme shoulder slack, and detailed distressed raw finishes. Pre-washed with high-density stones to offer an authentic high-contrast dark vintage anthracite patina.",
    price: 399000,
    stock: 120,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Vintage Black", "Dusty Olive", "Warm Taupe"],
    weight_grams: 310,
    is_featured: true,
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop"
    ]
  },
  {
    id: 3,
    seller_id: 2,
    category_id: 3,
    name: "Tactical Modular Cargo Pants",
    slug: "tactical-modular-cargo-pants",
    description: "Crafted for extreme utility. Built with double-layered knee reinforced plates, detachable side webbing straps, metal hook-and-loop clips, and ankle adjustable drawcords to seamlessly shift between straight and jogger tapered styles.",
    price: 749000,
    stock: 35,
    sizes: ["30", "32", "34"],
    colors: ["Matte Black", "Olive Drab"],
    weight_grams: 650,
    is_featured: false,
    image: "https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=600&auto=format&fit=crop"
    ]
  },
  {
    id: 4,
    seller_id: 3,
    category_id: 1,
    name: "Essentials Logo Fleece Pullover",
    slug: "essentials-logo-fleece-pullover",
    description: "Essentials heavy fleece hoodie featuring authentic flocking lettering styling across chest, rubber crest patch detailing, and relaxed waist. Provides unparalleled insulating warmth without sacrificing a sharp architectural line.",
    price: 999000,
    stock: 25,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Oatmeal", "Carbon Black", "Sand Dune"],
    weight_grams: 880,
    is_featured: true,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop"
    ]
  },
  {
    id: 5,
    seller_id: 3,
    category_id: 2,
    name: "Core Sand Beige Boxy Tee",
    slug: "core-sand-beige-boxy-tee",
    description: "An everyday luxury essential. Features sand beige organic combed knit composition and subtle micro branding embroidery at direct chest center. Holds shape exceptionally throughout washes.",
    price: 349000,
    stock: 80,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Sand Beige", "Concrete", "Chalk White"],
    weight_grams: 280,
    is_featured: false,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop"
    ]
  },
  {
    id: 6,
    seller_id: 3,
    category_id: 4,
    name: "Velora Crepe Handcrafted Sneakers",
    slug: "velora-crepe-handcrafted-sneakers",
    description: "Premium bespoke streetwear footwear. Features thick calfskin rough suede overlays, structured dual lace-up grommets, cowhide insoles, and signature platform natural forest crepe gum outsoles for a timeless cloud-cushioning walk.",
    price: 1299000,
    stock: 12,
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["Raw Taupe", "Triple Black"],
    weight_grams: 1100,
    is_featured: true,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=600&auto=format&fit=crop"
    ]
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 1,
    order_number: "VS-20260528-091",
    buyer_id: 4,
    items: [
      { product_id: 2, quantity: 1, price: 399000, size: "M", color: "Vintage Black" },
      { product_id: 4, quantity: 1, price: 999000, size: "L", color: "Oatmeal" }
    ],
    total_amount: 1398000,
    shipping_fee: 35000,
    discount_amount: 50000,
    grand_total: 1383000,
    shipping_address: "Farrel Adriansyah, 087812348560, Jl. Kebayoran Baru No. 15, RT 04 / RW 02, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12110",
    shipping_courier: "JNE YES (Next Day)",
    payment_method: "Bank Transfer",
    status: "unpaid",
    created_at: "2026-05-28T02:10:00Z"
  },
  {
    id: 2,
    order_number: "VS-20260527-023",
    buyer_id: 4,
    items: [
      { product_id: 6, quantity: 1, price: 1299000, size: "42", color: "Raw Taupe" }
    ],
    total_amount: 1299000,
    shipping_fee: 25000,
    discount_amount: 0,
    grand_total: 1324000,
    shipping_address: "Farrel Adriansyah, 087812348560, Jl. Kebayoran Baru No. 15, RT 04 / RW 02, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12110",
    shipping_courier: "JNE REG (Regular)",
    payment_method: "Bank Transfer",
    status: "delivered",
    created_at: "2026-05-27T08:30:00Z",
    payment: {
      bank_name: "BCA",
      account_number: "8410294109",
      account_name: "FARREL ADRIANSYAH",
      amount: 1324000,
      date: "2026-05-27T08:45:00Z",
      verified_date: "2026-05-27T10:00:00Z",
      proof_url: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=600&auto=format&fit=crop", // Dummy bill image
      status: "approved"
    }
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 1,
    user_id: 4,
    product_id: 6,
    rating: 5,
    comment: "Sneakers modelnya sangat minimalist premium, bahannya rough suede tebal sekali khas apparel luxury streetwear. Pas di kaki dan finishing sol sangat rapi.",
    created_at: "2026-05-27"
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    user_id: 4,
    title: "Pesanan Berhasil Dibuat",
    message: "Pesanan Anda VS-20260528-091 berhasil dibuat. Silakan unggah bukti pembayaran agar pesanan segera diproses.",
    is_read: false,
    created_at: "2026-05-28"
  },
  {
    id: 2,
    user_id: 4,
    title: "Pesanan Selesai!",
    message: "Pesanan Anda VS-20260527-023 telah berhasil dikirimkan dan diterima. Terima kasih sudah berbelanja di Velora Streetwear!",
    is_read: true,
    created_at: "2026-05-27"
  }
];
