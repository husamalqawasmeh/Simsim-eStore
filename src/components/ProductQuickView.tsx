import React, { useState } from 'react';
import {
  X,
  Star,
  Zap,
  ShieldCheck,
  Truck,
  Check,
  Plus,
  Minus,
  ShoppingCart,
  Heart,
  Share2,
  MapPin
} from 'lucide-react';
import { Product } from '../types';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, selectedColor?: string) => void;
  onBuyNow: (product: Product, quantity: number, selectedColor?: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onShare: (product: Product) => void;
}

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
  isWishlisted,
  onToggleWishlist,
  onShare,
}) => {
  if (!product) return null;

  const [selectedImage, setSelectedImage] = useState<string>(product.image);
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors && product.colors.length > 0 ? product.colors[0].name : ''
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'features'>('specs');

  const discountPercent = product.originalPriceAED
    ? Math.round(
        ((product.originalPriceAED - product.priceAED) / product.originalPriceAED) * 100
      )
    : 0;

  return (
    <div
      id="product-quick-view-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200"
    >
      <div
        className="relative bg-white text-slate-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="close-quick-view-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8">
          
          {/* Left Column: Image Gallery */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="relative h-72 sm:h-80 w-full rounded-2xl bg-slate-50 p-6 flex items-center justify-center border border-slate-200/80">
              <img
                src={selectedImage}
                alt={product.name}
                className="max-h-full max-w-full object-contain transition-all duration-300"
                referrerPolicy="no-referrer"
              />
              {product.tag && (
                <span className="absolute top-3 left-3 px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-lg uppercase tracking-wider shadow-sm">
                  {product.tag}
                </span>
              )}
            </div>

            {/* Thumbnails */}
            {product.gallery && product.gallery.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {product.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`h-16 w-16 rounded-xl bg-slate-50 p-1 border-2 transition-all cursor-pointer shrink-0 ${
                      selectedImage === img ? 'border-blue-600 shadow-sm' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumb ${idx}`}
                      className="h-full w-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Dubai Pickup guarantee card */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/90 text-xs space-y-2">
              <div className="flex items-center gap-2 text-emerald-700 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{product.warranty}</span>
              </div>
              <div className="flex items-center gap-2 text-blue-700 font-semibold">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span>Available for 30-min pickup at Dubai Mall Showroom</span>
              </div>
            </div>
          </div>

          {/* Right Column: Product Info & Buy Controls */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-5">
            
            {/* Header info */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
                  {product.brand} • Authentic UAE Stock
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onShare(product)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                    title="Share product"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onToggleWishlist(product)}
                    className={`p-1.5 rounded-lg cursor-pointer ${
                      isWishlisted ? 'text-rose-500 bg-rose-50' : 'text-slate-400 hover:text-rose-500 hover:bg-slate-100'
                    }`}
                    title="Wishlist"
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
                  </button>
                </div>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                {product.name}
              </h2>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1 text-amber-500 font-bold text-sm bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>{product.rating}</span>
                </div>
                <span className="text-xs text-slate-500">Based on {product.reviewCount} customer reviews in UAE</span>
              </div>
            </div>

            {/* Price section */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    AED {product.priceAED.toLocaleString()}
                  </span>
                  {product.originalPriceAED && (
                    <span className="text-base text-slate-400 line-through">
                      AED {product.originalPriceAED.toLocaleString()}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">Price includes 5% UAE VAT & customs clearance</p>
              </div>

              {discountPercent > 0 && (
                <span className="px-3 py-1 bg-rose-600 text-white text-xs font-bold rounded-xl shadow-xs">
                  Save AED {((product.originalPriceAED || 0) - product.priceAED).toLocaleString()} ({discountPercent}% OFF)
                </span>
              )}
            </div>

            {/* Color variants picker (if available) */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Color Variant: <strong className="text-slate-900 font-bold">{selectedColor}</strong>
                </label>
                <div className="flex items-center gap-2.5">
                  {product.colors.map((col) => (
                    <button
                      key={col.name}
                      onClick={() => setSelectedColor(col.name)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                        selectedColor === col.name
                          ? 'border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-500/20'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span>{col.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Description & Technical Specs Tabs */}
            <div>
              <div className="flex items-center border-b border-slate-200 gap-4 mb-3">
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`pb-2 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'specs'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Technical Specs
                </button>
                <button
                  onClick={() => setActiveTab('features')}
                  className={`pb-2 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'features'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Overview & Key Features
                </button>
              </div>

              {activeTab === 'specs' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex flex-col">
                      <span className="text-slate-400 font-medium text-[10px] uppercase tracking-wider">{key}</span>
                      <span className="text-slate-900 font-semibold mt-0.5">{val}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2 text-xs text-slate-600">
                  <p className="leading-relaxed">{product.description}</p>
                  <div className="space-y-1.5 pt-2">
                    {product.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span className="text-slate-800 font-medium">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quantity and Actions */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-center gap-3">
                {/* Quantity adjuster */}
                <div className="flex items-center border border-slate-300 rounded-xl bg-slate-50 p-1">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-700 cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold text-slate-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-700 cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  id="modal-add-cart-btn"
                  onClick={() => {
                    onAddToCart(product, quantity, selectedColor);
                  }}
                  className="flex-1 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to Cart (AED {(product.priceAED * quantity).toLocaleString()})</span>
                </button>

                {/* Instant Buy Now */}
                <button
                  id="modal-buy-now-btn"
                  onClick={() => {
                    onBuyNow(product, quantity, selectedColor);
                  }}
                  className="py-3 px-5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-md shadow-blue-600/30"
                >
                  <Zap className="w-4 h-4 fill-white" />
                  <span>Buy Now</span>
                </button>
              </div>

              {/* Express delivery note */}
              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                  <Zap className="w-3.5 h-3.5 fill-emerald-600" />
                  Ready for 2-Hour Dubai Courier Dispatch
                </span>
                <span>Stock in UAE: <strong>{product.stock} units</strong></span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
