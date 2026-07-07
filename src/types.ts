/**
 * VELORA STREETWEAR - TypeScript Type Definitions
 */

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  role: 'admin' | 'seller' | 'buyer';
  status: 'active' | 'inactive' | 'pending_approval';
  remember_token?: string;
  joined_date: string;
  password_hash?: string;
  password_salt?: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export interface Product {
  id: number;
  seller_id: number;
  category_id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  sizes: string[];
  colors: string[];
  weight_grams: number;
  is_featured: boolean;
  image: string;
  images: string[];
}

export interface CartItem {
  id: string; // Unique cart item ID (combining product_id + size + color)
  product_id: number;
  quantity: number;
  size: string;
  color: string;
}

export interface PaymentInfo {
  bank_name: string;
  account_number: string;
  account_name: string;
  amount: number;
  date: string;
  verified_date?: string;
  proof_url?: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface Order {
  id: number;
  order_number: string;
  buyer_id: number;
  items: {
    product_id: number;
    quantity: number;
    price: number;
    size: string;
    color: string;
  }[];
  total_amount: number;
  shipping_fee: number;
  discount_amount: number;
  grand_total: number;
  shipping_address: string;
  shipping_courier: string;
  payment_method: string;
  status: 'unpaid' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  tracking_number?: string;
  payment?: PaymentInfo;
  created_at: string;
}

export interface Review {
  id: number;
  user_id: number;
  product_id: number;
  rating: number; // 1 to 5
  comment: string;
  created_at: string;
}

export interface Notification {
  id: number;
  user_id: number;
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface SimulatedEmail {
  id: string;
  from: string;
  to: string;
  subject: string;
  bodyHtml: string;
  sentAt: string;
  isRead: boolean;
  status: 'sent' | 'queued' | 'delivered';
}
