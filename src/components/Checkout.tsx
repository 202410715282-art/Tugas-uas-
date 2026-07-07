import React, { useState, useMemo } from 'react';
import { CreditCard, Truck, ShieldCheck, ArrowRight, CornerDownRight, Landmark } from 'lucide-react';
import { CartItem, Product, User } from '../types';

interface CheckoutProps {
  cart: CartItem[];
  products: Product[];
  currentUser: User | null;
  discountAmount: number;
  promoCode: string;
  onSubmitCheckout: (shippingDetails: {
    fullName: string;
    phone: string;
    address: string;
    courier: string;
  }) => void;
  setCurrentView: (view: string) => void;
}

export default function Checkout({
  cart,
  products,
  currentUser,
  discountAmount,
  promoCode,
  onSubmitCheckout,
  setCurrentView
}: CheckoutProps) {
  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [address, setAddress] = useState(currentUser?.address || '');
  const [courier, setCourier] = useState('JNE REG (Regular)');

  // Link products data
  const joinedItems = useMemo(() => {
    return cart.map(item => {
      const prod = products.find(p => p.id === item.product_id);
      return {
        ...item,
        product: prod
      };
    }).filter(i => i.product !== undefined);
  }, [cart, products]);

  // Calculations subtotal
  const subtotal = useMemo(() => {
    return joinedItems.reduce((acc, item) => {
      return acc + (item.product!.price * item.quantity);
    }, 0);
  }, [joinedItems]);

  const shippingFee = useMemo(() => {
    if (subtotal === 0) return 0;
    // FREE above 500K
    if (subtotal >= 500000) return 0;
    // JNE YES costs more
    return courier.includes('YES') ? 35000 : 25000;
  }, [subtotal, courier]);

  const grandTotal = subtotal - discountAmount + shippingFee;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !address) return;
    onSubmitCheckout({
      fullName,
      phone,
      address,
      courier
    });
  };

  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen py-16" id="checkout-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="border-b border-white/5 pb-6 mb-12">
          <h1 className="text-3xl font-black uppercase tracking-widest text-[#eeeeee]">SECURED CHECKOUT</h1>
          <p className="text-xs text-[#c19a6b] font-semibold mt-1 uppercase tracking-wide">
            State-certified transactional security processes
          </p>
        </div>

        {/* Guest Warning */}
        {!currentUser && (
          <div className="bg-[#7A0C0C]/10 border border-[#c13c3c]/40 text-red-300 px-6 py-4 rounded-sm mb-10 text-xs font-semibold uppercase leading-relaxed tracking-wider">
            ⚠️ You are checking out as a GUEST. We strongly recommend signing in as our Buyer role (**Farrel Adriansyah**) to track, modify, and manage orders in your account dashboard.
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          
          {/* Left Form: Delivery, Courier, and Payment details */}
          <form onSubmit={handleFormSubmit} className="lg:col-span-3 space-y-8" id="checkout-form">
            
            {/* Delivery address parameters */}
            <div className="space-y-4">
              <h3 className="text-xs font-black tracking-[0.25em] text-[#c19a6b] uppercase pb-2 border-b border-white/5">
                01 / DELIVERY DESTINATION
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest block">Recipient Name:</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Farrel Adriansyah"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#121212] border border-white/10 p-3 text-xs text-white placeholder-zinc-700 font-semibold focus:outline-none focus:border-[#c19a6b]/50 rounded-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest block">Phone Number:</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 087812348560"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#121212] border border-white/10 p-3 text-xs text-white placeholder-zinc-700 font-semibold focus:outline-none focus:border-[#c19a6b]/50 rounded-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest block">Complete Address Details:</label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. Rumah No. 15, Jl. Kebayoran Baru, RT 04 / RW 02, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12110"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-[#121212] border border-white/10 p-3.5 text-xs text-zinc-300 placeholder-zinc-700 leading-relaxed focus:outline-none focus:border-[#c19a6b]/50 rounded-sm font-semibold"
                />
              </div>
            </div>

            {/* Courier selection */}
            <div className="space-y-4">
              <h3 className="text-xs font-black tracking-[0.25em] text-[#c19a6b] uppercase pb-2 border-b border-white/5">
                02 / COURIER LOGISTICS
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className={`block bg-[#101010]/70 p-4 border rounded cursor-pointer transition-colors relative ${
                  courier === 'JNE REG (Regular)' ? 'border-[#c19a6b] bg-[#1a130a]/20' : 'border-white/5 hover:border-white/10'
                }`}>
                  <input
                    type="radio"
                    name="courierOption"
                    value="JNE REG (Regular)"
                    checked={courier === 'JNE REG (Regular)'}
                    onChange={() => setCourier('JNE REG (Regular)')}
                    className="absolute top-4 right-4 accent-[#c19a6b]"
                  />
                  <div className="flex items-center gap-2 mb-1.5 text-xs font-bold uppercase text-white">
                    <Truck className="w-4 h-4 text-[#c19a6b]" /> JNE REG
                  </div>
                  <p className="text-[9px] text-[#c19a6b] font-bold uppercase tracking-wider">3-5 days delivery speed</p>
                  <p className="text-[10px] text-zinc-400 font-mono mt-2 font-bold">{shippingFee === 0 ? 'FREE SHIPPING' : 'IDR 25.000'}</p>
                </label>

                <label className={`block bg-[#101010]/70 p-4 border rounded cursor-pointer transition-colors relative ${
                  courier === 'JNE YES (Next Day)' ? 'border-[#c19a6b] bg-[#1a130a]/20' : 'border-white/5 hover:border-white/10'
                }`}>
                  <input
                    type="radio"
                    name="courierOption"
                    value="JNE YES (Next Day)"
                    checked={courier === 'JNE YES (Next Day)'}
                    onChange={() => setCourier('JNE YES (Next Day)')}
                    className="absolute top-4 right-4 accent-[#c19a6b]"
                  />
                  <div className="flex items-center gap-2 mb-1.5 text-xs font-bold uppercase text-white">
                    <Truck className="w-4 h-4 text-emerald-400" /> JNE YES
                  </div>
                  <p className="text-[9px] text-emerald-400 font-bold uppercase tracking-wider">1-2 days priority speed</p>
                  <p className="text-[10px] text-zinc-400 font-mono mt-2 font-bold">{shippingFee === 0 ? 'FREE SHIPPING' : 'IDR 35.000'}</p>
                </label>
              </div>
            </div>

            {/* Bank account transfers listing (UAS billing mandate) */}
            <div className="space-y-4">
              <h3 className="text-xs font-black tracking-[0.25em] text-[#c19a6b] uppercase pb-2 border-b border-white/5">
                03 / BANK SETTLEMENT TRANSFER
              </h3>
              
              <div className="bg-[#121212]/70 border border-white/10 p-5 rounded-sm space-y-4">
                <p className="text-[10px] text-zinc-400 font-light leading-relaxed uppercase tracking-wider">
                  Complete manual transfer payment to coordinate receipt verifications in seller modules:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="border border-white/5 p-3.5 bg-black rounded-sm flex items-start gap-3">
                    <Landmark className="w-5 h-5 text-[#c19a6b] mt-0.5" />
                    <div>
                      <p className="text-[10px] text-[#c19a6b] font-mono tracking-widest uppercase font-bold">1. BCA TRANSFERS</p>
                      <p className="text-xs font-semibold text-zinc-300 mt-1">NUMBER: 841-029-4109</p>
                      <p className="text-[9px] text-zinc-500 uppercase mt-0.5 font-bold">NAME: PT VELORA APPAREL</p>
                    </div>
                  </div>

                  <div className="border border-white/5 p-3.5 bg-black rounded-sm flex items-start gap-3">
                    <Landmark className="w-5 h-5 text-emerald-400 mt-0.5" />
                    <div>
                      <p className="text-[10px] text-emerald-400 font-mono tracking-widest uppercase font-bold">2. MANDIRI WIRE</p>
                      <p className="text-xs font-semibold text-zinc-300 mt-1">NUMBER: 120-00-14981-98</p>
                      <p className="text-[9px] text-zinc-500 uppercase mt-0.5 font-bold">NAME: PT VELORA APPAREL</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit btn */}
            <button
              type="submit"
              className="w-full py-4.5 bg-white text-black text-xs font-black tracking-[0.25em] uppercase hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl rounded-sm"
            >
              FINALIZE PURCHASE INVOICE <ArrowRight className="w-4 h-4" />
            </button>

          </form>

          {/* Right Summary Invoice Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#101010] border border-white/5 p-6 rounded-sm">
              <h3 className="text-xs font-black uppercase tracking-[0.25em] text-[#c19a6b] mb-6">SUMMARY BILL</h3>
              
              {/* Product list */}
              <div className="space-y-4 mb-6 pb-6 border-b border-white/5 max-h-[220px] overflow-y-auto pr-2">
                {joinedItems.map(item => (
                  <div key={item.id} className="flex justify-between items-start text-xs font-semibold">
                    <div className="max-w-[190px]">
                      <p className="text-zinc-200 uppercase tracking-wide truncate">{item.product!.name}</p>
                      <p className="text-[9px] text-zinc-500 font-mono uppercase mt-0.5">SIZE: {item.size} · QUANTITY: {item.quantity}</p>
                    </div>
                    <span className="font-mono text-zinc-400">IDR {(item.product!.price * item.quantity).toLocaleString('id-ID')}</span>
                  </div>
                ))}
              </div>

              {/* Numerical breakdown */}
              <div className="space-y-4 text-xs font-semibold uppercase font-mono pb-6 border-b border-white/5">
                <div className="flex justify-between text-zinc-400">
                  <span>SUBTOTAL:</span>
                  <span className="text-zinc-200">IDR {subtotal.toLocaleString('id-ID')}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>DISCOUNT COUPON ({promoCode}):</span>
                    <span>- IDR {discountAmount.toLocaleString('id-ID')}</span>
                  </div>
                )}

                <div className="flex justify-between text-zinc-400">
                  <span>SHIPPING FEE ({courier.split(' ')[0]}):</span>
                  {shippingFee === 0 ? (
                    <span className="text-emerald-400 font-bold">FREE DELIVERY</span>
                  ) : (
                    <span className="text-zinc-200 font-bold">IDR {shippingFee.toLocaleString('id-ID')}</span>
                  )}
                </div>
              </div>

              {/* Total amounts */}
              <div className="flex justify-between items-baseline py-6 mb-4">
                <span className="text-xs font-bold text-zinc-400">GRAND TOTAL:</span>
                <span className="font-mono text-lg font-black text-white">
                  IDR {grandTotal.toLocaleString('id-ID')}
                </span>
              </div>

              <div className="bg-[#141414] p-4.5 border border-white/5 flex items-start gap-2.5 rounded-sm">
                <ShieldCheck className="w-5 h-5 text-[#c19a6b] mt-0.5 flex-shrink-0" />
                <p className="text-[9px] text-zinc-500 uppercase tracking-wider font-semibold leading-relaxed">
                  Your purchase invoice will generate immediately in "My Orders" status: Unpaid. Upload manual proof of wire transfer to execute prompt seller approvals.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
