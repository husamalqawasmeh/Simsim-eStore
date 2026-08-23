import React from 'react';
import { ShieldCheck, Award, Truck, RotateCcw, Banknote, Sparkles } from 'lucide-react';

export const WhyShopWithUs: React.FC = () => {
  const benefits = [
    {
      id: 'genuine-products',
      icon: ShieldCheck,
      title: 'Genuine products',
      desc: '100% authentic sealed UAE stock',
      highlight: 'Official Agent',
      accentColor: 'text-[#00d2ff]',
      bgGlow: 'from-[#00d2ff]/15 to-transparent',
    },
    {
      id: 'warranty',
      icon: Award,
      title: '1 year warranty',
      desc: 'Official manufacturer & brand coverage',
      highlight: 'Authorized',
      accentColor: 'text-amber-400',
      bgGlow: 'from-amber-400/15 to-transparent',
    },
    {
      id: 'free-delivery',
      icon: Truck,
      title: 'Free UAE delivery',
      desc: 'Fast express shipping across all Emirates',
      highlight: '2-Hr in Dubai',
      accentColor: 'text-emerald-400',
      bgGlow: 'from-emerald-400/15 to-transparent',
    },
    {
      id: 'easy-returns',
      icon: RotateCcw,
      title: 'Easy 7-day returns',
      desc: 'Hassle-free replacement & return policy',
      highlight: 'Zero Stress',
      accentColor: 'text-indigo-400',
      bgGlow: 'from-indigo-400/15 to-transparent',
    },
    {
      id: 'cod',
      icon: Banknote,
      title: 'Cash on Delivery',
      desc: 'Pay at doorstep with cash or card',
      highlight: 'COD Available',
      accentColor: 'text-[#FACC15]',
      bgGlow: 'from-yellow-400/15 to-transparent',
    },
  ];

  return (
    <section id="why-shop-with-us-section" className="py-10 sm:py-14 bg-[#0a192f] text-white border-t border-b border-slate-800 relative overflow-hidden">
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-40 bg-[#00d2ff]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-40 bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#162a4a] border border-[#00d2ff]/30 text-[#00d2ff] text-xs font-bold uppercase tracking-wider mb-2.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Simsim! Promise</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Why shop with us
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
            Built for smart shoppers in Dubai and across the UAE with trusted electronics and verified local support.
          </p>
        </div>

        {/* 5-Benefit Responsive Strip / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                id={`why-shop-${item.id}`}
                className="group relative bg-[#162a4a]/80 hover:bg-[#162a4a] p-4 sm:p-5 rounded-2xl border border-slate-700/80 hover:border-[#00d2ff]/50 transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Top Row: Icon & Tag */}
                <div className="flex items-center justify-between mb-3.5">
                  <div className={`w-11 h-11 rounded-xl bg-[#0a192f] border border-slate-700 group-hover:border-[#00d2ff]/40 flex items-center justify-center ${item.accentColor} transition-transform group-hover:scale-110 shadow-inner`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-[#0a192f] px-2 py-0.5 rounded-full border border-slate-700">
                    {item.highlight}
                  </span>
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#00d2ff] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Micro accent line */}
                <div className="mt-3.5 pt-2 border-t border-slate-700/50 flex items-center gap-1.5 text-[11px] text-[#00d2ff] font-semibold">
                  <span>✓ 100% Guaranteed</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
