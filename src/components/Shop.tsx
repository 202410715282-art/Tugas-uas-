import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, X, MessageSquare, Star } from 'lucide-react';
import { Product, Category } from '../types';

interface ShopProps {
  setCurrentView: (view: string) => void;
  categories: Category[];
  products: Product[];
  setSelectedProductId: (id: number | null) => void;
}

export default function Shop({
  setCurrentView,
  categories,
  products,
  setSelectedProductId
}: ShopProps) {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<number>(1500000); // MAX IDR 1.5 MILLION
  const [sortOption, setSortOption] = useState<'featured' | 'low-high' | 'high-low' | 'name'>('featured');

  // Compute filtered items
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchCategory = selectedCategory === null || product.category_id === selectedCategory;
      const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchPrice = product.price <= priceRange;
      
      return matchCategory && matchSearch && matchPrice;
    }).sort((a, b) => {
      if (sortOption === 'low-high') return a.price - b.price;
      if (sortOption === 'high-low') return b.price - a.price;
      if (sortOption === 'name') return a.name.localeCompare(b.name);
      return b.is_featured ? 1 : -1; // Default featured sort
    });
  }, [products, selectedCategory, searchQuery, priceRange, sortOption]);

  // Autocomplete auto suggestion links
  const suggestedSearchWords = useMemo(() => {
    if (!searchQuery) return [];
    const queries = ['Hoodie', 'Tee', 'Cargo', 'Sneakers', 'Boxy', 'Vintage', 'Fleece', 'Essentials', 'FOG'];
    return queries.filter(q => q.toLowerCase().includes(searchQuery.toLowerCase()) && q.toLowerCase() !== searchQuery.toLowerCase()).slice(0, 3);
  }, [searchQuery]);

  const handleProductClick = (id: number) => {
    setSelectedProductId(id);
    setCurrentView('product-detail');
  };

  const getCategoryName = (catId: number | null) => {
    if (catId === null) return "All Collections";
    const found = categories.find(c => c.id === catId);
    return found ? found.name : "Collections";
  };

  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen py-16" id="shop-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Collection Header Title */}
        <div className="border-b border-white/5 pb-8 mb-12">
          <p className="text-[#c19a6b] text-xs font-bold tracking-[0.3em] uppercase mb-1 font-mono">VELORA CATALOGUE</p>
          <h1 className="font-serif text-3xl sm:text-4xl font-light italic text-white capitalize">
            {getCategoryName(selectedCategory).toLowerCase()}
          </h1>
          <p className="text-zinc-500 text-[10px] font-mono mt-2 uppercase tracking-widest font-bold">
            [{filteredProducts.length}] curated specimens available
          </p>
        </div>

        {/* Filters and Autocomplete Search Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          
          {/* Left Visual Control panel */}
          <div className="space-y-8" id="filters-panel">
            
            {/* Action Header */}
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-300">
                <SlidersHorizontal className="w-3.5 h-3.5" /> FILTERS
              </span>
              {(selectedCategory !== null || searchQuery !== '' || priceRange !== 1500000) && (
                <button
                  onClick={() => {
                    setSelectedCategory(null);
                    setSearchQuery('');
                    setPriceRange(1500000);
                  }}
                  className="text-xs text-[#c19a6b] hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                >
                  Clear All <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Search Input Custom Styling */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-zinc-600">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search collection..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#121212] border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-[#c19a6b]/50 pl-10 pr-4 py-3 text-xs tracking-wider uppercase rounded-sm transition-colors text-ellipsis"
                id="shop-search"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-3.5 top-3 text-zinc-600 hover:text-white transition-colors cursor-pointer">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}

              {/* Autocomplete Suggestions drop */}
              {suggestedSearchWords.length > 0 && (
                <div className="absolute left-0 mt-1 w-full bg-[#121212] border border-white/10 rounded-sm p-2 z-30 shadow-xl">
                  <p className="text-[9px] text-[#c19a6b] font-bold tracking-widest uppercase mb-1 px-2.5">Did you mean:</p>
                  <div className="space-y-0.5">
                    {suggestedSearchWords.map(word => (
                      <button
                        key={word}
                        onClick={() => setSearchQuery(word)}
                        className="w-full text-left px-2.5 py-1 text-xs text-zinc-400 hover:bg-white/5 hover:text-white rounded uppercase transition-colors font-semibold"
                      >
                        {word}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Category selection */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">CATEGORIES</h3>
              <div className="space-y-2 font-medium">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`w-full text-left py-2.5 px-3 text-xs uppercase tracking-wider transition-all rounded-sm flex items-center justify-between ${
                    selectedCategory === null ? 'bg-white/5 text-[#c19a6b] border-l-2 border-[#c19a6b] font-bold' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/2.5'
                  }`}
                >
                  <span>All Streetwear</span>
                  <span className="text-[10px] bg-zinc-900 border border-white/5 text-zinc-400 px-1.5 py-0.5 rounded-sm font-mono">{products.length}</span>
                </button>
                {categories.map(category => {
                  const itemsCount = products.filter(p => p.category_id === category.id).length;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left py-2.5 px-3 text-xs uppercase tracking-wider transition-all rounded-sm flex items-center justify-between ${
                        selectedCategory === category.id ? 'bg-white/5 text-[#c19a6b] border-l-2 border-[#c19a6b] font-bold' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/2.5'
                      }`}
                    >
                      <span>{category.name}</span>
                      <span className="text-[10px] bg-zinc-900 border border-white/5 text-zinc-400 px-1.5 py-0.5 rounded-sm font-mono">{itemsCount}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Premium Price Filter slider */}
            <div>
              <div className="flex justify-between items-center mb-4 text-xs font-bold uppercase tracking-widest text-zinc-400">
                <span>MAX PRICE</span>
                <span className="text-[#c19a6b] font-mono">IDR {priceRange.toLocaleString('id-ID')}</span>
              </div>
              <input
                type="range"
                min="300000"
                max="1500000"
                step="5000"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-[#c19a6b] bg-zinc-800 h-1 rounded cursor-pointer transition-all"
              />
              <div className="flex justify-between text-[10px] text-zinc-600 font-mono mt-1 font-semibold">
                <span>IDR 300K</span>
                <span>IDR 1.5M</span>
              </div>
            </div>

            {/* Sort Controller */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">SORT ORDER</h3>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-zinc-600">
                  <ArrowUpDown className="w-3.5 h-3.5" />
                </span>
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as any)}
                  className="w-full bg-[#121212] border border-white/10 text-xs font-semibold tracking-wider text-zinc-300 uppercase py-3 pl-10 pr-8 focus:outline-none focus:border-[#c19a6b]/50 rounded-sm cursor-pointer appearance-none"
                >
                  <option value="featured">Featured Release</option>
                  <option value="low-high">Price: Low - High</option>
                  <option value="high-low">Price: High - Low</option>
                  <option value="name">Alpabetical A-Z</option>
                </select>
              </div>
            </div>

          </div>

          {/* Right Showcase Products Column */}
          <div className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-24 border border-white/5 rounded bg-[#090909]/40 flex flex-col items-center justify-center p-8">
                <p className="text-[#c19a6b] font-sans text-3xl font-black mb-4">NO PIECES FOUND</p>
                <p className="text-zinc-500 text-xs max-w-sm font-light tracking-wide leading-relaxed">
                  We could not find any streetwear items matching your current filters. Tap "Clear All" to refresh the full Velora directory.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory(null);
                    setSearchQuery('');
                    setPriceRange(1500000);
                  }}
                  className="mt-6 px-6 py-2.5 bg-white text-black text-[10px] font-bold tracking-widest uppercase hover:bg-zinc-200 transition-all cursor-pointer"
                >
                  RESET SEARCH
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleProductClick(product.id)}
                    className="group cursor-pointer flex flex-col"
                    id={`shop-item-${product.id}`}
                  >
                    {/* Visual box */}
                    <div className="relative aspect-[3/4] bg-zinc-950 border border-white/5 overflow-hidden mb-4 rounded-sm">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-102 transition-all duration-500"
                        referrerPolicy="no-referrer"
                      />
                      {product.stock <= 5 && product.stock > 0 && (
                        <div className="absolute top-4 left-4 bg-amber-900/40 border border-amber-800 text-amber-300 font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">
                          LOW STOCK
                        </div>
                      )}
                      {product.stock === 0 && (
                        <div className="absolute top-4 left-4 bg-[#7A0C0C]/40 border border-[#c13c3c] text-red-300 font-mono text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest">
                          SOLD OUT
                        </div>
                      )}
                      <div className="absolute bottom-4 left-4 text-[10px] bg-[#0c0c0c]/85 border border-white/10 text-zinc-300 py-1.5 px-3 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded uppercase tracking-widest">
                        Sizes: {product.sizes.join(' · ')}
                      </div>
                    </div>

                    {/* Meta info block */}
                    <div className="mt-auto">
                      <span className="text-[9px] text-[#c19a6b] font-bold uppercase tracking-[0.2em] block mb-1 font-mono">
                        {categories.find(c => c.id === product.category_id)?.name || 'STREETWEAR'}
                      </span>
                      <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-white group-hover:text-[#c19a6b] transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                      <div className="flex justify-between items-center mt-2.5">
                        <span className="font-mono text-zinc-400 text-xs font-black">
                          IDR {product.price.toLocaleString('id-ID')}
                        </span>
                        
                        {/* Rating indicator */}
                        <div className="flex items-center gap-1 text-[10px] text-amber-500 font-semibold font-mono">
                          <Star className="w-3 h-3 fill-amber-500" />
                          <span>4.9</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
