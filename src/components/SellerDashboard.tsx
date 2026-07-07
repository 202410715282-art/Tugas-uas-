import React, { useState, useMemo } from 'react';
import { User, Product, Order, Category } from '../types';
import { Layout, Plus, CheckCircle, TrendingUp, DollarSign, Package, ShoppingBag, Trash2, Edit3, X, Eye, Truck, BarChart2 } from 'lucide-react';

interface SellerDashboardProps {
  currentUser: User | null;
  products: Product[];
  orders: Order[];
  categories: Category[];
  onCreateProduct: (prod: Omit<Product, 'id'>) => void;
  onUpdateStock: (productId: number, newStock: number) => void;
  onDeleteProduct: (productId: number) => void;
  onVerifyPayment: (orderId: number, approve: boolean) => void;
  onShipOrder: (orderId: number, trackingNumber: string) => void;
  setCurrentView: (view: string) => void;
}

export default function SellerDashboard({
  currentUser,
  products,
  orders,
  categories,
  onCreateProduct,
  onUpdateStock,
  onDeleteProduct,
  onVerifyPayment,
  onShipOrder,
  setCurrentView
}: SellerDashboardProps) {

  const sellerProducts = useMemo(() => {
    if (!currentUser) return [];
    return products.filter(p => p.seller_id === currentUser.id);
  }, [products, currentUser]);

  // Find orders containing this seller's products
  const sellerOrders = useMemo(() => {
    if (!currentUser) return [];
    const prodIds = new Set(sellerProducts.map(p => p.id));
    return orders.filter(order => {
      return order.items.some(item => prodIds.has(item.product_id));
    });
  }, [orders, sellerProducts, currentUser]);

  // Financial calculations
  const sellerRevenue = useMemo(() => {
    if (!currentUser) return 0;
    const prodIds = new Set(sellerProducts.map(p => p.id));
    // Core income is sum of item costs with 'paid', 'shipped' or 'delivered' status
    return orders.reduce((acc, order) => {
      if (order.status === 'unpaid' || order.status === 'cancelled') return acc;
      const sellerItemsCost = order.items.reduce((sum, item) => {
        if (prodIds.has(item.product_id)) {
          return sum + (item.price * item.quantity);
        }
        return sum;
      }, 0);
      return acc + sellerItemsCost;
    }, 0);
  }, [orders, sellerProducts, currentUser]);

  const [sellerSection, setSellerSection] = useState<'overview' | 'products' | 'orders'>('overview');

  // Addition forms
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<number>(categories[0]?.id || 1);
  const [newProdPrice, setNewProdPrice] = useState<number>(350000);
  const [newProdStock, setNewProdStock] = useState<number>(15);
  const [newProdDescription, setNewProdDescription] = useState('');
  const [newProdImage, setNewProdImage] = useState('https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop');

  // Quick Tracking number textbox modal
  const [selectedShipOrderId, setSelectedShipOrderId] = useState<number | null>(null);
  const [airwaybillCode, setAirwaybillCode] = useState('');

  // Expand receipt image modal
  const [receiptViewerUrl, setReceiptViewerUrl] = useState<string | null>(null);

  const handleCreateProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !newProdName || !newProdDescription) return;
    
    onCreateProduct({
      seller_id: currentUser.id,
      category_id: Number(newProdCategory),
      name: newProdName,
      slug: newProdName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: newProdDescription,
      price: Number(newProdPrice),
      stock: Number(newProdStock),
      sizes: ["S", "M", "L", "XL"],
      colors: ["Black", "Fossil Grey", "Sand Dune"],
      weight_grams: 480,
      is_featured: false,
      image: newProdImage,
      images: [newProdImage]
    });

    setNewProdName('');
    setNewProdDescription('');
    setShowAddForm(false);
  };

  const handleShipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedShipOrderId || !airwaybillCode.trim()) return;
    onShipOrder(selectedShipOrderId, airwaybillCode);
    setAirwaybillCode('');
    setSelectedShipOrderId(null);
  };

  if (!currentUser || currentUser.role !== 'seller') {
    return (
      <div className="bg-[#0A0A0A] text-white min-h-[80vh] flex items-center justify-center text-center">
        <div className="max-w-md bg-[#101010] p-8 border border-white/5 rounded mx-4">
          <p className="text-amber-400 font-bold mb-4 uppercase text-sm tracking-widest">SELLER SECURITY PORTAL</p>
          <p className="text-zinc-500 text-xs mb-8 uppercase tracking-wide leading-relaxed">
            Please authorize an official seller account preset (e.g., **Fear Of God Official**) to oversee storefront analytics.
          </p>
          <button onClick={() => setCurrentView('login')} className="px-6 py-2.5 bg-[#c19a6b] text-black font-semibold text-xs tracking-widest uppercase hover:bg-[#a57b44] transition-all cursor-pointer">
            CHOOSE ROLE PRESET
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen py-16" id="seller-dashboard-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Head branding line */}
        <div className="border-b border-white/5 pb-6 mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <span className="text-[#c19a6b] text-xs font-black tracking-[0.3em] uppercase block mb-1">SELLER PARTNER CONSOLE</span>
            <h1 className="text-3xl font-black uppercase tracking-widest">{currentUser.name}</h1>
            <p className="text-zinc-500 text-[10px] uppercase font-mono mt-1 font-semibold">Store ID identifier: #{currentUser.id}099 &nbsp;·&nbsp; Live Verification OK</p>
          </div>

          {/* Core toggle tabs */}
          <div className="flex bg-[#121212] border border-white/5 p-1 rounded font-bold uppercase text-[10px] tracking-widest">
            <button
              onClick={() => setSellerSection('overview')}
              className={`px-4 py-2 transition-all rounded-sm cursor-pointer ${sellerSection === 'overview' ? 'bg-[#c19a6b] text-black' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              STORE OVERVIEW
            </button>
            <button
              onClick={() => setSellerSection('products')}
              className={`px-4 py-2 transition-all rounded-sm cursor-pointer ${sellerSection === 'products' ? 'bg-[#c19a6b] text-black' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              MERCHANDISE PRODUCTS
            </button>
            <button
              onClick={() => setSellerSection('orders')}
              className={`px-4 py-2 transition-all rounded-sm cursor-pointer ${sellerSection === 'orders' ? 'bg-[#c19a6b] text-black' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              REVENUE ORDERS
            </button>
          </div>
        </div>

        {/* 1. STORE OVERVIEW PANEL */}
        {sellerSection === 'overview' && (
          <div className="space-y-10">
            
            {/* Glassmorphic Metrics strip */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              
              <div className="bg-white/2.5 backdrop-blur-md border border-white/5 p-6 rounded-sm">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">TOTAL SALES VOLUME</span>
                  <DollarSign className="w-5 h-5 text-[#c19a6b]" />
                </div>
                <p className="font-mono text-2xl font-black text-white mt-4">
                  IDR {sellerRevenue.toLocaleString('id-ID')}
                </p>
                <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-wider block mt-2">✓ Verified gross revenue</span>
              </div>

              <div className="bg-white/2.5 backdrop-blur-md border border-white/5 p-6 rounded-sm">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">ACTIVE INVENTORY</span>
                  <Package className="w-5 h-5 text-[#c19a6b]" />
                </div>
                <p className="font-mono text-2xl font-black text-white mt-4">
                  {sellerProducts.length} Pieces
                </p>
                <span className="text-[9px] text-zinc-500 block mt-2 font-mono">Stock average: {sellerProducts.reduce((sum, p) => sum + p.stock, 0)} units</span>
              </div>

              <div className="bg-white/2.5 backdrop-blur-md border border-white/5 p-6 rounded-sm">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">ORDER CONSIGNMENTS</span>
                  <ShoppingBag className="w-5 h-5 text-[#c19a6b]" />
                </div>
                <p className="font-mono text-2xl font-black text-white mt-4">
                  {sellerOrders.length} Invoices
                </p>
                <span className="text-[9px] text-amber-500 font-bold block mt-2 uppercase tracking-wide">
                  {sellerOrders.filter(o => o.status === 'unpaid').length} PENDING TRANSACTIONS
                </span>
              </div>

              <div className="bg-white/2.5 backdrop-blur-md border border-white/5 p-6 rounded-sm">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">STORE CONVERSIONS</span>
                  <BarChart2 className="w-5 h-5 text-emerald-400" />
                </div>
                <p className="font-mono text-2xl font-black text-white mt-4">
                  94.5% ACCURACY
                </p>
                <span className="text-[9px] text-zinc-500 block mt-2 uppercase tracking-wide">Excellent service metrics</span>
              </div>

            </div>

            {/* Visual Analytics SVG graph layout */}
            <div className="bg-zinc-950/80 border border-white/5 p-8 rounded">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-300">WEEKLY SALES & COMMISSIONS DATA</h3>
                  <p className="text-[9px] text-zinc-600 uppercase tracking-widest font-bold mt-1">Simulated graphical performance logs (UAS Visual mandate)</p>
                </div>
                <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 font-mono uppercase bg-emerald-900/15 border border-emerald-900/30 px-3 py-1 rounded">
                  <TrendingUp className="w-3.5 h-3.5" /> +28% OVER PAST TERM
                </span>
              </div>
              
              {/* Premium drawn SVG Chart */}
              <div className="h-52 w-full pt-4">
                <svg viewBox="0 0 500 120" className="w-full h-full text-zinc-600 fill-none overflow-visible">
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="500" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <line x1="0" y1="60" x2="500" y2="60" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <line x1="0" y1="100" x2="500" y2="100" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  
                  {/* Chart Line */}
                  <path
                    d="M 10,100 L 90,85 L 170,95 L 250,55 L 330,42 L 410,24 L 490,12"
                    stroke="#c19a6b"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="stroke-pulse"
                  />
                  
                  {/* Visual gradient below line */}
                  <path
                    d="M 10,100 L 90,85 L 170,95 L 250,55 L 330,42 L 410,24 L 490,12 L 490,120 L 10,120 Z"
                    fill="url(#sparkGradient)"
                  />
                  
                  <defs>
                    <linearGradient id="sparkGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#c19a6b" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#c19a6b" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Nodes dots */}
                  <circle cx="10" cy="100" r="3.5" fill="#0A0A0A" stroke="#c19a6b" strokeWidth="1.5" />
                  <circle cx="90" cy="85" r="3.5" fill="#0A0A0A" stroke="#c19a6b" strokeWidth="1.5" />
                  <circle cx="170" cy="95" r="3.5" fill="#0A0A0A" stroke="#c19a6b" strokeWidth="1.5" />
                  <circle cx="250" cy="55" r="3.5" fill="#0A0A0A" stroke="#c19a6b" strokeWidth="1.5" />
                  <circle cx="330" cy="42" r="3.5" fill="#0A0A0A" stroke="#c19a6b" strokeWidth="1.5" />
                  <circle cx="410" cy="24" r="3.5" fill="#0A0A0A" stroke="#c19a6b" strokeWidth="1.5" />
                  <circle cx="490" cy="12" r="4.5" fill="#c19a6b" />
                </svg>
              </div>

              {/* Chart metadata axis */}
              <div className="flex justify-between font-mono text-[9px] text-zinc-600 font-bold pt-4 uppercase tracking-widest border-t border-white/5">
                <span>MON</span>
                <span>TUE</span>
                <span>WED</span>
                <span>THU</span>
                <span>FRI</span>
                <span>SAT</span>
                <span>SUN</span>
              </div>
            </div>

          </div>
        )}

        {/* 2. PRODUCTS DIRECTORY (CRUD) */}
        {sellerSection === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <h2 className="text-sm font-black uppercase tracking-widest text-[#eeeeee]">MERCHANDISE PRODUCTS DIRECTORY</h2>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="px-4 py-2 bg-white text-black text-[10px] font-bold tracking-widest uppercase hover:bg-zinc-200 transition-all flex items-center gap-1 rounded-sm cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> {showAddForm ? 'CLOSE WINDOW' : 'PUBLISH NEW PIECE'}
              </button>
            </div>

            {/* Create Product Form */}
            {showAddForm && (
              <form onSubmit={handleCreateProductSubmit} className="bg-[#121212] border border-white/10 p-6 rounded-sm space-y-4 text-xs font-semibold">
                <h3 className="text-xs font-black uppercase tracking-widest text-[#c19a6b] pb-2 border-b border-white/5">01 / APPAREL DESCRIPTION DEFINITION</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Apparel Name:</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Essentials Crewneck Pullover"
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      className="w-full bg-[#0a0a0a] border border-white/10 p-3 text-xs text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Collections Category:</label>
                    <select
                      value={newProdCategory}
                      onChange={(e) => setNewProdCategory(Number(e.target.value))}
                      className="w-full bg-[#0a0a0a] border border-white/10 p-3 text-xs text-white cursor-pointer"
                    >
                      {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Merchant Price (IDR):</label>
                    <input
                      type="number"
                      required
                      min="10000"
                      value={newProdPrice}
                      onChange={(e) => setNewProdPrice(Number(e.target.value))}
                      className="w-full bg-[#0a0a0a] border border-white/10 p-3 text-xs text-white font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Available Stocks count:</label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={newProdStock}
                      onChange={(e) => setNewProdStock(Number(e.target.value))}
                      className="w-full bg-[#0a0a0a] border border-white/10 p-3 text-xs text-white font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Highweight Organic Image URL:</label>
                  <input
                    type="text"
                    required
                    value={newProdImage}
                    onChange={(e) => setNewProdImage(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-white/10 p-3 text-xs text-white font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Apparel Specifications details:</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Details about raw material weights, sizing crops, colorways, dropped neck collars, etc..."
                    value={newProdDescription}
                    onChange={(e) => setNewProdDescription(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-white/10 p-3.5 text-xs text-zinc-300 rounded font-medium leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-[#c19a6b] text-black font-black hover:bg-[#917144] tracking-widest text-[10px] uppercase cursor-pointer"
                >
                  PUBLISH PIECE LIVE
                </button>
              </form>
            )}

            {/* Merchandise listing */}
            {sellerProducts.length === 0 ? (
              <p className="text-zinc-600 text-xs font-mono uppercase tracking-widest">No products published in your storefront.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sellerProducts.map(product => (
                  <div key={product.id} className="bg-[#101010] p-4 rounded border border-white/5 flex flex-col justify-between space-y-4" id={`seller-product-card-${product.id}`}>
                    <div className="flex gap-4 items-center">
                      <img src={product.image} className="w-14 h-20 object-cover bg-zinc-950 rounded" alt={product.name} />
                      <div className="flex-grow">
                        <span className="text-[9px] text-[#c19a6b] font-mono tracking-widest font-bold block uppercase">{categories.find(c => c.id === product.category_id)?.name}</span>
                        <h4 className="text-xs font-extrabold uppercase tracking-wide text-zinc-100 line-clamp-1 mt-0.5">{product.name}</h4>
                        <span className="font-mono text-xs text-zinc-400 font-black block mt-1.5">IDR {product.price.toLocaleString('id-ID')}</span>
                      </div>
                    </div>

                    {/* Quick inline stock adjustment */}
                    <div className="flex justify-between items-center bg-[#070707] py-2 px-3 border border-white/5 rounded-sm">
                      <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider font-mono">STOCKS:</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onUpdateStock(product.id, Math.max(0, product.stock - 1))}
                          className="w-5 h-5 bg-zinc-900 border border-white/5 text-zinc-400 flex items-center justify-center text-xs hover:text-white"
                        >
                          -
                        </button>
                        <span className="font-mono text-xs font-black text-white w-6 text-center">{product.stock}</span>
                        <button
                          onClick={() => onUpdateStock(product.id, product.stock + 1)}
                          className="w-5 h-5 bg-zinc-900 border border-white/5 text-zinc-400 flex items-center justify-center text-xs hover:text-white"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Delete panel actions */}
                    <div className="flex gap-3 pt-2 text-center text-xs uppercase font-bold tracking-widest border-t border-white/5">
                      <button
                        onClick={() => onDeleteProduct(product.id)}
                        className="flex-grow py-2 text-red-400 hover:text-red-300 bg-red-950/20 border border-red-900/20 rounded-sm text-[10px] tracking-widest font-black uppercase inline-block cursor-pointer"
                      >
                        DELETE APPAREL
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 3. REVENUE ORDERS (RECEIPT VERIFICATION & SHIPPING ACTIONS) */}
        {sellerSection === 'orders' && (
          <div className="space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#eeeeee] border-b border-white/5 pb-3">ORDER TRANSACTIONS AND FULFILLMENTS</h2>
            
            {sellerOrders.length === 0 ? (
              <p className="text-zinc-600 text-xs font-mono uppercase tracking-widest">No orders generated containing your storefront apparel items.</p>
            ) : (
              <div className="space-y-5">
                {sellerOrders.map(order => {
                  return (
                    <div key={order.id} className="bg-[#101010] p-5 border border-white/5 rounded space-y-4" id={`seller-order-card-${order.id}`}>
                      
                      {/* Top status */}
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-white/5 pb-3.5">
                        <div>
                          <p className="font-mono text-xs font-black text-white">{order.order_number}</p>
                          <p className="text-[10px] text-zinc-600 font-mono mt-1 font-semibold">COURIER SPEED: {order.shipping_courier} &nbsp;·&nbsp; TARGET AMOUNT: IDR {order.grand_total.toLocaleString('id-ID')}</p>
                        </div>
                        <span className={`text-[10px] px-2.5 py-1 rounded inline-block font-mono font-bold uppercase border tracking-widest shrink-0 ${
                          order.status === 'unpaid' ? 'border-[#7a0c0c] text-red-300 bg-[#7a0c0c]/10' :
                          order.status === 'paid' ? 'border-blue-800 text-blue-300 bg-blue-900/10' :
                          order.status === 'shipped' ? 'border-amber-800 text-amber-300 bg-amber-900/10' :
                          'border-emerald-800 text-emerald-300 bg-emerald-950/10'
                        }`}>
                          {order.status}
                        </span>
                      </div>

                      {/* Items from this seller */}
                      <div className="space-y-2 text-xs font-semibold uppercase text-zinc-400">
                        {order.items.map((it, idx) => {
                          const isOurs = sellerProducts.some(sp => sp.id === it.product_id);
                          if (!isOurs) return null;
                          const name = products.find(p => p.id === it.product_id)?.name || "Apparel piece";
                          return (
                            <div key={idx} className="flex justify-between items-center">
                              <span>
                                ✓ {name} &nbsp;
                                <span className="text-[9px] text-[#c19a6b] font-mono font-bold">(SIZE: {it.size} · COLOR: {it.color} · QTY: {it.quantity})</span>
                              </span>
                              <span className="font-mono text-zinc-300">IDR {(it.price * it.quantity).toLocaleString('id-ID')}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Manual uploads panel review if status is unpaid, receipt exists */}
                      <div className="pt-2 border-t border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        
                        <div>
                          {order.payment ? (
                            <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 font-semibold uppercase">
                              <span>BANK SENDER: <b>{order.payment.bank_name} - {order.payment.account_name}</b></span>
                              <button
                                onClick={() => setReceiptViewerUrl(order.payment?.proof_url || null)}
                                className="text-[#c19a6b] hover:text-white transition-colors flex items-center gap-1 cursor-pointer font-bold"
                              >
                                (<Eye className="w-3 opacity-80" /> VIEW RECEIPT IMAGE)
                              </button>
                            </div>
                          ) : (
                            <span className="text-[10px] font-mono text-zinc-600 font-bold uppercase">✓ WAITING FOR BUYER SENDER RECEIPT SLIP</span>
                          )}
                        </div>

                        <div className="flex gap-2">
                          {/* 1. Receive proof uploaded, pending verification toggle */}
                          {order.status === 'unpaid' && order.payment && (
                            <>
                              <button
                                onClick={() => onVerifyPayment(order.id, true)}
                                className="px-3.5 py-1.5 bg-emerald-900/40 text-emerald-300 border border-emerald-800 text-[10px] font-bold tracking-widest uppercase hover:bg-emerald-800 hover:text-white transition-all cursor-pointer rounded-sm"
                              >
                                APPROVE RECEIPT
                              </button>
                              <button
                                onClick={() => onVerifyPayment(order.id, false)}
                                className="px-3.5 py-1.5 bg-rose-950/25 text-red-400 border border-rose-900/30 text-[10px] font-bold tracking-widest uppercase hover:bg-[#7A0C0C] hover:text-white transition-all cursor-pointer rounded-sm"
                              >
                                DENY
                              </button>
                            </>
                          )}

                          {/* 2. Paid / Approved -> Set package into Shipped with Tracking Number input */}
                          {order.status === 'paid' && (
                            <button
                              onClick={() => setSelectedShipOrderId(order.id)}
                              className="px-4 py-2 bg-white text-black text-[10px] font-bold tracking-widest uppercase hover:bg-zinc-200 transition-all cursor-pointer flex items-center gap-1.5 rounded-sm"
                            >
                              <Truck className="w-3.5 h-3.5" /> DEPLOY EXPEDITION (SHIP)
                            </button>
                          )}

                          {/* 3. Shipped Airways bills */}
                          {order.status === 'shipped' && (
                            <span className="text-[10px] font-mono text-zinc-500 uppercase font-bold">
                              ✈ DISPATCHED LOG — airwaybill: <span className="text-zinc-300">{order.tracking_number}</span>
                            </span>
                          )}

                          {order.status === 'delivered' && (
                            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-900/15 border border-emerald-900/30 px-3 py-1 rounded inline-block uppercase font-bold text-center">
                              ✓ ARRIVED AT DESTINATION
                            </span>
                          )}
                        </div>

                      </div>

                    </div>
                  );
                })}
              </div>
            )}

            {/* Ship airway bill modal */}
            {selectedShipOrderId && (
              <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in" id="ship-modal">
                <div className="bg-[#101010] border border-white/10 p-6 rounded w-full max-w-sm space-y-4 shadow-2xl">
                  <div className="flex justify-between items-center pb-3 border-b border-white/5">
                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#c19a6b]">DEPLOY SHIPPED TRACKING</h3>
                    <button onClick={() => setSelectedShipOrderId(null)} className="text-zinc-600 hover:text-white cursor-pointer text-xs font-black">X</button>
                  </div>
                  
                  <form onSubmit={handleShipSubmit} className="space-y-4 text-xs font-semibold">
                    <div className="space-y-1">
                      <label className="text-[10px] text-zinc-500 uppercase block font-bold">Input Courier Airwaybill Coding (Nomor Resi):</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. JNE9410294109ID"
                        value={airwaybillCode}
                        onChange={(e) => setAirwaybillCode(e.target.value)}
                        className="w-full bg-black border border-white/10 p-3 text-white uppercase focus:ring-1 focus:ring-[#c19a6b]/50 focus:outline-none"
                      />
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full py-3 bg-white text-black font-black tracking-widest uppercase hover:bg-zinc-200 transition-all rounded-sm cursor-pointer"
                    >
                      CONFIRM DISPATCH FORWARD
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* Expanded Receipt Image viewer popup */}
            {receiptViewerUrl && (
              <div className="fixed inset-0 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in" onClick={() => setReceiptViewerUrl(null)}>
                <div className="max-w-md w-full relative space-y-4">
                  <div className="flex justify-between">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase font-black">BLACK BOX RECEIPT LOG VIEW</span>
                    <button className="text-zinc-400 font-extrabold uppercase tracking-widest text-[10px] hover:text-white cursor-pointer">CLOSE</button>
                  </div>
                  <img src={receiptViewerUrl} className="w-full h-auto bg-zinc-900 border border-white/10 p-2 object-contain" alt="Payment proof sheet" />
                  <p className="text-center text-zinc-500 font-mono text-[9px] uppercase">Manual bank voucher — tap anywhere to fold window.</p>
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
