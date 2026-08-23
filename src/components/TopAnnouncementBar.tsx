import React from 'react';
import { Zap, ShieldCheck, MapPin, Phone } from 'lucide-react';

interface TopAnnouncementBarProps {
  onOpenStoreLocations: () => void;
}

export const TopAnnouncementBar: React.FC<TopAnnouncementBarProps> = ({ onOpenStoreLocations }) => {
  return (
    <div id="top-announcement-bar" className="bg-[#06101e] text-slate-300 text-xs border-b border-slate-800/80 px-4 py-2">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        {/* Left: Dubai Express Message */}
        <div className="flex items-center gap-2 font-medium">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#00d2ff]/15 text-[#00d2ff] font-bold text-[10px] tracking-wider border border-[#00d2ff]/30">
            <Zap className="w-3 h-3 text-[#00d2ff] fill-[#00d2ff]" />
            DUBAI EXPRESS
          </span>
          <span className="hidden sm:inline text-slate-300">
            Order now for <strong className="text-white font-semibold">2-Hour Delivery</strong> across Dubai & Same-Day UAE Shipping
          </span>
          <span className="sm:hidden text-slate-300">
            2-Hour Delivery in Dubai
          </span>
        </div>

        {/* Right: Guarantee & Store Locator info */}
        <div className="flex items-center gap-4 text-slate-400">
          <div className="hidden md:flex items-center gap-1.5 hover:text-white transition-colors">
            <ShieldCheck className="w-3.5 h-3.5 text-[#00d2ff]" />
            <span>100% Official UAE Spec & Warranty</span>
          </div>

          <button
            id="top-bar-store-locator-btn"
            onClick={onOpenStoreLocations}
            className="flex items-center gap-1 hover:text-[#00d2ff] text-slate-300 transition-colors cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-[#00d2ff]" />
            <span className="hidden sm:inline">Dubai Flagships (Dubai Mall & MOE)</span>
            <span className="sm:hidden">Showrooms</span>
          </button>

          <div className="hidden lg:flex items-center gap-1 text-slate-400 border-l border-slate-800 pl-3">
            <Phone className="w-3 h-3 text-slate-400" />
            <span>+971 4 388 7700</span>
          </div>

          <div className="flex items-center gap-1 bg-[#162a4a] px-2 py-0.5 rounded-full border border-slate-700 text-[#00d2ff] font-bold text-[11px]">
            <span>🇦🇪 AED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

