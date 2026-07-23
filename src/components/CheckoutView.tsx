import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import confetti from 'canvas-confetti';
import { CreditCard, ShieldCheck, MapPin, Clock, Lock, CheckCircle2, DollarSign, Smartphone, Truck, ArrowLeft, Sparkles } from 'lucide-react';

export const CheckoutView: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    appliedCoupon,
    discountAmount,
    orderType,
    setOrderType,
    deliveryAddress,
    setDeliveryAddress,
    placeOrder,
    setCurrentView,
    user
  } = useApp();

  // Form states
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [scheduledTime, setScheduledTime] = useState('asap');
  const [tipPercentage, setTipPercentage] = useState<number>(15);
  const [customTip, setCustomTip] = useState<string>('');
  
  // Payment states
  const [paymentMethod, setPaymentMethod] = useState<'telebirr' | 'cbe_birr' | 'card' | 'apple_pay' | 'cash'>('telebirr');
  const [telebirrPhone, setTelebirrPhone] = useState(phone || '+251945789423');
  const [cbeAccount, setCbeAccount] = useState(phone || '+251945789423');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvc, setCardCvc] = useState('782');
  const [cardName, setCardName] = useState(customerName || 'Alex Johnson');
  const [isProcessing, setIsProcessing] = useState(false);

  // Math totals
  const deliveryFee = orderType === 'delivery' && appliedCoupon !== 'FREESHIP' ? 150 : 0;
  const computedTip = customTip ? parseFloat(customTip) || 0 : Number(((cartSubtotal * tipPercentage) / 100).toFixed(2));
  const estimatedTax = Number(((cartSubtotal - discountAmount) * 0.15).toFixed(2));
  const grandTotal = Number((cartSubtotal - discountAmount + deliveryFee + computedTip + estimatedTax).toFixed(2));

  // Card formatting helper
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 16) val = val.slice(0, 16);
    const formatted = val.replace(/(\d{4})/g, '$1 ').trim();
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 4) val = val.slice(0, 4);
    if (val.length >= 2) {
      val = val.slice(0, 2) + '/' + val.slice(2);
    }
    setCardExpiry(val);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsProcessing(true);

    setTimeout(() => {
      // Trigger confetti celebration
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });

      const newOrder = placeOrder({
        customerName,
        email,
        phone,
        deliveryAddress,
        tip: computedTip,
        paymentMethod
      });

      setIsProcessing(false);
      setCurrentView('tracking');
    }, 1500);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-stone-950 text-white flex items-center justify-center p-6 text-center">
        <div className="bg-stone-900 border border-stone-800 p-8 rounded-3xl max-w-md w-full space-y-4">
          <h2 className="text-xl font-bold font-serif">Your Cart is Empty</h2>
          <p className="text-xs text-stone-400">Please add items to your order before proceeding to checkout.</p>
          <button
            onClick={() => setCurrentView('menu')}
            className="w-full py-3 rounded-xl bg-amber-500 font-bold text-stone-950 text-xs"
          >
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* BACK & HEADER */}
        <div className="flex items-center justify-between border-b border-stone-800 pb-5">
          <button
            onClick={() => setCurrentView('menu')}
            className="flex items-center gap-2 text-xs text-stone-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Browsing Menu</span>
          </button>

          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
            <Lock className="w-4 h-4" />
            <span>256-Bit SSL Encrypted Gateway</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: CHECKOUT FORM */}
          <div className="lg:col-span-7 space-y-6">
            
            <form onSubmit={handleFormSubmit} className="space-y-6">
              
              {/* ORDER TYPE SELECTOR */}
              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-4">
                <h3 className="font-serif font-bold text-base text-white flex items-center gap-2">
                  <Truck className="w-4 h-4 text-amber-500" />
                  1. Order Fulfillment Mode
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setOrderType('delivery')}
                    className={`p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                      orderType === 'delivery'
                        ? 'bg-amber-500/10 border-amber-500 text-white'
                        : 'bg-stone-950 border-stone-800 text-stone-400'
                    }`}
                  >
                    <div>
                      <span className="font-bold text-xs block">Hot Delivery</span>
                      <span className="text-[10px] text-stone-400">Insulated pouch • 20-25m</span>
                    </div>
                    {orderType === 'delivery' && <CheckCircle2 className="w-4 h-4 text-amber-500" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setOrderType('pickup')}
                    className={`p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                      orderType === 'pickup'
                        ? 'bg-amber-500/10 border-amber-500 text-white'
                        : 'bg-stone-950 border-stone-800 text-stone-400'
                    }`}
                  >
                    <div>
                      <span className="font-bold text-xs block">Store Pickup</span>
                      <span className="text-[10px] text-stone-400">Bole Road • Ready in 15m</span>
                    </div>
                    {orderType === 'pickup' && <CheckCircle2 className="w-4 h-4 text-amber-500" />}
                  </button>
                </div>

                {/* Delivery Address input */}
                {orderType === 'delivery' && (
                  <div className="space-y-1.5 pt-2">
                    <label className="block text-xs font-semibold text-stone-300">Delivery Address</label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-amber-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                        placeholder="e.g. Bole Atlas, House #402, Addis Ababa"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* CONTACT DETAILS */}
              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-4">
                <h3 className="font-serif font-bold text-base text-white">2. Contact Details</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                      placeholder="e.g. Alex Johnson"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                      placeholder="+251945789423"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">Email Address (For Live Tracking & Receipt)</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                    placeholder="alex@example.com"
                  />
                </div>
              </div>

              {/* DRIVER TIP SELECTOR */}
              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-3">
                <h3 className="font-serif font-bold text-base text-white flex items-center justify-between">
                  <span>3. Kitchen & Driver Tip</span>
                  <span className="text-xs text-amber-400 font-normal">100% goes to staff & courier</span>
                </h3>

                <div className="grid grid-cols-4 gap-2">
                  {[10, 15, 20].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => {
                        setTipPercentage(pct);
                        setCustomTip('');
                      }}
                      className={`py-2.5 rounded-xl border font-bold text-xs transition-all ${
                        tipPercentage === pct && !customTip
                          ? 'bg-amber-500 border-amber-500 text-stone-950'
                          : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700'
                      }`}
                    >
                      {pct}%
                    </button>
                  ))}

                  <input
                    type="number"
                    placeholder="Custom ETB"
                    value={customTip}
                    onChange={(e) => setCustomTip(e.target.value)}
                    className="bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500 text-center font-bold"
                  />
                </div>
              </div>

              {/* PAYMENT GATEWAY INTEGRATION SIMULATOR */}
              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif font-bold text-base text-white flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-amber-500" />
                    4. Secure Online Payment Gateway
                  </h3>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-bold uppercase border border-emerald-500/30">
                    Instant Auth
                  </span>
                </div>

                {/* PAYMENT METHOD TABS */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('telebirr')}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 relative ${
                      paymentMethod === 'telebirr'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                        : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700'
                    }`}
                  >
                    <span className="text-[10px] bg-cyan-500/20 text-cyan-400 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Popular</span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Smartphone className="w-4 h-4 text-cyan-400" />
                      <span>Telebirr</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cbe_birr')}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 relative ${
                      paymentMethod === 'cbe_birr'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                        : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700'
                    }`}
                  >
                    <span className="text-[10px] bg-purple-500/20 text-purple-400 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">CBE Direct</span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <CreditCard className="w-4 h-4 text-purple-400" />
                      <span>CBE Birr</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 relative ${
                      paymentMethod === 'cash'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                        : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700'
                    }`}
                  >
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Cash/Pickup</span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <DollarSign className="w-4 h-4 text-emerald-400" />
                      <span>Cash on Delivery</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                      paymentMethod === 'card'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                        : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('apple_pay')}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                      paymentMethod === 'apple_pay'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                        : 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>Apple Pay</span>
                  </button>
                </div>

                {/* TELEBIRR FIELDS */}
                {paymentMethod === 'telebirr' && (
                  <div className="bg-stone-950 border border-stone-800 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                      <span className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                        <Smartphone className="w-4 h-4" /> Telebirr Express Mobile Checkout
                      </span>
                      <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded font-mono font-bold">Ethio Telecom</span>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-300 mb-1">Telebirr Mobile Number</label>
                      <input
                        type="tel"
                        required
                        value={telebirrPhone}
                        onChange={(e) => setTelebirrPhone(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500 font-mono"
                        placeholder="+251945789423"
                      />
                    </div>
                    <p className="text-[11px] text-stone-400 leading-relaxed">
                      ⚡ A Telebirr payment confirmation push notification will be sent directly to your phone ({telebirrPhone || '+2519...'}). Total to authorize: <strong className="text-amber-400">{grandTotal.toFixed(2)} ETB</strong>.
                    </p>
                  </div>
                )}

                {/* CBE BIRR FIELDS */}
                {paymentMethod === 'cbe_birr' && (
                  <div className="bg-stone-950 border border-stone-800 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                      <span className="text-xs font-bold text-purple-400 flex items-center gap-1.5">
                        <CreditCard className="w-4 h-4" /> Commercial Bank of Ethiopia (CBE Birr)
                      </span>
                      <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded font-mono font-bold">CBE Direct</span>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-300 mb-1">CBE Birr Mobile / Account Number</label>
                      <input
                        type="text"
                        required
                        value={cbeAccount}
                        onChange={(e) => setCbeAccount(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500 font-mono"
                        placeholder="+251945789423 or CBE Account #"
                      />
                    </div>
                    <p className="text-[11px] text-stone-400 leading-relaxed">
                      🏦 A CBE Birr USSD prompt or app authorization request will trigger for <strong className="text-amber-400">{grandTotal.toFixed(2)} ETB</strong>. You can also dial *847# to confirm.
                    </p>
                  </div>
                )}

                {/* CARD FIELDS */}
                {paymentMethod === 'card' && (
                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-400 mb-1">Cardholder Name</label>
                      <input
                        type="text"
                        required
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-stone-400 mb-1">Card Number</label>
                      <input
                        type="text"
                        required
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500 font-mono"
                        placeholder="4532 0000 0000 0000"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-stone-400 mb-1">Expires (MM/YY)</label>
                        <input
                          type="text"
                          required
                          value={cardExpiry}
                          onChange={handleExpiryChange}
                          className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500 font-mono"
                          placeholder="MM/YY"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-stone-400 mb-1">CVV Security Code</label>
                        <input
                          type="text"
                          required
                          maxLength={4}
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500 font-mono"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'apple_pay' && (
                  <div className="bg-stone-950 border border-stone-800 rounded-xl p-4 text-center space-y-2">
                    <Smartphone className="w-8 h-8 text-amber-500 mx-auto" />
                    <p className="text-xs font-bold text-white">Apple Pay 1-Touch Checkout Ready</p>
                    <p className="text-[10px] text-stone-400">Touch ID or Face ID will be prompted upon placing order for <span className="text-amber-400 font-bold">{grandTotal.toFixed(2)} ETB</span>.</p>
                  </div>
                )}

                {paymentMethod === 'cash' && (
                  <div className="bg-stone-950 border border-stone-800 rounded-xl p-4 text-center space-y-1">
                    <DollarSign className="w-6 h-6 text-emerald-400 mx-auto" />
                    <p className="text-xs font-bold text-white">Pay Cash on Delivery or Pickup</p>
                    <p className="text-[10px] text-stone-400">Please have exact change ready in ETB for courier.</p>
                  </div>
                )}

              </div>

              {/* PAY & PLACE ORDER SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black py-4 rounded-2xl shadow-xl shadow-orange-950/50 flex items-center justify-center gap-2 text-base uppercase tracking-wider transition-all transform active:scale-98 disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
                    <span>Processing Payment & Firing Oven...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    <span>Authorize & Place Order • {grandTotal.toFixed(2)} ETB</span>
                  </>
                )}
              </button>

            </form>

          </div>

          {/* RIGHT: ORDER RECEIPT SUMMARY */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-4 sticky top-28">
              <h3 className="font-serif font-bold text-base text-white border-b border-stone-800 pb-3">
                Order Items Summary ({cart.length})
              </h3>

              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.cartId} className="flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="bg-stone-800 text-amber-400 font-bold px-2 py-0.5 rounded text-[10px]">
                        {item.quantity}x
                      </span>
                      <div>
                        <span className="font-bold text-white block">{item.foodItem.name}</span>
                        {item.selectedCustomizations.length > 0 && (
                          <span className="text-[10px] text-stone-400 line-clamp-1">
                            {item.selectedCustomizations.map((c) => c.selectedOptionNames.join(', ')).join(' | ')}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="font-bold font-serif text-white shrink-0">{item.totalPrice.toFixed(0)} ETB</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-stone-800 space-y-2 text-xs text-stone-400">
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
                    {deliveryFee === 0 ? <strong className="text-emerald-400 text-[10px]">FREE</strong> : `${deliveryFee.toFixed(0)} ETB`}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Staff & Courier Tip</span>
                  <span className="text-stone-200 font-semibold">{computedTip.toFixed(0)} ETB</span>
                </div>

                <div className="flex justify-between">
                  <span>Est. Sales Tax (15% VAT)</span>
                  <span className="text-stone-200 font-semibold">{estimatedTax.toFixed(2)} ETB</span>
                </div>

                <div className="pt-3 border-t border-stone-800 flex justify-between text-base font-black text-white">
                  <span>Grand Total</span>
                  <span className="font-serif text-lg text-amber-400">{grandTotal.toFixed(2)} ETB</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
