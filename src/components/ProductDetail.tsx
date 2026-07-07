import React, { useState } from 'react';
import { ArrowLeft, ShoppingBag, Truck, ShieldCheck, RefreshCw, Star, MessageSquare, CornerDownRight } from 'lucide-react';
import { Product, Category, Review, User } from '../types';

interface ProductDetailProps {
  productId: number;
  products: Product[];
  categories: Category[];
  reviews: Review[];
  users: User[];
  onBackToShop: () => void;
  onAddToCart: (productId: number, quantity: number, size: string, color: string) => void;
  onAddReview: (productId: number, rating: number, comment: string) => void;
  currentUser: User | null;
}

export default function ProductDetail({
  productId,
  products,
  categories,
  reviews,
  users,
  onBackToShop,
  onAddToCart,
  onAddReview,
  currentUser
}: ProductDetailProps) {
  const product = products.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="bg-[#0A0A0A] text-white min-h-screen py-16 text-center">
        <p className="text-red-400 font-bold mb-4">Product Not Found</p>
        <button onClick={onBackToShop} className="px-4 py-2 bg-white text-black text-xs font-bold font-mono">
          Return To Collections
        </button>
      </div>
    );
  }

  // Gallery view state
  const [activeImage, setActiveImage] = useState(product.images[0] || product.image);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || 'Black');
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState(false);

  // New review form states
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');

  const category = categories.find(c => c.id === product.category_id);
  const productReviews = reviews.filter(r => r.product_id === product.id);

  // Calculate average rating
  const avgRating = productReviews.length > 0
    ? (productReviews.reduce((acc, r) => acc + r.rating, 0) / productReviews.length).toFixed(1)
    : "4.9";

  const handleQuantityIncrement = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleQuantityDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCartSubmit = () => {
    if (product.stock === 0) return;
    onAddToCart(product.id, quantity, selectedSize, selectedColor);
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 3000);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    onAddReview(product.id, newRating, newComment);
    setNewComment('');
    // Dynamic feedback
  };

  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen py-12" id="product-detail-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb row */}
        <button
          onClick={onBackToShop}
          className="flex items-center gap-2 text-xs font-bold tracking-widest text-zinc-500 hover:text-white transition-colors mb-8 cursor-pointer uppercase"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> BACK TO THE SHOP
        </button>

        {/* Primary Spec Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-20">
          
          {/* Left Image Multi-gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] bg-zinc-950 border border-white/5 overflow-hidden rounded-sm">
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 transition-all duration-750"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Carousel Thumbnails */}
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {product.images.map((imgUrl, index) => (
                  <div
                    key={index}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`aspect-square bg-zinc-950 border cursor-pointer overflow-hidden transition-all rounded-sm ${
                      activeImage === imgUrl ? 'border-[#c19a6b]' : 'border-white/5 hover:border-white/20'
                    }`}
                  >
                    <img src={imgUrl} alt={`${product.name} thumbnail ${index}`} className="w-full h-full object-cover grayscale active:scale-95 transition-transform" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Editorial Info */}
          <div className="space-y-8">
            
            {/* Category Brand and Title */}
            <div>
              <span className="text-[#c19a6b] text-xs font-bold tracking-[0.3em] uppercase block mb-1 font-mono">
                {category?.name || 'Velora Spec'}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light italic text-white leading-tight capitalize">
                {product.name.toLowerCase()}
              </h1>
              
              {/* Stars summary */}
              <div className="flex items-center gap-2 mt-3 text-sm text-[#c19a6b]">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(Number(avgRating)) ? 'fill-[#c19a6b]' : 'text-zinc-700'}`} />
                  ))}
                </div>
                <span className="font-mono text-xs font-bold text-zinc-400 mt-0.5">({productReviews.length} User Review) / Avg {avgRating}</span>
              </div>
            </div>

            {/* Price section */}
            <div className="flex items-baseline gap-4 py-4 border-t border-b border-white/5">
              <span className="font-mono text-3xl font-black text-white">
                IDR {product.price.toLocaleString('id-ID')}
              </span>
              <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase mt-1">VAT Inclusiv.</span>
            </div>

            {/* Core editorial copy */}
            <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed tracking-wide">
              {product.description}
            </p>

            {/* Interactive Sizing */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">SELECT SIZING:</span>
                <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase tracking-wider">True To Size Fit</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-4.5 py-2.5 text-xs font-mono font-bold tracking-widest transition-all rounded-sm border ${
                      selectedSize === sz
                        ? 'bg-white text-black border-white'
                        : 'bg-[#121212] border-white/10 text-zinc-400 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Color select actions */}
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#9c9c9c] block mb-3">SELECT FABRIC TONALITY:</span>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`flex items-center gap-2 text-xs py-2 px-3 border transition-colors rounded-sm uppercase tracking-wider font-semibold ${
                      selectedColor === color
                        ? 'bg-[#1a1a1a] border-[#c19a6b] text-[#c19a6b]'
                        : 'bg-[#121212] border-white/5 text-zinc-400 hover:border-white/20'
                    }`}
                  >
                    {/* Circle icon with color background helper */}
                    <span className="w-3 h-3 rounded-full border border-white/10"
                          style={{ backgroundColor: color.toLowerCase().includes('black') ? '#111111' : color.toLowerCase().includes('grey') ? '#8c8c8c' : color.toLowerCase().includes('white') ? '#f3f3f3' : '#c19a6b' }} />
                    <span className="font-mono text-[9px]">{color}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity management & Submit triggers */}
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 block mb-3">APPOINT QUANTUM:</span>
              <div className="flex items-center gap-4">
                
                {/* Visual Adjust and submit */}
                <div className="flex items-center bg-[#121212] border border-white/10 rounded-sm">
                  <button
                    onClick={handleQuantityDecrement}
                    disabled={product.stock === 0}
                    className="px-4 py-2.5 text-zinc-400 hover:text-white text-xs font-extrabold focus:outline-none disabled:opacity-30 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-3 py-1 font-mono text-center text-xs font-bold w-10">
                    {product.stock === 0 ? 0 : quantity}
                  </span>
                  <button
                    onClick={handleQuantityIncrement}
                    disabled={product.stock === 0}
                    className="px-4 py-2.5 text-zinc-400 hover:text-white text-xs font-extrabold focus:outline-none disabled:opacity-30 cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono font-semibold">
                  {product.stock > 0 ? (
                    <span>STOCK QUANTITY: <span className="text-emerald-500 font-bold">{product.stock} PIECES LEFT</span></span>
                  ) : (
                    <span className="text-red-500 font-black">SOLDOUT APPAREL</span>
                  )}
                </div>
              </div>
            </div>

            {/* Checkout Actions Buttons */}
            <div className="pt-4 space-y-3">
              <button
                disabled={product.stock === 0}
                onClick={handleAddToCartSubmit}
                className={`w-full py-4 text-xs font-black tracking-[0.25em] uppercase transition-all rounded-sm flex items-center justify-center gap-2 cursor-pointer ${
                  product.stock === 0
                    ? 'bg-zinc-800 text-zinc-600 border border-zinc-700 cursor-not-allowed'
                    : 'bg-white text-black hover:bg-zinc-200 shadow-xl'
                }`}
              >
                <ShoppingBag className="w-4 h-4" /> ADD TO BAG
              </button>

              {addedMessage && (
                <div className="bg-emerald-900/30 border border-emerald-800 text-emerald-300 rounded px-4 py-3 text-center text-xs font-bold tracking-wider uppercase animate-fade-in animate-pulse">
                  ✓ Velora piece added to cart successfully
                </div>
              )}
            </div>

            {/* Brand benefits summary lines */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 text-[10px] font-mono border-t border-white/5 text-zinc-500 uppercase font-semibold">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#c19a6b]" />
                <span>Express courier</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#c19a6b]" />
                <span>Secure checks</span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-[#c19a6b]" />
                <span>Return warranty</span>
              </div>
            </div>

            {/* Specification lists section */}
            <div className="bg-[#101010] p-5 border border-white/5 rounded-sm">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#c19a6b] mb-3">PHYSICAL SPECIFICATIONS</h3>
              <div className="space-y-1.5 font-semibold text-[10px] text-zinc-400 font-mono uppercase">
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span>Weight index:</span>
                  <span className="text-zinc-200">{product.weight_grams} grams (Dense-Weave)</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span>Standard Cut:</span>
                  <span className="text-zinc-200">Boxy Cropped Tailoring</span>
                </div>
                <div className="flex justify-between">
                  <span>Apparel Source:</span>
                  <span className="text-zinc-200">Organic Turkish Combed Cotton</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Reviews and Ratings Section */}
        <div className="border-t border-white/5 pt-16">
          <div className="max-w-4xl">
            <h2 className="text-xl font-black uppercase tracking-widest text-white mb-10 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#c19a6b]" /> ITEM REVIEWS ({productReviews.length})
            </h2>

            {/* New Review Addition form -> ONLY IF LOGGED IN as buyer */}
            {currentUser && currentUser.role === 'buyer' ? (
              <form onSubmit={handleReviewSubmit} className="bg-[#121212] border border-white/10 p-6 rounded-sm mb-12 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#c19a6b]">SUBMIT YOUR STATEMENT</h3>
                
                {/* Star selectors */}
                <div>
                  <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest block mb-2">Item Rating:</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setNewRating(val)}
                        className="text-zinc-500 hover:text-amber-500 cursor-pointer"
                      >
                        <Star className={`w-6 h-6 ${val <= newRating ? 'fill-amber-500 text-amber-500' : 'text-zinc-700'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Comment box */}
                <div>
                  <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest block mb-2">Detailed statement:</label>
                  <textarea
                    rows={3}
                    placeholder="Provide a review of the fit, fabric material weight, stitching luxury, or silhouetting..."
                    value={newComment}
                    required
                    onChange={(e) => setNewComment(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-white/10 p-3.5 text-xs text-zinc-300 placeholder-zinc-700 focus:outline-none focus:border-[#c19a6b]/50 rounded font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#c19a6b] text-black text-[10px] font-bold tracking-widest uppercase hover:bg-[#a37b4b] transition-all cursor-pointer rounded-sm"
                >
                  PUBLISH REVIEW
                </button>
              </form>
            ) : (
              <div className="text-zinc-500 text-xs py-4 px-5 border border-white/5 bg-[#0e0e0e] rounded-sm mb-12 font-semibold">
                ℹ Please switch to the **Farrel Adriansyah (Buyer)** role using the UAS DEMO PANEL above to submit reviews.
              </div>
            )}

            {/* Reviews list */}
            {productReviews.length === 0 ? (
              <p className="text-zinc-600 text-xs uppercase tracking-widest font-mono">No review comments yet for this premium item.</p>
            ) : (
              <div className="space-y-6">
                {productReviews.map((review) => {
                  const reviewer = users.find(u => u.id === review.user_id);
                  return (
                    <div key={review.id} className="border-b border-white/5 pb-6">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-[#eeeeee]">
                            {reviewer ? reviewer.name : "Anonymous Buyer"}
                          </p>
                          <div className="flex gap-0.5 text-amber-500 mt-1">
                            {[...Array(5)].map((_, idx) => (
                              <Star key={idx} className={`w-3 h-3 ${idx < review.rating ? 'fill-amber-500 text-amber-500' : 'text-zinc-800'}`} />
                            ))}
                          </div>
                        </div>
                        <span className="font-mono text-[9px] text-zinc-600 font-bold">{review.created_at}</span>
                      </div>
                      <p className="text-zinc-500 text-xs font-light leading-relaxed mt-1">
                        {review.comment}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
