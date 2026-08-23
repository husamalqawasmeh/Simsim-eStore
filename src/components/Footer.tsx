import React, { useState } from 'react';
import {
  Zap,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  Mail,
  ArrowRight,
  MapPin,
  Phone,
  Clock,
  ExternalLink,
  MessageCircle
} from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import { CategoryId } from '../types';

interface FooterProps {
  onNavigate: (tab: string) => void;
  onSelectCategory: (catId: CategoryId) => void;
  onShowToast: (msg: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectCategory,
  onShowToast,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    onShowToast('Subscribed! You will receive exclusive Dubai tech drop alerts & private coupon codes.');
    setNewsletterEmail('');
  };

  const quickLinks = [
    { label: 'Home', id: 'home' },
    { label: 'Shop', id: 'shop' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  const socialLinks = [
    {
      name: 'Twitter (X)',
      href: 'https://twitter.com',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://instagram.com',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: 'https://facebook.com',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: 'https://youtube.com',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      href: 'https://whatsapp.com',
      icon: <MessageCircle className="w-4 h-4" />,
    },
  ];

  return (
    <footer id="main-footer" className="bg-[#06101e] text-slate-300 border-t border-slate-800 text-xs">
      
      {/* Top features banner */}
      <div className="border-b border-slate-800/80 py-8 bg-[#0a192f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3 group">
              <div className="p-2.5 rounded-xl bg-[#162a4a] text-[#00d2ff] border border-[#00d2ff]/30 group-hover:scale-105 transition-transform shrink-0">
                <Zap className="w-5 h-5 fill-[#00d2ff]" />
              </div>
              <div>
                <h4 className="text-white font-bold text-xs sm:text-sm">2-Hour Dubai Express</h4>
                <p className="text-slate-400 text-[11px]">Instant VIP courier dispatch</p>
              </div>
            </div>

            <div className="flex items-center gap-3 group">
              <div className="p-2.5 rounded-xl bg-[#162a4a] text-[#00d2ff] border border-[#00d2ff]/30 group-hover:scale-105 transition-transform shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-bold text-xs sm:text-sm">100% Genuine UAE Spec</h4>
                <p className="text-slate-400 text-[11px]">Official brand warranty</p>
              </div>
            </div>

            <div className="flex items-center gap-3 group">
              <div className="p-2.5 rounded-xl bg-[#162a4a] text-[#00d2ff] border border-[#00d2ff]/30 group-hover:scale-105 transition-transform shrink-0">
                <RotateCcw className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-bold text-xs sm:text-sm">Easy 7-Day Returns</h4>
                <p className="text-slate-400 text-[11px]">Hassle-free UAE policy</p>
              </div>
            </div>

            <div className="flex items-center gap-3 group">
              <div className="p-2.5 rounded-xl bg-[#162a4a] text-[#00d2ff] border border-[#00d2ff]/30 group-hover:scale-105 transition-transform shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-bold text-xs sm:text-sm">Support: 9am - 9pm</h4>
                <p className="text-slate-400 text-[11px]">Daily UAE live support</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Brand Column & Social Icons */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#00d2ff] text-[#0a192f] shadow-md shadow-[#00d2ff]/30">
                <Zap className="w-5 h-5 fill-[#0a192f]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-lg font-extrabold text-white tracking-tight">Simsim!</span>
                  <span className="text-lg font-bold text-[#00d2ff] tracking-tight">Electronics</span>
                </div>
                <p className="text-[11px] text-slate-400 font-semibold">Dubai's Smart Tech Store • Official UAE</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              Dubai’s premier tech store for flagship smartphones, OLED laptops, studio audio, smartwatches, and next-gen electronics with 2-hour express delivery.
            </p>

            {/* Social Icons */}
            <div className="pt-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">Follow Us in Dubai</p>
              <div className="flex items-center gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className="w-9 h-9 rounded-xl bg-[#162a4a] hover:bg-[#00d2ff] text-slate-300 hover:text-[#0a192f] border border-slate-700 hover:border-[#00d2ff] flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="pt-2">
              <p className="text-xs font-bold text-white mb-2">Subscribe for Dubai Exclusive Tech Drops</p>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2 max-w-sm">
                <div className="relative flex-1">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email..."
                    className="w-full pl-8 pr-3 py-2 bg-[#162a4a] text-white placeholder-slate-400 text-xs rounded-xl border border-slate-700 focus:outline-none focus:border-[#00d2ff] transition-colors"
                  />
                  <Mail className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
                </div>
                <button
                  type="submit"
                  className="px-3.5 py-2 bg-[#00d2ff] hover:bg-[#38ddff] text-[#0a192f] font-bold rounded-xl transition-all hover:scale-105 cursor-pointer shadow-sm"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Quick Links: Home, Shop, About, Contact */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
              <span>Quick links</span>
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    id={`footer-link-${link.id}`}
                    onClick={() => onNavigate(link.id)}
                    className="text-slate-300 hover:text-[#00d2ff] transition-colors cursor-pointer flex items-center gap-1.5 group text-xs font-medium"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-[#00d2ff] transition-colors" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Tech Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Popular Tech</h4>
            <ul className="space-y-2">
              {CATEGORIES.filter((c) => c.id !== 'all').slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => {
                      onSelectCategory(cat.id as CategoryId);
                      onNavigate('shop');
                    }}
                    className="text-slate-300 hover:text-[#00d2ff] transition-colors cursor-pointer text-xs"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details: Dubai Address, Phone, Support 9am-9pm */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Contact Details</h4>
            
            <div className="space-y-3 text-slate-300 text-xs">
              
              {/* Dubai Address */}
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00d2ff] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Dubai Flagship Showroom</p>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    The Dubai Mall, Level 2 Tech Avenue, Downtown Dubai, UAE
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#00d2ff] shrink-0" />
                <div>
                  <a
                    href="tel:+97143887700"
                    className="text-white hover:text-[#00d2ff] font-semibold transition-colors"
                  >
                    +971 4 388 7700
                  </a>
                  <p className="text-slate-400 text-[10px]">Toll-Free in UAE</p>
                </div>
              </div>

              {/* Support 9am-9pm */}
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#00d2ff] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Customer Support</p>
                  <p className="text-amber-300 font-medium text-[11px]">
                    9:00 AM – 9:00 PM (Daily UAE Time)
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Payment Icons Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="font-semibold text-slate-300">Accepted Payment Methods:</span>
          </div>

          {/* Payment Badges (Visa, Mastercard, Apple Pay, Cash on Delivery) */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            
            {/* Visa */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#162a4a] text-white rounded-xl border border-slate-700 shadow-sm">
              <span className="font-black italic tracking-tighter text-[#00d2ff] text-sm leading-none">VISA</span>
            </div>

            {/* Mastercard */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#162a4a] text-white rounded-xl border border-slate-700 shadow-sm">
              <div className="flex -space-x-1.5 items-center">
                <div className="w-3.5 h-3.5 rounded-full bg-red-500" />
                <div className="w-3.5 h-3.5 rounded-full bg-amber-400 opacity-90" />
              </div>
              <span className="font-bold text-[11px] text-white leading-none ml-1">Mastercard</span>
            </div>

            {/* Apple Pay */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#162a4a] text-white rounded-xl border border-slate-700 shadow-sm font-bold text-xs">
              <span className="text-base leading-none"></span>
              <span className="text-white text-[11px]">Pay</span>
            </div>

            {/* Cash on Delivery */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#162a4a] text-white rounded-xl border border-slate-700 shadow-sm font-bold text-xs">
              <span className="text-yellow-400">💵</span>
              <span className="text-slate-200 text-[11px]">Cash on Delivery</span>
            </div>

          </div>
        </div>

        {/* Small Required Line & Copyright */}
        <div className="mt-6 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-slate-400 text-xs">
          <p className="text-[11px]">
            © {new Date().getFullYear()} Simsim! Electronics Dubai. All Rights Reserved.
          </p>

          {/* Requested Exact Line: Volt Electronics · built at London International · lisrc.ae */}
          <p className="text-[11px] font-medium text-slate-300 bg-[#0a192f] px-3 py-1 rounded-lg border border-slate-800">
            <span>Volt Electronics</span>
            <span className="mx-1.5 text-slate-500">·</span>
            <span>built at London International</span>
            <span className="mx-1.5 text-slate-500">·</span>
            <a
              href="https://lisrc.ae"
              target="_blank"
              rel="noreferrer"
              className="text-[#00d2ff] hover:underline font-semibold"
            >
              lisrc.ae
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
};
