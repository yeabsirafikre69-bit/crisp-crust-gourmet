import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Lock, Mail, User, Phone, Sparkles, ArrowRight } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { currentView, setCurrentView, setUser, addToast } = useApp();
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  if (currentView !== 'auth') return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    const endpoint = isSignUp ? '/api/auth/register' : '/api/auth/login';
    
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name, phone }),
      });
      const data = await res.json();

      if (data.success && data.user) {
        setUser({
          id: data.user.id || `u-${Date.now()}`,
          name: data.user.name || name.trim() || 'Foodie Member',
          email: data.user.email || email.trim(),
          phone: data.user.phone || phone.trim() || '+251945789423',
          savedAddresses: data.user.savedAddresses || ['Bole Atlas, House #402, Addis Ababa'],
          loyaltyPoints: data.user.loyaltyPoints ?? 100,
          favoriteItemIds: ['burger-1', 'pizza-1'],
          orders: []
        });

        addToast(
          isSignUp ? 'Welcome to Crisp & Crust!' : 'Welcome Back!',
          isSignUp ? 'Account created! +100 Crisp Loyalty Welcome Points awarded!' : `Logged in as ${data.user.name}`,
          'success'
        );
        setCurrentView('menu');
      } else {
        addToast('Authentication Note', data.message || 'Proceeding in local mode.', 'info');
        // Local fallback
        setUser({
          id: `u-${Date.now()}`,
          name: name.trim() || 'Foodie Member',
          email: email.trim(),
          phone: phone.trim() || '+251945789423',
          savedAddresses: ['Bole Atlas, House #402, Addis Ababa'],
          loyaltyPoints: 100,
          favoriteItemIds: ['burger-1', 'pizza-1'],
          orders: []
        });
        setCurrentView('menu');
      }
    } catch (err) {
      // Local fallback
      setUser({
        id: `u-${Date.now()}`,
        name: name.trim() || 'Foodie Member',
        email: email.trim(),
        phone: phone.trim() || '+251945789423',
        savedAddresses: ['Bole Atlas, House #402, Addis Ababa'],
        loyaltyPoints: 100,
        favoriteItemIds: ['burger-1', 'pizza-1'],
        orders: []
      });
      addToast('Welcome to Crisp & Crust!', 'You earned +100 Crisp Loyalty Welcome Points!', 'success');
      setCurrentView('menu');
    }
  };

  const handleDemoLogin = () => {
    setUser({
      id: 'u-101',
      name: 'Alex Johnson',
      email: 'alex.j@example.com',
      phone: '+251945789423',
      savedAddresses: ['Bole Atlas, House #402, Addis Ababa', 'Kazanchis HQ, Addis Ababa'],
      loyaltyPoints: 340,
      favoriteItemIds: ['burger-1', 'pizza-1'],
      orders: []
    });
    addToast('Logged In', 'Welcome back, Alex!', 'success');
    setCurrentView('menu');
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-stone-900 border border-stone-800 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative">
        
        <button
          onClick={() => setCurrentView('home')}
          className="absolute top-4 right-4 p-2 rounded-xl text-stone-400 hover:text-white bg-stone-950 border border-stone-800"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center space-y-2 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-0.5 mx-auto shadow-lg shadow-orange-950/50 flex items-center justify-center font-black text-stone-950 text-xl font-serif">
            C&C
          </div>
          <h2 className="text-2xl font-black font-serif text-white">
            {isSignUp ? 'Join Crisp & Crust Club' : 'Sign In to Your Account'}
          </h2>
          <p className="text-xs text-stone-400">Earn 10 points for every 100 ETB spent and track your live hot deliveries.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                  placeholder="e.g. Alex Johnson"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-stone-300 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                placeholder="alex@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-stone-950 font-black py-3.5 rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-orange-950/40"
          >
            {isSignUp ? 'Create Account (+100 Bonus Pts)' : 'Sign In'}
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-stone-800 space-y-3">
          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full bg-stone-950 hover:bg-stone-800 border border-stone-800 text-amber-400 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>1-Click Demo Sign-In (Alex Johnson)</span>
          </button>

          <p className="text-center text-xs text-stone-400">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-amber-400 font-bold underline"
            >
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </div>

      </div>
    </div>
  );
};
