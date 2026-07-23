import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, User, Heart, MapPin, Search, Utensils, Shield, Sparkles, ChevronDown } from 'lucide-react';

export const Header: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    cartCount,
    cartSubtotal,
    setIsCartOpen,
    user,
    orderType,
    setOrderType,
    deliveryAddress,
    setDeliveryAddress,
    isAdmin,
    setIsAdmin,
    searchQuery,
    setSearchQuery
  } = useApp();

  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [addressInput, setAddressInput] = useState(deliveryAddress);

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (addressInput.trim()) {
      setDeliveryAddress(addressInput.trim());
      setIsAddressModalOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-stone-950/90 backdrop-blur-md border-b border-stone-800/80 text-stone-100 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* LOGO */}
          <button
            onClick={() => setCurrentView('home')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 via-orange-600 to-red-600 p-0.5 shadow-lg shadow-orange-950/50 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-stone-950 rounded-[10px] flex items-center justify-center text-amber-500 font-black text-xl">
                C&C
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-white font-serif">CRISP & CRUST</span>
                <span className="bg-amber-500/20 text-amber-400 text-[10px] font-bold px-1.5 py-0.5 rounded border border-amber-500/30 uppercase tracking-wider">Gourmet</span>
              </div>
              <p className="text-xs text-stone-400 font-medium">Smash Burgers & Wood-Fired Pizza</p>
            </div>
          </button>

          {/* LOCATION & ORDER TYPE SELECTOR (Desktop) */}
          <div className="hidden lg:flex items-center bg-stone-900/90 rounded-full border border-stone-800 p-1 shadow-inner">
            <div className="flex items-center bg-stone-950 rounded-full p-0.5">
              <button
                onClick={() => setOrderType('delivery')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  orderType === 'delivery'
                    ? 'bg-amber-500 text-stone-950 shadow'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                Delivery
              </button>
              <button
                onClick={() => setOrderType('pickup')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  orderType === 'pickup'
                    ? 'bg-amber-500 text-stone-950 shadow'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                Pickup
              </button>
            </div>

            <button
              onClick={() => setIsAddressModalOpen(true)}
              className="flex items-center gap-2 px-3 py-1 text-xs text-stone-300 hover:text-white transition-colors max-w-xs truncate"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span className="truncate max-w-[160px] font-medium">{deliveryAddress}</span>
              <ChevronDown className="w-3 h-3 text-stone-500 shrink-0" />
            </button>
          </div>

          {/* QUICK SEARCH INPUT */}
          <div className="hidden md:flex flex-1 max-w-xs relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search burgers, pizzas..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (currentView !== 'menu') setCurrentView('menu');
              }}
              className="w-full bg-stone-900/80 border border-stone-800 rounded-full pl-9 pr-4 py-2 text-xs text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50"
            />
          </div>

          {/* ACTION BUTTONS & NAVIGATION */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* View Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 mr-2">
              <button
                onClick={() => setCurrentView('menu')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  currentView === 'menu' ? 'text-amber-400 bg-stone-900' : 'text-stone-300 hover:text-white'
                }`}
              >
                <Utensils className="w-3.5 h-3.5 text-amber-500" />
                Menu
              </button>

              <button
                onClick={() => setCurrentView('tracking')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  currentView === 'tracking' ? 'text-amber-400 bg-stone-900' : 'text-stone-300 hover:text-white'
                }`}
              >
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Tracking
              </button>
            </nav>

            {/* Admin KDS Mode Button */}
            <button
              onClick={() => {
                const nextAdmin = !isAdmin;
                setIsAdmin(nextAdmin);
                if (nextAdmin) setCurrentView('admin');
                else setCurrentView('home');
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all flex items-center gap-1.5 ${
                isAdmin
                  ? 'bg-red-500/20 border-red-500 text-red-300 shadow-lg shadow-red-950/40'
                  : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200 hover:border-stone-700'
              }`}
              title="Kitchen Display System / Admin Panel"
            >
              <Shield className="w-3.5 h-3.5 text-amber-500" />
              <span className="hidden sm:inline">{isAdmin ? 'Kitchen KDS Active' : 'Kitchen Admin'}</span>
            </button>

            {/* User Profile / Login */}
            {user ? (
              <button
                onClick={() => setCurrentView('profile')}
                className="flex items-center gap-2 bg-stone-900 hover:bg-stone-800 border border-stone-800 rounded-full pl-2 pr-3 py-1 transition-all"
              >
                <div className="w-7 h-7 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold text-xs">
                  {user.name.charAt(0)}
                </div>
                <div className="hidden xl:block text-left">
                  <p className="text-xs font-bold text-stone-200 leading-none">{user.name.split(' ')[0]}</p>
                  <p className="text-[10px] text-amber-400 font-medium flex items-center gap-0.5 mt-0.5">
                    <Sparkles className="w-2.5 h-2.5" />
                    {user.loyaltyPoints} pts
                  </p>
                </div>
              </button>
            ) : (
              <button
                onClick={() => setCurrentView('auth')}
                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-300 flex items-center gap-1.5 transition-colors"
              >
                <User className="w-3.5 h-3.5 text-amber-500" />
                <span>Log In</span>
              </button>
            )}

            {/* CART TRIGGER BUTTON */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-extrabold px-3.5 sm:px-4 py-2 rounded-full shadow-lg shadow-orange-950/40 flex items-center gap-2 transition-all transform active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline text-xs uppercase tracking-wider">Cart</span>
              {cartCount > 0 && (
                <span className="bg-stone-950 text-amber-400 font-black text-xs px-2 py-0.5 rounded-full min-w-[20px] text-center border border-amber-500/30">
                  {cartCount}
                </span>
              )}
              {cartSubtotal > 0 && (
                <span className="hidden md:inline border-l border-stone-950/20 pl-2 text-xs">
                  {cartSubtotal.toFixed(0)} ETB
                </span>
              )}
            </button>

          </div>
        </div>
      </div>

      {/* ADDRESS CHANGE MODAL */}
      {isAddressModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-1">Select Delivery Address</h3>
            <p className="text-xs text-stone-400 mb-4">Enter your address to see available gourmet menu items and estimated delivery time.</p>
            
            <form onSubmit={handleSaveAddress} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">Street Address</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-amber-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={addressInput}
                    onChange={(e) => setAddressInput(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-500"
                    placeholder="e.g. Bole Atlas, House #402, Addis Ababa"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddressModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-stone-800 text-xs font-semibold text-stone-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold shadow-lg"
                >
                  Save Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};
