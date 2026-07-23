import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MENU_ITEMS } from '../data/menuData';
import { OrderStatus } from '../types';
import { Flame, Utensils, CheckCircle, Clock, Search, DollarSign, TrendingUp, AlertTriangle, ShieldCheck, Power } from 'lucide-react';

export const KitchenAdminDashboard: React.FC = () => {
  const { orders, updateOrderStatus, addToast } = useApp();
  const [activeTab, setActiveTab] = useState<'kds' | 'menu_stock' | 'analytics'>('kds');
  const [filterStatus, setFilterStatus] = useState<OrderStatus | 'all'>('all');
  const [menuItemsState, setMenuItemsState] = useState(MENU_ITEMS);

  // Math summary
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const activeOrdersCount = orders.filter((o) => o.status !== 'delivered' && o.status !== 'cancelled').length;

  const handleToggleStock = (itemId: string) => {
    setMenuItemsState((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          const next = !item.isAvailable;
          addToast(
            next ? 'Item Restocked' : 'Item Marked Out of Stock',
            `${item.name} is now ${next ? 'Available' : 'Unavailable'} on online menu.`,
            next ? 'success' : 'warning'
          );
          return { ...item, isAvailable: next };
        }
        return item;
      })
    );
  };

  const columns: { status: OrderStatus; title: string; color: string; icon: string }[] = [
    { status: 'received', title: '1. New Received', color: 'border-blue-500 text-blue-400', icon: '📝' },
    { status: 'preparing', title: '2. Kitchen Prep', color: 'border-amber-500 text-amber-400', icon: '👨‍🍳' },
    { status: 'in_oven', title: '3. Wood-Fired Oven', color: 'border-orange-500 text-orange-400', icon: '🔥' },
    { status: 'out_for_delivery', title: '4. Out for Delivery', color: 'border-purple-500 text-purple-400', icon: '🛵' },
    { status: 'delivered', title: '5. Complete', color: 'border-emerald-500 text-emerald-400', icon: '✅' }
  ];

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* DASHBOARD HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-800 pb-5">
          <div>
            <div className="flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-widest mb-1">
              <ShieldCheck className="w-4 h-4 text-red-500" />
              <span>Crisp & Crust Kitchen Management System (KDS)</span>
            </div>
            <h1 className="text-3xl font-black font-serif text-white">Live Operations Dashboard</h1>
          </div>

          {/* VIEW SWITCH TABS */}
          <div className="flex bg-stone-900 p-1 rounded-2xl border border-stone-800">
            <button
              onClick={() => setActiveTab('kds')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'kds' ? 'bg-amber-500 text-stone-950 shadow' : 'text-stone-400 hover:text-white'
              }`}
            >
              Kitchen Orders KDS
            </button>
            <button
              onClick={() => setActiveTab('menu_stock')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'menu_stock' ? 'bg-amber-500 text-stone-950 shadow' : 'text-stone-400 hover:text-white'
              }`}
            >
              Menu Stock Controls
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'analytics' ? 'bg-amber-500 text-stone-950 shadow' : 'text-stone-400 hover:text-white'
              }`}
            >
              Sales Analytics
            </button>
          </div>
        </div>

        {/* TOP STATS ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Today's Revenue</span>
              <span className="text-2xl font-black font-serif text-white">{totalRevenue.toFixed(0)} ETB</span>
            </div>
          </div>

          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-500">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Active Kitchen Orders</span>
              <span className="text-2xl font-black font-serif text-amber-400">{activeOrdersCount}</span>
            </div>
          </div>

          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Avg Prep Time</span>
              <span className="text-2xl font-black font-serif text-white">11.4 Mins</span>
            </div>
          </div>

          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-500">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Total Orders</span>
              <span className="text-2xl font-black font-serif text-white">{orders.length}</span>
            </div>
          </div>
        </div>

        {/* TAB 1: KITCHEN KANBAN DISPLAY SYSTEM */}
        {activeTab === 'kds' && (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-6">
            {columns.map((col) => {
              const colOrders = orders.filter((o) => o.status === col.status);

              return (
                <div key={col.status} className="bg-stone-900/90 border border-stone-800 rounded-2xl p-3 flex flex-col space-y-3 min-w-[240px]">
                  
                  {/* Column Header */}
                  <div className={`p-2.5 rounded-xl border bg-stone-950 flex items-center justify-between ${col.color}`}>
                    <div className="flex items-center gap-2">
                      <span className="text-base">{col.icon}</span>
                      <span className="font-bold text-xs">{col.title}</span>
                    </div>
                    <span className="text-xs font-black px-2 py-0.5 rounded-full bg-stone-900 text-stone-200">
                      {colOrders.length}
                    </span>
                  </div>

                  {/* Orders Cards Stack */}
                  <div className="space-y-3 flex-1 overflow-y-auto max-h-[600px] pr-1">
                    {colOrders.length > 0 ? (
                      colOrders.map((order) => (
                        <div
                          key={order.id}
                          className="bg-stone-950 border border-stone-800 rounded-xl p-3.5 space-y-2 shadow-lg relative group"
                        >
                          <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                            <span className="font-black text-xs text-amber-400 font-mono">#{order.id}</span>
                            <div className="flex items-center gap-1.5">
                              {order.paymentMethod === 'telebirr' && (
                                <span className="text-[9px] bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 px-1.5 py-0.5 rounded font-bold uppercase">Telebirr</span>
                              )}
                              {order.paymentMethod === 'cbe_birr' && (
                                <span className="text-[9px] bg-purple-500/20 text-purple-400 border border-purple-500/30 px-1.5 py-0.5 rounded font-bold uppercase">CBE Birr</span>
                              )}
                              {order.paymentMethod === 'cash' && (
                                <span className="text-[9px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded font-bold uppercase">Cash</span>
                              )}
                              {order.paymentMethod === 'card' && (
                                <span className="text-[9px] bg-amber-500/20 text-amber-400 border border-amber-500/30 px-1.5 py-0.5 rounded font-bold uppercase">Card</span>
                              )}
                              {order.paymentMethod === 'apple_pay' && (
                                <span className="text-[9px] bg-stone-800 text-stone-300 border border-stone-700 px-1.5 py-0.5 rounded font-bold uppercase">Apple Pay</span>
                              )}
                              <span className="text-[10px] text-stone-400 font-semibold">{order.orderType.toUpperCase()}</span>
                            </div>
                          </div>

                          <div className="text-xs space-y-1">
                            <div className="flex items-center justify-between">
                              <strong className="text-stone-100 block">{order.customerName}</strong>
                              <span className="font-bold text-amber-400 font-serif text-[11px]">{order.total.toFixed(0)} ETB</span>
                            </div>
                            <p className="text-[10px] text-stone-400 truncate">{order.deliveryAddress}</p>
                          </div>

                          {/* Items List */}
                          <div className="space-y-1 bg-stone-900/60 p-2 rounded-lg text-[11px]">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between text-stone-300">
                                <span>
                                  <strong className="text-amber-400">{item.quantity}x</strong> {item.foodItem.name}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* ADVANCE STATUS ACTION BUTTONS */}
                          <div className="pt-2 border-t border-stone-800 flex gap-1">
                            {col.status === 'received' && (
                              <button
                                onClick={() => updateOrderStatus(order.id, 'preparing')}
                                className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-[10px] rounded-lg shadow"
                              >
                                Start Cooking →
                              </button>
                            )}
                            {col.status === 'preparing' && (
                              <button
                                onClick={() => updateOrderStatus(order.id, 'in_oven')}
                                className="w-full py-2 bg-orange-500 hover:bg-orange-400 text-stone-950 font-bold text-[10px] rounded-lg shadow"
                              >
                                Pop in 800°F Oven →
                              </button>
                            )}
                            {col.status === 'in_oven' && (
                              <button
                                onClick={() => updateOrderStatus(order.id, 'out_for_delivery')}
                                className="w-full py-2 bg-purple-500 hover:bg-purple-400 text-stone-950 font-bold text-[10px] rounded-lg shadow"
                              >
                                Hand to Courier →
                              </button>
                            )}
                            {col.status === 'out_for_delivery' && (
                              <button
                                onClick={() => updateOrderStatus(order.id, 'delivered')}
                                className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-[10px] rounded-lg shadow"
                              >
                                Mark Delivered ✅
                              </button>
                            )}
                          </div>

                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-stone-600 text-xs">No orders in this stage</div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* TAB 2: MENU ITEM STOCK AVAILABILITY CONTROLS */}
        {activeTab === 'menu_stock' && (
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-stone-800 pb-4">
              <div>
                <h3 className="font-serif font-bold text-lg text-white">Menu Item Availability Controls</h3>
                <p className="text-xs text-stone-400">Toggle items on or off in real-time when ingredient inventory runs low.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {menuItemsState.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
                    item.isAvailable ? 'bg-stone-950 border-stone-800' : 'bg-red-950/20 border-red-500/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <h4 className="font-bold text-xs text-white leading-tight">{item.name}</h4>
                      <span className="text-[10px] text-amber-400 font-serif font-bold">{item.price.toFixed(0)} ETB</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggleStock(item.id)}
                    className={`px-3 py-1.5 rounded-xl text-[10px] font-bold border transition-all flex items-center gap-1.5 ${
                      item.isAvailable
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 hover:bg-emerald-500/30'
                        : 'bg-red-500/20 border-red-500 text-red-400 hover:bg-red-500/30'
                    }`}
                  >
                    <Power className="w-3 h-3" />
                    <span>{item.isAvailable ? 'In Stock' : 'Out of Stock'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: SALES ANALYTICS */}
        {activeTab === 'analytics' && (
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 space-y-6">
            <h3 className="font-serif font-bold text-lg text-white">Top Performing Menu Category Breakdown</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-stone-950 p-5 rounded-2xl border border-stone-800 space-y-2">
                <span className="text-2xl">🍔</span>
                <h4 className="font-bold text-sm text-white">Gourmet Smash Burgers</h4>
                <p className="text-xs text-stone-400">48% of total daily revenue</p>
                <div className="w-full bg-stone-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[48%]" />
                </div>
              </div>

              <div className="bg-stone-950 p-5 rounded-2xl border border-stone-800 space-y-2">
                <span className="text-2xl">🍕</span>
                <h4 className="font-bold text-sm text-white">Artisan Wood-Fired Pizzas</h4>
                <p className="text-xs text-stone-400">38% of total daily revenue</p>
                <div className="w-full bg-stone-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-orange-500 h-full w-[38%]" />
                </div>
              </div>

              <div className="bg-stone-950 p-5 rounded-2xl border border-stone-800 space-y-2">
                <span className="text-2xl">🍟</span>
                <h4 className="font-bold text-sm text-white">Sides, Drinks & Desserts</h4>
                <p className="text-xs text-stone-400">14% of total daily revenue</p>
                <div className="w-full bg-stone-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[14%]" />
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
