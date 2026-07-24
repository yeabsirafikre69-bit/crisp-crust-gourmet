import React from 'react';
import { useApp } from '../context/AppContext';
import { HERO_IMAGE_URL } from '../data/menuData';
import { Flame, Clock, Award, Sparkles, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { CategoryType } from '../types';

export const HeroBanner: React.FC = () => {
  const { setCurrentView, setActiveCategory, orderType, setOrderType, deliveryAddress } = useApp();

  const handleCategorySelect = (category: CategoryType) => {
    setActiveCategory(category);
    setCurrentView('menu');
  };

  return (
    <div className="relative overflow-hidden bg-stone-950 text-white border-b border-stone-800">
      
      {/* Background Ambient Glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-amber-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT CONTENT */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              <span>Ovens Fired at 800°F • Delivery ETA 20-25 Mins</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-serif tracking-tight text-white leading-none">
              SMASH <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-red-500">BURGERS</span> & <br className="hidden sm:inline" />
              WOOD-FIRED <span className="text-amber-400 underline decoration-amber-500/50 decoration-wavy decoration-2">CRUST</span>
            </h1>

            {/* Subtitle */}
            <p className="text-stone-300 text-sm sm:text-base max-w-xl leading-relaxed font-light">
              Crafted with grass-fed custom beef smash patties, 72-hour cold fermented sourdough pizza crusts, and hot habanero honey drizzles. Freshly prepared to order.
            </p>

            {/* ORDER CONTROLS CARD */}
            <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-4 sm:p-5 shadow-2xl space-y-4 max-w-xl">
              
              <div className="flex items-center justify-between gap-4 border-b border-stone-800/80 pb-3">
                <div className="flex bg-stone-950 p-1 rounded-xl border border-stone-800">
                  <button
                    onClick={() => setOrderType('delivery')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                      orderType === 'delivery'
                        ? 'bg-amber-500 text-stone-950 shadow'
                        : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    Delivery
                  </button>
                  <button
                    onClick={() => setOrderType('pickup')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                      orderType === 'pickup'
                        ? 'bg-amber-500 text-stone-950 shadow'
                        : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    Pickup (15m)
                  </button>
                </div>

                <div className="flex items-center gap-1 text-xs text-amber-400 font-bold">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>4.9 (1,200+ Reviews)</span>
                </div>
              </div>

              {/* Address Quick Info & Order CTA */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-300 flex items-center justify-between">
                  <span className="truncate max-w-[240px] font-medium">{deliveryAddress}</span>
                  <span className="text-[10px] bg-stone-800 text-amber-400 px-1.5 py-0.5 rounded font-bold">ETA ~22m</span>
                </div>

                <button
                  onClick={() => setCurrentView('menu')}
                  className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black px-6 py-3 rounded-xl shadow-lg shadow-orange-950/50 flex items-center justify-center gap-2 text-sm uppercase tracking-wider transition-all transform active:scale-95 shrink-0"
                >
                  <span>Order Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* Quick Category Jump Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs text-stone-400 font-medium mr-1">Popular:</span>
              <button
                onClick={() => handleCategorySelect('burgers')}
                className="bg-stone-900 hover:bg-stone-800 border border-stone-800 px-3 py-1.5 rounded-full text-xs text-stone-200 font-semibold transition-colors"
              >
                🍔 Gourmet Smash Burgers
              </button>
              <button
                onClick={() => handleCategorySelect('pizzas')}
                className="bg-stone-900 hover:bg-stone-800 border border-stone-800 px-3 py-1.5 rounded-full text-xs text-stone-200 font-semibold transition-colors"
              >
                🍕 Artisan Pizzas
              </button>
              <button
                onClick={() => handleCategorySelect('combos')}
                className="bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 px-3 py-1.5 rounded-full text-xs text-amber-300 font-semibold transition-colors"
              >
                🔥 Value Combos (Save 20%)
              </button>
            </div>

          </div>

          {/* RIGHT HERO IMAGE */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Glow Frame */}
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500 to-red-600 rounded-3xl blur-2xl opacity-30 transform rotate-3" />
              
              <div className="relative rounded-3xl overflow-hidden border-2 border-stone-800 shadow-2xl group">
                <img
                  src={HERO_IMAGE_URL}
                  alt="Crisp & Crust Gourmet Smash Burger and Pizza"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80';
                  }}
                  className="w-full h-80 sm:h-96 lg:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />

                {/* Floating Badge overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-stone-950/90 border border-stone-800/80 rounded-2xl p-3.5 backdrop-blur-md flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block">Chef's Signature</span>
                    <h4 className="font-serif font-bold text-sm text-white">The Crisp Smash & Hot Honey Pizza Pair</h4>
                  </div>
                  <span className="bg-amber-500 text-stone-950 font-black text-sm px-2.5 py-1 rounded-xl shadow">
                    $34.99
                  </span>
                </div>
              </div>

              {/* Guarantees Badges */}
              <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                <div className="bg-stone-900/80 border border-stone-800 p-2.5 rounded-xl">
                  <Clock className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                  <span className="text-[10px] text-stone-300 font-semibold block">Under 30 Min</span>
                </div>
                <div className="bg-stone-900/80 border border-stone-800 p-2.5 rounded-xl">
                  <Flame className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                  <span className="text-[10px] text-stone-300 font-semibold block">800°F Wood-Fired</span>
                </div>
                <div className="bg-stone-900/80 border border-stone-800 p-2.5 rounded-xl">
                  <ShieldCheck className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                  <span className="text-[10px] text-stone-300 font-semibold block">Hot Delivery Pouch</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
