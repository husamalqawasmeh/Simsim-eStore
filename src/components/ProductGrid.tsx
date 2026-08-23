import React, { useState, useMemo } from 'react';
import {
  SlidersHorizontal,
  ArrowUpDown,
  Filter,
  Check,
  RotateCcw,
  Sparkles,
  Zap,
  Tag
} from 'lucide-react';
import { Product, CategoryId } from '../types';
import { ProductCard } from './ProductCard';
import { CATEGORIES } from '../data/mockData';

interface ProductGridProps {
  products: Product[];
  selectedCategory: CategoryId;
  onSelectCategory: (catId: CategoryId) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  searchQuery: string;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  onSelectProduct,
  onAddToCart,
  wishlistIds,
  onToggleWishlist,
  searchQuery,
}) => {
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [onlyExpress, setOnlyExpress] = useState<boolean>(false);
  const [priceMax, setPriceMax] = useState<number>(15000);

  // Extract unique brands
  const brands = useMemo(() => {
    const brandSet = new Set(products.map((p) => p.brand));
    return ['all', ...Array.from(brandSet)];
  }, [products]);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (selectedCategory !== 'all' && p.category !== selectedCategory) {
          return false;
        }
        // Brand filter
        if (selectedBrand !== 'all' && p.brand !== selectedBrand) {
          return false;
        }
        // Express delivery filter
        if (onlyExpress && !p.isExpressDubaiDelivery) {
          return false;
        }
        // Price filter
        if (p.priceAED > priceMax) {
          return false;
        }
        // Search query filter
        if (searchQuery.trim().length > 0) {
          const q = searchQuery.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchBrand = p.brand.toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          if (!matchName && !matchBrand && !matchDesc) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.priceAED - b.priceAED;
        if (sortBy === 'price-desc') return b.priceAED - a.priceAED;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0; // featured default order
      });
  }, [products, selectedCategory, selectedBrand, onlyExpress, priceMax, searchQuery, sortBy]);

  const handleResetFilters = () => {
    onSelectCategory('all');
    setSelectedBrand('all');
    setOnlyExpress(false);
    setPriceMax(15000);
    setSortBy('featured');
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedBrand !== 'all' ||
    onlyExpress ||
    priceMax < 15000 ||
    searchQuery.trim().length > 0;

  return (
    <section id="shop-catalog-section" className="py-12 bg-[#F8FAFC] min-h-[700px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and stats */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#007aff]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Simsim! Tech Catalog • Dubai Hub</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f] mt-1">
              All Electronics & Flagships
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 font-medium">
              Showing <strong className="text-[#0a192f] font-bold">{filteredProducts.length}</strong> verified devices
            </span>

            {hasActiveFilters && (
              <button
                id="clear-filters-btn"
                onClick={handleResetFilters}
                className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1 bg-rose-50 px-2.5 py-1.5 rounded-lg border border-rose-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Horizontal Pill Switcher */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                id={`filter-cat-pill-${cat.id}`}
                onClick={() => onSelectCategory(cat.id as CategoryId)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'bg-[#0a192f] text-white shadow-md shadow-[#0a192f]/20 border border-[#00d2ff]/40'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/80 shadow-xs'
                }`}
              >
                <span>{cat.name}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.2 rounded-full font-bold ${
                    isSelected ? 'bg-[#162a4a] text-[#00d2ff]' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
            
            {/* Brand Filter */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Filter by Brand
              </label>
              <select
                id="brand-filter-select"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full bg-slate-50 text-slate-900 text-xs font-semibold rounded-xl border border-slate-200 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#00d2ff]/40"
              >
                <option value="all">All Brands (Apple, Sony, Samsung...)</option>
                {brands.filter((b) => b !== 'all').map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Options */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Sort Devices
              </label>
              <div className="relative">
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full bg-slate-50 text-slate-900 text-xs font-semibold rounded-xl border border-slate-200 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#00d2ff]/40"
                >
                  <option value="featured">Featured (Dubai Bestsellers)</option>
                  <option value="price-asc">Price: Low to High (AED)</option>
                  <option value="price-desc">Price: High to Low (AED)</option>
                  <option value="rating">Highest Customer Rating</option>
                </select>
              </div>
            </div>

            {/* Max Price Range Slider */}
            <div>
              <div className="flex justify-between items-center text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                <span>Max Price:</span>
                <span className="text-[#0a192f] font-extrabold">AED {priceMax.toLocaleString()}</span>
              </div>
              <input
                id="price-range-slider"
                type="range"
                min="500"
                max="15000"
                step="500"
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="w-full accent-[#0a192f] cursor-pointer"
              />
            </div>

            {/* Dubai Express Filter Toggle */}
            <div className="flex items-center justify-start sm:justify-end pt-2 sm:pt-0">
              <button
                id="toggle-express-delivery-filter"
                onClick={() => setOnlyExpress(!onlyExpress)}
                className={`w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer border ${
                  onlyExpress
                    ? 'bg-[#0a192f] text-[#00d2ff] border-[#0a192f] shadow-md shadow-[#0a192f]/20'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Zap className={`w-3.5 h-3.5 ${onlyExpress ? 'fill-[#00d2ff]' : 'text-[#007aff]'}`} />
                <span>2-Hour Express Only</span>
                {onlyExpress && <Check className="w-3.5 h-3.5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Products Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onAddToCart={onAddToCart}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto shadow-sm">
            <div className="w-16 h-16 bg-slate-100 text-[#0a192f] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Filter className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">No matching electronics found</h3>
            <p className="text-sm text-slate-500 mb-6">
              Try adjusting your price range, clearing brand filters, or searching for other flagship electronics.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-5 py-2.5 bg-[#0a192f] hover:bg-[#162a4a] text-[#00d2ff] rounded-xl font-bold text-xs transition-colors shadow-md cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
