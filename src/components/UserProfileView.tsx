import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MENU_ITEMS } from '../data/menuData';
import { FoodCard } from './FoodCard';
import { Sparkles, MapPin, ShoppingBag, Heart, LogOut, Award, RefreshCw, ChevronRight, Plus } from 'lucide-react';

export const UserProfileView: React.FC = () => {
  const { user, setUser, orders, setCurrentView, addToCart, setActiveTrackingOrderId, addToast } = useApp();
  const [newAddress, setNewAddress] = useState('');
  const [showAddressInput, setShowAddressInput] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen bg-stone-950 text-white flex items-center justify-center p-6 text-center">
        <div className="bg-stone-900 border border-stone-800 p-8 rounded-3xl max-w-md w-full space-y-4">
          <h2 className="text-xl font-bold font-serif">Sign In Required</h2>
          <p className="text-xs text-stone-400">Please log in to view your Crisp Loyalty Rewards, saved addresses, and past orders.</p>
          <button
            onClick={() => setCurrentView('auth')}
            className="w-full py-3 rounded-xl bg-amber-500 font-bold text-stone-950 text-xs"
          >
            Sign In Now
          </button>
        </div>
      </div>
    );
  }

  const favoriteItems = MENU_ITEMS.filter((item) => user.favoriteItemIds.includes(item.id));

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddress.trim()) return;

    setUser({
      ...user,
      savedAddresses: [...user.savedAddresses, newAddress.trim()]
    });
    setNewAddress('');
    setShowAddressInput(false);
    addToast('Address Saved', 'New delivery address added to your profile.', 'success');
  };

  const handleSignOut = () => {
    setUser(null);
    setCurrentView('home');
    addToast('Signed Out', 'You have been signed out.', 'info');
  };

  const pointsToNextReward = 500 - (user.loyaltyPoints % 500);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* PROFILE HEADER CARD */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-900 to-amber-950/40 border border-stone-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-0.5 shadow-lg shadow-orange-950/50 flex items-center justify-center font-black text-stone-950 text-2xl font-serif">
              {user.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black font-serif text-white">{user.name}</h1>
                <span className="bg-amber-500/20 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-500/30">
                  Gold Member
                </span>
              </div>
              <p className="text-xs text-stone-400 mt-0.5">{user.email} • {user.phone}</p>
            </div>
          </div>

          <button
            onClick={handleSignOut}
            className="px-4 py-2 rounded-xl bg-stone-950 border border-stone-800 text-stone-400 hover:text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* LOYALTY REWARDS LOUNGE */}
        <div className="bg-stone-900 border border-amber-500/30 rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-amber-400">
              <Award className="w-5 h-5" />
              <h3 className="font-serif font-bold text-base text-white">Crisp Loyalty Rewards Lounge</h3>
            </div>
            <span className="text-2xl font-black font-serif text-amber-400">{user.loyaltyPoints} Pts</span>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs text-stone-300 font-medium">
              <span>{pointsToNextReward} points away from a FREE 12" Wood-Fired Pizza Voucher!</span>
              <span>{(user.loyaltyPoints % 500)}/500 Pts</span>
            </div>
            <div className="w-full bg-stone-950 border border-stone-800 h-3 rounded-full overflow-hidden p-0.5">
              <div
                className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, ((user.loyaltyPoints % 500) / 500) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* SAVED ADDRESSES */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-base text-white flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-500" />
              Saved Delivery Addresses
            </h3>

            <button
              onClick={() => setShowAddressInput(!showAddressInput)}
              className="text-xs text-amber-400 font-bold flex items-center gap-1 hover:underline"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Address</span>
            </button>
          </div>

          {showAddressInput && (
            <form onSubmit={handleAddAddress} className="flex gap-2">
              <input
                type="text"
                required
                value={newAddress}
                onChange={(e) => setNewAddress(e.target.value)}
                placeholder="e.g. Bole Atlas, House #402, Addis Ababa"
                className="flex-1 bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="bg-amber-500 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs"
              >
                Save
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {user.savedAddresses.map((addr, idx) => (
              <div key={idx} className="bg-stone-950 border border-stone-800 p-3.5 rounded-2xl flex items-center gap-3">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-xs text-stone-200 truncate">{addr}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FAVORITE GOURMET ITEMS */}
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-xl text-white flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500 fill-red-500" />
            Your Saved Gourmet Favorites ({favoriteItems.length})
          </h3>

          {favoriteItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteItems.map((item) => (
                <FoodCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-8 text-center text-stone-500 text-xs">
              No saved favorites yet. Click the heart icon on any burger or pizza!
            </div>
          )}
        </div>

        {/* ORDER HISTORY & 1-CLICK REORDER */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 space-y-4">
          <h3 className="font-serif font-bold text-base text-white flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-amber-500" />
            Order History & 1-Click Reorder
          </h3>

          {orders.length > 0 ? (
            <div className="space-y-3">
              {orders.map((o) => (
                <div key={o.id} className="bg-stone-950 border border-stone-800 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-amber-400 font-mono">#{o.id}</span>
                      <span className="text-[10px] bg-stone-900 text-stone-300 px-2 py-0.5 rounded font-semibold uppercase">
                        {o.status.replace('_', ' ')}
                      </span>
                      <span className="text-xs text-stone-500">{new Date(o.createdAt).toLocaleDateString()}</span>
                    </div>

                    <div className="text-xs text-stone-300 mt-1">
                      {o.items.map((i) => `${i.quantity}x ${i.foodItem.name}`).join(', ')}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => {
                        setActiveTrackingOrderId(o.id);
                        setCurrentView('tracking');
                      }}
                      className="flex-1 sm:flex-none px-3 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-300 text-xs font-bold"
                    >
                      Track Order
                    </button>

                    <button
                      onClick={() => {
                        o.items.forEach((item) => addToCart(item.foodItem, item.quantity, item.selectedCustomizations));
                        setCurrentView('cart');
                      }}
                      className="flex-1 sm:flex-none px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold flex items-center justify-center gap-1"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Reorder</span>
                    </button>
                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-stone-500 text-xs">No past orders yet.</div>
          )}
        </div>

      </div>
    </div>
  );
};
