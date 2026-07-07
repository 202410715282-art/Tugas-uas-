/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Shop from './components/Shop';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import About from './components/About';
import Login from './components/Login';
import BuyerDashboard from './components/BuyerDashboard';
import SellerDashboard from './components/SellerDashboard';
import AdminDashboard from './components/AdminDashboard';
import DemoQRCode from './components/DemoQRCode';

import { User, Category, Product, CartItem, Order, Review, Notification, SimulatedEmail } from './types';
import {
  INITIAL_USERS,
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_REVIEWS,
  INITIAL_NOTIFICATIONS
} from './data';
import {
  calculateOngkir,
  createSimulatedEmail,
  generateInvoiceEmailHtml,
  generatePaymentApprovedEmailHtml,
  generateOrderShippedEmailHtml,
  generateOrderDeliveredEmailHtml
} from './utils/automation';
import { generateSalt, hashPassword } from './utils/security';

export default function App() {
  // Navigation Router state
  const [currentView, setCurrentView] = useState<string>('login');
  const [currentSubSection, setCurrentSubSection] = useState<string>('overview'); // For dashboards internally
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

  // Database Models states with localStorage sync
  const [users, setUsers] = useState<User[]>(() => {
    const cached = localStorage.getItem('velora_users');
    const rawUsers: User[] = cached ? JSON.parse(cached) : INITIAL_USERS;
    
    // Auto-repair system: Ensure all initial and cached users have secure salted SHA-256 hashes
    let hasUpdated = false;
    const securedUsers = rawUsers.map(user => {
      if (!user.password_hash) {
        hasUpdated = true;
        const salt = generateSalt();
        return {
          ...user,
          password_salt: salt,
          password_hash: hashPassword("password123", salt)
        };
      }
      return user;
    });
    
    if (hasUpdated) {
      localStorage.setItem('velora_users', JSON.stringify(securedUsers));
    }
    return securedUsers;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const cached = localStorage.getItem('velora_categories');
    return cached ? JSON.parse(cached) : INITIAL_CATEGORIES;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const cached = localStorage.getItem('velora_products');
    return cached ? JSON.parse(cached) : INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const cached = localStorage.getItem('velora_orders');
    return cached ? JSON.parse(cached) : INITIAL_ORDERS;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const cached = localStorage.getItem('velora_reviews');
    return cached ? JSON.parse(cached) : INITIAL_REVIEWS;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const cached = localStorage.getItem('velora_notifications');
    return cached ? JSON.parse(cached) : INITIAL_NOTIFICATIONS;
  });

  const [emails, setEmails] = useState<SimulatedEmail[]>(() => {
    const cached = localStorage.getItem('velora_emails');
    return cached ? JSON.parse(cached) : [];
  });

  const [autoSystemStatus, setAutoSystemStatus] = useState<boolean>(true);
  const [activeToast, setActiveToast] = useState<{ message: string; type: 'info' | 'success' | 'email' } | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    const cached = localStorage.getItem('velora_cart');
    return cached ? JSON.parse(cached) : [];
  });

  const [wishlist, setWishlist] = useState<number[]>(() => {
    const cached = localStorage.getItem('velora_wishlist');
    return cached ? JSON.parse(cached) : [];
  });

  // Current session values
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Auxiliary checkout attributes
  const [checkoutDiscount, setCheckoutDiscount] = useState<number>(0);
  const [checkoutPromoCode, setCheckoutPromoCode] = useState<string>('');

  // Persist storage whenever collections adjust
  useEffect(() => {
    localStorage.setItem('velora_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('velora_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('velora_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('velora_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('velora_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('velora_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('velora_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('velora_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('velora_emails', JSON.stringify(emails));
  }, [emails]);

  const triggerAutomationToast = (message: string, type: 'info' | 'success' | 'email') => {
    setActiveToast({ message, type });
    setTimeout(() => {
      setActiveToast(null);
    }, 4500);
  };

  // BACKGROUND AUTOMATION: Auto Update Order Status & Send Automatic Email
  useEffect(() => {
    if (!autoSystemStatus) return;

    const interval = setInterval(() => {
      setOrders(prevOrders => {
        let hasChanges = false;
        const updated = prevOrders.map(order => {
          // 1. Unpaid order automatic demo update (Skip or automate payment if checked)
          // 2. Paid -> Shipped auto transition after 15-20 seconds
          if (order.status === 'paid') {
            hasChanges = true;
            const airwaybill = `AWB-${Math.floor(100000000 + Math.random() * 900000000)}-ID`;
            
            // Auto notifications
            const newNot: Notification = {
              id: Date.now() + Math.floor(Math.random() * 1000),
              user_id: order.buyer_id,
              title: "Consignment Dispatched automatically!",
              message: `Your package ${order.order_number} has been auto-shipped! Airway Bill: ${airwaybill}. Monitoring dispatched to email.`,
              is_read: false,
              created_at: new Date().toISOString().split('T')[0]
            };
            setNotifications(prev => [newNot, ...prev]);

            // Auto email
            const emailAddress = currentUser && currentUser.id === order.buyer_id ? currentUser.email : "farrel.adrnsyh15@gmail.com";
            const shippedEmail = createSimulatedEmail(
              emailAddress,
              `[VELORA] Parcel Dispatched Tracker - ${order.order_number}`,
              generateOrderShippedEmailHtml(order, airwaybill)
            );
            setEmails(prev => [shippedEmail, ...prev]);

            triggerAutomationToast(`System auto-shipped order ${order.order_number}! AWB raised.`, 'success');
            console.log(`[AUTOPILOT SCHEDULER] Auto-updated status of order ${order.order_number} to SHIPPED. AWB raised.`);

            return {
              ...order,
              status: 'shipped' as const,
              tracking_number: airwaybill
            };
          }

          // 3. Shipped -> Delivered auto transition
          if (order.status === 'shipped') {
            hasChanges = true;

            // Auto notifications
            const newNot: Notification = {
              id: Date.now() + Math.floor(Math.random() * 1000),
              user_id: order.buyer_id,
              title: "Consignment Delivered successfully!",
              message: `Courier coordinates confirm delivery of package ${order.order_number} at address. Autopilot verified!`,
              is_read: false,
              created_at: new Date().toISOString().split('T')[0]
            };
            setNotifications(prev => [newNot, ...prev]);

            // Auto email
            const emailAddress = currentUser && currentUser.id === order.buyer_id ? currentUser.email : "farrel.adrnsyh15@gmail.com";
            const deliveredEmail = createSimulatedEmail(
              emailAddress,
              `[VELORA] Cargo Consignment Delivered - ${order.order_number}`,
              generateOrderDeliveredEmailHtml(order)
            );
            setEmails(prev => [deliveredEmail, ...prev]);

            triggerAutomationToast(`System auto-completed delivery for order ${order.order_number}!`, 'success');
            console.log(`[AUTOPILOT SCHEDULER] Auto-updated status of order ${order.order_number} to DELIVERED.`);

            return {
              ...order,
              status: 'delivered' as const
            };
          }

          return order;
        });

        return hasChanges ? updated : prevOrders;
      });
    }, 15000); // Poll every 15 seconds

    return () => clearInterval(interval);
  }, [autoSystemStatus, currentUser, orders]);

  // CORE BACKEND ACTION INTERACTION SCHEMAS

  // 1. Authenticate Logins
  const handleLogin = (email: string, password: string, role: 'buyer' | 'seller' | 'admin'): boolean => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.role === role);
    if (found) {
      // Verify password hash
      const salt = found.password_salt || '';
      const inputHash = hashPassword(password, salt);
      if (found.password_hash && found.password_hash !== inputHash) {
        return false;
      }

      if (found.status === 'inactive') {
        alert("This account is currently marked SUSPENDED or PENDING review by management.");
        return false;
      }
      setCurrentUser(found);
      if (found.role === 'admin') {
        setCurrentView('admin-dashboard');
      } else if (found.role === 'seller') {
        setCurrentView('seller-dashboard');
      } else {
        setCurrentView('home');
      }
      return true;
    }
    return false;
  };

  // 2. Registers
  const handleRegister = (name: string, email: string, password: string, role: 'buyer' | 'seller') => {
    const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return;

    const salt = generateSalt();
    const newUser: User = {
      id: users.length + 1,
      name,
      email,
      phone: "0812345678",
      address: "Alamat Utama Pembeli",
      role,
      status: role === 'seller' ? 'pending_approval' : 'active', // Sellers require admin verify!
      joined_date: new Date().toISOString().split('T')[0],
      password_salt: salt,
      password_hash: hashPassword(password, salt)
    };

    setUsers(prev => [...prev, newUser]);
  };

  // 3. Cart mechanisms
  const handleAddToCart = (productId: number, quantity: number, size: string, color: string) => {
    const optionComboId = `${productId}-${size}-${color}`;
    
    setCart(prev => {
      const matchIdx = prev.findIndex(item => item.id === optionComboId);
      if (matchIdx !== -1) {
        const cloned = [...prev];
        cloned[matchIdx].quantity += quantity;
        return cloned;
      }
      return [...prev, { id: optionComboId, product_id: productId, quantity, size, color }];
    });
  };

  const handleUpdateCartQuantity = (cartItemId: string, qty: number) => {
    if (qty <= 0) {
      setCart(prev => prev.filter(item => item.id !== cartItemId));
      return;
    }
    
    setCart(prev => {
      return prev.map(item => {
        if (item.id === cartItemId) {
          // Verify with product stock
          const prod = products.find(p => p.id === item.product_id);
          if (prod && qty > prod.stock) {
            alert(`Stock limits hit. Only ${prod.stock} items left in stock.`);
            return { ...item, quantity: prod.stock };
          }
          return { ...item, quantity: qty };
        }
        return item;
      });
    });
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
  };

  // 4. Checkout Transitions
  const handleProceedToCheckout = (discountAmount: number, code: string) => {
    setCheckoutDiscount(discountAmount);
    setCheckoutPromoCode(code);
    setCurrentView('checkout');
  };

  // 5. Submit Checkout Invoice
  const handleSubmitCheckout = (shippingDetails: {
    fullName: string;
    phone: string;
    address: string;
    courier: string;
    destinationCity?: string;
    shippingFee?: number;
  }) => {
    const orderNum = `VS-20260528-${Math.floor(100 + Math.random() * 900)}`;
    const subtotal = cart.reduce((acc, item) => {
      const prod = products.find(p => p.id === item.product_id);
      return acc + (prod ? prod.price * item.quantity : 0);
    }, 0);

    const shippingCost = typeof shippingDetails.shippingFee === 'number' 
      ? shippingDetails.shippingFee 
      : (subtotal >= 500000 ? 0 : shippingDetails.courier.includes('YES') ? 35000 : 25000);
    
    const orderGrandTotal = subtotal + shippingCost - checkoutDiscount;

    const newOrder: Order = {
      id: orders.length + 1,
      order_number: orderNum,
      buyer_id: currentUser ? currentUser.id : 4, // Farrel as fallback
      items: cart.map(it => ({
        product_id: it.product_id,
        quantity: it.quantity,
        price: products.find(p => p.id === it.product_id)?.price || 350000,
        size: it.size,
        color: it.color
      })),
      total_amount: subtotal,
      shipping_fee: shippingCost,
      discount_amount: checkoutDiscount,
      grand_total: orderGrandTotal,
      shipping_address: `${shippingDetails.fullName}, ${shippingDetails.phone}, ${shippingDetails.address} (${shippingDetails.destinationCity || 'Jabodetabek'})`,
      shipping_courier: shippingDetails.courier,
      payment_method: "Bank Transfer",
      status: "unpaid",
      created_at: new Date().toISOString()
    };

    // Auto Stock decrements (System Automation requirement!)
    setProducts(prev => {
      return prev.map(prod => {
        const cartMatch = cart.find(ci => ci.product_id === prod.id);
        if (cartMatch) {
          return {
            ...prod,
            stock: Math.max(0, prod.stock - cartMatch.quantity)
          };
        }
        return prod;
      });
    });

    // Add orders database
    setOrders(prev => [newOrder, ...prev]);

    // Send Notification
    const newNotif: Notification = {
      id: notifications.length + 1,
      user_id: currentUser ? currentUser.id : 4,
      title: "Invoice Generated successfully",
      message: `Your streetwear invoice ${orderNum} has been generated. Total amount IDR ${orderGrandTotal.toLocaleString('id-ID')}. Please manual transfer bank wire.`,
      is_read: false,
      created_at: new Date().toISOString().split('T')[0]
    };
    setNotifications(prev => [newNotif, ...prev]);

    // SYSTEM AUTOMATION: Auto Send Email Notification to farrel.adrnsyh15@gmail.com
    const targetEmail = currentUser ? currentUser.email : "farrel.adrnsyh15@gmail.com";
    const invoiceEmailHtml = generateInvoiceEmailHtml(newOrder, products);
    const invoiceEmailSim = createSimulatedEmail(targetEmail, `[VELORA] Invoice Bills Dispatch - ${orderNum}`, invoiceEmailHtml);
    setEmails(prev => [invoiceEmailSim, ...prev]);

    console.log(`[SMTP Mailer Engine] Auto-sent e-mail invoice to ${targetEmail} cleanly!`);
    triggerAutomationToast(`📧 Invoice generated & dynamic email auto-sent to ${targetEmail}!`, 'email');

    // Clear state
    setCart([]);
    setCheckoutDiscount(0);
    setCheckoutPromoCode('');

    // Reroute into orders listing dashboard
    setCurrentSubSection('orders');
    setCurrentView('buyer-dashboard');
  };

  // Wishlisting toggler
  const handleToggleWishlist = (productId: number) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      }
      return [...prev, productId];
    });
  };

  // Buyer uploads payment receipt
  const handleUploadReceipt = (orderId: number, bankDetails: {
    bankName: string;
    accountNumber: string;
    accountName: string;
    proofUrl: string;
  }) => {
    setOrders(prev => {
      return prev.map(order => {
        if (order.id === orderId) {
          return {
            ...order,
            // Automatically make the order PAID for seamless demonstration of UAS automations, 
            status: 'paid', // Emulates successful backend instant review OR seller queue and switches state
            payment: {
              bank_name: bankDetails.bankName,
              account_number: bankDetails.accountNumber,
              account_name: bankDetails.accountName,
              amount: order.grand_total,
              date: new Date().toISOString(),
              verified_date: new Date().toISOString(),
              proof_url: bankDetails.proofUrl,
              status: 'approved'
            }
          };
        }
        return order;
      });
    });

    // Notify user
    const targetOrder = orders.find(o => o.id === orderId);
    const orderNo = targetOrder?.order_number || "VS-000";
    setNotifications(prev => [{
      id: prev.length + 1,
      user_id: currentUser?.id || 4,
      title: "Payment Receipt Transmitted!",
      message: `Your verification slip for invoice ${orderNo} has been logged. Order marked paid and queued for courier deployment.`,
      is_read: false,
      created_at: new Date().toISOString().split('T')[0]
    }, ...prev]);

    // SYSTEM AUTOMATION: Auto Send Email Notification to farrel.adrnsyh15@gmail.com
    if (targetOrder) {
      const emailRecipient = currentUser ? currentUser.email : "farrel.adrnsyh15@gmail.com";
      const paidOrderClned = { ...targetOrder, status: 'paid' as const };
      const receiptEmailHtml = generatePaymentApprovedEmailHtml(paidOrderClned);
      const receiptEmailSim = createSimulatedEmail(emailRecipient, `[VELORA] Payment Approved & Verified - ${orderNo}`, receiptEmailHtml);
      setEmails(prev => [receiptEmailSim, ...prev]);

      console.log(`[SMTP Mailer Engine] Auto-sent payment approval email to ${emailRecipient} cleanly!`);
      triggerAutomationToast(`📧 Payment approved & confirmation email auto-sent to ${emailRecipient}!`, 'email');
    }
  };

  // Unpaid order auto-cancellation (System automation requirement!)
  const handleCancelUnpaidOrder = (orderId: number) => {
    const order = orders.find(o => o.id === orderId);
    if (!order || order.status !== 'unpaid') return;

    // Reject / cancel order status
    setOrders(prev => {
      return prev.map(o => {
        if (o.id === orderId) {
          return { ...o, status: 'cancelled' };
        }
        return o;
      });
    });

    // Revert stock quantities automatically
    setProducts(prev => {
      return prev.map(prod => {
        const orderItem = order.items.find(it => it.product_id === prod.id);
        if (orderItem) {
          return {
            ...prod,
            stock: prod.stock + orderItem.quantity
          };
        }
        return prod;
      });
    });

    // Send cancellation Alert
    setNotifications(prev => [{
      id: prev.length + 1,
      user_id: order.buyer_id,
      title: "Invoice Auto Cancelled",
      message: `Your outstanding invoice ${order.order_number} has been cancelled. Reserved merchandise stocks returned to inventory listings.`,
      is_read: false,
      created_at: new Date().toISOString().split('T')[0]
    }, ...prev]);
  };

  // Modify profiles
  const handleUpdateProfile = (profile: { phone: string; address: string }) => {
    if (!currentUser) return;
    setUsers(prev => {
      return prev.map(u => {
        if (u.id === currentUser.id) {
          return { ...u, phone: profile.phone, address: profile.address };
        }
        return u;
      });
    });
    setCurrentUser(prev => prev ? { ...prev, phone: profile.phone, address: profile.address } : null);
  };

  // Clear notify trigger
  const handleReadNotification = (id: number) => {
    setNotifications(prev => {
      return prev.map(n => {
        if (n.id === id) return { ...n, is_read: true };
        return n;
      });
    });
  };

  // Buyer adds review stars
  const handleAddReview = (productId: number, rating: number, comment: string) => {
    const newRev: Review = {
      id: reviews.length + 1,
      user_id: currentUser ? currentUser.id : 4,
      product_id: productId,
      rating,
      comment,
      created_at: new Date().toISOString().split('T')[0]
    };
    setReviews(prev => [newRev, ...prev]);
  };

  // Seller creates apparel item
  const handleCreateProduct = (prod: Omit<Product, 'id'>) => {
    const newProdItem: Product = {
      ...prod,
      id: products.length + 1
    };
    setProducts(prev => [newProdItem, ...prev]);
  };

  // Seller stock adjusts
  const handleUpdateStock = (productId: number, newStock: number) => {
    setProducts(prev => {
      return prev.map(p => p.id === productId ? { ...p, stock: newStock } : p);
    });
  };

  // Seller deletes product
  const handleDeleteProduct = (productId: number) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  // Seller payment verifiers
  const handleVerifyPayment = (orderId: number, approve: boolean) => {
    setOrders(prev => {
      return prev.map(o => {
        if (o.id === orderId) {
          return {
            ...o,
            status: approve ? 'paid' : 'unpaid',
            payment: o.payment ? { ...o.payment, status: approve ? 'approved' : 'rejected' } : undefined
          };
        }
        return o;
      });
    });
  };

  // Seller ships out packages
  const handleShipOrder = (orderId: number, trackingNumber: string) => {
    setOrders(prev => {
      return prev.map(o => {
        if (o.id === orderId) {
          return {
            ...o,
            status: 'shipped',
            tracking_number: trackingNumber
          };
        }
        return o;
      });
    });

    const targetOrder = orders.find(o => o.id === orderId);
    if (targetOrder) {
      // Auto Notify the buyer that item resides in expedition
      setNotifications(prev => [{
        id: prev.length + 1,
        user_id: targetOrder.buyer_id,
        title: "Apparel Package Shipped!",
        message: `Your packet VS-${targetOrder.order_number} has been dispatched. Track airwaybill number: ${trackingNumber}.`,
        is_read: false,
        created_at: new Date().toISOString().split('T')[0]
      }, ...prev]);
    }
  };

  // Admin CRUD categories
  const handleCreateCategory = (cat: Omit<Category, 'id'>) => {
    const newCategoryGroup: Category = {
      ...cat,
      id: categories.length + 1
    };
    setCategories(prev => [...prev, newCategoryGroup]);
  };

  const handleDeleteCategory = (catId: number) => {
    setCategories(prev => prev.filter(c => c.id !== catId));
  };

  // Admin toggles active suspension
  const handleToggleUserStatus = (userId: number) => {
    setUsers(prev => {
      return prev.map(u => {
        if (u.id === userId) {
          const stats = u.status === 'active' ? 'inactive' : 'active';
          return { ...u, status: stats as any };
        }
        return u;
      });
    });
  };

  // Admin approves pending storefront seller
  const handleApproveSeller = (userId: number, approve: boolean) => {
    setUsers(prev => {
      return prev.map(u => {
        if (u.id === userId) {
          return { ...u, status: approve ? 'active' : 'inactive' };
        }
        return u;
      });
    });
  };

  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen selection:bg-[#c19a6b] selection:text-black">
      {/* Floating Demo Navigation Header */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        usersList={users}
        cartSize={cart.reduce((sum, item) => sum + item.quantity, 0)}
        unreadCount={currentUser ? notifications.filter(n => n.user_id === currentUser.id && !n.is_read).length : 0}
        setSelectedProductId={setSelectedProductId}
      />

      <main className="pb-16 transition-opacity duration-300">
        {!currentUser ? (
          <Login
            onLogin={handleLogin}
            onRegister={handleRegister}
            setCurrentView={setCurrentView}
          />
        ) : (
          <>
            {currentView === 'home' && (
              <Home
                setCurrentView={setCurrentView}
                categories={categories}
                products={products}
                setSelectedProductId={setSelectedProductId}
              />
            )}

            {currentView === 'shop' && (
              <Shop
                setCurrentView={setCurrentView}
                categories={categories}
                products={products}
                setSelectedProductId={setSelectedProductId}
              />
            )}

            {currentView === 'product-detail' && selectedProductId !== null && (
              <ProductDetail
                productId={selectedProductId}
                products={products}
                categories={categories}
                reviews={reviews}
                users={users}
                onBackToShop={() => setCurrentView('shop')}
                onAddToCart={handleAddToCart}
                onAddReview={handleAddReview}
                currentUser={currentUser}
              />
            )}

            {currentView === 'cart' && (
              <Cart
                cart={cart}
                products={products}
                onUpdateQuantity={handleUpdateCartQuantity}
                onRemoveItem={handleRemoveCartItem}
                onProceedToCheckout={handleProceedToCheckout}
                setCurrentView={setCurrentView}
              />
            )}

            {currentView === 'checkout' && (
              <Checkout
                cart={cart}
                products={products}
                currentUser={currentUser}
                discountAmount={checkoutDiscount}
                promoCode={checkoutPromoCode}
                onSubmitCheckout={handleSubmitCheckout}
                setCurrentView={setCurrentView}
              />
            )}

            {currentView === 'about' && (
              <About setCurrentView={setCurrentView} />
            )}

            {currentView === 'login' && (
              <div className="text-center py-32 font-sans bg-[#0A0A0A] text-white">
                <p className="text-[#c19a6b] text-[10px] font-black tracking-[0.3em] uppercase mb-1">SECURE ACCESS GRANTED</p>
                <h3 className="text-xl font-black uppercase tracking-widest text-white mb-4">You are authorized as {currentUser.name}</h3>
                <p className="text-zinc-500 text-xs max-w-md mx-auto mb-8 font-light">
                  Anda telah masuk menggunakan peran resmi. Untuk menguji coba peran lain, silakan klik tombol keluar di bawah ini lalu pilih peran baru di panel masuk.
                </p>
                <button 
                  onClick={() => { setCurrentUser(null); setCurrentView('login'); }}
                  className="px-8 py-3.5 bg-white text-black text-xs font-black tracking-widest uppercase hover:bg-zinc-200 transition-all rounded-sm cursor-pointer shadow-lg"
                >
                  LOG OUT / SWITCH ACCOUNT
                </button>
              </div>
            )}

            {/* Dashboard Sub-routing views */}
            {currentView.startsWith('buyer-') && (
              <BuyerDashboard
                currentUser={currentUser}
                orders={orders}
                products={products}
                wishlist={wishlist}
                notifications={notifications}
                emails={emails}
                onReadEmail={(id) => setEmails(prev => prev.map(m => m.id === id ? { ...m, isRead: true } : m))}
                autoSystemStatus={autoSystemStatus}
                setAutoSystemStatus={setAutoSystemStatus}
                onToggleWishlist={handleToggleWishlist}
                onUploadReceipt={handleUploadReceipt}
                onCancelUnpaidOrder={handleCancelUnpaidOrder}
                onUpdateProfile={handleUpdateProfile}
                onReadNotification={handleReadNotification}
                onAddReview={handleAddReview}
                currentSubSection={currentView.split('-')[1]}
                setCurrentSubSection={(sec) => setCurrentView(`buyer-${sec}`)}
                setSelectedProductId={setSelectedProductId}
                setCurrentView={setCurrentView}
              />
            )}

            {currentView === 'seller-dashboard' && (
              <SellerDashboard
                currentUser={currentUser}
                products={products}
                orders={orders}
                categories={categories}
                onCreateProduct={handleCreateProduct}
                onUpdateStock={handleUpdateStock}
                onDeleteProduct={handleDeleteProduct}
                onVerifyPayment={handleVerifyPayment}
                onShipOrder={handleShipOrder}
                setCurrentView={setCurrentView}
              />
            )}

            {currentView === 'admin-dashboard' && (
              <AdminDashboard
                currentUser={currentUser}
                users={users}
                products={products}
                orders={orders}
                categories={categories}
                reviews={reviews}
                notifications={notifications}
                wishlist={wishlist}
                onToggleUserStatus={handleToggleUserStatus}
                onApproveSeller={handleApproveSeller}
                onCreateCategory={handleCreateCategory}
                onDeleteCategory={handleDeleteCategory}
                setCurrentView={setCurrentView}
              />
            )}
          </>
        )}
      </main>

      {/* Velora Automation Live Action Toast */}
      {activeToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#121212] border border-[#c19a6b]/50 p-4 rounded shadow-2xl animate-fade-in text-xs max-w-sm flex items-center gap-3">
          <div className="text-[#c19a6b] font-bold block bg-[#c19a6b]/10 p-2 rounded font-mono text-[9px]">
            {activeToast.type === 'email' ? '✉ MAIL' : '⚙ CRON'}
          </div>
          <div className="text-left">
            <p className="font-extrabold text-[#eeeeee] tracking-widest uppercase text-[9px] mb-0.5 font-mono">VELORA AUTOMATION HUB</p>
            <p className="text-zinc-400 font-semibold text-[10px] leading-relaxed">{activeToast.message}</p>
          </div>
        </div>
      )}
      {/* Dynamic QR Code Demo Component */}
      <DemoQRCode />
    </div>
  );
}
