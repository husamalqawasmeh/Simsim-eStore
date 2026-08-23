import React from 'react';
import { Star, ShoppingCart, Heart, Eye, Zap, Sparkles, Check, Flame } from 'lucide-react';
import { Product } from '../types';

interface FeaturedProductsProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onViewAll?: () => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  wishlistIds,
  onToggleWishlist,
  onViewAll,
}) => {
  return (
    <section id="featured-products-section" className="py-12 sm:py-16 bg-[#06101e] border-t border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#162a4a] border border-[#00d2ff]/30 text-[#00d2ff] text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#00d2ff]" />
              <span>Curated Technology • Dubai Official</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Featured products
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-1 max-w-2xl">
              Dubai’s most sought-after electronics: smartphones, laptops, audio, wearables, and power accessories with authentic UAE warranty.
            </p>
          </div>

          {onViewAll && (
            <button
              id="featured-view-all-btn"
              onClick={onViewAll}
              className="self-start sm:self-auto text-xs sm:text-sm font-bold text-[#00d2ff] hover:text-[#5ce1e6] flex items-center gap-1.5 py-2 px-4 rounded-xl bg-[#162a4a] border border-slate-700 hover:border-[#00d2ff]/50 transition-all cursor-pointer shadow-sm"
            >
              <span>Explore All Catalog</span>
              <span>→</span>
            </button>
          )}
        </div>

        {/* Responsive Grid of 8 Product Cards: Stack 1 or 2 per row on mobile, 3 on md, 4 on lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {products.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const hasSaleBadge = product.isSale || product.id === 'prod-2' || product.id === 'prod-14';

            return (
              <div
                key={product.id}
                id={`featured-card-${product.id}`}
                className="group bg-white rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 border border-slate-100 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Top Row: Sale Badge, Category Tag & Wishlist */}
                <div className="flex items-start justify-between gap-2 mb-2.5 z-10">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {/* Small Red "Sale" Badge */}
                    {hasSaleBadge ? (
                      <span className="inline-flex items-center gap-1 bg-red-600 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-md uppercase tracking-wider shadow-xs animate-pulse">
                        <Flame className="w-3 h-3 fill-white" />
                        <span>Sale</span>
                      </span>
                    ) : (
                      product.tag && (
                        <span className="bg-[#0a192f] text-[#00d2ff] text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                          {product.tag}
                        </span>
                      )
                    )}

                    {product.isExpressDubaiDelivery && (
                      <span className="hidden sm:inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                        <Zap className="w-2.5 h-2.5 fill-emerald-600" />
                        <span>2-Hr</span>
                      </span>
                    )}
                  </div>

                  {/* Wishlist Button */}
                  <button
                    id={`featured-wishlist-${product.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product);
                    }}
                    className={`p-2 rounded-full transition-all cursor-pointer ${
                      isWishlisted
                        ? 'bg-rose-50 text-rose-500'
                        : 'bg-slate-100/80 text-slate-400 hover:text-rose-500 hover:bg-rose-50'
                    }`}
                    title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                    aria-label="Wishlist"
                  >
                    <Heart
                      className={`w-4 h-4 transition-transform active:scale-125 ${
                        isWishlisted ? 'fill-rose-500 text-rose-500' : ''
                      }`}
                    />
                  </button>
                </div>

                {/* Product Image Stage with Gentle Hover Zoom & Quick View */}
                <div
                  onClick={() => onSelectProduct(product)}
                  className="h-44 sm:h-48 bg-slate-50/90 rounded-xl mb-3.5 flex items-center justify-center relative overflow-hidden cursor-pointer group-hover:bg-slate-100/80 transition-colors p-3"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain group-hover:scale-108 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />

                  {/* Quick View Hover Trigger */}
                  <div className="absolute inset-0 bg-[#0a192f]/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProduct(product);
                      }}
                      className="py-1.5 px-3.5 rounded-lg bg-[#0a192f] text-[#00d2ff] text-xs font-bold shadow-lg hover:bg-[#162a4a] transition-colors flex items-center gap-1.5 cursor-pointer backdrop-blur-xs"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>
                  </div>
                </div>

                {/* Card Content: Name, Rating, One-Line Spec, Price, Add to Cart */}
                <div className="space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Brand & Star Rating */}
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                      <span className="text-[11px] font-bold text-[#007aff] uppercase tracking-wider">
                        {product.brand}
                      </span>
                      
                      {/* Star rating */}
                      <div className="flex items-center gap-1 bg-amber-50 px-1.5 py-0.5 rounded text-amber-700 font-semibold text-[11px]">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span>{product.rating.toFixed(1)}</span>
                        <span className="text-[10px] text-slate-400 font-normal">({product.reviewCount})</span>
                      </div>
                    </div>

                    {/* Product Name */}
                    <h3
                      onClick={() => onSelectProduct(product)}
                      className="font-bold text-sm sm:text-base text-slate-900 line-clamp-1 hover:text-[#007aff] transition-colors cursor-pointer"
                      title={product.name}
                    >
                      {product.name}
                    </h3>

                    {/* One-Line Spec */}
                    <p className="text-xs text-slate-500 font-medium line-clamp-1 mt-1 bg-slate-50 py-1 px-2 rounded-md border border-slate-100">
                      {product.shortSpec || product.description}
                    </p>
                  </div>

                  {/* Price & Add to Cart Button */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 mt-2">
                    <div>
                      <div className="text-base sm:text-lg font-extrabold text-[#0a192f] leading-none">
                        AED {product.priceAED.toLocaleString()}
                      </div>
                      {product.originalPriceAED && (
                        <span className="text-[11px] text-slate-400 line-through">
                          AED {product.originalPriceAED.toLocaleString()}
                        </span>
                      )}
                    </div>

                    {/* Add to Cart Button */}
                    <button
                      id={`featured-add-cart-${product.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(product);
                      }}
                      className="bg-[#0a192f] hover:bg-[#00d2ff] text-white hover:text-[#0a192f] active:scale-95 font-bold text-xs sm:text-sm px-3.5 py-2 sm:py-2.5 rounded-xl shadow-sm transition-all duration-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Add to cart</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
