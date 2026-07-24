import React from 'react';
import { useApp } from '../context/AppContext';
import { COMBO_BANNER_URL } from '../data/menuData';
import { Sparkles, ArrowRight, Flame, Clock, ShieldCheck, Tag } from 'lucide-react';

export const PromotionalBanners: React.FC = () => {
  const { setCurrentView, setActiveCategory } = useApp();

  return (
    <section className="py-12 bg-stone-950 text-white border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-r from-stone-900 via-amber-950/40 to-stone-900 border border-amber-500/30 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Tag className="w-3.5 h-3.5" />
                <span>Limited Time Feast Promo</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black font-serif text-white leading-tight">
                CRISP & CRUST ULTIMATE PAIRING BOX
              </h2>

              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed max-w-xl">
                Get 1x Crisp Smash Double Burger + 1x 12" Artisan Hot Honey Pepperoni Pizza + Truffle Parmesan Fries + 2x Craft Sodas for only <strong className="text-amber-400 font-serif text-lg">1,200 ETB</strong> (Save 350 ETB!).
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => {
                    setActiveCategory('combos');
                    setCurrentView('menu');
                  }}
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-black px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 text-xs uppercase tracking-wider transition-all transform active:scale-95"
                >
                  <span>Order Feast Combo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2 text-xs text-stone-400 bg-stone-950 px-3 py-2 rounded-xl border border-stone-800">
                  <span className="text-amber-400 font-bold">Use Code:</span>
                  <span className="font-mono font-bold text-white">CRISP15</span>
                  <span className="text-[10px] text-stone-500">(Extra 15% Off)</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl overflow-hidden border border-stone-800 shadow-2xl group">
                <img
                  src={COMBO_BANNER_URL}
                  alt="Crisp & Crust Combo Feast"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=800&q=80';
                  }}
                  className="w-full h-64 lg:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
