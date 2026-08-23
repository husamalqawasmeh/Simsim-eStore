import React from 'react';
import {
  Smartphone,
  Laptop,
  Headphones,
  Gamepad2,
  Camera,
  Watch,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import { CategoryId } from '../types';

interface CategorySectionProps {
  selectedCategory: CategoryId;
  onSelectCategory: (catId: CategoryId) => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smartphone':
        return Smartphone;
      case 'Laptop':
        return Laptop;
      case 'Headphones':
        return Headphones;
      case 'Gamepad2':
        return Gamepad2;
      case 'Camera':
        return Camera;
      case 'Watch':
        return Watch;
      default:
        return Sparkles;
    }
  };

  return (
    <section id="categories-section" className="py-10 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#007aff]">
              Department Explorer
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f] mt-1">
              Shop by Category
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            Official UAE inventory updated live from Dubai logistics center
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
          {CATEGORIES.map((cat) => {
            const Icon = getIcon(cat.icon);
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                id={`cat-card-${cat.id}`}
                onClick={() => onSelectCategory(cat.id as CategoryId)}
                className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between group ${
                  isSelected
                    ? 'bg-[#0a192f] border-[#00d2ff] text-white shadow-lg shadow-[#0a192f]/20 scale-[1.02]'
                    : 'bg-white border-slate-100 text-slate-800 hover:border-[#00d2ff]/50 hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-[#162a4a] text-[#00d2ff]'
                        : 'bg-slate-100 text-slate-700 group-hover:bg-[#00d2ff]/10 group-hover:text-[#007aff]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      isSelected
                        ? 'bg-[#162a4a] text-[#00d2ff]'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {cat.count}
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-xs sm:text-sm line-clamp-1">
                    {cat.name}
                  </h3>
                  <div className={`flex items-center gap-1 mt-1 text-[11px] ${isSelected ? 'text-[#00d2ff]' : 'text-slate-400 group-hover:text-[#007aff]'}`}>
                    <span>Browse</span>
                    <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
