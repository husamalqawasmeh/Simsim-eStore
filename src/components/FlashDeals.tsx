import React, { useState, useEffect } from 'react';
import { Flame, Clock, Zap, ShoppingCart, Eye, ArrowRight } from 'lucide-react';
import { FlashDeal, Product } from '../types';

interface FlashDealsProps {
  deals: FlashDeal[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const FlashDeals: React.FC<FlashDealsProps> = ({
  deals,
  onSelectProduct,
  onAddToCart,
}) => {
  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 36,
    seconds: 48,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="deals-section" className="py-10 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Header with live timer in Sleek style */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0a192f] p-6 rounded-3xl border border-slate-800 text-white shadow-xl">
          <div className="flex items-center gap-3.5">
            <div className="p-3 bg-[#162a4a] rounded-2xl border border-[#00d2ff]/30 text-[#00d2ff]">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#00d2ff]">
                  Simsim! Dubai Exclusive
                </span>
                <span className="px-2 py-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full">
                  LIMITED STOCK
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Featured Tech Deals
              </h2>
            </div>
          </div>

          {/* Countdown Clock Box */}
          <div className="flex items-center gap-2 sm:gap-3 bg-[#162a4a] px-4 py-2.5 rounded-2xl border border-slate-700 self-start md:self-auto">
            <Clock className="w-4 h-4 text-[#00d2ff] shrink-0" />
            <span className="text-xs text-slate-300 font-medium">Offer ends in:</span>
            
            <div className="flex items-center gap-1 font-mono text-sm font-bold">
              <span className="bg-[#0a192f] text-white px-2 py-1 rounded-lg border border-slate-700">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-[#00d2ff] font-bold">:</span>
              <span className="bg-[#0a192f] text-white px-2 py-1 rounded-lg border border-slate-700">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-[#00d2ff] font-bold">:</span>
              <span className="bg-[#00d2ff] text-[#0a192f] font-extrabold px-2 py-1 rounded-lg">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {deals.map((deal) => {
            const product = deal.product;
            const progressPercent = Math.round((deal.soldCount / deal.totalStock) * 100);

            return (
              <div
                key={deal.id}
                id={`deal-card-${deal.id}`}
                className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md hover:border-[#00d2ff]/50 transition-all group"
              >
                {/* Discount Badge */}
                <div className="flex items-start justify-between gap-1 mb-2">
                  <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                    <Flame className="w-3 h-3 fill-white" />
                    -{deal.discountPercentage}% OFF
                  </span>
                  {product.isExpressDubaiDelivery && (
                    <span className="bg-[#0a192f] text-[#00d2ff] text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                      <Zap className="w-2.5 h-2.5 fill-[#00d2ff]" />
                      2-Hr Dubai
                    </span>
                  )}
                </div>

                {/* Product Image */}
                <div
                  onClick={() => onSelectProduct(product)}
                  className="h-44 sm:h-48 rounded-xl bg-slate-50 p-3 mb-3 overflow-hidden cursor-pointer flex items-center justify-center relative group-hover:bg-slate-100/70 transition-colors"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-[#0a192f]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProduct(product);
                      }}
                      className="py-1.5 px-3 rounded-lg bg-[#0a192f] text-[#00d2ff] text-xs font-bold shadow-lg hover:bg-[#162a4a] transition-colors flex items-center gap-1.5 cursor-pointer backdrop-blur-xs"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>
                  </div>
                </div>

                {/* Product Details */}
                <div className="space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-[#007aff] uppercase tracking-wider">
                      {product.brand}
                    </span>
                    <h3
                      onClick={() => onSelectProduct(product)}
                      className="text-sm font-bold text-slate-800 line-clamp-1 hover:text-[#007aff] transition-colors cursor-pointer"
                    >
                      {product.name}
                    </h3>
                  </div>

                  {/* Price */}
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-bold text-[#0a192f]">
                        AED {product.priceAED.toLocaleString()}
                      </span>
                      {product.originalPriceAED && (
                        <span className="text-xs text-slate-400 line-through">
                          AED {product.originalPriceAED.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Stock progress bar */}
                  <div className="space-y-1 pt-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-500">Claimed: <strong className="text-slate-800">{deal.soldCount}</strong></span>
                      <span className="text-red-500 font-semibold text-[10px]">{deal.totalStock - deal.soldCount} left in Dubai</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-red-500 to-[#00d2ff] rounded-full transition-all duration-500"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    id={`deal-add-cart-btn-${deal.id}`}
                    onClick={() => onAddToCart(product)}
                    className="w-full mt-2 py-2.5 px-3 rounded-xl bg-[#0a192f] hover:bg-[#00d2ff] hover:text-[#0a192f] text-[#00d2ff] text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>Claim Deal</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
