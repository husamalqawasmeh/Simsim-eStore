import React, { useState, useMemo } from 'react';
import { ShoppingCart } from 'lucide-react';
import { TopAnnouncementBar } from './components/TopAnnouncementBar';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { CategorySection } from './components/CategorySection';
import { FeaturedProducts } from './components/FeaturedProducts';
import { FlashDeals } from './components/FlashDeals';
import { ProductGrid } from './components/ProductGrid';
import { WhyShopWithUs } from './components/WhyShopWithUs';
import { DealsOfTheWeekBanner } from './components/DealsOfTheWeekBanner';
import { ProductQuickView } from './components/ProductQuickView';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ToastNotification } from './components/ToastNotification';

import { PRODUCTS, FEATURED_PRODUCTS, FLASH_DEALS } from './data/mockData';
import { Product, CartItem, CategoryId } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart State (Initialized with a demo item for immediate visual richness)
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      product: PRODUCTS[0], // iPhone 16 Pro Max
      quantity: 1,
      selectedColor: 'Desert Titanium',
    },
  ]);

  // Wishlist state
  const [wishlistIds, setWishlistIds] = useState<string[]>([PRODUCTS[1].id, PRODUCTS[3].id]);

  // Modals / Drawers state
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<Product | null>(null);

  // Toast feedback state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  // Search Results
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Total cart count
  const cartCount = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  // Wishlist products array
  const wishlistProducts = useMemo(() => {
    return PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  }, [wishlistIds]);

  // Navigation handler
  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'shop') {
      const el = document.getElementById('shop-catalog-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'featured') {
      const el = document.getElementById('featured-products-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'categories') {
      const el = document.getElementById('categories-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'deals') {
      const el = document.getElementById('deals-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'about') {
      const el = document.getElementById('about-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'contact') {
      const el = document.getElementById('contact-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Cart Handlers
  const handleAddToCart = (
    product: Product,
    quantity: number = 1,
    selectedColor?: string
  ) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
          selectedColor: selectedColor || updated[existingIndex].selectedColor,
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            product,
            quantity,
            selectedColor:
              selectedColor ||
              (product.colors && product.colors.length > 0
                ? product.colors[0].name
                : undefined),
          },
        ];
      }
    });

    showToast(`Added "${product.name.slice(0, 30)}..." to your tech cart.`);
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Item removed from cart.');
  };

  // Wishlist Handlers
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      if (prev.includes(product.id)) {
        showToast(`Removed from Wishlist.`);
        return prev.filter((id) => id !== product.id);
      } else {
        showToast(`Saved to Wishlist!`);
        return [...prev, product.id];
      }
    });
  };

  // Buy Now Handler
  const handleBuyNow = (
    product: Product,
    quantity: number = 1,
    selectedColor?: string
  ) => {
    handleAddToCart(product, quantity, selectedColor);
    setSelectedQuickViewProduct(null);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Share handler
  const handleShareProduct = (product: Product) => {
    navigator.clipboard?.writeText(window.location.href);
    showToast(`Product link copied to clipboard!`);
  };

  return (
    <div className="min-h-screen bg-[#06101e] text-slate-100 flex flex-col font-sans selection:bg-[#00d2ff] selection:text-[#0a192f]">
      
      {/* Top UAE Express Announcement Bar */}
      <TopAnnouncementBar
        onOpenStoreLocations={() => handleNavigate('contact')}
      />

      {/* Sticky Top Navbar */}
      <Navbar
        activeTab={activeTab}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchResults={searchResults}
        onSelectProduct={(p) => setSelectedQuickViewProduct(p)}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {/* High-Tech Hero Banner with Featured Spotlight & Category Quick Row */}
        <HeroBanner
          featuredProducts={PRODUCTS}
          onExploreShop={() => handleNavigate('shop')}
          onExploreDeals={() => handleNavigate('deals')}
          onSelectProduct={(p) => setSelectedQuickViewProduct(p)}
          onSelectCategory={(catId) => {
            setSelectedCategory(catId);
            handleNavigate('shop');
          }}
        />

        {/* Featured Products Section (8 Curated Flagship Electronics) */}
        <FeaturedProducts
          products={FEATURED_PRODUCTS}
          onSelectProduct={(p) => setSelectedQuickViewProduct(p)}
          onAddToCart={(p) => handleAddToCart(p, 1)}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onViewAll={() => handleNavigate('shop')}
        />

        {/* Categories Section */}
        <CategorySection
          selectedCategory={selectedCategory}
          onSelectCategory={(catId) => {
            setSelectedCategory(catId);
            handleNavigate('shop');
          }}
        />

        {/* Flash Deals with Live Countdown */}
        <FlashDeals
          deals={FLASH_DEALS}
          onSelectProduct={(p) => setSelectedQuickViewProduct(p)}
          onAddToCart={(p) => handleAddToCart(p, 1)}
        />

        {/* Full Shop Catalog with Interactive Filters */}
        <ProductGrid
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onSelectProduct={(p) => setSelectedQuickViewProduct(p)}
          onAddToCart={(p) => handleAddToCart(p, 1)}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          searchQuery={searchQuery}
        />

        {/* Why Shop With Us - 5 Essential UAE Benefits */}
        <WhyShopWithUs />

        {/* Colourful Deals of the Week Banner */}
        <DealsOfTheWeekBanner
          onShopDeals={() => handleNavigate('deals')}
        />

        {/* About Simsim! Electronics Dubai */}
        <AboutSection />

        {/* Dubai Showrooms & Contact Form */}
        <ContactSection onShowToast={showToast} />
      </main>

      {/* Deep Navy Footer */}
      <Footer
        onNavigate={handleNavigate}
        onSelectCategory={(catId) => setSelectedCategory(catId)}
        onShowToast={showToast}
      />

      {/* Product Quick View Modal */}
      <ProductQuickView
        product={selectedQuickViewProduct}
        onClose={() => setSelectedQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        isWishlisted={
          selectedQuickViewProduct
            ? wishlistIds.includes(selectedQuickViewProduct.id)
            : false
        }
        onToggleWishlist={handleToggleWishlist}
        onShare={handleShareProduct}
      />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Slide-over Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={(p) => {
          handleAddToCart(p, 1);
          handleToggleWishlist(p);
        }}
        onSelectProduct={(p) => setSelectedQuickViewProduct(p)}
      />

      {/* Simulated Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        onOrderCompleted={() => {
          setCartItems([]);
          showToast('Order confirmed! Courier dispatched from Dubai Mall Hub.');
        }}
      />

      {/* Floating Toast Notification */}
      <ToastNotification
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />

      {/* Floating Quick Action Cart Button for Mobile Screens */}
      <button
        id="floating-mobile-cart-btn"
        onClick={() => setIsCartOpen(true)}
        className="md:hidden fixed bottom-6 right-5 z-40 bg-[#00d2ff] hover:bg-[#38ddff] text-[#0a192f] p-3.5 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 border-2 border-white cursor-pointer"
        aria-label="Open Cart"
      >
        <ShoppingCart className="w-6 h-6 fill-[#0a192f]" />
        {cartCount > 0 && (
          <span
            key={cartCount}
            className="absolute -top-1.5 -right-1.5 bg-[#0a192f] text-[#00d2ff] text-[11px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#00d2ff] shadow-md animate-bounce"
            style={{ animationIterationCount: 2 }}
          >
            {cartCount}
          </span>
        )}
      </button>

    </div>
  );
}
