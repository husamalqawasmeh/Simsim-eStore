import React from 'react';
import { Sparkles, Flame, ArrowRight, Tag, Clock, Zap, Percent } from 'lucide-react';

interface DealsOfTheWeekBannerProps {
  onShopDeals: () => void;
}

export const DealsOfTheWeekBanner: React.FC<DealsOfTheWeekBannerProps> = ({
  onShopDeals,
}) => {
  return (
    <section id="deals-of-the-week-banner" className="py-8 sm:py-12 bg-[#06101e] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Colourful Hero-Grade Banner Container */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#00d2ff]/30 bg-gradient-to-r from-[#0a192f] via-[#112347] to-[#1e1b4b] p-6 sm:p-10 lg:p-12 text-white">
          
          {/* Vivid Ambient Gradient Orbs */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-gradient-to-br from-[#00d2ff]/30 via-indigo-500/20 to-pink-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-gradient-to-tr from-yellow-400/25 via-amber-500/20 to-transparent rounded-full blur-3xl pointer-events-none" />

          {/* Grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Info Column */}
            <div className="lg:col-span-8 space-y-4 sm:space-y-5 text-center lg:text-left">
              
              {/* Badges row */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-red-500 to-rose-600 text-white text-xs font-black uppercase tracking-wider shadow-md animate-pulse">
                  <Flame className="w-3.5 h-3.5 fill-white" />
                  <span>Exclusive Weekly Drop</span>
                </span>

                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#162a4a] border border-[#00d2ff]/40 text-[#00d2ff] text-xs font-bold uppercase tracking-wider">
                  <Percent className="w-3.5 h-3.5" />
                  <span>Up to 40% OFF</span>
                </span>

                <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-bold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Ends Sunday 11:59 PM</span>
                </span>
              </div>

              {/* Banner Headline: "Deals of the week" */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight">
                Deals of the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] via-[#60a5fa] to-[#facc15]">week</span>
              </h2>

              {/* Subtitle */}
              <p className="text-sm sm:text-base md:text-lg text-slate-200 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Save big on premium tech in Dubai! Exclusive markdowns on flagship smartphones, OLED laptops, studio noise-cancelling headphones, and gaming gear with official UAE warranty.
              </p>

              {/* Key value chips */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 text-xs sm:text-sm text-slate-300 pt-1">
                <div className="flex items-center gap-1.5 bg-[#0a192f]/80 px-3 py-1.5 rounded-lg border border-slate-700">
                  <Zap className="w-4 h-4 text-[#00d2ff]" />
                  <span>2-Hour Express Delivery</span>
                </div>
                <div className="flex items-center gap-1.5 bg-[#0a192f]/80 px-3 py-1.5 rounded-lg border border-slate-700">
                  <Tag className="w-4 h-4 text-yellow-400" />
                  <span>Extra 5% with code <strong className="text-white font-mono">SIMSIM5</strong></span>
                </div>
              </div>

              {/* Standout Button */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <button
                  id="deals-of-the-week-btn"
                  onClick={onShopDeals}
                  className="bg-[#FACC15] hover:bg-[#FDE047] active:scale-95 text-[#0A192F] font-black text-base sm:text-lg px-8 py-3.5 sm:py-4 rounded-2xl shadow-xl shadow-yellow-500/25 hover:shadow-yellow-500/40 transition-all flex items-center justify-center gap-3 cursor-pointer group"
                >
                  <span>Shop Deals of the Week</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-[#0A192F]" />
                </button>
              </div>

            </div>

            {/* Right Visual / Promo Teaser Card */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-full max-w-sm bg-gradient-to-b from-[#162a4a]/90 to-[#0a192f]/95 p-6 rounded-2xl border border-[#00d2ff]/40 shadow-2xl backdrop-blur-md text-center">
                
                {/* Floating promo badge */}
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-red-600 to-amber-500 text-white font-black text-xs px-4 py-1 rounded-full uppercase tracking-wider shadow-lg">
                  ⚡ Dubai Super Savings
                </div>

                <div className="mt-2 space-y-3">
                  <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-[#00d2ff]">
                    SAVE UP TO AED 1,200
                  </div>
                  <p className="text-xs text-slate-300">
                    Includes Apple iPhone 16 Pro Max, Sony WH-1000XM5, PlayStation 5 Pro, & Marshall Speakers.
                  </p>

                  <div className="pt-3 border-t border-slate-700/80 flex items-center justify-between text-xs text-slate-300">
                    <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                      <span>●</span> Live in Stock
                    </span>
                    <span className="font-mono text-[#00d2ff] font-bold">AED 0 Delivery Fee</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
