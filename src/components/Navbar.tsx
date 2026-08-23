import React, { useState, useEffect, useRef } from 'react';
import {
  Zap,
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
  ChevronRight,
  Flame,
  Clock,
  Sparkles,
  PhoneCall,
  SlidersHorizontal
} from 'lucide-react';
import { Product } from '../types';

interface NavbarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  searchResults: Product[];
  onSelectProduct: (product: Product) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onNavigate,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  searchQuery,
  onSearchChange,
  searchResults,
  onSelectProduct,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Monitor scroll for shadow depth and blur transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle click outside search results dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'categories', label: 'Categories' },
    { id: 'deals', label: 'Deals', badge: 'HOT' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (tabId: string) => {
    onNavigate(tabId);
    setIsMobileMenuOpen(false);
  };

  const handleProductSelect = (product: Product) => {
    onSelectProduct(product);
    setIsSearchFocused(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      id="main-navbar-header"
      className={`sticky top-0 z-50 w-full bg-[#0a192f] text-white transition-all duration-300 ${
        isScrolled
          ? 'shadow-xl border-b border-slate-800/90 backdrop-blur-md'
          : 'shadow-lg border-b border-slate-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo Brand: Simsim! Electronics */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group focus:outline-none cursor-pointer shrink-0"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-[#162a4a] border border-[#00d2ff]/30 shadow-md group-hover:scale-105 transition-transform">
              <Zap className="w-6 h-6 text-[#00d2ff] fill-[#00d2ff]" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-extrabold tracking-tight text-white">SIMSIM!</span>
                <span className="text-xl font-bold tracking-tight text-[#00d2ff]">ELECTRONICS</span>
              </div>
              <p className="text-[11px] font-medium tracking-wider text-slate-400 flex items-center gap-1.5">
                <span className="text-[#00d2ff] font-semibold">Dubai's Smart Tech Store</span>
                <span className="w-1 h-1 rounded-full bg-slate-500"></span>
                <span className="text-emerald-400 text-[10px]">🇦🇪 UAE Official</span>
              </p>
            </div>
          </button>

          {/* Desktop Search Bar */}
          <div
            ref={searchContainerRef}
            className="hidden md:flex flex-1 max-w-md relative mx-4"
          >
            <div className="relative w-full">
              <input
                id="desktop-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                placeholder="Search Dubai's best tech in AED..."
                className="w-full bg-[#162a4a] border-none rounded-full py-2.5 pl-11 pr-9 text-sm text-white placeholder-slate-400 focus:ring-2 focus:ring-[#00d2ff] transition-all outline-none"
              />
              <Search className="absolute left-4 top-3 w-4 h-4 text-[#00d2ff]" />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-white cursor-pointer"
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Live Search Suggestions Dropdown */}
            {isSearchFocused && searchQuery.trim().length > 0 && (
              <div
                id="desktop-search-dropdown"
                className="absolute top-full left-0 right-0 mt-2 bg-[#0a192f] border border-slate-700 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150"
              >
                <div className="p-3 bg-[#162a4a]/80 border-b border-slate-700/80 flex items-center justify-between text-xs text-slate-300">
                  <span>Found {searchResults.length} verified products</span>
                  <span className="text-[#00d2ff] font-semibold">2-Hr Dubai Express Ready</span>
                </div>
                {searchResults.length > 0 ? (
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/80">
                    {searchResults.map((prod) => (
                      <button
                        key={prod.id}
                        onClick={() => handleProductSelect(prod)}
                        className="w-full p-3 text-left hover:bg-[#162a4a] flex items-center gap-3 transition-colors cursor-pointer"
                      >
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-12 h-12 object-cover rounded-xl bg-white p-1 border border-slate-700 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] text-[#00d2ff] font-bold uppercase tracking-wider">{prod.brand}</p>
                          <p className="text-sm font-semibold text-white truncate">{prod.name}</p>
                          <p className="text-xs text-emerald-400 font-bold mt-0.5">AED {prod.priceAED.toLocaleString()}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center text-sm text-slate-400">
                    <p>No electronics found for "{searchQuery}".</p>
                    <p className="text-xs text-slate-500 mt-1">Try searching for "iPhone", "Sony", "Laptop", or "OLED".</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav-menu" className="hidden lg:flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`transition-colors cursor-pointer flex items-center gap-1.5 relative py-1 ${
                    isActive
                      ? 'text-[#00d2ff] font-semibold'
                      : 'text-slate-200 hover:text-[#00d2ff]'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="px-1.5 py-0.2 bg-rose-500/20 text-rose-400 text-[10px] font-bold rounded-full border border-rose-500/30">
                      {link.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#00d2ff] rounded-full shadow-sm shadow-[#00d2ff]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Wishlist, Cart & Mobile Menu Toggle */}
          <div className="flex items-center space-x-4">
            {/* Wishlist Button */}
            <button
              id="nav-wishlist-btn"
              onClick={onOpenWishlist}
              className="relative p-2 rounded-xl text-slate-300 hover:text-[#00d2ff] hover:bg-[#162a4a] transition-all cursor-pointer"
              title="Saved Items"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-[#0a192f] shadow-md">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Icon with Sleek Interface Badge */}
            <button
              id="nav-cart-btn"
              onClick={onOpenCart}
              className="relative cursor-pointer hover:bg-[#162a4a] transition-all p-2 rounded-xl bg-[#162a4a]/80 border border-slate-700/80 flex items-center gap-2 group hover:border-[#00d2ff]/50 shadow-sm"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5 text-white group-hover:text-[#00d2ff] transition-colors" />
              <span className="hidden sm:inline text-xs font-bold text-white group-hover:text-[#00d2ff] transition-colors">Cart</span>
              <span
                key={cartCount}
                id="cart-badge-count"
                className={`absolute -top-2 -right-2 bg-[#00d2ff] text-[#0a192f] text-[10px] font-black rounded-full h-5 w-5 flex items-center justify-center border-2 border-[#0a192f] shadow-md transition-transform ${
                  cartCount > 0 ? 'scale-100 animate-bounce' : 'scale-90'
                }`}
                style={{ animationIterationCount: 2 }}
              >
                {cartCount}
              </span>
            </button>

            {/* Mobile Hamburger Toggle Button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-[#00d2ff] hover:bg-[#162a4a] transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-3 pt-1">
          <div className="relative">
            <input
              id="mobile-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Dubai's best tech..."
              className="w-full bg-[#162a4a] border-none rounded-full py-2 pl-10 pr-9 text-sm text-white placeholder-slate-400 focus:ring-2 focus:ring-[#00d2ff] outline-none"
            />
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#00d2ff]" />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3.5 top-2.5 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-dropdown-menu"
          className="lg:hidden bg-[#0a192f] border-t border-slate-800 px-4 pt-3 pb-6 space-y-3 shadow-2xl backdrop-blur-xl animate-in slide-in-from-top-4 duration-200"
        >
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-800">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  id={`mobile-nav-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`flex items-center justify-between p-3 rounded-xl text-sm font-semibold transition-colors text-left cursor-pointer ${
                    isActive
                      ? 'bg-[#00d2ff] text-[#0a192f] font-bold shadow-md shadow-[#00d2ff]/20'
                      : 'bg-[#162a4a] text-slate-200 hover:bg-[#162a4a]/80'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="text-[10px] bg-rose-500 text-white px-1.5 py-0.5 rounded-full font-bold">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile Highlights */}
          <div className="bg-[#162a4a] rounded-xl p-3 border border-slate-700 flex items-center justify-between text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#00d2ff] fill-[#00d2ff]" />
              <span>Dubai 2-Hour Express Delivery</span>
            </div>
            <span className="text-emerald-400 font-bold">Active</span>
          </div>

          <div className="flex items-center justify-between pt-1 text-xs text-slate-400">
            <span>Customer Support: 10AM - 11PM</span>
            <span className="text-[#00d2ff] font-medium">+971 4 388 7700</span>
          </div>
        </div>
      )}
    </header>
  );
};
