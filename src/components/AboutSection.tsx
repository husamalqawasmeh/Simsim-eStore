import React from 'react';
import {
  ShieldCheck,
  Zap,
  Award,
  Users,
  Building2,
  CheckCircle,
  Truck,
  Sparkles
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const stats = [
    { label: 'Authentic Tech Delivered in UAE', value: '150,000+' },
    { label: 'Dubai Express Delivery Avg Time', value: '48 Mins' },
    { label: 'Flagship Showroom Experience', value: '3 Hubs' },
    { label: 'Customer Trust Rating', value: '4.9 / 5.0' },
  ];

  const pillars = [
    {
      icon: ShieldCheck,
      title: '100% Genuine UAE Inventory',
      desc: 'Zero grey market or refurbished units. Every item is sourced directly from authorized regional distributors with manufacturer backed warranty.',
    },
    {
      icon: Zap,
      title: 'Ultra-Fast Dubai Logistics',
      desc: 'Our dedicated Dubai dispatch fleet guarantees 2-hour courier drop-offs across Downtown, Marina, Business Bay, JBR, Palm Jumeirah, and beyond.',
    },
    {
      icon: Award,
      title: 'Authorized Brand Partner',
      desc: 'Official retailer for Apple, Sony, Samsung, Asus ROG, Bose, DJI, and Nintendo. Experience pristine displays and expert tech consultations.',
    },
    {
      icon: Users,
      title: 'Expert Dubai Tech Concierge',
      desc: 'Our bilingual team (Arabic & English) assists with data transfers, custom gaming PC builds, and camera rig setups on demand.',
    },
  ];

  return (
    <section id="about-section" className="py-16 bg-[#0a192f] text-white border-b border-slate-800 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-[#00d2ff]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#00d2ff]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#162a4a] border border-[#00d2ff]/30 text-[#00d2ff] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#00d2ff]" />
            <span>The Simsim! Story in Dubai</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Pioneering Pure Tech Excellence in Dubai
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            Founded in the heart of Dubai, <strong>Simsim! electronics</strong> combines high-speed urban delivery with authorized global flagship electronics, setting a new benchmark for tech retail in the Emirates.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-[#162a4a] rounded-2xl p-5 sm:p-6 border border-slate-700 text-center hover:border-[#00d2ff]/50 transition-all shadow-md"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-[#00d2ff]">
                {stat.value}
              </div>
              <div className="text-xs text-slate-400 font-medium mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="bg-[#162a4a]/80 rounded-2xl p-6 sm:p-7 border border-slate-700 hover:border-[#00d2ff]/50 transition-all flex items-start gap-4"
              >
                <div className="p-3 rounded-xl bg-[#0a192f] border border-[#00d2ff]/30 text-[#00d2ff] shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {p.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
