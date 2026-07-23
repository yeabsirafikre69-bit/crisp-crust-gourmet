import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MapPin, Phone, Mail, Clock, ShieldCheck, Download, Instagram, Facebook, Twitter, Check } from 'lucide-react';

export const SeoFooter: React.FC = () => {
  const { setCurrentView, setActiveCategory, addToast } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [showAllergenModal, setShowAllergenModal] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      addToast('Subscribed!', 'Check your inbox for a 15% discount coupon!', 'success');
      setNewsletterEmail('');
    }
  };

  // JSON-LD Schema for Local Restaurant SEO
  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'CRISP & CRUST',
    image: 'https://ais-dev-u7blola2c7c5lv3r4hmezt-16944205415.europe-west2.run.app/assets/images/crisp_crust_hero_1784756500318.jpg',
    telephone: '+251945789423',
    email: 'orders@crispcrust.com',
    priceRange: 'ETB',
    servesCuisine: ['Burgers', 'Pizza', 'American', 'Italian Wood-Fired'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Bole Road',
      addressLocality: 'Addis Ababa',
      addressRegion: 'Addis Ababa',
      postalCode: '1000',
      addressCountry: 'ET'
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '11:00',
        closes: '23:30'
      }
    ]
  };

  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800 pt-16 pb-12 relative">
      
      {/* Inject SEO Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* TOP NEWSLETTER BANNER */}
        <div className="bg-gradient-to-r from-stone-900 via-amber-950/30 to-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-amber-400 font-bold text-xs uppercase tracking-wider block mb-1">Crisp VIP Club</span>
            <h3 className="text-xl sm:text-2xl font-black font-serif text-white">Get 300 ETB Off Your First Gourmet Order</h3>
            <p className="text-xs text-stone-400 mt-1">Subscribe for exclusive flash drop combos, secret menu items, and free delivery perks.</p>
          </div>

          <form onSubmit={handleSubscribe} className="flex gap-2 w-full md:w-auto">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email"
              className="bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-xs text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500 w-full sm:w-64"
            />
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-black px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* FOOTER MAIN LINKS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-xs">
          
          {/* BRAND COLUMN */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-stone-950 font-black text-lg">
                C&C
              </div>
              <div>
                <span className="font-serif font-black text-xl text-white block">CRISP & CRUST</span>
                <span className="text-[10px] text-amber-400 font-semibold">Gourmet Smash Burgers & Artisan Pizzas</span>
              </div>
            </div>

            <p className="text-stone-400 leading-relaxed max-w-sm">
              Dedicated to the art of crisp smash burger patties, 72-hour fermented sourdough crusts, and hot habanero honey drizzles baked at 800°F.
            </p>

            <div className="flex items-center gap-3 text-stone-400 pt-2">
              <a href="#instagram" className="p-2 rounded-xl bg-stone-900 border border-stone-800 hover:text-amber-400 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#facebook" className="p-2 rounded-xl bg-stone-900 border border-stone-800 hover:text-amber-400 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#twitter" className="p-2 rounded-xl bg-stone-900 border border-stone-800 hover:text-amber-400 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-white">Gourmet Menu</h4>
            <ul className="space-y-2 text-stone-400">
              <li>
                <button onClick={() => { setActiveCategory('burgers'); setCurrentView('menu'); }} className="hover:text-amber-400">
                  Smash Burgers
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveCategory('pizzas'); setCurrentView('menu'); }} className="hover:text-amber-400">
                  Wood-Fired Pizzas
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveCategory('combos'); setCurrentView('menu'); }} className="hover:text-amber-400">
                  Value Combo Deals
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveCategory('sides'); setCurrentView('menu'); }} className="hover:text-amber-400">
                  Truffle Parmesan Sides
                </button>
              </li>
            </ul>
          </div>

          {/* HOURS & STORE */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-white">Store & Hours</h4>
            <ul className="space-y-2 text-stone-400">
              <li className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Mon - Sun: 11:00 AM - 11:30 PM</span>
              </li>
              <li className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Bole Road, Addis Ababa, Ethiopia</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>+251945789423</span>
              </li>
            </ul>
          </div>

          {/* SAFETY & ALLERGENS */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-white">Kitchen Safety</h4>
            <p className="text-stone-400 leading-relaxed">Gluten-free cauliflower crusts and keto lettuce wraps available.</p>
            <button
              onClick={() => setShowAllergenModal(true)}
              className="px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-amber-400 font-bold flex items-center gap-1.5 hover:bg-stone-800"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Allergen Guide (PDF)</span>
            </button>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} CRISP & CRUST Online Ordering Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#privacy" className="hover:text-stone-300">Privacy Policy</a>
            <a href="#terms" className="hover:text-stone-300">Terms of Service</a>
            <button onClick={() => setCurrentView('admin')} className="text-amber-500 hover:underline">
              Kitchen Admin Portal
            </button>
          </div>
        </div>

      </div>

      {/* ALLERGEN MODAL */}
      {showAllergenModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="font-serif font-bold text-lg text-white">Crisp & Crust Allergen Guide</h3>
            <div className="space-y-2 text-xs text-stone-300">
              <p>• <strong>Dairy:</strong> Fresh Mozzarella, Aged Cheddar, Swiss Gruyere, Butter Brioche.</p>
              <p>• <strong>Gluten:</strong> Sourdough Crusts, Traditional Brioche. (Gluten-Free Crusts baked separately).</p>
              <p>• <strong>Nuts:</strong> All burgers & pizzas are 100% Peanut & Tree Nut Free!</p>
            </div>
            <button
              onClick={() => setShowAllergenModal(false)}
              className="w-full py-2.5 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
