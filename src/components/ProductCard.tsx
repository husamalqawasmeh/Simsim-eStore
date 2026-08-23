import React from 'react';
import { Star, ShoppingCart, Heart, Eye, Zap } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) => {
  const discountPercent = product.originalPriceAED
    ? Math.round(
        ((product.originalPriceAED - product.priceAED) / product.originalPriceAED) * 100
      )
    : 0;

  return (
    <div
      id={`product-card-${product.id}`}
      className="group bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-xl hover:border-[#00d2ff]/40 hover:-translate-y-1 transition-all duration-300 relative"
    >
      {/* Top badges & Wishlist */}
      <div className="flex items-start justify-between gap-2 mb-2 z-10">
        <div className="flex flex-wrap items-center gap-1.5">
          {discountPercent > 0 && (
            <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
              -{discountPercent}%
            </span>
          )}
          {product.tag && (
            <span className="bg-[#0a192f] text-[#00d2ff] text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
              {product.tag}
            </span>
          )}
        </div>

        <button
          id={`wishlist-btn-${product.id}`}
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

      {/* Image stage */}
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

        {/* Quick View Hover Action */}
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

      {/* Details */}
      <div className="space-y-2 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="text-[11px] font-bold text-[#007aff] uppercase tracking-wider">{product.brand}</span>
            <div className="flex items-center gap-1 bg-amber-50 px-1.5 py-0.5 rounded text-amber-700 font-semibold text-[11px]">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{product.rating.toFixed(1)}</span>
            </div>
          </div>

          <h3
            onClick={() => onSelectProduct(product)}
            className="font-bold text-sm sm:text-base text-slate-900 line-clamp-1 hover:text-[#007aff] transition-colors cursor-pointer"
            title={product.name}
          >
            {product.name}
          </h3>

          <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{product.shortSpec || product.description}</p>
        </div>

        {/* Dubai Express indicator */}
        {product.isExpressDubaiDelivery && (
          <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md w-fit">
            <Zap className="w-2.5 h-2.5 text-emerald-600 fill-emerald-600" />
            <span>2-Hr Dubai Express</span>
          </div>
        )}

        {/* Price and Cart button */}
        <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 mt-1">
          <div>
            <span className="text-base sm:text-lg font-extrabold text-[#0a192f] block leading-tight">
              AED {product.priceAED.toLocaleString()}
            </span>
            {product.originalPriceAED && (
              <span className="block text-[11px] text-slate-400 line-through">
                AED {product.originalPriceAED.toLocaleString()}
              </span>
            )}
          </div>

          <button
            id={`add-to-cart-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="bg-[#0a192f] hover:bg-[#00d2ff] text-white hover:text-[#0a192f] active:scale-95 font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs transition-all duration-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            title="Add to Cart"
            aria-label="Add to Cart"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};

