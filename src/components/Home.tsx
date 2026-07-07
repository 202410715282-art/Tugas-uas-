import React from 'react';
import { ArrowLeft, ArrowRight, CornerDownRight, ArrowUpRight } from 'lucide-react';
import { Product, Category } from '../types';

interface HomeProps {
  setCurrentView: (view: string) => void;
  categories: Category[];
  products: Product[];
  setSelectedProductId: (id: number | null) => void;
}

export default function Home({
  setCurrentView,
  categories,
  products,
  setSelectedProductId
}: HomeProps) {
  const featuredProducts = products.filter(p => p.is_featured).slice(0, 3);

  const handleProductClick = (id: number) => {
    setSelectedProductId(id);
    setCurrentView('product-detail');
  };

  return (
    <div className="bg-[#050505] text-white" id="home-view">
      {/* Editorial Hero Banner */}
      <div className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-black py-20">
        {/* Background ambient shade or grid design patterns */}
        <div className="absolute inset-0 z-0 bg-cover bg-center opacity-55 grayscale hover:grayscale-0 transition-all duration-1000 transform hover:scale-105" 
             style={{ backgroundImage: `url('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop')` }}>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/45 to-[#050505]/90 z-10" />
        
        {/* Hero Copy */}
        <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
          <p className="text-[#c19a6b] text-[10px] font-mono tracking-[0.5em] uppercase mb-4 font-bold">
            COLLECTION ONE / COLD TEMPERED
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-8xl font-light italic tracking-tight leading-tight mb-8">
            Essentials as <span className="font-sans font-black tracking-[0.10em] uppercase not-italic block mt-1.5 text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-500 text-5xl sm:text-7xl lg:text-8xl">ARTISTIC EXPRESSION</span>
          </h1>
          <p className="max-w-xl mx-auto text-xs sm:text-sm text-zinc-400 font-light tracking-wide leading-relaxed mb-12">
            Unapologetic heavyweights, boxy cuts, and drop-shoulder dynamics tailored for modern subculture. Created out of artistic necessity.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              onClick={() => setCurrentView('shop')}
              className="w-full sm:w-auto px-8 py-4 bg-white text-black text-xs font-bold tracking-[0.2em] uppercase hover:bg-zinc-200 transition-all shadow-lg cursor-pointer flex items-center justify-center gap-2"
            >
              BROWSE CATALOGUE <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setCurrentView('about')}
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 text-white text-xs font-bold tracking-[0.2em] uppercase hover:border-white hover:bg-white/5 transition-all cursor-pointer"
            >
              DISCOVER VELORA
            </button>
          </div>
        </div>

        {/* Down Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 hidden md:flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.25em] text-zinc-500">
          <span>SCROLL DOWN</span>
          <CornerDownRight className="w-3.5 h-3.5 animate-bounce" />
        </div>
      </div>

      {/* Brand Ethos Overview */}
      <section className="py-24 border-b border-white/5 bg-[#080808]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <span className="font-mono text-[#c19a6b] text-xs font-bold tracking-widest">01 / BRAND FOUNDATION</span>
              <h3 className="font-serif text-2xl font-light italic mt-1.5 mb-3">Luxury cuts</h3>
              <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed">
                Meticulous focus on silhouettes, fabrics, and fit rather than excessive flash. Dropped shoulders, boxy frames, cropped lengths.
              </p>
            </div>
            <div>
              <span className="font-mono text-[#c19a6b] text-xs font-bold tracking-widest">02 / TEXTILE QUALITY</span>
              <h3 className="font-serif text-2xl font-light italic mt-1.5 mb-3">Heavyweights only</h3>
              <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed">
                Using 280GSM organic cotton tees and 460GSM fleece hood layers. Feels heavyweight, durable, and holds sharp structures.
              </p>
            </div>
            <div>
              <span className="font-mono text-[#c19a6b] text-xs font-bold tracking-widest">03 / ACADEMIC EXCELLENCE</span>
              <h3 className="font-serif text-2xl font-light italic mt-1.5 mb-3">UAS System</h3>
              <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed">
                Constructed meticulously with responsive dashboards, automated checks, and interactive interfaces representing real-world portals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Visual Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-[#c19a6b] text-xs font-bold tracking-[0.3em] uppercase block mb-1">CURATED SHAPES</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light">Shop by Category</h2>
          </div>
          <button onClick={() => setCurrentView('shop')} className="hidden sm:flex items-center gap-2 text-zinc-400 hover:text-white text-xs font-bold tracking-widest uppercase transition-colors cursor-pointer">
            VIEW ALL <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.slice(0, 5).map((category, idx) => (
            <div
              key={category.id}
              onClick={() => setCurrentView('shop')}
              className="group relative h-[380px] overflow-hidden bg-zinc-950 border border-white/5 cursor-pointer rounded-sm"
              id={`cat-card-${category.id}`}
            >
              <div className="absolute inset-0 z-0 bg-cover bg-center opacity-40 group-hover:scale-105 duration-750 transition-transform filter grayscale group-hover:grayscale-0" style={{ backgroundImage: `url(${category.image})` }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
              <div className="absolute bottom-6 left-6 right-6 z-20">
                <span className="font-mono text-[#c19a6b] text-xs font-bold">0{idx + 1}</span>
                <h3 className="font-serif text-xl font-light italic text-white mt-1 group-hover:text-[#c19a6b] transition-colors">{category.name}</h3>
                <p className="text-[10px] text-zinc-400 font-light mt-1.5 line-clamp-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">{category.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products lookbook grid */}
      <section className="py-24 bg-[#080808] border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-[#c19a6b] text-xs font-bold tracking-[0.3em] uppercase block mb-1">EDITORIAL FOCUS</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light">Featured Releases</h2>
            <div className="w-12 h-[1px] bg-[#c19a6b] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => handleProductClick(product.id)}
                className="group cursor-pointer"
                id={`featured-item-${product.id}`}
              >
                <div className="relative overflow-hidden bg-zinc-950 border border-white/5 aspect-[3/4] mb-4 rounded-sm">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-750"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white text-black font-mono text-[9px] font-bold px-2 py-1 tracking-widest uppercase">
                    FEATURED
                  </div>
                  <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                    <span className="text-white text-xs tracking-widest uppercase font-bold border border-white/20 bg-black/85 px-4 py-2">
                      VIEW SPECIFICATIONS
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white group-hover:text-[#c19a6b] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1 uppercase tracking-widest font-medium">
                      {product.sizes.join(' · ')}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#c19a6b] font-bold">
                    IDR {product.price.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand lookbook / video feeling aesthetic section */}
      <section className="relative py-32 bg-cover bg-center overflow-hidden" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop')` }}>
        <div className="absolute inset-0 bg-black/80 z-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <span className="text-[#c19a6b] text-xs font-mono tracking-[0.4em] uppercase mb-4 block font-bold">THE EDITORIAL LOOKBOOK</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light italic leading-tight text-white mb-6">
            Distorted silhouettes, <span className="font-sans font-black not-italic block mt-1 tracking-wider uppercase">intentional designs</span>
          </h2>
          <p className="max-w-xl mx-auto text-xs sm:text-sm text-zinc-400 font-light tracking-wide leading-relaxed mb-8">
            Our pieces speak through physical presence. We believe apparel should provide an atmospheric shield. Uncompromising weight, unbranded confidence.
          </p>
          <button onClick={() => setCurrentView('shop')} className="px-8 py-3.5 border border-[#c19a6b] text-[#c19a6b] text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#c19a6b] hover:text-black transition-all cursor-pointer">
            SHOP LOOKS
          </button>
        </div>
      </section>

      {/* Editorial Footer brand credits */}
      <section className="py-16 text-center border-t border-white/5 bg-[#030303] text-zinc-500 text-[10px] tracking-widest font-light">
        <p>© 2026 VELORA STREETWEAR. ALL RIGHTS RESERVED - COLD COLLECTION ONE.</p>
        <p className="mt-2 text-[9px] text-[#c19a6b] uppercase">Designed with utmost care — SCBD Jakarta HEAD office.</p>
      </section>
    </div>
  );
}
