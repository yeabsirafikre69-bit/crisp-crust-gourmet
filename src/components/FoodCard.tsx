import React from 'react';
import { FoodItem } from '../types';
import { useApp } from '../context/AppContext';
import { Star, Heart, Plus, Flame, Clock, SlidersHorizontal } from 'lucide-react';

interface FoodCardProps {
  item: FoodItem;
}

export const FoodCard: React.FC<FoodCardProps> = ({ item }) => {
  const { setCustomizingItem, addToCart, isFavorite, toggleFavorite } = useApp();
  const favorite = isFavorite(item.id);

  const handleAction = () => {
    if (item.customizationGroups && item.customizationGroups.length > 0) {
      setCustomizingItem(item);
    } else {
      addToCart(item, 1, []);
    }
  };

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-lg hover:border-stone-700 transition-all duration-300 flex flex-col group relative">
      
      {/* IMAGE CONTAINER */}
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-950">
        <img
          src={item.image}
          alt={item.name}
          referrerPolicy="no-referrer"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80';
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-60" />

        {/* TAGS (Top Left) */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          {item.tags.map((tag) => {
            const tagStyles: Record<string, string> = {
              'Best Seller': 'bg-amber-500 text-stone-950 font-black',
              'Chef Special': 'bg-gradient-to-r from-orange-500 to-red-600 text-white font-extrabold',
              'Spicy': 'bg-red-600 text-white font-extrabold',
              'Vegetarian': 'bg-emerald-600 text-white font-bold',
              'New': 'bg-cyan-500 text-stone-950 font-black'
            };
            return (
              <span
                key={tag}
                className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider shadow-md ${
                  tagStyles[tag] || 'bg-stone-800 text-stone-200'
                }`}
              >
                {tag}
              </span>
            );
          })}
        </div>

        {/* FAVORITE BUTTON (Top Right) */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(item.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-10 ${
            favorite
              ? 'bg-red-500 text-white shadow-lg'
              : 'bg-stone-900/80 text-stone-300 hover:text-white border border-stone-800'
          }`}
          aria-label="Add to favorites"
        >
          <Heart className={`w-4 h-4 ${favorite ? 'fill-current' : ''}`} />
        </button>

        {/* PREP TIME & CALORIES (Bottom Left over image) */}
        <div className="absolute bottom-2.5 left-3 flex items-center gap-2 text-[10px] text-stone-300 font-medium">
          <span className="flex items-center gap-1 bg-stone-950/80 backdrop-blur-md px-2 py-0.5 rounded-md border border-stone-800">
            <Clock className="w-3 h-3 text-amber-500" />
            {item.prepTimeMinutes}m prep
          </span>
          <span className="flex items-center gap-1 bg-stone-950/80 backdrop-blur-md px-2 py-0.5 rounded-md border border-stone-800">
            <Flame className="w-3 h-3 text-orange-500" />
            {item.calories} cal
          </span>
        </div>
      </div>

      {/* CARD BODY */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-1.5">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span className="text-xs font-bold ml-1">{item.rating}</span>
            </div>
            <span className="text-stone-500 text-xs">({item.reviewsCount})</span>
          </div>

          {/* Title */}
          <h3 className="font-serif font-bold text-lg text-white group-hover:text-amber-400 transition-colors leading-snug">
            {item.name}
          </h3>

          {/* Description */}
          <p className="text-xs text-stone-400 mt-1.5 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* FOOTER: PRICE & ACTION */}
        <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] text-stone-500 font-medium uppercase tracking-wider block">Price</span>
            <span className="text-lg font-black text-white font-serif">{item.price.toFixed(0)} ETB</span>
          </div>

          <button
            onClick={handleAction}
            className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-md active:scale-95"
          >
            {item.customizationGroups && item.customizationGroups.length > 0 ? (
              <>
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Customize</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>

      </div>

    </div>
  );
};
