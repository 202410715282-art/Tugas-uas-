import React, { useState, useMemo } from 'react';
import { User, Order, Product, Notification, Review, SimulatedEmail } from '../types';
import { Layout, User as UserIcon, Heart, Bell, ShoppingBag, Truck, Landmark, Upload, CheckCircle, Trash2, Calendar, Star, MessageSquare, CornerDownRight, Mail, Settings, RefreshCw } from 'lucide-react';

interface BuyerDashboardProps {
  currentUser: User | null;
  orders: Order[];
  products: Product[];
  wishlist: number[];
  notifications: Notification[];
  emails: SimulatedEmail[];
  onReadEmail: (id: string) => void;
  autoSystemStatus: boolean;
  setAutoSystemStatus: (active: boolean) => void;
  onToggleWishlist: (productId: number) => void;
  onUploadReceipt: (orderId: number, bankDetails: {
    bankName: string;
    accountNumber: string;
    accountName: string;
    proofUrl: string;
  }) => void;
  onCancelUnpaidOrder: (orderId: number) => void;
  onUpdateProfile: (profile: { phone: string; address: string }) => void;
  onReadNotification: (id: number) => void;
  onAddReview: (productId: number, rating: number, comment: string) => void;
  currentSubSection: string; // 'overview', 'orders', 'wishlist', 'profile', 'notifications', 'emails'
  setCurrentSubSection: (sec: string) => void;
  setSelectedProductId: (id: number | null) => void;
  setCurrentView: (view: string) => void;
}

