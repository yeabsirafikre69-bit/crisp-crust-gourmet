import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { OrderStatus } from '../types';
import { Clock, Phone, MapPin, CheckCircle2, Flame, Bike, AlertCircle, RefreshCw, ChevronRight, Share2, Download } from 'lucide-react';

export const OrderTrackingView: React.FC = () => {
  const { orders, activeTrackingOrderId, setActiveTrackingOrderId, setCurrentView } = useApp();
  const [secondsRemaining, setSecondsRemaining] = useState(1320); // 22 mins initial
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const activeOrder = orders.find((o) => o.id === activeTrackingOrderId) || orders[0];

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Map canvas animation for driver marker moving along simulated route
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId: number;
    let progress = 0.25; // 25% along route

    const renderMap = () => {
      const width = canvas.width;
      const height = canvas.height;

      // Dark map background
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(0, 0, width, height);

      // Grid lines (city blocks)
      ctx.strokeStyle = '#27272a';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Route Path (Restaurant at 50, 150 -> Customer at 350, 50)
      const startX = 60;
      const startY = 160;
      const midX = 200;
      const midY = 160;
      const endX = 340;
      const endY = 50;

      // Draw Main Road
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(midX, midY);
      ctx.lineTo(endX, endY);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();

      // Road Glow
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.2)';
      ctx.lineWidth = 14;
      ctx.stroke();

      // Restaurant Marker (Start)
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(startX, startY, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px sans-serif';
      ctx.fillText('CRISP', startX - 14, startY - 14);

      // Customer Marker (End)
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(endX, endY, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillText('YOU', endX - 10, endY - 14);

      // Driver position along curve
      let driverX = startX;
      let driverY = startY;

      if (progress < 0.5) {
        const segP = progress / 0.5;
        driverX = startX + (midX - startX) * segP;
        driverY = startY;
      } else {
        const segP = (progress - 0.5) / 0.5;
        driverX = midX + (endX - midX) * segP;
        driverY = midY + (endY - midY) * segP;
      }

      // Driver pulsing marker
      ctx.fillStyle = 'rgba(245, 158, 11, 0.3)';
      ctx.beginPath();
      ctx.arc(driverX, driverY, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(driverX, driverY, 9, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#000000';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('🛵', driverX - 6, driverY + 4);

      // Slowly advance driver along route
      progress += 0.0008;
      if (progress > 0.9) progress = 0.25;

      animFrameId = requestAnimationFrame(renderMap);
    };

    renderMap();

    return () => cancelAnimationFrame(animFrameId);
  }, [activeOrder]);

  if (!activeOrder) {
    return (
      <div className="min-h-screen bg-stone-950 text-white flex items-center justify-center p-6 text-center">
        <div className="bg-stone-900 border border-stone-800 p-8 rounded-3xl max-w-md w-full space-y-4">
          <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
          <h2 className="text-xl font-bold font-serif">No Active Tracking Order</h2>
          <p className="text-xs text-stone-400">Place an order or select a past order to track real-time delivery.</p>
          <button
            onClick={() => setCurrentView('menu')}
            className="w-full py-3 rounded-xl bg-amber-500 font-bold text-stone-950 text-xs"
          >
            Explore Menu
          </button>
        </div>
      </div>
    );
  }

  // Format seconds into MM:SS
  const mins = Math.floor(secondsRemaining / 60);
  const secs = secondsRemaining % 60;
  const timeString = `${mins}:${secs < 10 ? '0' : ''}${secs}`;

  const statusSteps: { id: OrderStatus; label: string; icon: string; desc: string }[] = [
    { id: 'received', label: 'Received', icon: '📝', desc: 'Order sent to kitchen' },
    { id: 'preparing', label: 'Preparing', icon: '👨‍🍳', desc: 'Smash patties & dough hand-crafted' },
    { id: 'in_oven', label: '800°F Oven', icon: '🔥', desc: 'Baking hot in wood-fired oven' },
    { id: 'out_for_delivery', label: 'On The Way', icon: '🛵', desc: 'Courier en route with hot pouch' },
    { id: 'delivered', label: 'Delivered', icon: '🎉', desc: 'Enjoy your Crisp & Crust meal!' }
  ];

  const currentStepIndex = statusSteps.findIndex((s) => s.id === activeOrder.status);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* TOP ORDER SELECTOR DROPDOWN */}
        {orders.length > 1 && (
          <div className="flex items-center justify-between bg-stone-900 border border-stone-800 rounded-2xl p-4">
            <span className="text-xs font-bold text-stone-300">Switch Order to Track:</span>
            <div className="flex gap-2 overflow-x-auto">
              {orders.map((o) => (
                <button
                  key={o.id}
                  onClick={() => setActiveTrackingOrderId(o.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    o.id === activeOrder.id
                      ? 'bg-amber-500 text-stone-950'
                      : 'bg-stone-950 border border-stone-800 text-stone-400 hover:text-white'
                  }`}
                >
                  {o.id} ({o.status.toUpperCase()})
                </button>
              ))}
            </div>
          </div>
        )}

        {/* HERO ESTIMATED TIME CARD */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-900 to-amber-950/40 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-amber-500 text-stone-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Order #{activeOrder.id}
                </span>
                <span className="text-xs text-stone-400 font-medium">Placed at {new Date(activeOrder.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black font-serif text-white">Estimated Delivery Time</h2>
              <p className="text-xs text-stone-300 mt-1">Delivering to: <strong className="text-amber-400">{activeOrder.deliveryAddress}</strong></p>
            </div>

            {/* COUNTDOWN BADGE */}
            <div className="bg-stone-950/90 border border-amber-500/40 rounded-2xl p-4 text-center min-w-[140px] shadow-inner">
              <span className="text-[10px] text-amber-400 uppercase font-bold tracking-widest block">Live Countdown</span>
              <span className="text-3xl font-black font-mono text-white tracking-wider block mt-0.5">
                {timeString}
              </span>
              <span className="text-[10px] text-stone-400">Minutes : Seconds</span>
            </div>
          </div>

          {/* STATUS STEP PROGRESS BAR */}
          <div className="mt-8 pt-6 border-t border-stone-800/80">
            <div className="grid grid-cols-5 gap-2 relative">
              
              {statusSteps.map((step, idx) => {
                const isCompleted = idx <= currentStepIndex;
                const isCurrent = idx === currentStepIndex;

                return (
                  <div key={step.id} className="text-center space-y-2 relative group">
                    <div
                      className={`w-10 h-10 rounded-full mx-auto flex items-center justify-center text-sm font-bold border transition-all ${
                        isCurrent
                          ? 'bg-amber-500 border-amber-400 text-stone-950 scale-110 shadow-lg shadow-amber-500/50 ring-4 ring-amber-500/20'
                          : isCompleted
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                          : 'bg-stone-950 border-stone-800 text-stone-600'
                      }`}
                    >
                      {isCompleted && !isCurrent ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : step.icon}
                    </div>

                    <div>
                      <h4 className={`text-xs font-bold ${isCurrent ? 'text-amber-400' : isCompleted ? 'text-white' : 'text-stone-500'}`}>
                        {step.label}
                      </h4>
                      <p className="text-[10px] text-stone-400 hidden sm:block mt-0.5 line-clamp-1">{step.desc}</p>
                    </div>
                  </div>
                );
              })}

            </div>
          </div>

        </div>

        {/* MAP & DRIVER DETAILS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* SIMULATED LIVE MAP */}
          <div className="lg:col-span-7 bg-stone-900 border border-stone-800 rounded-3xl p-4 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between px-2">
              <h3 className="font-serif font-bold text-sm text-white flex items-center gap-2">
                <Bike className="w-4 h-4 text-amber-500" />
                Live GPS Courier Map
              </h3>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-bold uppercase border border-emerald-500/30">
                Updating GPS Live
              </span>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-stone-800 h-64 sm:h-72 bg-stone-950">
              <canvas
                ref={canvasRef}
                width={400}
                height={280}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* DRIVER CONTACT & KITCHEN HISTORY */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* DRIVER CARD */}
            {activeOrder.driver && (
              <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 space-y-4">
                <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block">Assigned Delivery Courier</span>
                <div className="flex items-center gap-4">
                  <img
                    src={activeOrder.driver.photo}
                    alt={activeOrder.driver.name}
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-amber-500/40 shadow-md"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-white">{activeOrder.driver.name}</h4>
                    <p className="text-xs text-stone-400">{activeOrder.driver.vehicle}</p>
                    <span className="text-[11px] text-amber-400 font-bold">★ {activeOrder.driver.rating} Rating</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <a
                    href={`tel:${activeOrder.driver.phone}`}
                    className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Courier</span>
                  </a>
                </div>
              </div>
            )}

            {/* ORDER TIMELINE HISTORY */}
            <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 space-y-3">
              <h3 className="font-serif font-bold text-sm text-white border-b border-stone-800 pb-2">
                Kitchen Activity Log
              </h3>
              <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                {activeOrder.statusHistory.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs">
                    <span className="text-[10px] bg-stone-950 border border-stone-800 text-amber-400 px-1.5 py-0.5 rounded font-mono shrink-0">
                      {h.timestamp}
                    </span>
                    <div>
                      <p className="font-bold text-stone-200 capitalize">{h.status.replace('_', ' ')}</p>
                      <p className="text-[11px] text-stone-400">{h.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* ORDER RECEIPT BREAKDOWN CARD */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-800 pb-3">
            <h3 className="font-serif font-bold text-base text-white">Itemized Receipt</h3>
            <button
              onClick={() => window.print()}
              className="text-xs text-stone-400 hover:text-white flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-amber-500" />
              <span>Print Receipt</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              {activeOrder.items.map((item) => (
                <div key={item.cartId} className="flex justify-between text-xs py-1 border-b border-stone-800/50">
                  <span className="text-stone-300">
                    <strong className="text-amber-400">{item.quantity}x</strong> {item.foodItem.name}
                  </span>
                  <span className="font-serif font-bold text-white">{item.totalPrice.toFixed(0)} ETB</span>
                </div>
              ))}
            </div>

            <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-1.5 text-xs text-stone-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-stone-200 font-semibold">{activeOrder.subtotal.toFixed(0)} ETB</span>
              </div>
              <div className="flex justify-between">
                <span>Discount</span>
                <span className="text-amber-400 font-semibold">-{activeOrder.discount.toFixed(0)} ETB</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className="text-stone-200 font-semibold">{activeOrder.deliveryFee.toFixed(0)} ETB</span>
              </div>
              <div className="flex justify-between">
                <span>Driver Tip</span>
                <span className="text-stone-200 font-semibold">{activeOrder.tip.toFixed(0)} ETB</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (15% VAT)</span>
                <span className="text-stone-200 font-semibold">{activeOrder.tax.toFixed(2)} ETB</span>
              </div>
              <div className="flex justify-between">
                <span>Payment Method</span>
                <span className="text-amber-400 font-semibold uppercase text-[11px] font-mono">
                  {activeOrder.paymentMethod === 'telebirr' ? '📱 Telebirr' : activeOrder.paymentMethod === 'cbe_birr' ? '🏦 CBE Birr' : activeOrder.paymentMethod === 'cash' ? '💵 Cash' : activeOrder.paymentMethod === 'apple_pay' ? ' Apple Pay' : '💳 Card'}
                </span>
              </div>
              <div className="pt-2 border-t border-stone-800 flex justify-between text-sm font-black text-white">
                <span>Total Paid</span>
                <span className="font-serif text-amber-400">{activeOrder.total.toFixed(2)} ETB</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
