import React from 'react';
import {
  X,
  Heart,
  ShoppingCart,
  Trash2,
  Zap,
  ArrowRight
} from 'lucide-react';
import { Product } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveFromWishlist,
  onAddToCart,
  onSelectProduct,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="wishlist-drawer-overlay"
      className="fixed inset-0 z-50 overflow-hidden bg-slate-950/70 backdrop-blur-sm flex justify-end animate-in fade-in duration-200"
    >
      <div
        className="w-full max-w-md bg-white text-slate-900 h-full flex flex-col shadow-2xl border-l border-slate-200 animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
              <Heart className="w-5 h-5 fill-rose-400" />
            </div>
            <div>
              <h2 className="font-bold text-lg">Saved Wishlist</h2>
              <p className="text-xs text-slate-400">
                {wishlistProducts.length} {wishlistProducts.length === 1 ? 'item' : 'items'} saved
              </p>
            </div>
          </div>

          <button
            id="close-wishlist-btn"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close wishlist"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {wishlistProducts.length > 0 ? (
            wishlistProducts.map((product) => (
              <div
                key={product.id}
                className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex gap-3 items-center justify-between hover:border-blue-300 transition-colors"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="w-16 h-16 object-contain rounded-xl bg-white p-1 border border-slate-200 cursor-pointer shrink-0"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold text-blue-600 uppercase">{product.brand}</span>
                  <h4
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="text-xs font-bold text-slate-900 line-clamp-1 hover:text-blue-600 transition-colors cursor-pointer"
                  >
                    {product.name}
                  </h4>
                  <p className="text-xs font-extrabold text-slate-900 mt-1">
                    AED {product.priceAED.toLocaleString()}
                  </p>
                </div>

                <div className="flex flex-col gap-1.5 shrink-0">
                  <button
                    onClick={() => onAddToCart(product)}
                    className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-xs transition-colors cursor-pointer"
                    title="Move to Cart"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onRemoveFromWishlist(product)}
                    className="p-2 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 transition-colors cursor-pointer"
                    title="Remove"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-14 h-14 rounded-full bg-rose-50 text-rose-400 flex items-center justify-center">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-slate-800 text-base">Your Wishlist is Empty</h3>
              <p className="text-xs text-slate-500 max-w-xs">
                Click the heart icon on any smartphone, laptop, or gadget to save it here for later.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
