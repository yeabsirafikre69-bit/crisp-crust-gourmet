import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MENU_ITEMS } from '../data/menuData';
import { FoodCard } from './FoodCard';
import { CategoryType, TagType } from '../types';
import { Search, Flame, Filter, UtensilsCrossed, Sparkles } from 'lucide-react';

export const MenuSection: React.FC = () => {
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery } = useApp();
  const [selectedTag, setSelectedTag] = useState<TagType | 'all'>('all');

  const categories: { id: CategoryType; label: string; icon: string }[] = [
    { id: 'all', label: 'All Gourmet Items', icon: '🔥' },
    { id: 'burgers', label: 'Smash Burgers', icon: '🍔' },
    { id: 'pizzas', label: 'Wood-Fired Pizzas', icon: '🍕' },
    { id: 'combos', label: 'Feast Combos', icon: '⚡' },
    { id: 'sides', label: 'Crisp Sides', icon: '🍟' },
    { id: 'drinks', label: 'Shakes & Drinks', icon: '🥤' },
    { id: 'desserts', label: 'Desserts', icon: '🍩' }
  ];

  const tagsList: TagType[] = ['Chef Special', 'Best Seller', 'Spicy', 'Vegetarian'];

  // Filter logic
  const filteredItems = MENU_ITEMS.filter((item) => {
    // Category match
    if (activeCategory !== 'all' && item.category !== activeCategory) {
      return false;
    }
    // Tag match
    if (selectedTag !== 'all' && !item.tags.includes(selectedTag)) {
      return false;
    }
    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchTag = item.tags.some((t) => t.toLowerCase().includes(q));
      return matchName || matchDesc || matchTag;
    }
    return true;
  });

  return (
    <section id="menu-section" className="py-12 bg-stone-950 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 text-amber-500 text-xs font-bold uppercase tracking-widest mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Handcrafted Daily</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black font-serif text-white">Explore Crisp & Crust Menu</h2>
            <p className="text-stone-400 text-xs sm:text-sm mt-1">Select any burger or pizza to customize toppings, patties, and crusts.</p>
          </div>

          {/* SEARCH BAR (In Menu Header) */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ingredient or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-900 border border-stone-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-500 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* CATEGORY TABS SCROLLABLE */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar border-b border-stone-800/80 mb-6">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 border ${
                  isActive
                    ? 'bg-amber-500 border-amber-500 text-stone-950 shadow-lg shadow-amber-950/40 scale-105'
                    : 'bg-stone-900 border-stone-800 text-stone-300 hover:bg-stone-800 hover:border-stone-700'
                }`}
              >
                <span className="text-sm">{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAG FILTERS & ITEM COUNT */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="text-xs text-stone-500 font-semibold flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5" />
              Filter:
            </span>

            <button
              onClick={() => setSelectedTag('all')}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                selectedTag === 'all'
                  ? 'bg-stone-100 text-stone-950'
                  : 'bg-stone-900 border border-stone-800 text-stone-400 hover:text-stone-200'
              }`}
            >
              All Types
            </button>

            {tagsList.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? 'all' : tag)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                  selectedTag === tag
                    ? 'bg-amber-500 text-stone-950 font-bold'
                    : 'bg-stone-900 border border-stone-800 text-stone-400 hover:text-stone-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <span className="text-xs text-stone-400 font-medium">
            Showing <strong className="text-amber-400">{filteredItems.length}</strong> delicious items
          </span>
        </div>

        {/* MENU ITEMS GRID */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-12 text-center max-w-lg mx-auto my-8">
            <UtensilsCrossed className="w-12 h-12 text-stone-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No Gourmet Items Found</h3>
            <p className="text-xs text-stone-400 mt-1">Try adjusting your search keywords or active category filters.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                setSelectedTag('all');
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs"
            >
              Reset All Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
