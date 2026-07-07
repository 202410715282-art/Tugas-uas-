import React, { useState, useMemo } from 'react';
import { Trash2, ShoppingBag, ArrowRight, Tag, Lock, Sparkles } from 'lucide-react';
import { CartItem, Product } from '../types';

interface CartProps {
  cart: CartItem[];
  products: Product[];
  onUpdateQuantity: (cartItemId: string, qty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onProceedToCheckout: (discountAmount: number, code: string) => void;
  setCurrentView: (view: string) => void;
}

export default function Cart({
  cart,
  products,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  setCurrentView
}: CartProps) {
  const [promoCode, setPromoCode] = useState('');
  const [promoStatus, setPromoStatus] = useState<{ type: 'success' | 'error', msg: string } | null>(null);
  const [appliedCode, setAppliedCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  // Link cart database elements
  const joinedItems = useMemo(() => {
    return cart.map(item => {
      const prod = products.find(p => p.id === item.product_id);
      return {
        ...item,
        product: prod
      };
    }).filter(i => i.product !== undefined);
  }, [cart, products]);

  // Calculate Subtotals
  const subtotal = useMemo(() => {
    return joinedItems.reduce((acc, item) => {
      return acc + (item.product!.price * item.quantity);
    }, 0);
  }, [joinedItems]);

  const handleApplyPromo = () => {
    const trimmed = promoCode.trim().toUpperCase();
    if (trimmed === 'VELORASTREET') {
      setDiscountPercent(15);
      setAppliedCode('VELORASTREET');
      setPromoStatus({ type: 'success', msg: 'Core 15% discount applied successfully!' });
    } else if (trimmed === 'UASSPECIAL') {
      setDiscountPercent(20);
      setAppliedCode('UASSPECIAL');
      setPromoStatus({ type: 'success', msg: 'Academic 20% discount applied successfully!' });
    } else {
      setPromoStatus({ type: 'error', msg: 'Invalid promo code. Please use VELORASTREET or UASSPECIAL.' });
    }
    setPromoCode('');
  };

  const handleRemovePromo = () => {
    setDiscountPercent(0);
    setAppliedCode('');
    setPromoStatus(null);
  };

  const discountAmount = useMemo(() => {
    return Math.floor((subtotal * discountPercent) / 100);
  }, [subtotal, discountPercent]);

  // Shipping Fee Logic (FREE above 500K)
  const shippingFee = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= 500000 ? 0 : 25000;
  }, [subtotal]);

  const grandTotal = subtotal - discountAmount + shippingFee;

  const handleCheckoutSubmit = () => {
    if (cart.length === 0) return;
    onProceedToCheckout(discountAmount, appliedCode);
  };

  if (cart.length === 0) {
    return (
      <div className="bg-[#0A0A0A] text-white min-h-screen py-24 flex flex-col items-center justify-center p-4" id="cart-view-empty">
        <div className="w-16 h-16 bg-zinc-900 border border-white/5 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-6 h-6 text-zinc-500" />
        </div>
        <p className="font-sans text-xl font-black uppercase tracking-widest text-[#eeeeee]">BAG IS VACANT</p>
        <p className="max-w-xs text-center text-zinc-500 text-xs font-light mt-2 tracking-wide leading-relaxed">
          There are currently no items inside your shopping bag. Visit our curated shop to list and select items.
        </p>
        <button
          onClick={() => setCurrentView('shop')}
          className="mt-8 px-8 py-3 bg-white text-black text-xs font-bold tracking-[0.2em] uppercase hover:bg-zinc-200 transition-all cursor-pointer"
        >
          RETURN TO DIRECTORY
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen py-16" id="cart-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header title */}
        <div className="border-b border-white/5 pb-6 mb-12">
          <h1 className="text-3xl font-black uppercase tracking-widest">SHOPPING BAG</h1>
          <p className="text-xs text-[#c19a6b] font-semibold mt-1 uppercase tracking-wide">
            Checkout processing is protected with secure filters
          </p>
        </div>

        {/* Master layouts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Left shopping bag item column */}
          <div className="lg:col-span-2 space-y-6">
            {joinedItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row gap-6 bg-[#101010]/60 p-5 rounded border border-white/5"
                id={`cart-item-row-${item.id}`}
              >
                {/* Product thumbnail */}
                <div className="w-24 h-32 flex-shrink-0 bg-zinc-950 border border-white/5 overflow-hidden rounded-sm">
                  <img
                    src={item.product!.image}
                    alt={item.product!.name}
                    className="w-full h-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Info parameters */}
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                        {item.product!.name}
                      </h3>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-zinc-600 hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    {/* Size and color highlights */}
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono font-semibold mt-1">
                      SIZING: <span className="text-zinc-300">{item.size}</span> &nbsp;·&nbsp; COLOR: <span className="text-zinc-300">{item.color}</span>
                    </p>
                  </div>

                  {/* Quantity and Price controllers */}
                  <div className="flex justify-between items-end mt-4">
                    <div className="flex items-center bg-[#0a0a0a] border border-white/10 rounded-sm">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1.5 text-zinc-500 hover:text-white text-xs font-bold"
                      >
                        -
                      </button>
                      <span className="px-2.5 py-0.5 font-mono text-center text-xs font-bold w-8">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1.5 text-zinc-500 hover:text-white text-xs font-bold"
                      >
                        +
                      </button>
                    </div>

                    <p className="font-mono text-xs text-zinc-400 font-semibold uppercase">
                      Price: <span className="text-white text-sm font-bold">IDR {(item.product!.price * item.quantity).toLocaleString('id-ID')}</span>
                    </p>
                  </div>

                </div>
              </div>
            ))}
          </div>

