import React, { useState } from 'react';
import {
  Zap,
  ShieldCheck,
  Truck,
  CreditCard,
  ChevronRight,
  Star,
  Sparkles,
  Flame,
  CheckCircle2,
  Smartphone,
  Laptop,
  Headphones,
  Watch,
  ArrowRight
} from 'lucide-react';
import { Product, CategoryId } from '../types';

interface HeroBannerProps {
  onExploreShop: () => void;
  onExploreDeals: () => void;
  onSelectProduct: (product: Product) => void;
  onSelectCategory?: (categoryId: CategoryId) => void;
  featuredProducts: Product[];
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onExploreShop,
  onExploreDeals,
  onSelectProduct,
  onSelectCategory,
  featuredProducts,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);

  const featured = featuredProducts.slice(0, 3);
  const currentProduct = featured[activeSlide] || featured[0];

  const categoryCards = [
    {
      id: 'smartphones' as CategoryId,
      name: 'Phones',
      desc: 'iPhones, Galaxy & Pixels',
      icon: Smartphone,
      count: '5+ Models',
    },
    {
      id: 'laptops' as CategoryId,
      name: 'Laptops',
      desc: 'MacBook, OLED & Pro Rigs',
      icon: Laptop,
      count: '4+ Models',
    },
    {
      id: 'audio' as CategoryId,
      name: 'Audio',
      desc: 'Noise-Cancelling & Hi-Fi',
      icon: Headphones,
      count: '4+ Models',
    },
    {
      id: 'wearables' as CategoryId,
      name: 'Wearables',
      desc: 'Smartwatches & Fitness',
      icon: Watch,
      count: '3+ Models',
    },
  ];

  const highlights = [
    {
      icon: Zap,
      title: '2-Hour Dubai Express',
      desc: 'Instant courier to Downtown, Marina & all Dubai',
    },
    {
      icon: ShieldCheck,
      title: '100% UAE Official Spec',
      desc: 'Authorized brand warranty on all electronics',
    },
    {
      icon: CreditCard,
      title: '0% Interest Installments',
      desc: 'Split in 4 payments with Tabby & Tamara',
    },
    {
      icon: Truck,
      title: 'Free Delivery Across UAE',
      desc: 'On all technology orders over AED 300',
    },
  ];

  return (
    <div id="hero-banner-section" className="relative p-4 sm:p-6 lg:p-8 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Main Sleek Interface Hero Card */}
        <section className="relative rounded-3xl overflow-hidden bg-[#0a192f] text-white p-6 sm:p-10 lg:p-12 shadow-2xl border border-slate-800">
          {/* Subtle cyan glow gradient */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#00d2ff] via-transparent to-transparent"></div>
          </div>
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#00d2ff]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
            
            {/* Left Column: Headline, Subline & Yellow Shop Now CTA */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#162a4a] border border-[#00d2ff]/30 text-[#00d2ff] text-xs font-bold uppercase tracking-wider shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#00d2ff]" />
                <span>Simsim! Electronics • Dubai Flagships</span>
              </div>

              {/* Exact Requested Headline: “Dubai’s smart electronics store” */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] tracking-tight">
                Dubai’s <span className="text-[#00d2ff]">smart electronics</span> store
              </h1>

              {/* Short Subline */}
              <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Discover flagship smartphones, pro laptops, studio audio, and next-gen wearables with 2-hour express delivery across Dubai and official UAE warranty.
              </p>

              {/* CTAs with bright yellow "Shop now" button as the main call-to-action */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
                <button
                  id="hero-shop-now-btn"
                  onClick={onExploreShop}
                  className="bg-[#FACC15] hover:bg-[#FDE047] active:scale-95 text-[#0A192F] font-extrabold px-8 py-3.5 sm:py-4 rounded-xl shadow-lg shadow-yellow-500/20 hover:shadow-yellow-500/35 transition-all flex items-center justify-center gap-2.5 cursor-pointer text-base sm:text-lg"
                >
                  <span>Shop now</span>
                  <ArrowRight className="w-5 h-5 text-[#0A192F]" />
                </button>

                <button
                  id="hero-deals-btn"
                  onClick={onExploreDeals}
                  className="bg-[#162a4a] hover:bg-[#1f375f] text-white hover:text-[#00d2ff] font-bold px-6 py-3.5 sm:py-4 rounded-xl border border-slate-700 hover:border-[#00d2ff]/60 transition-all flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base"
                >
                  <Flame className="w-4 h-4 text-rose-400" />
                  <span>Flash Deals</span>
                </button>
              </div>

              {/* Micro assurances */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3 text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00d2ff]" />
                  <span>2-Hour Dubai Express</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00d2ff]" />
                  <span>Official UAE Warranty</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00d2ff]" />
                  <span>0% Tabby Installments</span>
                </div>
              </div>
            </div>

            {/* Right Column: Featured Spotlight Card */}
            {currentProduct && (
              <div className="lg:col-span-5">
                <div className="bg-[#162a4a]/95 rounded-2xl p-5 border border-slate-700 shadow-2xl backdrop-blur-md">
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 bg-[#00d2ff] text-[#0a192f] text-xs font-extrabold rounded-lg uppercase tracking-wider">
                      Dubai Spotlight
                    </span>
                    <div className="flex items-center gap-1 text-amber-400 text-xs font-semibold bg-[#0a192f] px-2.5 py-1 rounded-full border border-slate-700">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{currentProduct.rating} ({currentProduct.reviewCount})</span>
                    </div>
                  </div>

                  {/* Image */}
                  <div
                    onClick={() => onSelectProduct(currentProduct)}
                    className="relative group cursor-pointer overflow-hidden rounded-xl bg-white p-4 mb-4 flex items-center justify-center border border-slate-200"
                  >
                    <img
                      src={currentProduct.image}
                      alt={currentProduct.name}
                      className="h-44 sm:h-48 object-contain group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Info */}
                  <div className="space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#00d2ff]">{currentProduct.brand}</p>
                    <h3
                      onClick={() => onSelectProduct(currentProduct)}
                      className="text-base font-bold text-white line-clamp-1 hover:text-[#00d2ff] transition-colors cursor-pointer"
                    >
                      {currentProduct.name}
                    </h3>

                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-extrabold text-[#00d2ff]">
                        AED {currentProduct.priceAED.toLocaleString()}
                      </span>
                      {currentProduct.originalPriceAED && (
                        <span className="text-xs text-slate-400 line-through">
                          AED {currentProduct.originalPriceAED.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <button
                      id="hero-quick-view-btn"
                      onClick={() => onSelectProduct(currentProduct)}
                      className="w-full py-2.5 rounded-lg bg-[#00d2ff] hover:bg-[#38ddff] text-[#0a192f] font-bold text-xs transition-all shadow-md cursor-pointer mt-1"
                    >
                      View Specs & Dubai Stock
                    </button>
                  </div>

                  {/* Slide Selector Dots */}
                  {featured.length > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-4 pt-3 border-t border-slate-700/80">
                      {featured.map((prod, idx) => (
                        <button
                          key={prod.id}
                          onClick={() => setActiveSlide(idx)}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            activeSlide === idx ? 'w-6 bg-[#00d2ff]' : 'w-2 bg-slate-600 hover:bg-slate-500'
                          }`}
                          title={prod.name}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* "Shop by category" row of four cards with icons: Phones, Laptops, Audio, Wearables */}
        <section id="hero-shop-by-category" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0a192f] tracking-tight flex items-center gap-2">
                <span>Shop by Category</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Explore our most popular electronics categories in Dubai</p>
            </div>
            <button
              onClick={onExploreShop}
              className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-[#0a192f] hover:text-[#00d2ff] transition-colors cursor-pointer"
            >
              <span>View All Categories</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {categoryCards.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  id={`hero-category-${cat.id}`}
                  onClick={() => {
                    if (onSelectCategory) {
                      onSelectCategory(cat.id);
                    }
                    onExploreShop();
                  }}
                  className="group relative bg-[#0a192f] hover:bg-[#162a4a] text-white p-4 sm:p-5 rounded-2xl border border-slate-800 hover:border-[#00d2ff]/60 transition-all duration-300 shadow-lg hover:shadow-[#00d2ff]/15 text-left flex flex-col justify-between cursor-pointer"
                >
                  <div className="flex items-center justify-between w-full mb-3">
                    <div className="p-3 rounded-xl bg-[#162a4a] group-hover:bg-[#0a192f] text-[#00d2ff] border border-[#00d2ff]/20 group-hover:border-[#00d2ff]/50 transition-all group-hover:scale-110 shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="w-7 h-7 rounded-full bg-[#162a4a] group-hover:bg-[#00d2ff] text-slate-400 group-hover:text-[#0a192f] flex items-center justify-center transition-colors">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#00d2ff] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                      {cat.desc}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-[#00d2ff]">{cat.count}</span>
                    <span className="text-emerald-400 text-[10px]">2-Hr Delivery</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 4 Feature Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-start gap-3.5 transition-all hover:shadow-md hover:border-slate-200"
              >
                <div className="p-2.5 rounded-xl bg-[#0a192f] text-[#00d2ff] shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