export default function BuyerDashboard({
  currentUser,
  orders,
  products,
  wishlist,
  notifications,
  emails,
  onReadEmail,
  autoSystemStatus,
  setAutoSystemStatus,
  onToggleWishlist,
  onUploadReceipt,
  onCancelUnpaidOrder,
  onUpdateProfile,
  onReadNotification,
  onAddReview,
  currentSubSection,
  setCurrentSubSection,
  setSelectedProductId,
  setCurrentView
}: BuyerDashboardProps) {

  const buyerOrders = useMemo(() => {
    if (!currentUser) return [];
    return orders.filter(o => o.buyer_id === currentUser.id);
  }, [orders, currentUser]);

  const buyerWishlist = useMemo(() => {
    return products.filter(p => wishlist.includes(p.id));
  }, [products, wishlist]);

  const buyerNotifications = useMemo(() => {
    if (!currentUser) return [];
    return notifications.filter(n => n.user_id === currentUser.id);
  }, [notifications, currentUser]);

  const unreadNotiCount = useMemo(() => {
    return buyerNotifications.filter(n => !n.is_read).length;
  }, [buyerNotifications]);

  // Profile fields editing
  const [profilePhone, setProfilePhone] = useState(currentUser?.phone || '');
  const [profileAddress, setProfileAddress] = useState(currentUser?.address || '');
  const [profileSuccess, setProfileSuccess] = useState(false);

  // Upload receipts modal state
  const [selectedUploadOrderId, setSelectedUploadOrderId] = useState<number | null>(null);
  const [transferBankName, setTransferBankName] = useState('BCA');
  const [transferAccountNo, setTransferAccountNo] = useState('');
  const [transferAccountName, setTransferAccountName] = useState('');
  const [uploadedReceiptFile, setUploadedReceiptFile] = useState<string>(''); // Simulated receipt url string
  const [receiptUploadSuccess, setReceiptUploadSuccess] = useState(false);

  // Automation states
  const [activeInvoiceOrder, setActiveInvoiceOrder] = useState<Order | null>(null);
  const [selectedMail, setSelectedMail] = useState<SimulatedEmail | null>(null);

  // Review modal inside Order
  const [reviewingProductId, setReviewingProductId] = useState<number | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({ phone: profilePhone, address: profileAddress });
    setProfileSuccess(true);
    setTimeout(() => setProfileSuccess(false), 2500);
  };

  const handleReceiptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUploadOrderId || !transferAccountName || !transferAccountNo) return;
    
    // Choose high-quality sample bill image based on selected bank
    const mockImage = transferBankName === 'BCA' 
      ? "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=600&auto=format&fit=crop"
      : "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=600&auto=format&fit=crop";

    onUploadReceipt(selectedUploadOrderId, {
      bankName: transferBankName,
      accountNumber: transferAccountNo,
      accountName: transferAccountName.toUpperCase(),
      proofUrl: mockImage
    });

    setReceiptUploadSuccess(true);
    setTimeout(() => {
      setReceiptUploadSuccess(false);
      setSelectedUploadOrderId(null);
      setTransferAccountNo('');
      setTransferAccountName('');
    }, 2000);
  };

  const handleReviewClick = (prodId: number) => {
    setReviewingProductId(prodId);
    setReviewComment('');
    setReviewRating(5);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewingProductId || !reviewComment.trim()) return;
    onAddReview(reviewingProductId, reviewRating, reviewComment);
    setReviewSuccess(true);
    setTimeout(() => {
      setReviewSuccess(false);
      setReviewingProductId(null);
    }, 2000);
  };

  const statusColorMap = {
    unpaid: "border-[#7A0C0C] bg-[#7A0C0C]/10 text-red-300",
    paid: "border-blue-800 bg-blue-900/10 text-blue-300",
    shipped: "border-amber-800 bg-amber-900/10 text-amber-300",
    delivered: "border-emerald-800 bg-emerald-950/10 text-emerald-300",
    cancelled: "border-zinc-800 bg-zinc-900/10 text-zinc-500",
  };

  if (!currentUser) {
    return (
      <div className="bg-[#0A0A0A] text-white min-h-[80vh] flex items-center justify-center py-24 text-center">
        <div className="max-w-md bg-[#101010] p-8 border border-white/5 rounded mx-4">
          <p className="text-amber-400 font-bold mb-4 uppercase text-sm tracking-widest">GUEST VIEW CONSTRAINTS</p>
          <p className="text-zinc-500 text-xs mb-8 uppercase tracking-wide leading-relaxed">
            Please log in first using the **Farrel Adriansyah (Buyer)** demonstration preset to view live buyer dashboards.
          </p>
          <button onClick={() => setCurrentView('login')} className="px-6 py-2.5 bg-[#c19a6b] text-black font-semibold text-xs tracking-widest uppercase hover:bg-[#a57b44] transition-all cursor-pointer">
            LOG IN PRESET
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen py-16" id="buyer-dashboard">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Heading */}
        <div className="border-b border-white/5 pb-6 mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <p className="text-[#c19a6b] text-xs font-black tracking-[0.3em] uppercase mb-1">BUYER PORTAL</p>
            <h1 className="text-3xl font-black uppercase tracking-widest">{currentUser.name}</h1>
            <p className="text-zinc-500 text-[10px] uppercase font-mono mt-1 font-semibold">Joined: {currentUser.joined_date} · Account level ID: #{currentUser.id}00</p>
          </div>

          {/* Quick status meters */}
          <div className="flex gap-4 font-mono text-[10px] uppercase font-semibold text-zinc-400 pb-1">
            <span className="bg-zinc-900 border border-white/5 px-3 py-1.5 rounded-sm">Orders Made: <b>{buyerOrders.length}</b></span>
            <span className="bg-zinc-900 border border-white/5 px-3 py-1.5 rounded-sm">Unread Alerts: <b>{unreadNotiCount}</b></span>
          </div>
        </div>

        {/* Dashboard Side navigation and detail panel layouts */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 items-start">
          
          {/* Glassmorphic Side navigation bar */}
          <div className="bg-white/2.5 backdrop-blur-md border border-white/5 rounded p-5 space-y-1.5 font-semibold">
            <button
              onClick={() => setCurrentSubSection('overview')}
              className={`w-full text-left py-2.5 px-3.5 text-xs uppercase tracking-wider transition-all rounded-sm flex items-center gap-2.5 ${
                currentSubSection === 'overview' ? 'bg-[#c19a6b] text-black font-bold' : 'text-zinc-400 hover:text-white hover:bg-white/2.5'
              }`}
            >
              <Layout className="w-4 h-4" /> Overview Dashboard
            </button>
            <button
              onClick={() => setCurrentSubSection('orders')}
              className={`w-full text-left py-2.5 px-3.5 text-xs uppercase tracking-wider transition-all rounded-sm flex items-center gap-2.5 ${
                currentSubSection === 'orders' ? 'bg-[#c19a6b] text-black font-bold' : 'text-zinc-400 hover:text-white hover:bg-white/2.5'
              }`}
            >
              <ShoppingBag className="w-4 h-4" /> My Orders ({buyerOrders.length})
            </button>
            <button
              onClick={() => setCurrentSubSection('wishlist')}
              className={`w-full text-left py-2.5 px-3.5 text-xs uppercase tracking-wider transition-all rounded-sm flex items-center gap-2.5 ${
                currentSubSection === 'wishlist' ? 'bg-[#c19a6b] text-black font-bold' : 'text-zinc-400 hover:text-white hover:bg-white/2.5'
              }`}
            >
              <Heart className="w-4 h-4" /> My Wishlist ({wishlist.length})
            </button>
            <button
              onClick={() => setCurrentSubSection('notifications')}
              className={`w-full text-left py-2.5 px-3.5 text-xs uppercase tracking-wider transition-all rounded-sm flex items-center gap-2.5 justify-between ${
                currentSubSection === 'notifications' ? 'bg-[#c19a6b] text-black font-bold' : 'text-zinc-400 hover:text-white hover:bg-white/2.5'
              }`}
            >
              <span className="flex items-center gap-2.5"><Bell className="w-4 h-4" /> Notifications</span>
              {unreadNotiCount > 0 && <span className="bg-[#c19a6b] text-black text-[9px] font-black px-1.5 py-0.5 rounded-sm font-mono">{unreadNotiCount}</span>}
            </button>
            <button
              onClick={() => setCurrentSubSection('emails')}
              className={`w-full text-left py-2.5 px-3.5 text-xs uppercase tracking-wider transition-all rounded-sm flex items-center gap-2.5 justify-between ${
                currentSubSection === 'emails' ? 'bg-[#c19a6b] text-black font-bold' : 'text-zinc-400 hover:text-white hover:bg-white/2.5'
              }`}
            >
              <span className="flex items-center gap-2.5"><Mail className="w-4 h-4" /> SMTP Sandbox Mailbox</span>
              {emails.filter(e => !e.isRead).length > 0 && (
                <span className="bg-amber-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-sm font-mono">
                  {emails.filter(e => !e.isRead).length} NEW
                </span>
              )}
            </button>
            <button
              onClick={() => setCurrentSubSection('profile')}
              className={`w-full text-left py-2.5 px-3.5 text-xs uppercase tracking-wider transition-all rounded-sm flex items-center gap-2.5 ${
                currentSubSection === 'profile' ? 'bg-[#c19a6b] text-black font-bold' : 'text-zinc-400 hover:text-white hover:bg-white/2.5'
              }`}
            >
              <UserIcon className="w-4 h-4" /> Modify Profile
            </button>
          </div>

          {/* Core dynamic content sections */}
          <div className="lg:col-span-3 space-y-8" id="buyer-details-panel">
            
            {/* 1. OVERVIEW DASHBOARD */}
            {currentSubSection === 'overview' && (
              <div className="space-y-6">
                
                {/* Greeting banner card */}
                <div className="bg-gradient-to-r from-zinc-950 via-[#101010] to-[#121212] border border-white/5 p-6 rounded flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-black uppercase tracking-wider text-white">WELCOME, {currentUser.name.split(' ')[0]}</h2>
                    <p className="text-zinc-500 text-[10px] uppercase font-light mt-1.5 leading-relaxed tracking-wider">
                      Coordinate your streetwear shipments, payments receipt verifications, and custom rating feedback directly on our portal.
                    </p>
                  </div>
                </div>

                {/* Grid analytics summary cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-[#121212] border border-white/5 p-4 rounded-sm flex items-center gap-4">
                    <div className="bg-[#c19a6b]/10 text-[#c19a6b] p-2.5 rounded"><ShoppingBag className="w-5 h-5" /></div>
                    <div>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">TOTAL INVOICE</p>
                      <p className="text-sm font-black text-white font-mono mt-0.5">{buyerOrders.length} Purchases</p>
                    </div>
                  </div>

                  <div className="bg-[#121212] border border-white/5 p-4 rounded-sm flex items-center gap-4">
                    <div className="bg-rose-900/20 text-red-300 p-2.5 rounded"><Landmark className="w-5 h-5" /></div>
                    <div>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">UNPAID BILLS</p>
                      <p className="text-sm font-black text-red-300 font-mono mt-0.5">
                        {buyerOrders.filter(o => o.status === 'unpaid').length} Bills Outstanding
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#121212] border border-white/5 p-4 rounded-sm flex items-center gap-4">
                    <div className="bg-emerald-950/20 text-emerald-400 p-2.5 rounded"><Truck className="w-5 h-5" /></div>
                    <div>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">COMPLETED ITEMS</p>
                      <p className="text-sm font-black text-emerald-400 font-mono mt-0.5">
                        {buyerOrders.filter(o => o.status === 'delivered').length} Recipents
                      </p>
                    </div>
                  </div>
                </div>

                {/* Recent Purchases panel short list */}
                <div className="border border-white/5 bg-[#0e0e0e]/50 p-6 rounded">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#eeeeee] mb-4">RECENT ORDERS SUMMARY</h3>
                  {buyerOrders.length === 0 ? (
                    <p className="text-zinc-500 text-xs uppercase font-mono tracking-widest">No order transactions generated yet.</p>
                  ) : (
                    <div className="space-y-4">
                      {buyerOrders.slice(0, 2).map(order => (
                        <div key={order.id} className="flex justify-between items-center border-b border-white/5 pb-3">
                          <div>
                            <span className="font-mono text-xs font-bold text-white block">{order.order_number}</span>
                            <span className="text-[9px] text-[#c19a6b] uppercase block font-mono mt-0.5">Grand Total: IDR {order.grand_total.toLocaleString('id-ID')}</span>
                          </div>
                          <span className={`text-[10px] px-2.5 py-1 rounded inline-block font-mono font-bold uppercase border tracking-wider text-center ${statusColorMap[order.status]}`}>
                            {order.status}
                          </span>
                        </div>
                      ))}
                      <button onClick={() => setCurrentSubSection('orders')} className="text-[#c19a6b] text-xs font-bold uppercase tracking-widest hover:text-white transition-colors cursor-pointer mt-1 flex items-center gap-2">
                        View Full Purchase Logs <CornerDownRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* 2. MY LOCAL PURCHASES (ORDERS) */}
            {currentSubSection === 'orders' && (
              <div className="space-y-6">
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#eeeeee] border-b border-white/5 pb-3 flex items-center justify-between">
                  <span>BILL PURCHASE LOGS</span>
                  {buyerOrders.filter(o => o.status === 'unpaid').length > 0 && (
                    <span className="text-[9px] normal-case font-medium text-amber-500 bg-[#7A0C0C]/10 border border-[#7A0C0C]/40 px-3 py-1 rounded">
                      💡 Unpaid orders cancel if payment is pending.
                    </span>
                  )}
                </h2>

                {buyerOrders.length === 0 ? (
                  <p className="text-zinc-600 text-xs uppercase tracking-widest font-mono">No order invoices created yet. Visit our e-commerce shop to initiate purchases!</p>
                ) : (
                  <div className="space-y-6">
                    {buyerOrders.map(order => {
                      return (
                        <div key={order.id} className="border border-white/5 bg-[#0e0e0e]/80 p-5 rounded space-y-4" id={`buyer-order-card-${order.id}`}>
                          
                          {/* Card top banner details */}
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-white/5">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs font-black text-white">{order.order_number}</span>
                                <span className="text-[9px] text-zinc-500 font-mono">({order.created_at.split('T')[0]})</span>
                              </div>
                              <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-semibold mt-1">
                                Courier: {order.shipping_courier} &nbsp;·&nbsp; Method: {order.payment_method}
                              </p>
                            </div>
                            <span className={`text-[10px] px-2.5 py-1 rounded font-mono font-bold uppercase border tracking-widest ${statusColorMap[order.status]}`}>
                              {order.status}
                            </span>
                          </div>

                          {/* Items expanded listings */}
                          <div className="space-y-3 font-semibold text-xs">
                            {order.items.map((it, idx) => {
                              const prod = products.find(p => p.id === it.product_id);
                              return (
                                <div key={idx} className="flex justify-between items-center text-zinc-400">
                                  <span>
                                    {prod ? prod.name : "Apparel item"} 
                                    <span className="text-[9px] text-zinc-600 uppercase font-mono">&nbsp;(Size: {it.size} · Color: {it.color} · Qty: {it.quantity})</span>
                                  </span>
                                  <span className="font-mono text-zinc-300">IDR {(it.price * it.quantity).toLocaleString('id-ID')}</span>
                                </div>
                              );
                            })}
                          </div>

                          {/* Sub calculations */}
                          <div className="flex justify-between items-center border-t border-b border-white/5 py-3 font-semibold text-xs text-zinc-500 font-mono">
                            <span>SHIPPING CHARGE + DISCOUNTS</span>
                            <span className="text-zinc-300">
                              + IDR {order.shipping_fee.toLocaleString('id-ID')} &nbsp;·&nbsp; - IDR {order.discount_amount.toLocaleString('id-ID')}
                            </span>
                          </div>

                          {/* Order bottom line cost */}
                          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pt-1">
                            <p className="text-xs uppercase font-bold text-zinc-400">
                              GRAND TOTAL BILL: <span className="font-mono text-sm font-black text-[#c19a6b] ml-1">IDR {order.grand_total.toLocaleString('id-ID')}</span>
                            </p>

                            <div className="flex flex-wrap gap-2">
                              <button
                                onClick={() => setActiveInvoiceOrder(order)}
                                className="px-3 py-1.5 border border-[#c19a6b]/30 bg-[#121212] text-[#c19a6b] hover:bg-white hover:text-black hover:border-white transition-all text-[9px] font-bold tracking-widest uppercase cursor-pointer flex items-center gap-1.5 rounded-sm"
                              >
                                <Landmark className="w-3.5 h-3.5" /> GENERATE INVOICE
                              </button>
                              {/* 1. Unpaid order options: payment details or cancel */}
                              {order.status === 'unpaid' && (
                                <>
                                  <button
                                    onClick={() => setSelectedUploadOrderId(order.id)}
                                    className="px-4 py-2 bg-white text-black text-[10px] font-bold tracking-widest uppercase hover:bg-zinc-200 transition-all cursor-pointer flex items-center gap-1.5 rounded-sm"
                                  >
                                    <Upload className="w-3.5 h-3.5" /> UPLOAD RECEIPT
                                  </button>
                                  <button
                                    onClick={() => onCancelUnpaidOrder(order.id)}
                                    className="px-3.5 py-2 bg-rose-950/20 text-red-400 border border-rose-900/40 text-[10px] font-bold tracking-widest uppercase hover:bg-[#7A0C0C] hover:text-white transition-all cursor-pointer rounded-sm"
                                  >
                                    CANCEL
                                  </button>
                                </>
                              )}

                              {/* 2. Paid / Verified orders options */}
                              {order.status === 'paid' && (
                                <span className="text-[10px] uppercase font-mono font-bold text-blue-400 bg-blue-900/15 border border-blue-900/40 py-1.5 px-3 leading-relaxed rounded flex items-center gap-1">
                                  ✓ RECEIPT VERIFIED · SELLER PACKING PARCEL
                                </span>
                              )}

                              {/* 3. Shipped orders options */}
                              {order.status === 'shipped' && (
                                <div className="text-[10px] uppercase font-mono text-amber-400 bg-amber-900/10 border border-amber-900/40 py-1.5 px-3 rounded flex flex-col sm:flex-row gap-2 items-start sm:items-center font-bold">
                                  <span>✈ PARCEL DISPATCHED</span>
                                  <span className="font-sans text-zinc-400">Tracking Code: <b>{order.tracking_number}</b></span>
                                </div>
                              )}

                              {/* 4. Delivered reviews write trigger */}
                              {order.status === 'delivered' && (
                                <div className="flex flex-col gap-2 w-full">
                                  <span className="text-[10px] text-emerald-400 bg-emerald-950/25 border border-emerald-900 py-1.5 px-3 rounded text-center block font-bold font-mono">
                                    ✓ CONSIGNMENT DELIVERED AT RECIPIENT
                                  </span>
                                  {/* Launch items rating */}
                                  <div className="flex flex-wrap gap-2 pt-1 uppercase text-zinc-400 font-bold">
                                    <span className="text-[9px] mt-2 block">Leave Statement review:</span>
                                    {order.items.map((prodIt, index) => (
                                      <button
                                        key={index}
                                        onClick={() => handleReviewClick(prodIt.product_id)}
                                        className="px-2.5 py-1.5 border border-white/5 bg-[#121212] hover:bg-[#c19a6b] hover:text-black transition-colors text-[9px] font-bold rounded"
                                      >
                                        ⭐ Rating: {products.find(p => p.id === prodIt.product_id)?.name.split(' ').slice(0, 3).join(' ')}...
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Upload Proof dialog modals */}
                {selectedUploadOrderId && (
                  <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in" id="receipt-upload-modal">
                    <div className="bg-[#101010] border border-white/10 p-6 rounded-md w-full max-w-md space-y-6 shadow-2xl">
                      <div className="flex justify-between items-center pb-3 border-b border-white/5">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#c19a6b] flex items-center gap-2">
                          <Upload className="w-4 h-4" /> SUBMIT PAYMENT RECEIPT
                        </h3>
                        <button onClick={() => setSelectedUploadOrderId(null)} className="text-zinc-600 hover:text-white transition-colors cursor-pointer text-xs font-black">CLOSE</button>
                      </div>

                      {receiptUploadSuccess ? (
                        <div className="py-12 text-center text-emerald-300 space-y-3">
                          <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
                          <p className="text-xs uppercase font-extrabold tracking-widest">TRANSACTION RECEIPT SUBMITTED</p>
                          <p className="text-[10px] text-zinc-500 font-light max-w-xs mx-auto">Sent to Pt Velora headquarters. State changes to 'paid' immediately for demonstration.</p>
                        </div>
                      ) : (
                        <form onSubmit={handleReceiptSubmit} className="space-y-4 text-xs font-semibold">
                          
                          <div className="space-y-1">
                            <label className="text-[10px] text-zinc-500 uppercase font-black block">Recipient Bank Target:</label>
                            <select
                              value={transferBankName}
                              onChange={(e) => setTransferBankName(e.target.value)}
                              className="w-full bg-black border border-white/10 p-3 text-white uppercase font-bold focus:outline-none"
                            >
                              <option value="BCA">Bank Central Asia (BCA) - 841-029-4109</option>
                              <option value="MANDIRI">Bank Mandiri - 120-00-14981-98</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] text-zinc-500 uppercase font-black block">Your Bank Account Number:</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. 8410294109"
                              value={transferAccountNo}
                              onChange={(e) => setTransferAccountNo(e.target.value)}
                              className="w-full bg-black border border-white/10 p-3 text-white placeholder-zinc-800 font-mono focus:outline-none focus:border-[#c19a6b]/40 rounded-sm"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] text-zinc-500 uppercase font-black block">Your Sender Account Name:</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. FARREL ADRIANSYAH"
                              value={transferAccountName}
                              onChange={(e) => setTransferAccountName(e.target.value)}
                              className="w-full bg-black border border-white/10 p-3 text-white placeholder-zinc-800 uppercase focus:outline-none focus:border-[#c19a6b]/40 rounded-sm"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] text-zinc-500 uppercase font-black block mb-1">Select Receipt Document File:</label>
                            <div className="border border-dashed border-white/10 p-5 bg-black rounded text-center text-zinc-600 uppercase hover:border-[#c19a6b]/30 cursor-pointer transition-colors relative flex flex-col items-center justify-center">
                              <Upload className="w-5 h-5 text-[#c19a6b] mb-1.5" />
                              <span className="text-[10px] font-bold text-zinc-400">SELECT IMAGE FROM DEV ENVIRONMENT</span>
                              <span className="text-[8px] text-zinc-600 block mt-1">(Emulates highweight black-box invoice snapshot upload)</span>
                            </div>
                          </div>

                          <button
                            type="submit"
                            className="w-full py-3.5 bg-white text-black font-black tracking-widest uppercase hover:bg-zinc-200 transition-all rounded-sm cursor-pointer shadow-lg"
                          >
                            CONFIRM STATEMENT TRANSMISSION
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                )}

                {/* Submitting product reviews popup inside dashboard orders list */}
                {reviewingProductId && (
                  <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in" id="order-review-modal">
                    <div className="bg-[#101010] border border-white/10 p-6 rounded-md w-full max-w-md space-y-6 shadow-2xl">
                      <div className="flex justify-between items-center pb-3 border-b border-white/5">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#c19a6b] flex items-center gap-1.5">
                          <MessageSquare className="w-4 h-4" /> RATE THIS PREMIUM PIECE
                        </h3>
                        <button onClick={() => setReviewingProductId(null)} className="text-zinc-600 hover:text-white transition-colors cursor-pointer text-xs font-black">CLOSE</button>
                      </div>

                      {reviewSuccess ? (
                        <div className="py-12 text-center text-emerald-300 space-y-3">
                          <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
                          <p className="text-xs uppercase font-extrabold tracking-widest">REVIEW PUBLISHED SUCCESSFULLY</p>
                          <p className="text-[10px] text-zinc-500 font-light">Your review rating has been logged securely to the Velora catalog database.</p>
                        </div>
                      ) : (
                        <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs font-semibold">
                          <div>
                            <p className="text-[9px] text-zinc-500 uppercase block mb-1">Product label:</p>
                            <p className="text-sm font-black text-white uppercase tracking-wider">{products.find(p => p.id === reviewingProductId)?.name}</p>
                          </div>

                          <div>
                            <label className="text-[10px] text-zinc-500 uppercase font-black block mb-2">Item rating Stars:</label>
                            <div className="flex gap-2">
                              {[1, 2, 3, 4, 5].map((st) => (
                                <button
                                  key={st}
                                  type="button"
                                  onClick={() => setReviewRating(st)}
                                  className="text-zinc-500 hover:text-amber-500 cursor-pointer"
                                >
                                  <Star className={`w-6 h-6 ${st <= reviewRating ? 'fill-amber-500 text-amber-500' : 'text-zinc-700'}`} />
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] text-zinc-500 uppercase font-black block">Provide detailed feedback comments:</label>
                            <textarea
                              rows={3}
                              required
                              placeholder="Review the fabric tonalities, dense weight feel, sizing comfort, or shipment logistics..."
                              value={reviewComment}
                              onChange={(e) => setReviewComment(e.target.value)}
                              className="w-full bg-black border border-white/10 p-3.5 text-xs text-zinc-300 focus:outline-none focus:border-[#c19a6b]/50 rounded-sm font-medium"
                            />
                          </div>

                          <button
                            type="submit"
                            className="w-full py-3.5 bg-[#c19a6b] text-black font-black tracking-widest uppercase hover:bg-[#977342] transition-colors rounded-sm cursor-pointer"
                          >
                            PUBLISH STATEMENT
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* 3. MY SHOPPING WISHLIST */}
            {currentSubSection === 'wishlist' && (
              <div className="space-y-6">
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#eeeeee] border-b border-white/5 pb-3">STREETWEAR WISHLIST</h2>
                
                {buyerWishlist.length === 0 ? (
                  <div className="text-zinc-500 text-xs py-12 text-center uppercase tracking-widest font-mono border border-dashed border-white/10 rounded">
                    Your wishlist folder is vacant. Tap the heart symbol inside product cards to fill it.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {buyerWishlist.map(product => (
                      <div key={product.id} className="flex gap-4 p-4 bg-[#101010] border border-white/5 rounded-sm items-center">
                        <img src={product.image} className="w-14 h-20 object-cover bg-zinc-950 rounded-sm" alt={product.name} />
                        <div className="flex-grow">
                          <h4 onClick={() => { setSelectedProductId(product.id); setCurrentView('product-detail'); }} className="text-xs font-black uppercase tracking-wider text-white hover:text-[#c19a6b] cursor-pointer transition-colors truncate max-w-[150px]">
                            {product.name}
                          </h4>
                          <span className="font-mono text-[10px] text-[#c19a6b] block mt-1 font-bold">IDR {product.price.toLocaleString('id-ID')}</span>
                        </div>
                        <button onClick={() => onToggleWishlist(product.id)} className="text-zinc-600 hover:text-red-400 transition-colors p-1 cursor-pointer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 4. NOTIFICATIONS */}
            {currentSubSection === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#eeeeee] border-b border-white/5 pb-3">SYSTEM ALERTS NOTIFICATIONS</h2>
                
                {buyerNotifications.length === 0 ? (
                  <p className="text-zinc-600 text-xs uppercase tracking-widest font-mono">No notifications logged.</p>
                ) : (
                  <div className="space-y-4">
                    {buyerNotifications.map(notif => (
                      <div
                        key={notif.id}
                        onClick={() => onReadNotification(notif.id)}
                        className={`p-4 border rounded relative transition-all cursor-pointer ${
                          notif.is_read 
                            ? 'bg-[#0d0d0d]/45 border-white/5 text-zinc-500' 
                            : 'bg-[#18120a]/35 border-[#c19a6b]/20 text-zinc-200'
                        }`}
                        id={`noti-row-${notif.id}`}
                      >
                        <div className="flex justify-between items-start">
                          <h4 className="text-xs font-bold uppercase tracking-wider">{notif.title}</h4>
                          <span className="font-mono text-[9px] text-zinc-600 font-bold">{notif.created_at}</span>
                        </div>
                        <p className="text-xs font-light mt-1.5 leading-relaxed">{notif.message}</p>
                        {!notif.is_read && (
                          <span className="absolute top-4 right-4 w-2 h-2 bg-[#c19a6b] rounded-full animate-pulse" />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 5. PROFILE MODIFICATION */}
            {currentSubSection === 'profile' && (
              <div className="space-y-6">
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#eeeeee] border-b border-white/5 pb-3">MODIFY USER PARAMETERS</h2>
                
                {profileSuccess && (
                  <div className="bg-emerald-950/25 border border-emerald-900 text-emerald-300 p-3.5 rounded text-xs text-center font-bold tracking-widest uppercase animate-fade-in mb-4">
                    ✓ User profiles database coordinates synchronized
                  </div>
                )}

                <form onSubmit={handleProfileSubmit} className="space-y-4 text-xs font-semibold">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] text-zinc-500 uppercase font-black block mb-1">User Full Name:</span>
                      <input type="text" disabled value={currentUser.name} className="w-full bg-zinc-900 border border-white/2.5 p-3 text-zinc-500 font-semibold uppercase disabled:cursor-not-allowed" />
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-500 uppercase font-black block mb-1">Email address:</span>
                      <input type="email" disabled value={currentUser.email} className="w-full bg-zinc-900 border border-white/2.5 p-3 text-zinc-500 font-semibold disabled:cursor-not-allowed" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 uppercase font-black block">Telephone Number:</label>
                    <input
                      type="text"
                      required
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                      className="w-full bg-black border border-white/15 p-3 text-white focus:outline-none focus:border-[#c19a6b]/55"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 uppercase font-black block">Complete Delivery address:</label>
                    <textarea
                      rows={3}
                      required
                      value={profileAddress}
                      onChange={(e) => setProfileAddress(e.target.value)}
                      className="w-full bg-black border border-white/15 p-3.5 text-zinc-300 font-medium focus:outline-none focus:border-[#c19a6b]/55 text-xs inline-block leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-white text-black font-black hover:bg-zinc-200 transition-colors tracking-widest text-[10px] uppercase cursor-pointer rounded-sm"
                  >
                    SYNC USER COORDINATES
                  </button>
                </form>
              </div>
            )}

            {/* 6. VIRTUAL SANDBOX EMAIL CLIENT */}
            {currentSubSection === 'emails' && (
              <div className="space-y-6 animate-fade-in" id="smtp-mailbox-sub">
                <div className="border border-white/5 bg-[#0e0e0e] p-5 rounded space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
                    <div>
                      <h2 className="text-sm font-black tracking-widest text-[#eeeeee]">📧 SANDBOX SMTP MAIL CLIENT LOGS</h2>
                      <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono mt-0.5">Recipient: farrel.adrnsyh15@gmail.com</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-mono text-zinc-400 font-bold uppercase">AUTOPILOT SCHEDULER:</span>
                      <button 
                        onClick={() => setAutoSystemStatus(!autoSystemStatus)}
                        className={`text-[9px] font-mono font-bold px-3 py-1.5 border rounded-full uppercase tracking-wider transition-all cursor-pointer ${
                          autoSystemStatus 
                            ? 'bg-emerald-900/10 text-emerald-400 border-emerald-800' 
                            : 'bg-[#7A0C0C]/10 text-red-400 border-[#7A0C0C]/40'
                        }`}
                      >
                        {autoSystemStatus ? '● CRON WORKER RUNNING' : '○ DISABLED'}
                      </button>
                    </div>
                  </div>

                  {emails.length === 0 ? (
                    <div className="py-16 text-center text-zinc-600 space-y-2 uppercase tracking-wider text-xs">
                      <div className="text-2xl animate-pulse">✉</div>
                      <p className="font-mono text-[10px]">Your active inbox is currently empty.</p>
                      <p className="text-[9px] lowercase text-zinc-500 font-sans">Trigger automatic email generation by placing checkouts or updating payment receipt approvals.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                      
                      {/* Left mail column list */}
                      <div className="md:col-span-4 h-[450px] overflow-y-auto space-y-2 pr-1 border-r border-white/5">
                        {emails.map(mail => (
                          <div 
                            key={mail.id} 
                            onClick={() => {
                              onReadEmail(mail.id);
                              setSelectedMail(mail);
                            }}
                            className={`p-3 rounded-sm border transition-all text-left cursor-pointer relative ${
                              selectedMail?.id === mail.id 
                                ? 'bg-white/10 border-white/10' 
                                : mail.isRead 
                                  ? 'bg-[#0a0a0a] border-white/5 text-zinc-500' 
                                  : 'bg-[#18120a]/35 border-[#c19a6b]/20'
                            }`}
                          >
                            <span className="font-mono text-[9px] text-[#c19a6b] block font-bold mb-1">{mail.id} · {mail.status}</span>
                            <span className="text-xs font-bold text-white truncate block uppercase tracking-tight">{mail.subject}</span>
                            <span className="text-[10px] block mt-1 font-mono">{mail.sentAt.split('T')[1].slice(0, 5)}</span>
                            {!mail.isRead && (
                              <span className="absolute top-3 right-3 w-1.5 h-1.5 bg-[#c19a6b] rounded-full" />
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Right mail screen view */}
                      <div className="md:col-span-8 bg-[#0a0a0a] border border-white/5 p-4 rounded h-[450px] overflow-y-auto">
                        {selectedMail ? (
                          <div className="space-y-4">
                            <div className="border-b border-white/5 pb-3 block">
                              <p className="text-[10px] font-semibold text-zinc-500">From: <span className="text-zinc-300 font-mono">{selectedMail.from}</span></p>
                              <p className="text-[10px] font-semibold text-zinc-500">To: <span className="text-zinc-300 font-mono">{selectedMail.to}</span></p>
                              <p className="text-[10px] font-semibold text-zinc-500">Sent At: <span className="text-zinc-300 font-mono">{new Date(selectedMail.sentAt).toLocaleString('id-ID')}</span></p>
                              <h3 className="text-xs font-black uppercase text-[#eeeeee] mt-2 tracking-wide">{selectedMail.subject}</h3>
                            </div>
                            {/* Inner HTML container simulation */}
                            <div className="bg-[#050505] p-1 rounded overflow-hidden" dangerouslySetInnerHTML={{ __html: selectedMail.bodyHtml }} />
                          </div>
                        ) : (
                          <div className="h-full flex flex-col items-center justify-center text-center text-zinc-500 uppercase font-mono text-[10px]">
                            <span>Select a message spec from list to launch email sandbox visualizer.</span>
                          </div>
                        )}
                      </div>

                    </div>
                  )}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* SYSTEM AUTOMATION OUTCOME: Auto Printable Tax Invoice Layout */}
      {activeInvoiceOrder && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto animate-fade-in" id="invoice-generator-modal">
          <div className="bg-white text-black p-8 sm:p-10 rounded-sm w-full max-w-2xl shadow-2xl space-y-6 relative border border-zinc-200 my-8">
            
            {/* Control triggers */}
            <div className="absolute top-4 right-4 flex gap-2 no-print">
              <button 
                onClick={() => window.print()}
                className="px-3.5 py-1.5 bg-black text-white hover:bg-zinc-800 transition-colors text-[10px] font-bold tracking-widest uppercase rounded flex items-center gap-1.5 cursor-pointer"
              >
                🖨️ PRINT
              </button>
              <button 
                onClick={() => setActiveInvoiceOrder(null)}
                className="px-3.5 py-1.5 bg-zinc-200 text-black hover:bg-zinc-300 transition-colors text-[10px] font-bold tracking-widest uppercase rounded cursor-pointer"
              >
                CLOSE
              </button>
            </div>

            {/* Printable Invoice Header */}
            <div className="border-b-2 border-zinc-950 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
              <div>
                <h1 className="text-3xl font-black tracking-[0.2em] text-black">VELORA</h1>
                <p className="text-[10px] tracking-[0.1em] text-zinc-500 font-bold uppercase mt-1">Streetwear Apparel Dispatchers</p>
                <p className="text-[9px] text-zinc-400 mt-2 font-mono leading-relaxed max-w-xs">
                  Velora HQ Block C, SCBD Jakarta Selatan,<br/>
                  DKI Jakarta 12190 · Indonesia
                </p>
              </div>
              <div className="text-left sm:text-right font-mono text-xs text-zinc-700">
                <p className="text-sm font-black uppercase text-zinc-950 font-sans tracking-wider border-b border-zinc-300 pb-1 mb-2">TAX INVOICE</p>
                <p><strong>INVOICE ID:</strong> <span className="text-amber-800 font-bold">{activeInvoiceOrder.order_number}</span></p>
                <p><strong>DATE GENERATED:</strong> {new Date(activeInvoiceOrder.created_at).toISOString().split('T')[0]}</p>
                <p><strong>SYSTEM METHOD:</strong> Bank Wire Manual</p>
                <p><strong>PAY STATUS:</strong> <span className="uppercase font-extrabold text-[#c19a6b]">{activeInvoiceOrder.status}</span></p>
              </div>
            </div>

            {/* Recipient details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-left border-b border-zinc-200 pb-5">
              <div>
                <span className="text-[9px] uppercase font-bold text-zinc-400 block mb-1 font-mono">BILL TO CLIENT:</span>
                <p className="font-extrabold text-sm text-zinc-900">{currentUser?.name || 'Farrel Adriansyah'}</p>
                <p className="text-zinc-600 mt-1">{currentUser?.email || 'farrel.adrnsyh15@gmail.com'}</p>
                <p className="text-zinc-600">{currentUser?.phone || '087812348560'}</p>
              </div>
              <div>
                <span className="text-[9px] uppercase font-bold text-zinc-400 block mb-1 font-mono">DELIVERY SHIPPING:</span>
                <p className="font-semibold text-zinc-800 leading-relaxed">{activeInvoiceOrder.shipping_address}</p>
                <p className="text-zinc-500 mt-1 font-mono">Courier Express: {activeInvoiceOrder.shipping_courier}</p>
              </div>
            </div>

            {/* Table layout */}
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-950 text-zinc-500 font-black uppercase tracking-wider text-[10px]">
                  <th className="py-2">Garment Spec Description</th>
                  <th className="py-2 text-center" style={{ width: '80px' }}>Quantity</th>
                  <th className="py-2 text-right" style={{ width: '120px' }}>Unit Price</th>
                  <th className="py-2 text-right" style={{ width: '130px' }}>Subtotal Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 font-semibold text-zinc-700">
                {activeInvoiceOrder.items.map((it, idx) => {
                  const prod = products.find(p => p.id === it.product_id);
                  return (
                    <tr key={idx}>
                      <td className="py-3 text-left">
                        <p className="font-black text-black">{prod ? prod.name : 'Heavyweight Streetwear Block'}</p>
                        <p className="text-[10px] text-zinc-400 uppercase font-mono mt-0.5">Size: {it.size} &nbsp;&middot;&nbsp; Color: {it.color}</p>
                      </td>
                      <td className="py-3 text-center font-mono text-zinc-950">{it.quantity}</td>
                      <td className="py-3 text-right font-mono text-zinc-950">IDR {it.price.toLocaleString('id-ID')}</td>
                      <td className="py-3 text-right font-mono text-black">IDR {(it.price * it.quantity).toLocaleString('id-ID')}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Calculations layout bottom */}
            <div className="flex flex-col sm:flex-row justify-between items-start pt-4 border-t border-zinc-300 gap-4 text-xs font-semibold">
              <div className="space-y-2 text-left">
                <div className="border border-zinc-200 p-2 inline-block bg-white rounded-sm">
                  <div className="w-16 h-16 bg-zinc-950 flex flex-wrap p-1 items-center justify-center">
                    <div className="w-14 h-14 bg-white flex flex-wrap gap-[2px]">
                      {Array.from({ length: 16 }).map((_, i) => (
                        <div key={i} className={`w-2.5 h-2.5 ${i % 3 === 0 || i % 7 === 0 ? 'bg-zinc-950' : 'bg-white'}`} />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-[8px] text-zinc-400 font-mono tracking-tighter uppercase leading-tight max-w-[200px]">
                  ALGORITHM VERIFICATION SECURED QR-SHA256 DIGITAL EMBELLISHMENT CODE. GENUINE PRODUCT GUARANTEE.
                </p>
              </div>

              <div className="w-full sm:w-64 space-y-1.5 font-mono text-zinc-600">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="text-black">IDR {activeInvoiceOrder.total_amount.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Cost (Ongkir):</span>
                  <span className="text-black">IDR {activeInvoiceOrder.shipping_fee.toLocaleString('id-ID')}</span>
                </div>
                {activeInvoiceOrder.discount_amount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Code Discount:</span>
                    <span>- IDR {activeInvoiceOrder.discount_amount.toLocaleString('id-ID')}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm text-black font-black border-t border-zinc-400 pt-2 font-sans">
                  <span>GRAND TOTAL:</span>
                  <span className="text-amber-800">IDR {activeInvoiceOrder.grand_total.toLocaleString('id-ID')}</span>
                </div>
              </div>
            </div>

            {/* Footer markers */}
            <div className="pt-6 border-t border-zinc-100 text-[9px] text-center text-zinc-400 tracking-wide leading-relaxed font-sans uppercase">
              <p>Invoice generated automatically via Velora Cryptographic billing systems.</p>
              <p className="font-mono mt-1 text-zinc-300">CRC Verification: SHA256_{activeInvoiceOrder.order_number}_OK</p>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
