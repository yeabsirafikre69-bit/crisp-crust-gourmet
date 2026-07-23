import React from 'react';
import { REVIEWS } from '../data/menuData';
import { Star, CheckCircle2, MessageSquareQuote } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="py-16 bg-stone-950 text-white border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center space-y-2 mb-12">
          <div className="inline-flex items-center gap-1.5 text-amber-500 text-xs font-bold uppercase tracking-widest">
            <Star className="w-4 h-4 fill-amber-500" />
            <span>Customer Praise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-serif text-white">Loved by Foodies & Pizza Purists</h2>
          <p className="text-stone-400 text-xs sm:text-sm max-w-lg mx-auto">Over 1,200+ 5-star ratings from hungry local customers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-stone-900 border border-stone-800 rounded-3xl p-6 space-y-4 flex flex-col justify-between shadow-lg relative"
            >
              <MessageSquareQuote className="w-8 h-8 text-amber-500/20 absolute top-4 right-4" />

              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                  <span className="text-xs text-stone-400 ml-1 font-medium">{rev.date}</span>
                </div>

                <p className="text-xs text-stone-200 leading-relaxed italic">"{rev.comment}"</p>
              </div>

              <div className="pt-4 border-t border-stone-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.author}
                    className="w-10 h-10 rounded-full object-cover border border-amber-500/40"
                  />
                  <div>
                    <h4 className="font-bold text-xs text-white flex items-center gap-1">
                      {rev.author}
                      {rev.verifiedPurchase && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                    </h4>
                    <span className="text-[10px] text-stone-400">Ordered: {rev.itemOrdered}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