          {/* Right bill calculation column */}
          <div className="space-y-6">
            <div className="bg-[#101010] border border-white/5 p-6 rounded-sm">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#c19a6b] mb-6">ORDER RECALCULATION</h3>
              
              {/* Detailed billing parameters */}
              <div className="space-y-4 text-xs font-semibold uppercase font-mono pb-6 border-b border-white/5">
                <div className="flex justify-between text-zinc-400">
                  <span>SUBTOTAL:</span>
                  <span className="text-zinc-200">IDR {subtotal.toLocaleString('id-ID')}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>DISCOUNT ({discountPercent}% CODE):</span>
                    <span>- IDR {discountAmount.toLocaleString('id-ID')}</span>
                  </div>
                )}

                <div className="flex justify-between text-zinc-400">
                  <span>SHIPPING EXPEDITION:</span>
                  {shippingFee === 0 ? (
                    <span className="text-emerald-400 font-bold">FREE DELIVERY</span>
                  ) : (
                    <span className="text-zinc-200">IDR {shippingFee.toLocaleString('id-ID')}</span>
                  )}
                </div>

                {shippingFee > 0 && (
                  <p className="text-[9px] text-zinc-600 normal-case leading-relaxed font-sans -mt-2">
                    Add <b>IDR {(500000 - subtotal).toLocaleString('id-ID')}</b> more worth of items to unlock free premium shipping!
                  </p>
                )}
              </div>

              {/* Grand total */}
              <div className="flex justify-between items-baseline py-6 border-b border-white/10 mb-6">
                <span className="text-xs font-bold text-zinc-400">GRAND TOTAL:</span>
                <span className="font-mono text-xl font-black text-white">
                  IDR {grandTotal.toLocaleString('id-ID')}
                </span>
              </div>

              {/* Promo input code checker */}
              <div className="space-y-3 mb-6">
                <label className="text-[10px] tracking-widest font-bold text-zinc-500 uppercase block">PROMO COUPON:</label>
                {appliedCode ? (
                  <div className="flex items-center justify-between bg-emerald-950/20 border border-emerald-800 text-emerald-400 px-3.5 py-2.5 rounded text-[10px] tracking-widest font-bold uppercase transition-all">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> CODE: {appliedCode} (-{discountPercent}%)
                    </span>
                    <button onClick={handleRemovePromo} className="text-[#c19a6b] hover:text-[#eeeeee] transition-colors font-black cursor-pointer">
                      REMOVE
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. VELORASTREET"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-grow bg-[#0c0c0c] border border-white/10 text-white placeholder-zinc-700 font-mono focus:outline-none focus:border-[#c19a6b]/50 px-3.5 py-2 text-xs uppercase rounded-sm"
                    />
                    <button
                      onClick={handleApplyPromo}
                      className="px-4 py-2 bg-[#1a1a1a] text-zinc-300 border border-white/10 text-[10px] font-bold tracking-widest uppercase hover:bg-white hover:text-black hover:border-white transition-all cursor-pointer rounded-sm"
                    >
                      APPLY
                    </button>
                  </div>
                )}

                {promoStatus && (
                  <p className={`text-[10px] tracking-wide font-light ${promoStatus.type === 'success' ? 'text-emerald-400' : 'text-red-400'}`}>
                    {promoStatus.msg}
                  </p>
                )}

                <div className="bg-[#121212] p-3 border border-white/2.5 text-[9px] text-[#c19a6b] rounded-sm uppercase tracking-wide leading-relaxed font-sans mt-2">
                  💡 Tips: Use <b>UASSPECIAL</b> promo to unlock instant 20% discount on final values.
                </div>
              </div>

              {/* Secure proceed layout and buttons */}
              <button
                onClick={handleCheckoutSubmit}
                className="w-full py-4 bg-white text-black text-xs font-black tracking-[0.25em] uppercase hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 cursor-pointer rounded-sm"
              >
                PROCEED TO CHECKOUT <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 justify-center mt-4 text-[10px] text-zinc-600 font-mono uppercase font-semibold">
                <Lock className="w-3.5 h-3.5 text-zinc-600" />
                <span>SSL Encrypted Checkout Gate</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
