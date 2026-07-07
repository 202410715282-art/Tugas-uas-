import React, { useState, useMemo } from 'react';
import { User, Product, Order, Category, Review, Notification } from '../types';
import { Layout, Users, ShoppingBag, Landmark, Plus, Trash2, CheckCircle, Ban, RefreshCw, BarChart2, ShieldAlert, FileText, Download, Database, Key, Terminal, Lock, Server } from 'lucide-react';
import { generateSalt, hashPassword } from '../utils/security';

interface AdminDashboardProps {
  currentUser: User | null;
  users: User[];
  products: Product[];
  orders: Order[];
  categories: Category[];
  reviews: Review[];
  notifications: Notification[];
  wishlist: number[];
  onToggleUserStatus: (userId: number) => void;
  onApproveSeller: (userId: number, approve: boolean) => void;
  onCreateCategory: (cat: Omit<Category, 'id'>) => void;
  onDeleteCategory: (catId: number) => void;
  setCurrentView: (view: string) => void;
}

export default function AdminDashboard({
  currentUser,
  users,
  products,
  orders,
  categories,
  reviews,
  notifications,
  wishlist,
  onToggleUserStatus,
  onApproveSeller,
  onCreateCategory,
  onDeleteCategory,
  setCurrentView
}: AdminDashboardProps) {

  const [adminSection, setAdminSection] = useState<'overview' | 'users' | 'sellers' | 'categories' | 'reports' | 'database'>('overview');

  // New Category States
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [newCatImage, setNewCatImage] = useState('https://images.unsplash.com/photo-1627225924765-552d49cf47ad?q=80&w=600&auto=format&fit=crop');
  const [catSuccess, setCatSuccess] = useState(false);

  // Database schemas state values
  const [selectedTable, setSelectedTable] = useState<'users' | 'products' | 'orders' | 'order_items' | 'categories' | 'reviews' | 'wishlists' | 'notifications'>('users');
  const [sqlQuery, setSqlQuery] = useState('SELECT * FROM users;');
  const [queryResult, setQueryResult] = useState<any[]>([]);
  const [queryError, setQueryError] = useState<string | null>(null);
  const [queryStats, setQueryStats] = useState<string>('Schema idle');

  const [calcPass, setCalcPass] = useState('password123');
  const [calcSalt, setCalcSalt] = useState('bX9a3e2k');
  const [calcHash, setCalcHash] = useState(() => hashPassword('password123', 'bX9a3e2k'));

  // Virtual Order Items Table (Table #4)
  const orderItems = useMemo(() => {
    const itemsList: any[] = [];
    let itemId = 1;
    orders.forEach(o => {
      o.items.forEach(item => {
        itemsList.push({
          id: itemId++,
          order_id: o.id,
          order_number: o.order_number,
          product_id: item.product_id,
          product_name: products.find(p => p.id === item.product_id)?.name || 'Unknown Item',
          quantity: item.quantity,
          price: item.price,
          size: item.size,
          color: item.color
        });
      });
    });
    return itemsList;
  }, [orders, products]);

  // Virtual Wishlist Table (Table #7)
  const wishlists = useMemo(() => {
    const base = [
      { id: 1, user_id: 4, product_id: 2, created_at: "2026-06-28" },
      { id: 2, user_id: 5, product_id: 4, created_at: "2026-06-29" },
    ];
    const activeUserWishlist = wishlist.map((pid, idx) => ({
      id: base.length + idx + 1,
      user_id: currentUser?.id || 3,
      product_id: pid,
      created_at: new Date().toISOString().split('T')[0]
    }));
    return [...base, ...activeUserWishlist];
  }, [wishlist, currentUser]);

  const recalculateDemoHash = (pass: string, salt: string) => {
    setCalcHash(hashPassword(pass, salt));
  };

  const queryPresets = [
    { label: "List All Users", sql: "SELECT * FROM users;" },
    { label: "List All Products", sql: "SELECT * FROM products;" },
    { label: "List All Orders", sql: "SELECT * FROM orders;" },
    { label: "List Order Line Items", sql: "SELECT * FROM order_items;" },
    { label: "Show User Wishlists", sql: "SELECT * FROM wishlists;" },
    { label: "Show Notifications Logs", sql: "SELECT * FROM notifications;" },
    { label: "Show Pending Approvals", sql: "SELECT * FROM users WHERE status = 'pending_approval';" },
    { label: "Show Over-stock Items", sql: "SELECT * FROM products WHERE stock > 20;" }
  ];

  const handleExecutePreset = (sql: string) => {
    setSqlQuery(sql);
    executeSQLSimulation(sql);
  };

  const handleRunQuery = () => {
    executeSQLSimulation(sqlQuery);
  };

  const executeSQLSimulation = (query: string) => {
    setQueryError(null);
    setQueryResult([]);
    
    const cleanQuery = query.trim().replace(/;$/, '').toLowerCase();
    
    if (!cleanQuery) {
      setQueryError("Empty query submitted.");
      return;
    }

    const tStart = performance.now();

    try {
      if (cleanQuery.startsWith('select ')) {
        // Find which table
        let targetTable: 'users' | 'products' | 'orders' | 'order_items' | 'categories' | 'reviews' | 'wishlists' | 'notifications' | null = null;
        if (cleanQuery.includes('from users')) targetTable = 'users';
        else if (cleanQuery.includes('from products')) targetTable = 'products';
        else if (cleanQuery.includes('from orders')) targetTable = 'orders';
        else if (cleanQuery.includes('from order_items')) targetTable = 'order_items';
        else if (cleanQuery.includes('from categories')) targetTable = 'categories';
        else if (cleanQuery.includes('from reviews')) targetTable = 'reviews';
        else if (cleanQuery.includes('from wishlists')) targetTable = 'wishlists';
        else if (cleanQuery.includes('from notifications')) targetTable = 'notifications';

        if (!targetTable) {
          throw new Error("Table not found or syntax error. Supported 8 tables: users, products, orders, order_items, categories, reviews, wishlists, notifications");
        }

        let dataset: any[] = [];
        if (targetTable === 'users') dataset = [...users];
        else if (targetTable === 'products') dataset = [...products];
        else if (targetTable === 'orders') dataset = [...orders];
        else if (targetTable === 'order_items') dataset = [...orderItems];
        else if (targetTable === 'categories') dataset = [...categories];
        else if (targetTable === 'reviews') dataset = [...reviews];
        else if (targetTable === 'wishlists') dataset = [...wishlists];
        else if (targetTable === 'notifications') dataset = [...notifications];

        // Apply simple where filters
        let filtered = dataset;
        if (cleanQuery.includes('where ')) {
          const wherePart = cleanQuery.split('where ')[1];
          
          if (wherePart.includes('role =')) {
            const roleVal = wherePart.split('role =')[1].replace(/['"\s]/g, '');
            filtered = filtered.filter(u => u.role === roleVal);
          } else if (wherePart.includes('status =')) {
            const statusVal = wherePart.split('status =')[1].replace(/['"\s]/g, '');
            filtered = filtered.filter(u => u.status === statusVal);
          } else if (wherePart.includes('price >')) {
            const priceVal = parseFloat(wherePart.split('price >')[1].trim());
            filtered = filtered.filter(p => p.price > priceVal);
          } else if (wherePart.includes('stock >')) {
            const stockVal = parseFloat(wherePart.split('stock >')[1].trim());
            filtered = filtered.filter(p => p.stock > stockVal);
          } else if (wherePart.includes('stock <')) {
            const stockVal = parseFloat(wherePart.split('stock <')[1].trim());
            filtered = filtered.filter(p => p.stock < stockVal);
          }
        }

        // Map tuples to simple clean representation
        const results = filtered.map(item => {
          if (targetTable === 'users') {
            return {
              id: item.id,
              name: item.name,
              email: item.email,
              role: item.role,
              status: item.status,
              password_salt: item.password_salt || 'none',
              password_hash: item.password_hash ? `${item.password_hash.slice(0, 16)}...` : 'none'
            };
          }
          if (targetTable === 'products') {
            return {
              id: item.id,
              name: item.name,
              price: item.price,
              stock: item.stock,
              sizes: item.sizes?.join(','),
              is_featured: item.is_featured ? 1 : 0
            };
          }
          if (targetTable === 'orders') {
            return {
              id: item.id,
              order_number: item.order_number,
              buyer_id: item.buyer_id,
              grand_total: item.grand_total,
              status: item.status,
              created_at: item.created_at
            };
          }
          if (targetTable === 'order_items') {
            return {
              id: item.id,
              order_id: item.order_id,
              product_id: item.product_id,
              quantity: item.quantity,
              price: item.price,
              size: item.size,
              color: item.color
            };
          }
          if (targetTable === 'categories') {
            return {
              id: item.id,
              name: item.name,
              slug: item.slug,
              description: item.description
            };
          }
          if (targetTable === 'reviews') {
            return {
              id: item.id,
              user_id: item.user_id,
              product_id: item.product_id,
              rating: item.rating,
              comment: item.comment,
              created_at: item.created_at
            };
          }
          if (targetTable === 'wishlists') {
            return {
              id: item.id,
              user_id: item.user_id,
              product_id: item.product_id,
              created_at: item.created_at
            };
          }
          if (targetTable === 'notifications') {
            return {
              id: item.id,
              user_id: item.user_id,
              title: item.title,
              message: item.message,
              is_read: item.is_read ? 1 : 0,
              created_at: item.created_at
            };
          }
          return item;
        });

        const duration = (performance.now() - tStart).toFixed(2);
        setQueryResult(results);
        setQueryStats(`Successfully retrieved ${results.length} rows in ${duration}ms`);
      } else {
        throw new Error("Only SELECT queries are simulated in read-only sandbox mode.");
      }
    } catch (err: any) {
      setQueryError(err.message || "SQL Syntax Error");
      setQueryStats(`Query failed`);
    }
  };

  // Global transactional metrics
  const siteTotalRevenue = useMemo(() => {
    return orders.reduce((sum, o) => {
      if (o.status === 'unpaid' || o.status === 'cancelled') return sum;
      return sum + o.grand_total;
    }, 0);
  }, [orders]);

  const pendingSellersQueue = useMemo(() => {
    return users.filter(u => u.role === 'seller' && u.status === 'pending_approval');
  }, [users]);

  const handleCategoryCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName || !newCatDesc) return;
    
    onCreateCategory({
      name: newCatName,
      slug: newCatName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: newCatDesc,
      image: newCatImage
    });

    setNewCatName('');
    setNewCatDesc('');
    setCatSuccess(true);
    setTimeout(() => setCatSuccess(false), 2000);
  };

  const handleExportCSV = () => {
    alert("Simulating Velora Streetwear Global Sales Report extraction... Downloaded: VELORA_SALES_REPORT_2026.csv");
  };

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="bg-[#0A0A0A] text-white min-h-[80vh] flex items-center justify-center text-center">
        <div className="max-w-md bg-[#101010] p-8 border border-white/5 rounded mx-4">
          <p className="text-purple-400 font-bold mb-4 uppercase text-sm tracking-widest">ADMINISTRATOR LEVEL ONE SECURITY</p>
          <p className="text-zinc-500 text-xs mb-8 uppercase tracking-wide leading-relaxed">
            Please authenticate using administrative credentials (preset: **admin@velora.com**) to acquire system oversight values.
          </p>
          <button onClick={() => setCurrentView('login')} className="px-6 py-2.5 bg-[#c19a6b] text-black font-semibold text-xs tracking-widest uppercase hover:bg-[#a57b44] transition-all cursor-pointer">
            CHOOSE ROLE PRESET
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen py-16" id="admin-dashboard-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Brand Section */}
        <div className="border-b border-white/5 pb-6 mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <span className="text-purple-400 text-xs font-black tracking-[0.3em] uppercase block mb-1">SYSTEM CONTROLLER COMMAND</span>
            <h1 className="text-3xl font-black uppercase tracking-widest">VELORA CENTRAL OFFICE</h1>
            <p className="text-zinc-500 text-[10px] uppercase font-mono mt-1 font-semibold">Terminal Access Key: OK-2026-ROOT &nbsp;·&nbsp; Administrator status Active</p>
          </div>

          {/* Tab buttons */}
          <div className="flex flex-wrap bg-[#121212] border border-white/5 p-1 rounded font-bold uppercase text-[10px] tracking-widest gap-1">
            <button
              onClick={() => setAdminSection('overview')}
              className={`px-4 py-2 transition-all rounded-sm cursor-pointer ${adminSection === 'overview' ? 'bg-purple-900/60 text-purple-200 border border-purple-850' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              METRICS
            </button>
            <button
              onClick={() => setAdminSection('users')}
              className={`px-3 py-2 transition-all rounded-sm cursor-pointer ${adminSection === 'users' ? 'bg-purple-900/60 text-purple-200 border border-purple-850' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              USERS LOG
            </button>
            <button
              onClick={() => setAdminSection('sellers')}
              className={`px-3 py-2 transition-all rounded-sm cursor-pointer relative ${adminSection === 'sellers' ? 'bg-purple-900/60 text-purple-200 border border-purple-850' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              VERIFICATION QUEUE
              {pendingSellersQueue.length > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full" />
              )}
            </button>
            <button
              onClick={() => setAdminSection('categories')}
              className={`px-3 py-2 transition-all rounded-sm cursor-pointer ${adminSection === 'categories' ? 'bg-purple-900/60 text-purple-200 border border-purple-850' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              COLLECTIONS CATEGORY
            </button>
            <button
              onClick={() => setAdminSection('reports')}
              className={`px-3 py-2 transition-all rounded-sm cursor-pointer ${adminSection === 'reports' ? 'bg-purple-900/60 text-purple-200 border border-purple-850' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              STATEMENT REPORTS
            </button>
            <button
              onClick={() => setAdminSection('database')}
              className={`px-3 py-2 transition-all rounded-sm cursor-pointer relative flex items-center gap-1.5 ${adminSection === 'database' ? 'bg-[#c19a6b] text-black font-extrabold border border-[#c19a6b]' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              <Database className="w-3.5 h-3.5" /> DB SCHEMAS & CONSOLE
            </button>
          </div>
        </div>

        {/* 1. OVERVIEW COMMAND METRICS */}
        {adminSection === 'overview' && (
          <div className="space-y-10">
            
            {/* Core indicators */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              
              <div className="bg-white/2.5 backdrop-blur-md border border-white/5 p-6 rounded-sm">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">PT VELORA GLOBAL CAPITALS</span>
                  <Landmark className="w-5 h-5 text-purple-400" />
                </div>
                <p className="font-mono text-2xl font-black text-white mt-4">
                  IDR {siteTotalRevenue.toLocaleString('id-ID')}
                </p>
                <span className="text-[9px] text-[#c19a6b] font-bold block mt-2 uppercase tracking-wide">✓ Consolidated net earnings</span>
              </div>

              <div className="bg-white/2.5 backdrop-blur-md border border-white/5 p-6 rounded-sm">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">CREDENTIALS REGISTRY</span>
                  <Users className="w-5 h-5 text-purple-400" />
                </div>
                <p className="font-mono text-2xl font-black text-white mt-4">
                  {users.length} Registered Accounts
                </p>
                <span className="text-[9px] text-zinc-500 block mt-2 font-mono">Buyers & Sellers records count</span>
              </div>

              <div className="bg-white/2.5 backdrop-blur-md border border-white/5 p-6 rounded-sm">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">PRODUCT COMPLIANCES</span>
                  <ShoppingBag className="w-5 h-5 text-purple-400" />
                </div>
                <p className="font-mono text-2xl font-black text-white mt-4">
                  {products.length} Active Catalog Items
                </p>
                <span className="text-[9px] text-[#c19a6b] font-mono block mt-2">{categories.length} CURATED GROUPS ACTIVE</span>
              </div>

              <div className="bg-white/2.5 backdrop-blur-md border border-white/5 p-6 rounded-sm">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">SELLER INTAKE DEPT.</span>
                  <ShieldAlert className="w-5 h-5 text-rose-400" />
                </div>
                <p className="font-mono text-2xl font-black text-red-300 mt-4">
                  {pendingSellersQueue.length} Applications
                </p>
                <span className="text-[9px] text-zinc-500 block mt-2 uppercase tracking-wide font-mono">Needs verify audit</span>
              </div>

            </div>

            {/* Quick overview of latest orders auditing */}
            <div className="bg-[#0e0e0e]/50 border border-white/5 p-8 rounded">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#eeeeee] mb-6">GLOBAL TRANSACTION AUDIT TRAILS (INVOICES)</h3>
              
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="flex justify-between items-center border-b border-white/5 pb-3">
                    <div>
                      <span className="font-mono text-xs font-extrabold text-[#eeeeee] block">{order.order_number}</span>
                      <span className="text-[9px] text-zinc-500 uppercase block font-mono mt-0.5">Grand total: IDR {order.grand_total.toLocaleString('id-ID')} &nbsp;·&nbsp; Courier: {order.shipping_courier}</span>
                    </div>
                    
                    <span className={`text-[9px] px-2 py-0.5 border rounded font-mono font-black uppercase tracking-widest text-center ${
                      order.status === 'unpaid' ? 'border-[#7a0c0c] text-red-300 bg-[#7a0c0c]/15' :
                      order.status === 'paid' ? 'border-blue-800 text-blue-300 bg-blue-900/10' :
                      order.status === 'shipped' ? 'border-amber-800 text-amber-300 bg-amber-900/10' :
                      'border-emerald-800 text-emerald-300 bg-emerald-950/10'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* 2. SECURITY USER ACCOUNTS LOG CONTROLLER */}
        {adminSection === 'users' && (
          <div className="space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#eeeeee] border-b border-white/5 pb-3">USERS CREDENTIALS LOG DIRECTORY</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-semibold">
                <thead>
                  <tr className="border-b border-white/10 text-zinc-500 text-[10px] uppercase font-bold tracking-widest">
                    <th className="py-3 px-4">Account ID</th>
                    <th className="py-3 px-4">Full Name</th>
                    <th className="py-3 px-4">Email</th>
                    <th className="py-3 px-4">System Role</th>
                    <th className="py-3 px-4">Active State</th>
                    <th className="py-3 px-4 text-center">Safety Lock Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/2.5">
                  {users.map(user => (
                    <tr key={user.id} className="text-zinc-300 uppercase hover:bg-white/2.5">
                      <td className="py-4 px-4 font-mono text-[#c19a6b]">#ID-0{user.id}</td>
                      <td className="py-4 px-4 font-black">{user.name}</td>
                      <td className="py-4 px-4 font-mono tracking-wide lowercase text-zinc-400">{user.email}</td>
                      <td className="py-4 px-4">
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded font-mono ${
                          user.role === 'admin' ? 'bg-purple-900/20 text-purple-300 border border-purple-800/20' :
                          user.role === 'seller' ? 'bg-amber-900/20 text-amber-300 border border-amber-800/20' :
                          'bg-blue-900/20 text-blue-300 border border-blue-800/20'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase ${
                          user.status === 'active' ? 'bg-emerald-950/20 text-emerald-400' : 'bg-[#7A0C0C]/10 text-red-300'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        {user.role !== 'admin' ? (
                          <button
                            onClick={() => onToggleUserStatus(user.id)}
                            className={`px-3 py-1 border text-[9px] font-black tracking-widest uppercase transition-all rounded-sm cursor-pointer ${
                              user.status === 'active'
                                ? 'bg-rose-950/20 text-red-400 border-red-900/40 hover:bg-[#7A0C0C] hover:text-white'
                                : 'bg-emerald-950/10 text-emerald-400 border-emerald-900/30 hover:bg-emerald-800 hover:text-white'
                            }`}
                          >
                            {user.status === 'active' ? 'SUSPEND BAN' : 'RESTORE OK'}
                          </button>
                        ) : (
                          <span className="text-zinc-600 text-[9px] font-bold">SYSTEM LOCK BYPASS CONTRAINTS</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. SELLER APPLICANTS QUEUE VERIFICATION SYSTEM */}
        {adminSection === 'sellers' && (
          <div className="space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#eeeeee] border-b border-white/5 pb-3">STOREFRONT APPLICANTS SYSTEM AUDIT</h2>
            
            {pendingSellersQueue.length === 0 ? (
              <div className="text-zinc-500 text-xs py-12 text-center uppercase tracking-widest font-mono border border-dashed border-white/10 rounded">
                All seller storefront intake applications verified. No outstanding items in queue.
              </div>
            ) : (
              <div className="space-y-4">
                {pendingSellersQueue.map(seller => (
                  <div key={seller.id} className="bg-[#101010] p-5 rounded border border-white/5 space-y-4 flex flex-col sm:flex-row justify-between sm:items-center gap-6" id={`seller-pending-row-${seller.id}`}>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black uppercase text-white tracking-widest">{seller.name}</span>
                        <span className="text-[9px] text-[#c19a6b] font-mono font-bold bg-[#c19a6b]/10 border border-[#c19a6b]/30 px-2 py-0.5 rounded uppercase">STORE ENTRY RECRUIT</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold leading-relaxed">
                        CONTACT DETAILS: {seller.email} &nbsp;·&nbsp; TELEPHONE: {seller.phone}
                      </p>
                      <p className="text-[10px] text-zinc-500 font-light uppercase leading-relaxed font-mono">
                        LOCATION: {seller.address}
                      </p>
                    </div>

                    {/* Verification operations */}
                    <div className="flex gap-2.5">
                      <button
                        onClick={() => onApproveSeller(seller.id, true)}
                        className="px-4 py-2 bg-emerald-900/40 border border-emerald-800 text-emerald-300 text-[10px] font-bold tracking-widest uppercase hover:bg-emerald-800 hover:text-white transition-all cursor-pointer rounded-sm"
                      >
                        APPROVE MERCHANT
                      </button>
                      <button
                        onClick={() => onApproveSeller(seller.id, false)}
                        className="px-4 py-2 bg-rose-950/20 border border-rose-900/30 text-red-500 text-[10px] font-bold tracking-widest uppercase hover:bg-[#7A0C0C] hover:text-white transition-all cursor-pointer rounded-sm"
                      >
                        REJECT
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 4. CURATED STREETWEAR CATEGORIES CRUD MANAGER */}
        {adminSection === 'categories' && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#eeeeee]">COLLECTIONS CATEGORIES CONFIGURATIONS</h2>
                <p className="text-[9px] text-zinc-600 uppercase mt-0.5 font-bold tracking-widest">Global categories system controller and CRUD actions</p>
              </div>
            </div>

            {/* Addition forms */}
            {catSuccess && (
              <div className="bg-emerald-950/25 border border-emerald-800 text-emerald-300 p-3 text-xs text-center font-bold tracking-widest uppercase rounded">
                ✓ Global category published successfully
              </div>
            )}

            <form onSubmit={handleCategoryCreate} className="bg-[#121212] border border-white/10 p-6 rounded-sm space-y-4 text-xs font-semibold">
              <h3 className="text-xs font-black uppercase tracking-widest text-[#c19a6b] pb-2 border-b border-white/5">01 / DEFINE NEW APPAREL CATEGORY GROUP</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Category Group Name:</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Signature Accessories"
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    className="w-full bg-black border border-white/10 p-3 text-xs text-white uppercase focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Reference Lookbook Image URL:</label>
                  <input
                    type="text"
                    required
                    value={newCatImage}
                    onChange={(e) => setNewCatImage(e.target.value)}
                    className="w-full bg-black border border-white/10 p-3 text-xs text-white font-mono focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Comprehensive Description parameters:</label>
                <textarea
                  rows={2}
                  required
                  placeholder="e.g. Sterling silver chains, tactical belts, heavy rib woven beanies..."
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  className="w-full bg-black border border-white/10 p-3.5 text-xs text-zinc-300 rounded font-medium focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 bg-white text-black font-black hover:bg-zinc-200 tracking-widest text-[10px] uppercase cursor-pointer rounded-sm"
              >
                PUBLISH CATEGORY
              </button>
            </form>

            {/* List active Categories */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {categories.map(category => {
                const connectedItems = products.filter(p => p.category_id === category.id).length;
                return (
                  <div key={category.id} className="bg-[#101010] p-4 rounded-sm border border-white/5 flex gap-4 items-center justify-between" id={`admin-cat-row-${category.id}`}>
                    <div className="flex gap-4 items-center">
                      <img src={category.image} className="w-12 h-16 object-cover bg-zinc-950 rounded" alt={category.name} />
                      <div>
                        <h4 className="text-xs font-black uppercase text-white tracking-widest leading-none">{category.name}</h4>
                        <span className="font-mono text-[9px] text-[#c19a6b] block mt-1.5 font-bold uppercase">{connectedItems} active items bound</span>
                        <p className="text-[9px] text-zinc-500 font-light mt-1 line-clamp-1 truncate max-w-[200px] uppercase font-semibold">{category.description}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => onDeleteCategory(category.id)}
                      className="text-zinc-600 hover:text-red-400 p-2 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                );
              })}
            </div>

          </div>
        )}

        {/* 5. PRINT-READY STATEMENT REPORTS */}
        {adminSection === 'reports' && (
          <div className="space-y-6">
            
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-widest text-[#eeeeee]">PT VELORA STATEMENT REPORTS</h2>
                <p className="text-[9px] text-zinc-600 uppercase mt-0.5 font-bold tracking-widest font-mono">Export-ready reports generation for UAS administration evaluation</p>
              </div>
              <button
                onClick={handleExportCSV}
                className="px-4 py-2.5 bg-purple-900/60 text-purple-200 border border-purple-800 text-[10px] font-bold tracking-widest uppercase hover:bg-purple-800 hover:text-white transition-all flex items-center gap-2 rounded-sm cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> DOWNLOAD CSV REPORT
              </button>
            </div>

            {/* Virtual A4 print statement paper mockup */}
            <div className="bg-zinc-950 border border-white/10 p-8 rounded shadow-2xl space-y-8 font-mono max-w-4xl mx-auto text-zinc-300" id="print-paper-report">
              
              {/* Report Memo Header */}
              <div className="flex justify-between items-start border-b-2 border-zinc-800 pb-6 text-xs font-bold leading-relaxed uppercase">
                <div className="space-y-1">
                  <h3 className="text-sm font-black text-white tracking-[0.2em]">PT VELORA APPAREL INDONESIA</h3>
                  <p className="text-[10px] text-zinc-500">Corporate HQ SCBD, District 8, Jakarta Selatan</p>
                  <p className="text-[9px] text-zinc-500">TEL: 021-9410-2941 &nbsp;·&nbsp; EMAIL: STATS@VELORA.COM</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-[#c19a6b]">MEMO ID: VS-STATS-R1</p>
                  <p className="text-[10px] text-zinc-500">DATE: 2026-05-28</p>
                  <p className="text-[9px] text-zinc-500">STATUS: AUDITED CONSOLIDATED</p>
                </div>
              </div>

              {/* Statistical details table */}
              <div className="space-y-4">
                <h4 className="text-xs font-black text-[#eeeeee] uppercase tracking-wider">01 / CONSOLIDATED PERFORMANCE STATEMENT SUMMARY</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs uppercase font-semibold">
                  <div className="bg-[#121212]/30 p-4 border border-white/5 space-y-2">
                    <span className="text-[9px] text-zinc-500 block">GROSS REGISTERED BUYERS FLOW</span>
                    <span className="text-sm font-black text-white">{users.filter(u => u.role === 'buyer').length} ACTIVE CONTACT INDEXES</span>
                  </div>

                  <div className="bg-[#121212]/30 p-4 border border-white/5 space-y-2">
                    <span className="text-[9px] text-zinc-500 block">TOTAL VERIFIED CONSOL REVENUES</span>
                    <span className="text-sm font-black text-emerald-400">IDR {siteTotalRevenue.toLocaleString('id-ID')}</span>
                  </div>
                </div>
              </div>

              {/* Transactions logs table */}
              <div className="space-y-4 pt-4 border-t border-white/2.5">
                <h4 className="text-xs font-black text-[#eeeeee] uppercase tracking-wider">02 / TRANSACTION AUDIT LOG ENTRIES</h4>
                
                <div className="space-y-2.5 text-[10px] text-zinc-500 font-semibold uppercase font-mono">
                  <div className="flex justify-between border-b border-white/5 pb-1 font-black text-[#eeeeee]">
                    <span>INVOICE NUMBER</span>
                    <span>COURIER LEVEL</span>
                    <span>FINAL STATUS</span>
                    <span>NET AMOUNT PRICE</span>
                  </div>
                  {orders.map(o => (
                    <div key={o.id} className="flex justify-between border-b border-white/2.5 pb-1">
                      <span>{o.order_number}</span>
                      <span>{o.shipping_courier.split(' ')[0]}</span>
                      <span className="text-zinc-300">{o.status}</span>
                      <span className="text-zinc-300">IDR {o.grand_total.toLocaleString('id-ID')}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Report Footer signatures */}
              <div className="flex justify-between items-end pt-12 border-t border-dashed border-zinc-800 text-[10px] text-zinc-600 font-bold uppercase tracking-widest text-center">
                <div>
                  <p>COMPELLATION SYSTEM</p>
                  <p className="mt-8 text-zinc-400">PT VELORA SERVER AUTOMATION</p>
                </div>
                <div>
                  <p>CHIEF AUDITOR OVERSIGHT</p>
                  <p className="mt-8 text-zinc-400">VELORA ADMINISTRATOR CONTROLLER</p>
                </div>
              </div>

            </div>

          </div>
        )}

        {adminSection === 'database' && (
          <div className="space-y-8 animate-fade-in text-left" id="db-manager-section">
            <div className="border border-[#c19a6b]/20 bg-[#0e0e0e] p-6 rounded space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
                <div>
                  <h2 className="text-sm font-black tracking-widest text-[#eeeeee] flex items-center gap-2">
                    <Database className="w-4 h-4 text-[#c19a6b]" /> VELORA STREETWEAR CENTRAL SQL DATABASE CONSOLE
                  </h2>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono mt-1">
                    ENGINE: SQLite v3 / IN-MEMORY LOCAL PERSISTENCE LAYER · SECURE SHA-256 HASHING ACTIVATED
                  </p>
                </div>
                <div className="flex items-center gap-2 bg-[#121212] px-3 py-1.5 border border-white/5 rounded">
                  <Server className="w-3.5 h-3.5 text-purple-400" />
                  <span className="text-[9px] font-mono text-zinc-400 uppercase font-bold">STATUS: <span className="text-emerald-400 font-black">ONLINE</span></span>
                </div>
              </div>

              {/* Password Cryptographic Hashing explainer card */}
              <div className="bg-purple-950/10 border border-purple-900/30 p-4 rounded-sm flex flex-col md:flex-row gap-4 items-start justify-between">
                <div className="space-y-1 max-w-2xl text-left">
                  <h3 className="text-xs font-black text-purple-200 tracking-wider uppercase flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-purple-400" /> CRYS-OVERSIGHT: SHA-256 PASSWORD SECURITY
                  </h3>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    User password security is protected using a cryptographic SHA-256 hashing algorithm paired with a unique random Salt. Plaintext passwords are never stored. Inside the <code className="text-purple-300 font-mono">users</code> table below, notice how <code className="text-purple-300 font-mono">password_hash</code> is a 64-character hexadecimal representation, securely salted using its companion <code className="text-purple-300 font-mono">password_salt</code>.
                  </p>
                </div>
                <div className="bg-[#121212] border border-white/5 p-3 rounded font-mono text-[9px] text-zinc-500 uppercase space-y-1">
                  <p className="text-zinc-400 font-bold">SHA-256 FORMULA:</p>
                  <p className="text-purple-300 font-semibold text-center">hash = SHA256(password + salt)</p>
                  <p className="text-zinc-600">e.g. password123 + bX9a3e2k =&gt; ef92b778bafe...</p>
                </div>
              </div>

              {/* Bento panels: SQL Sandbox Terminal & Hash Generator */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Left Panel: SQL Terminal Console */}
                <div className="lg:col-span-8 bg-[#0a0a0a] border border-white/5 rounded-sm p-4 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <h3 className="text-xs font-black tracking-widest uppercase text-white flex items-center gap-1.5">
                      <Terminal className="w-4 h-4 text-purple-400" /> INTERACTIVE SQL TERMINAL
                    </h3>
                    <span className="text-[9px] font-mono text-zinc-600">QUERY RUNNER v1.0</span>
                  </div>

                  <p className="text-[10px] text-zinc-400 uppercase tracking-wide text-left">
                    Execute SQL queries directly on your application database schema. Click a query preset below or write a custom query in the terminal.
                  </p>

                  {/* Presets Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {queryPresets.map((preset, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleExecutePreset(preset.sql)}
                        className="py-1.5 px-2 bg-[#121212] border border-white/5 rounded text-[9px] font-mono text-zinc-400 hover:text-[#c19a6b] hover:border-[#c19a6b]/30 text-left truncate transition-all cursor-pointer"
                        title={preset.label}
                      >
                        ⚡ {preset.label}
                      </button>
                    ))}
                  </div>

                  {/* Freeform input query */}
                  <div className="space-y-2 text-left">
                    <div className="bg-[#050505] border border-white/10 rounded p-2 flex items-center font-mono text-xs gap-2">
                      <span className="text-[#c19a6b] font-bold select-none">&gt;</span>
                      <input
                        type="text"
                        value={sqlQuery}
                        onChange={(e) => setSqlQuery(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') handleRunQuery(); }}
                        placeholder="SELECT * FROM users WHERE role = 'buyer';"
                        className="w-full bg-transparent border-none text-[#eeeeee] focus:outline-none placeholder-zinc-700 font-mono text-xs"
                      />
                      <button
                        onClick={handleRunQuery}
                        className="px-3 py-1 bg-[#c19a6b] text-black hover:bg-white hover:text-black transition-all text-[9px] font-black tracking-widest uppercase rounded cursor-pointer"
                      >
                        RUN
                      </button>
                    </div>
                  </div>

                  {/* Query results screen */}
                  <div className="bg-[#030303] border border-white/5 p-3 rounded h-[180px] overflow-y-auto text-left">
                    <span className="text-[8px] font-mono text-zinc-600 block mb-2 uppercase">TERMINAL OUTPUT: {queryStats}</span>
                    {queryResult.length > 0 ? (
                      <div className="overflow-x-auto">
                        <table className="w-full text-[9px] font-mono text-zinc-400 divide-y divide-white/5">
                          <thead>
                            <tr className="text-[#c19a6b] text-left uppercase">
                              {Object.keys(queryResult[0]).map((key) => (
                                <th key={key} className="pb-1.5 pr-4">{key}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/2.5">
                            {queryResult.map((row, idx) => (
                              <tr key={idx} className="hover:bg-white/2.5">
                                {Object.values(row).map((val: any, colIdx) => (
                                  <td key={colIdx} className="py-1.5 pr-4 truncate max-w-[150px]" title={String(val)}>
                                    {typeof val === 'object' ? JSON.stringify(val) : String(val)}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="h-full flex items-center justify-center text-zinc-600 font-mono text-[9px] uppercase">
                        {queryError || 'No active query execution. Output will display here.'}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Panel: Hash Calculator & Schema Inspector */}
                <div className="lg:col-span-4 bg-[#0a0a0a] border border-white/5 rounded-sm p-4 space-y-4 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-black tracking-widest uppercase text-white flex items-center gap-1.5 border-b border-white/5 pb-2 mb-3">
                      <Key className="w-4 h-4 text-[#c19a6b]" /> CRYPTO HASH ENGINE
                    </h3>
                    <p className="text-[10px] text-zinc-400 uppercase tracking-wide text-left mb-4">
                      Simulate password hashing on Velora database security layers. Enter any string and see the instant output.
                    </p>

                    <div className="space-y-3 text-left">
                      <div className="space-y-1 text-left">
                        <label className="text-[9px] font-mono text-zinc-500 uppercase font-black block">Plain Text Password:</label>
                        <input
                          type="text"
                          value={calcPass}
                          onChange={(e) => {
                            setCalcPass(e.target.value);
                            recalculateDemoHash(e.target.value, calcSalt);
                          }}
                          placeholder="e.g. password123"
                          className="w-full bg-[#050505] border border-white/10 rounded py-2 px-3 text-[10px] text-white font-mono"
                        />
                      </div>
                      <div className="space-y-1 text-left">
                        <div className="flex justify-between items-center">
                          <label className="text-[9px] font-mono text-zinc-500 uppercase font-black">Unique Random Salt:</label>
                          <button
                            onClick={() => {
                              const newsalt = generateSalt();
                              setCalcSalt(newsalt);
                              recalculateDemoHash(calcPass, newsalt);
                            }}
                            className="text-[8px] font-mono text-[#c19a6b] hover:text-white transition-colors cursor-pointer"
                          >
                            [GENERATE NEW SALT]
                          </button>
                        </div>
                        <input
                          type="text"
                          value={calcSalt}
                          onChange={(e) => {
                            setCalcSalt(e.target.value);
                            recalculateDemoHash(calcPass, e.target.value);
                          }}
                          placeholder="e.g. bX9a3e2k"
                          className="w-full bg-[#050505] border border-white/10 rounded py-2 px-3 text-[10px] text-white font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#050505] border border-white/5 p-3 rounded font-mono text-[9px] text-left space-y-1 mt-4">
                    <p className="text-zinc-500 uppercase font-black">Generated Output Result:</p>
                    <p className="text-[#c19a6b] font-bold uppercase select-all break-all">{calcHash}</p>
                  </div>
                </div>
              </div>

              {/* Table schema selection list and rows */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/5 pt-6">
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-widest text-white">🗄️ SHEETS TABLE EXPLORER</h3>
                    <p className="text-[9px] text-zinc-500 uppercase font-mono mt-0.5">Select a schema to list full tuples, primary keys, and attributes</p>
                  </div>

                  <div className="flex flex-wrap gap-2 font-mono text-[9px]">
                    {['users', 'products', 'orders', 'order_items', 'categories', 'reviews', 'wishlists', 'notifications'].map((tbl) => (
                      <button
                        key={tbl}
                        onClick={() => setSelectedTable(tbl as any)}
                        className={`py-1.5 px-3 border uppercase font-bold rounded-sm cursor-pointer transition-all ${
                          selectedTable === tbl
                            ? 'bg-purple-900/60 text-purple-200 border-purple-700'
                            : 'bg-[#121212] text-zinc-400 border-white/5 hover:text-white hover:border-white/10'
                        }`}
                      >
                        {tbl.replace('_', ' ')} ({
                          tbl === 'users' ? users.length :
                          tbl === 'products' ? products.length :
                          tbl === 'orders' ? orders.length :
                          tbl === 'order_items' ? orderItems.length :
                          tbl === 'categories' ? categories.length :
                          tbl === 'reviews' ? reviews.length :
                          tbl === 'wishlists' ? wishlists.length :
                          notifications.length
                        } rows)
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live table data grid */}
                <div className="border border-white/5 bg-[#0a0a0a] rounded overflow-hidden">
                  <div className="overflow-x-auto max-h-[300px]">
                    <table className="w-full text-xs text-left border-collapse">
                      <thead>
                        <tr className="bg-[#121212] border-b border-white/5 text-zinc-500 font-bold uppercase tracking-wider text-[9px] font-mono">
                          {selectedTable === 'users' && (
                            <>
                              <th className="p-3">ID</th>
                              <th className="p-3">Name</th>
                              <th className="p-3">Email</th>
                              <th className="p-3">Role</th>
                              <th className="p-3">Status</th>
                              <th className="p-3">Date Joined</th>
                              <th className="p-3 text-[#c19a6b]">🔑 Password Salt</th>
                              <th className="p-3 text-[#c19a6b]">🔒 Password SHA-256 Hash</th>
                            </>
                          )}
                          {selectedTable === 'products' && (
                            <>
                              <th className="p-3">ID</th>
                              <th className="p-3">Name</th>
                              <th className="p-3">Price</th>
                              <th className="p-3">Stock</th>
                              <th className="p-3">Sizes</th>
                              <th className="p-3">Is Featured</th>
                            </>
                          )}
                          {selectedTable === 'orders' && (
                            <>
                              <th className="p-3">Order ID</th>
                              <th className="p-3">Order Number</th>
                              <th className="p-3">Buyer Email</th>
                              <th className="p-3">Total Amount</th>
                              <th className="p-3">Status</th>
                              <th className="p-3">Date</th>
                            </>
                          )}
                          {selectedTable === 'order_items' && (
                            <>
                              <th className="p-3">Item ID</th>
                              <th className="p-3">Order ID</th>
                              <th className="p-3">Order Number</th>
                              <th className="p-3">Product Name</th>
                              <th className="p-3">Quantity</th>
                              <th className="p-3">Price</th>
                              <th className="p-3">Attributes</th>
                            </>
                          )}
                          {selectedTable === 'categories' && (
                            <>
                              <th className="p-3">ID</th>
                              <th className="p-3">Name</th>
                              <th className="p-3">Slug</th>
                              <th className="p-3">Description</th>
                            </>
                          )}
                          {selectedTable === 'reviews' && (
                            <>
                              <th className="p-3">ID</th>
                              <th className="p-3">Product ID</th>
                              <th className="p-3">Buyer Name</th>
                              <th className="p-3">Rating</th>
                              <th className="p-3">Comment</th>
                              <th className="p-3">Date</th>
                            </>
                          )}
                          {selectedTable === 'wishlists' && (
                            <>
                              <th className="p-3">Wishlist ID</th>
                              <th className="p-3">User</th>
                              <th className="p-3">Product Name</th>
                              <th className="p-3">Added Date</th>
                            </>
                          )}
                          {selectedTable === 'notifications' && (
                            <>
                              <th className="p-3">Notification ID</th>
                              <th className="p-3">Recipient</th>
                              <th className="p-3">Title</th>
                              <th className="p-3">Message</th>
                              <th className="p-3">Status</th>
                            </>
                          )}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 font-mono text-[10px] text-zinc-400">
                        {selectedTable === 'users' && users.map((u) => (
                          <tr key={u.id} className="hover:bg-white/2.5">
                            <td className="p-3 font-bold text-white">{u.id}</td>
                            <td className="p-3 font-sans font-semibold text-zinc-300">{u.name}</td>
                            <td className="p-3">{u.email}</td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 text-[8px] rounded font-bold uppercase ${
                                u.role === 'admin' ? 'bg-red-950/30 text-red-400 border border-red-900/30' : u.role === 'seller' ? 'bg-purple-950/30 text-purple-400 border border-purple-900/30' : 'bg-blue-950/30 text-blue-400 border border-blue-900/30'
                              }`}>{u.role}</span>
                            </td>
                            <td className="p-3 uppercase text-[9px]">{u.status}</td>
                            <td className="p-3">{u.joined_date}</td>
                            <td className="p-3 text-zinc-300">{u.password_salt || 'None (Legacy)'}</td>
                            <td className="p-3 text-emerald-400 break-all select-all font-semibold max-w-[200px]" title={u.password_hash}>
                              {u.password_hash ? `${u.password_hash.slice(0, 16)}...` : 'None (Legacy)'}
                            </td>
                          </tr>
                        ))}
                        {selectedTable === 'products' && products.map((p) => (
                          <tr key={p.id} className="hover:bg-white/2.5">
                            <td className="p-3 font-bold text-white">{p.id}</td>
                            <td className="p-3 font-sans font-semibold text-zinc-300">{p.name}</td>
                            <td className="p-3">IDR {p.price.toLocaleString('id-ID')}</td>
                            <td className="p-3 font-bold">{p.stock} pcs</td>
                            <td className="p-3">{p.sizes.join(', ')}</td>
                            <td className="p-3 uppercase text-[9px]">{p.is_featured ? 'Yes' : 'No'}</td>
                          </tr>
                        ))}
                        {selectedTable === 'orders' && orders.map((o) => (
                          <tr key={o.id} className="hover:bg-white/2.5">
                            <td className="p-3 font-bold text-white">{o.id}</td>
                            <td className="p-3 font-sans text-[#c19a6b] font-bold">{o.order_number}</td>
                            <td className="p-3">{users.find(u => u.id === o.buyer_id)?.email || 'guest@velora.com'}</td>
                            <td className="p-3">IDR {o.grand_total.toLocaleString('id-ID')}</td>
                            <td className="p-3">
                              <span className="uppercase text-[9px] font-bold">{o.status}</span>
                            </td>
                            <td className="p-3">{o.created_at}</td>
                          </tr>
                        ))}
                        {selectedTable === 'order_items' && orderItems.map((oi) => (
                          <tr key={oi.id} className="hover:bg-white/2.5">
                            <td className="p-3 font-bold text-white">{oi.id}</td>
                            <td className="p-3">Order #{oi.order_id}</td>
                            <td className="p-3 font-sans text-[#c19a6b] font-bold">{oi.order_number}</td>
                            <td className="p-3 font-sans font-semibold text-zinc-300">{oi.product_name}</td>
                            <td className="p-3 font-bold">{oi.quantity} pcs</td>
                            <td className="p-3">IDR {oi.price.toLocaleString('id-ID')}</td>
                            <td className="p-3 font-sans text-[9px] uppercase tracking-wider">{oi.size} / {oi.color}</td>
                          </tr>
                        ))}
                        {selectedTable === 'categories' && categories.map((c) => (
                          <tr key={c.id} className="hover:bg-white/2.5">
                            <td className="p-3 font-bold text-white">{c.id}</td>
                            <td className="p-3 font-sans font-semibold text-zinc-300">{c.name}</td>
                            <td className="p-3">{c.slug}</td>
                            <td className="p-3 font-sans truncate max-w-xs">{c.description}</td>
                          </tr>
                        ))}
                        {selectedTable === 'reviews' && reviews.map((r) => (
                          <tr key={r.id} className="hover:bg-white/2.5">
                            <td className="p-3 font-bold text-white">{r.id}</td>
                            <td className="p-3">Product #{r.product_id}</td>
                            <td className="p-3 font-sans font-semibold text-zinc-300">{users.find(u => u.id === r.user_id)?.name || 'Guest Buyer'}</td>
                            <td className="p-3 text-amber-400">★ {r.rating} / 5</td>
                            <td className="p-3 font-sans truncate max-w-xs">{r.comment}</td>
                            <td className="p-3">{r.created_at}</td>
                          </tr>
                        ))}
                        {selectedTable === 'wishlists' && wishlists.map((w) => (
                          <tr key={w.id} className="hover:bg-white/2.5">
                            <td className="p-3 font-bold text-white">{w.id}</td>
                            <td className="p-3 font-sans font-semibold text-zinc-300">{users.find(u => u.id === w.user_id)?.name || 'Unknown User'} ({users.find(u => u.id === w.user_id)?.email})</td>
                            <td className="p-3 font-sans text-[#c19a6b] font-semibold">{products.find(p => p.id === w.product_id)?.name || 'Unknown Product'}</td>
                            <td className="p-3">{w.created_at}</td>
                          </tr>
                        ))}
                        {selectedTable === 'notifications' && notifications.map((n) => (
                          <tr key={n.id} className="hover:bg-white/2.5">
                            <td className="p-3 font-bold text-white">{n.id}</td>
                            <td className="p-3 font-sans font-semibold text-zinc-300">{users.find(u => u.id === n.user_id)?.name || 'Guest Recipient'} ({users.find(u => u.id === n.user_id)?.email})</td>
                            <td className="p-3 text-white font-sans">{n.title}</td>
                            <td className="p-3 max-w-xs truncate font-sans text-zinc-400" title={n.message}>{n.message}</td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 text-[8px] rounded font-bold uppercase ${n.is_read ? 'bg-emerald-950/30 text-emerald-400 border border-emerald-900/30' : 'bg-amber-950/30 text-amber-400 border border-amber-900/30 animate-pulse'}`}>{n.is_read ? 'Read' : 'Unread'}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
