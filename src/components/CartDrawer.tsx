import React, { useState } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShoppingBag,
  Zap,
  ShieldCheck,
  Tag,
  Check,
  Truck
} from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotalAED = items.reduce(
    (sum, item) => sum + item.product.priceAED * item.quantity,
    0
  );

  // Discount calculation
  let discountAED = 0;
  if (appliedCoupon === 'SIMSIM10') {
    discountAED = Math.round(subtotalAED * 0.1);
  } else if (appliedCoupon === 'DUBAIEXPRESS') {
    discountAED = Math.min(100, Math.round(subtotalAED * 0.05));
  }

  // Free shipping threshold AED 300
  const freeShippingThreshold = 300;
  const isFreeShipping = subtotalAED >= freeShippingThreshold || appliedCoupon === 'DUBAIEXPRESS';
  const shippingFeeAED = subtotalAED === 0 ? 0 : isFreeShipping ? 0 : 25;

  const totalAED = Math.max(0, subtotalAED - discountAED + shippingFeeAED);
  const vatAmountAED = Math.round((totalAED / 1.05) * 0.05); // 5% UAE standard VAT included in total

  const progressPercent = Math.min(100, Math.round((subtotalAED / freeShippingThreshold) * 100));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (code === 'SIMSIM10' || code === 'DUBAIEXPRESS' || code === 'VOLT10') {
      setAppliedCoupon(code === 'VOLT10' ? 'SIMSIM10' : code);
      setCouponError(null);
    } else {
      setCouponError('Invalid promo code. Try "SIMSIM10" for 10% off!');
    }
  };

  return (
    <div
      id="cart-drawer-overlay"
      className="fixed inset-0 z-50 overflow-hidden bg-slate-950/70 backdrop-blur-sm flex justify-end animate-in fade-in duration-200"
    >
      <div
        className="w-full max-w-md bg-white text-slate-900 h-full flex flex-col shadow-2xl border-l border-slate-200 animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-blue-600/30 text-blue-400 border border-blue-500/30">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base sm:text-lg">Your Tech Cart</h2>
              <p className="text-xs text-slate-400">
                {items.length} {items.length === 1 ? 'item' : 'items'} • UAE Official
              </p>
            </div>
          </div>

          <button
            id="close-cart-btn"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="p-3.5 bg-blue-50/80 border-b border-blue-100 text-xs">
          <div className="flex items-center justify-between mb-1.5 font-semibold text-blue-900">
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-blue-600" />
              {isFreeShipping ? (
                <span className="text-emerald-700 font-bold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Free UAE Delivery Unlocked!
                </span>
              ) : (
                <span>Add AED {(freeShippingThreshold - subtotalAED).toLocaleString()} for Free Delivery</span>
              )}
            </span>
            <span className="text-blue-700 font-bold">{progressPercent}%</span>
          </div>
          <div className="w-full h-2 bg-blue-200/60 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                isFreeShipping ? 'bg-emerald-500' : 'bg-blue-600'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {items.length > 0 ? (
            items.map((item) => (
              <div
                key={item.product.id}
                id={`cart-item-${item.product.id}`}
                className="flex gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/90 relative group hover:border-blue-200 transition-colors"
              >
                {/* Product Thumbnail */}
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-20 object-contain rounded-xl bg-white p-1.5 border border-slate-200 shrink-0"
                  referrerPolicy="no-referrer"
                />

                {/* Details */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <span className="text-[10px] font-extrabold uppercase text-blue-600">
                        {item.product.brand}
                      </span>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-slate-400 hover:text-rose-600 transition-colors p-1 cursor-pointer"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h4 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">
                      {item.product.name}
                    </h4>

                    {item.selectedColor && (
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Color: <strong className="text-slate-700">{item.selectedColor}</strong>
                      </p>
                    )}
                  </div>

                  {/* Price & Quantity Adjuster */}
                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-200/60">
                    <span className="text-xs font-extrabold text-slate-900">
                      AED {(item.product.priceAED * item.quantity).toLocaleString()}
                    </span>

                    <div className="flex items-center bg-white border border-slate-300 rounded-lg p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1 hover:bg-slate-100 rounded text-slate-600 cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-slate-800">{item.quantity}</span>
                      <button
                        onClick={() =>
                          onUpdateQuantity(
                            item.product.id,
                            Math.min(item.product.stock, item.quantity + 1)
                          )
                        }
                        className="p-1 hover:bg-slate-100 rounded text-slate-600 cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-base">Your cart is empty</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-xs">
                  Browse our curated Dubai flagship electronics and add products to start checkout.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer & Checkout Area */}
        {items.length > 0 && (
          <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 space-y-3">
            
            {/* Promo Code Form */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  id="coupon-code-input"
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Promo Code (e.g. SIMSIM10)"
                  className="w-full pl-8 pr-3 py-2 bg-white text-slate-900 placeholder-slate-400 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                <Tag className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
              </div>
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Apply
              </button>
            </form>

            {appliedCoupon && (
              <div className="flex items-center justify-between text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                <span className="flex items-center gap-1 font-semibold">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Code '{appliedCoupon}' active
                </span>
                <button
                  onClick={() => setAppliedCoupon(null)}
                  className="text-rose-600 hover:underline text-[11px] font-bold"
                >
                  Remove
                </button>
              </div>
            )}

            {couponError && (
              <p className="text-[11px] text-rose-600 font-medium">{couponError}</p>
            )}

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs text-slate-600 pt-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">AED {subtotalAED.toLocaleString()}</span>
              </div>

              {discountAED > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Special Discount</span>
                  <span>-AED {discountAED.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Delivery (Dubai & UAE)</span>
                <span>
                  {shippingFeeAED === 0 ? (
                    <strong className="text-emerald-600 font-bold">FREE</strong>
                  ) : (
                    `AED ${shippingFeeAED}`
                  )}
                </span>
              </div>

              <div className="flex justify-between text-[11px] text-slate-400">
                <span>Includes 5% UAE VAT</span>
                <span>AED {vatAmountAED.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-sm sm:text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                <span>Total Amount</span>
                <span className="text-blue-700">AED {totalAED.toLocaleString()}</span>
              </div>
            </div>

            {/* Checkout Action Button */}
            <button
              id="cart-proceed-checkout-btn"
              onClick={onProceedToCheckout}
              className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-white" />
              <span>Proceed to Express Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Secure UAE Payment • 2-Hour Express Dispatch</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
