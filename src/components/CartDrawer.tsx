import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, Tag, Sparkles, CheckCircle2 } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    cartSubtotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    discountAmount,
    setCurrentView,
    orderType
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const res = applyCoupon(couponInput);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponInput('');
    }
  };

  const deliveryFee = orderType === 'delivery' && appliedCoupon !== 'FREESHIP' ? 150 : 0;
  const estimatedTax = Number(((cartSubtotal - discountAmount) * 0.15).toFixed(2));
  const finalTotal = Number((cartSubtotal - discountAmount + deliveryFee + estimatedTax).toFixed(2));

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex justify-end">
      <div className="bg-stone-900 border-l border-stone-800 w-full max-w-md h-full flex flex-col shadow-2xl text-stone-100">
        
        {/* DRAWER HEADER */}
        <div className="p-5 border-b border-stone-800 flex items-center justify-between bg-stone-950">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-black text-lg text-white">Your Order</h3>
              <p className="text-xs text-stone-400">{cart.length} item type(s) selected</p>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-xl text-stone-400 hover:text-white bg-stone-900 border border-stone-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* DRAWER BODY: CART ITEMS LIST */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          {cart.length > 0 ? (
            cart.map((item) => (
              <div
                key={item.cartId}
                className="bg-stone-950 border border-stone-800/80 rounded-2xl p-3.5 flex gap-3 relative group"
              >
                <img
                  src={item.foodItem.image}
                  alt={item.foodItem.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover shrink-0 bg-stone-900"
                />

                <div className="flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-bold text-xs text-white leading-tight">{item.foodItem.name}</h4>
                    <button
                      onClick={() => removeFromCart(item.cartId)}
                      className="text-stone-500 hover:text-red-400 p-0.5 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Customizations summary */}
                  {item.selectedCustomizations.length > 0 && (
                    <div className="text-[10px] text-amber-400/90 leading-tight space-y-0.5">
                      {item.selectedCustomizations.map((c) => (
                        <p key={c.groupId}>• {c.selectedOptionNames.join(', ')}</p>
                      ))}
                    </div>
                  )}

                  {item.specialInstructions && (
                    <p className="text-[10px] text-stone-400 italic">Note: "{item.specialInstructions}"</p>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t border-stone-900">
                    <span className="font-black text-xs text-white font-serif">{item.totalPrice.toFixed(0)} ETB</span>

                    {/* Quantity controls */}
                    <div className="flex items-center bg-stone-900 border border-stone-800 rounded-lg p-0.5">
                      <button
                        onClick={() => updateCartQuantity(item.cartId, -1)}
                        className="p-1 text-stone-400 hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-bold text-white">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.cartId, 1)}
                        className="p-1 text-stone-400 hover:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-full bg-stone-950 border border-stone-800 flex items-center justify-center mx-auto text-stone-600">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-stone-200">Your Cart is Empty</h4>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">Explore our smash burgers, artisan wood-fired pizzas, and value combo deals!</p>
            </div>
          )}
        </div>

        {/* PROMO CODE SECTION */}
        {cart.length > 0 && (
          <div className="p-4 bg-stone-950 border-t border-stone-800 space-y-2">
            {appliedCoupon ? (
              <div className="flex items-center justify-between bg-amber-500/10 border border-amber-500/30 rounded-xl px-3 py-2 text-xs text-amber-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span>Promo <strong>{appliedCoupon}</strong> Applied</span>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-[10px] text-amber-400 underline font-bold hover:text-white"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Promo Code (CRISP15)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 rounded-xl pl-8 pr-3 py-2 text-xs text-stone-100 uppercase placeholder-stone-600 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold px-3 py-2 rounded-xl text-xs"
                >
                  Apply
                </button>
              </form>
            )}
            {couponError && <p className="text-[10px] text-red-400">{couponError}</p>}
          </div>
        )}

        {/* CART SUMMARY & CHECKOUT BUTTON */}
        {cart.length > 0 && (
          <div className="p-5 bg-stone-950 border-t border-stone-800 space-y-3">
            <div className="space-y-1.5 text-xs text-stone-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-stone-200 font-semibold">{cartSubtotal.toFixed(0)} ETB</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-amber-400">
                  <span>Discount</span>
                  <span className="font-semibold">-{discountAmount.toFixed(0)} ETB</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className="text-stone-200 font-semibold">
                  {deliveryFee === 0 ? <strong className="text-emerald-400 uppercase text-[10px]">FREE</strong> : `${deliveryFee.toFixed(0)} ETB`}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Estimated Tax (15% VAT)</span>
                <span className="text-stone-200 font-semibold">{estimatedTax.toFixed(2)} ETB</span>
              </div>

              <div className="flex justify-between text-sm font-black text-white pt-2 border-t border-stone-800">
                <span>Total</span>
                <span className="font-serif text-base text-amber-400">{finalTotal.toFixed(2)} ETB</span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false);
                setCurrentView('checkout');
              }}
              className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black py-3.5 rounded-xl shadow-xl shadow-orange-950/50 flex items-center justify-center gap-2 text-sm uppercase tracking-wider transition-all transform active:scale-95"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
