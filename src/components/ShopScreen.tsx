import React, { useState } from 'react';
import {
  Gem,
  Heart,
  Crown,
  Ban,
  ShieldCheck,
  CheckCircle2,
  ChevronLeft,
  Sparkles,
  CreditCard,
  Lock,
  X,
  Clock,
  QrCode,
  Copy,
  Check,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SHOP_ITEMS } from '../data/mockContent';
import { ShopItem, PaymentMethodType, PaymentOrder } from '../types';
import { soundFx } from '../services/sound';
import { AdMobBanner } from './ads/AdMobBanner';

export const ShopScreen: React.FC = () => {
  const {
    navigateTo,
    user,
    activatePremium,
    addGems,
    activePaymentOrder,
    setActivePaymentOrder,
    submitPaymentOrder,
    setShowAdInspector,
  } = useApp();

  const [selectedItem, setSelectedItem] = useState<ShopItem | null>(null);
  const [billingMethod, setBillingMethod] = useState<PaymentMethodType>('upi');
  const [upiSubTab, setUpiSubTab] = useState<'qr' | 'id'>('qr');
  const [copiedUpi, setCopiedUpi] = useState(false);

  // Form Fields - Debit Card
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState(user.name || '');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [billingPin, setBillingPin] = useState('');

  // Form Fields - UPI
  const [upiId, setUpiId] = useState('');
  const [utrNumber, setUtrNumber] = useState('');

  // Form Validation & State
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOpenCheckout = (item: ShopItem) => {
    soundFx.click();
    setSelectedItem(item);
    setFormError('');
  };

  const handlePurchaseWithGems = (item: ShopItem) => {
    if (!item.priceGems) return;
    if (user.gems < item.priceGems) {
      alert(`You need ${item.priceGems} gems, but currently have ${user.gems}. Complete lessons or practice to earn more!`);
      return;
    }

    soundFx.correct();
    addGems(-item.priceGems);
    if (item.type === 'hearts') {
      activatePremium(true);
    }
    alert(`Success! You unlocked "${item.title}"!`);
  };

  // Format Card Number (XXXX XXXX XXXX XXXX)
  const handleCardNumberChange = (val: string) => {
    const raw = val.replace(/\D/g, '').slice(0, 16);
    const formatted = raw.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formatted);
  };

  // Format Expiry (MM/YY)
  const handleExpiryChange = (val: string) => {
    const raw = val.replace(/\D/g, '').slice(0, 4);
    if (raw.length >= 2) {
      setCardExpiry(`${raw.slice(0, 2)}/${raw.slice(2)}`);
    } else {
      setCardExpiry(raw);
    }
  };

  // Detect Card Brand
  const detectCardBrand = (num: string): string => {
    const clean = num.replace(/\s/g, '');
    if (clean.startsWith('4')) return 'Visa';
    if (clean.startsWith('5')) return 'Mastercard';
    if (clean.startsWith('6') || clean.startsWith('8')) return 'RuPay';
    if (clean.startsWith('3')) return 'Amex';
    return 'Debit Card';
  };

  const handleCopyUPI = () => {
    navigator.clipboard?.writeText('aerovant.edu@upi');
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  // Submit Payment with Full Details - Pending Admin Approval
  const handleSubmitPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;

    setFormError('');

    if (billingMethod === 'card') {
      const cleanNum = cardNumber.replace(/\s/g, '');
      if (cleanNum.length < 15) {
        setFormError('Please enter a valid 16-digit debit/credit card number.');
        return;
      }
      if (!cardHolder.trim()) {
        setFormError('Please enter the cardholder full name.');
        return;
      }
      if (cardExpiry.length < 5) {
        setFormError('Please enter card expiry in MM/YY format.');
        return;
      }
      if (cardCvv.length < 3) {
        setFormError('Please enter valid 3-digit CVV security code.');
        return;
      }
      if (billingPin.length < 4) {
        setFormError('Please enter your billing PIN / postal code.');
        return;
      }
    } else if (billingMethod === 'upi') {
      const cleanUtr = utrNumber.trim();
      if (cleanUtr.length < 10) {
        setFormError('Please enter valid 12-digit UPI UTR / Transaction Reference number.');
        return;
      }
      if (upiSubTab === 'id' && !upiId.includes('@')) {
        setFormError('Please enter a valid UPI ID (e.g., yourname@okhdfcbank).');
        return;
      }
    }

    setIsSubmitting(true);
    soundFx.click();

    const orderPayload: Partial<PaymentOrder> = {
      planId: selectedItem.id,
      planTitle: selectedItem.title,
      amountINR: selectedItem.priceINR,
      method: billingMethod,
      // Card details
      cardLast4: cardNumber.replace(/\s/g, '').slice(-4) || '4242',
      cardBrand: detectCardBrand(cardNumber),
      cardHolder: cardHolder.trim(),
      cardExpiry,
      billingPin,
      // UPI details
      upiId: upiSubTab === 'id' ? upiId.trim() : 'aerovant.edu@upi (QR)',
      utrNumber: utrNumber.trim(),
    };

    const res = await submitPaymentOrder(orderPayload);
    setIsSubmitting(false);

    if (res.success) {
      soundFx.correct();
    } else {
      setFormError(res.error || 'Failed to submit payment details.');
      soundFx.incorrect();
    }
  };

  const handleRestorePurchases = () => {
    soundFx.click();
    if (user.isPremium) {
      alert('Your AEROVANT Max subscription is active and verified.');
    } else {
      alert('Checked payment verification registry: No approved subscription record found. Submit your payment details to request activation.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white max-w-lg mx-auto p-4 select-none pb-24">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pt-1 pb-4">
          <button
            onClick={() => navigateTo('home')}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h2 className="text-lg font-bold font-display">AEROVANT Store</h2>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300 font-bold text-xs">
            <Gem className="w-4 h-4 fill-sky-500 text-sky-500" />
            <span className="tabular-nums">{user.gems}</span>
          </div>
        </div>

        {/* AdMob Banner for Free Users */}
        <AdMobBanner format="banner_320x50" />

        {/* Super Premium Hero Banner */}
        <div className="p-5 rounded-3xl bg-gradient-to-tr from-[#102B55] via-sky-900 to-sky-700 text-white shadow-xl mb-6 relative overflow-hidden">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-amber-950 font-black text-[10px] uppercase tracking-wider mb-2">
              <Crown className="w-3.5 h-3.5 fill-amber-950" />
              <span>AEROVANT Max</span>
            </div>
            <h3 className="text-2xl font-black font-display leading-tight">
              Learn Without Limits
            </h3>
            <p className="text-xs text-sky-200 mt-1 max-w-xs leading-relaxed">
              Unlimited Hearts, zero ads, priority AI Tutor feedback, and verified certification.
            </p>

            <div className="mt-4 flex items-center gap-3">
              <button
                onClick={() => handleOpenCheckout(SHOP_ITEMS[2])}
                className="py-3 px-5 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-extrabold text-xs shadow-md active:scale-95 transition-all cursor-pointer"
              >
                Get AEROVANT Max (₹249)
              </button>
              <span className="text-[11px] text-sky-200 font-semibold">Real-Time Verification</span>
            </div>
          </div>
        </div>

        {/* Pending Order Notice Banner (if any pending order) */}
        {activePaymentOrder && activePaymentOrder.status === 'pending' && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 flex items-start gap-3 shadow-sm animate-pulse">
            <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="font-extrabold text-xs flex items-center gap-2">
                <span>Payment Verification Pending</span>
                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-amber-200 dark:bg-amber-900 font-bold">
                  {activePaymentOrder.id}
                </span>
              </div>
              <p className="text-[11px] text-amber-800 dark:text-amber-300 mt-1">
                Your payment for {activePaymentOrder.planTitle} (₹{activePaymentOrder.amountINR}) is waiting for Admin approval. As soon as approved, benefits unlock instantly!
              </p>
              <div className="mt-2 flex items-center gap-2">
                <button
                  onClick={() => setSelectedItem(SHOP_ITEMS.find((s) => s.id === activePaymentOrder.planId) || SHOP_ITEMS[2])}
                  className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-[10px]"
                >
                  View Live Status
                </button>
                <button
                  onClick={() => navigateTo('admin')}
                  className="text-[10px] text-amber-700 dark:text-amber-300 underline font-semibold"
                >
                  Open Admin Approvals Desk
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Shop Items List */}
        <div className="space-y-3">
          {SHOP_ITEMS.map((item) => {
            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl shrink-0 bg-slate-100 dark:bg-slate-800">
                    {item.type === 'hearts' && '❤️'}
                    {item.type === 'ads' && '🚫'}
                    {item.type === 'premium' && '👑'}
                    {item.type === 'streak' && '🛡️'}
                    {item.type === 'gems' && '💎'}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-white font-display">
                        {item.title}
                      </h4>
                      {item.badge && (
                        <span className="px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 text-[10px] font-bold">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1 shrink-0">
                  <button
                    onClick={() => handleOpenCheckout(item)}
                    className="py-2 px-3.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs shadow-xs active:scale-95 transition-all cursor-pointer whitespace-nowrap"
                  >
                    ₹{item.priceINR}.00
                  </button>

                  {item.priceGems && (
                    <button
                      onClick={() => handlePurchaseWithGems(item)}
                      className="text-[10px] font-bold text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1"
                    >
                      <Gem className="w-3 h-3" />
                      <span>{item.priceGems} Gems</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Restore Purchases */}
        <div className="mt-6 text-center">
          <button
            onClick={handleRestorePurchases}
            className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline cursor-pointer"
          >
            Restore Previous Purchases & Check Status
          </button>
        </div>
      </div>

      {/* Real-Time Payment Checkout & Verification Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full border border-slate-200 dark:border-slate-800 shadow-2xl relative my-auto max-h-[92vh] overflow-y-auto">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* If there's an active order for this plan that is pending verification */}
            {activePaymentOrder && activePaymentOrder.status === 'pending' && activePaymentOrder.planId === selectedItem.id ? (
              <div className="text-center py-2">
                <div className="w-16 h-16 rounded-3xl bg-amber-100 dark:bg-amber-950/60 text-amber-500 flex items-center justify-center mx-auto mb-3 text-3xl animate-bounce">
                  ⏳
                </div>
                <div className="inline-block px-3 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 font-extrabold text-[10px] uppercase tracking-wider mb-1">
                  Verification in Progress
                </div>
                <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">
                  Payment Submitted to Admin
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs mx-auto">
                  Your payment details have been logged into the AEROVANT real-time verification system.
                </p>

                {/* Details Card */}
                <div className="mt-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-left text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Order ID:</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{activePaymentOrder.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Plan:</span>
                    <span className="font-bold text-sky-600 dark:text-sky-400">{activePaymentOrder.planTitle}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Amount:</span>
                    <span className="font-black text-emerald-600 dark:text-emerald-400">₹{activePaymentOrder.amountINR}.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Method:</span>
                    <span className="font-semibold capitalize text-slate-700 dark:text-slate-200">
                      {activePaymentOrder.method === 'upi' ? `UPI (UTR: ${activePaymentOrder.utrNumber || 'N/A'})` : `Debit Card (ending in ${activePaymentOrder.cardLast4})`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Status:</span>
                    <span className="font-extrabold text-amber-500 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                      Pending Admin Approval
                    </span>
                  </div>
                </div>

                <div className="mt-4 p-3 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-[11px] text-sky-800 dark:text-sky-200 text-left">
                  💡 <strong>Real-time update:</strong> Keep this window open or continue using the app. As soon as the Admin clicks <strong>Approve</strong> in the Admin Panel, your screen will automatically celebrate and unlock AEROVANT Max!
                </div>

                <div className="mt-5 space-y-2">
                  <button
                    onClick={() => {
                      setSelectedItem(null);
                      navigateTo('admin');
                    }}
                    className="w-full py-3 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-extrabold text-xs shadow-md cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Open Admin Panel to Approve (Passcode: aerovant2026)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => setActivePaymentOrder(null)}
                    className="w-full py-2 text-xs text-rose-500 hover:underline cursor-pointer"
                  >
                    Cancel Order and Try Another Method
                  </button>
                </div>
              </div>
            ) : (
              <div>
                {/* Modal Header */}
                <div className="text-center mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-950/60 text-sky-500 flex items-center justify-center mx-auto mb-2 text-2xl">
                    👑
                  </div>
                  <h3 className="text-lg font-black font-display text-slate-900 dark:text-white">
                    {selectedItem.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{selectedItem.description}</p>
                  <div className="mt-2 text-xl font-black text-sky-600 dark:text-sky-400 font-display">
                    ₹{selectedItem.priceINR}.00
                  </div>
                </div>

                {/* Billing Method Selection */}
                <div className="space-y-2 mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Select Payment Method
                  </span>

                  {/* Google Play Billing - COMING SOON */}
                  <div className="p-3 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-100/60 dark:bg-slate-800/40 text-slate-400 text-xs flex items-center justify-between opacity-75">
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">▶️</span>
                      <div>
                        <div className="font-bold flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                          <span>Google Play In-App Billing</span>
                          <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-600 dark:text-amber-400 text-[9px] font-black uppercase tracking-wider">
                            Coming Soon
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Active with upcoming Google Play Store release.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Instant UPI / QR Code */}
                  <button
                    type="button"
                    onClick={() => {
                      setBillingMethod('upi');
                      setFormError('');
                    }}
                    className={`w-full p-3 rounded-2xl border text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                      billingMethod === 'upi'
                        ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">⚡</span>
                      <div className="text-left">
                        <div className="font-bold">Instant UPI / QR Code</div>
                        <div className="text-[10px] font-normal text-slate-500 dark:text-slate-400">
                          Google Pay, PhonePe, Paytm, BHIM, Any UPI App
                        </div>
                      </div>
                    </div>
                    {billingMethod === 'upi' && <CheckCircle2 className="w-4 h-4 text-sky-500" />}
                  </button>

                  {/* Credit / Debit Card */}
                  <button
                    type="button"
                    onClick={() => {
                      setBillingMethod('card');
                      setFormError('');
                    }}
                    className={`w-full p-3 rounded-2xl border text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                      billingMethod === 'card'
                        ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">💳</span>
                      <div className="text-left">
                        <div className="font-bold">Credit / Debit Card</div>
                        <div className="text-[10px] font-normal text-slate-500 dark:text-slate-400">
                          Visa, Mastercard, RuPay, Maestro
                        </div>
                      </div>
                    </div>
                    {billingMethod === 'card' && <CheckCircle2 className="w-4 h-4 text-sky-500" />}
                  </button>
                </div>

                {/* Payment Details Form */}
                <form onSubmit={handleSubmitPayment} className="space-y-3">
                  {/* UPI Details Form */}
                  {billingMethod === 'upi' && (
                    <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                      {/* Sub tab: QR Code vs Direct UPI ID */}
                      <div className="flex items-center gap-1 p-1 bg-slate-200/80 dark:bg-slate-900 rounded-xl text-xs font-bold">
                        <button
                          type="button"
                          onClick={() => setUpiSubTab('qr')}
                          className={`flex-1 py-1.5 rounded-lg transition-all ${
                            upiSubTab === 'qr'
                              ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs'
                              : 'text-slate-500'
                          }`}
                        >
                          Scan Merchant QR
                        </button>
                        <button
                          type="button"
                          onClick={() => setUpiSubTab('id')}
                          className={`flex-1 py-1.5 rounded-lg transition-all ${
                            upiSubTab === 'id'
                              ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs'
                              : 'text-slate-500'
                          }`}
                        >
                          Enter UPI ID
                        </button>
                      </div>

                      {upiSubTab === 'qr' ? (
                        <div className="text-center space-y-2 py-1">
                          {/* QR Code graphic */}
                          <div className="w-36 h-36 mx-auto p-2 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center">
                            <QrCode className="w-24 h-24 text-slate-900" />
                            <div className="text-[9px] font-bold text-slate-700 mt-1">₹{selectedItem.priceINR}.00</div>
                          </div>

                          <div className="flex items-center justify-center gap-1 text-[11px] font-mono text-slate-600 dark:text-slate-300">
                            <span>UPI: aerovant.edu@upi</span>
                            <button
                              type="button"
                              onClick={handleCopyUPI}
                              className="p-1 rounded text-sky-600 hover:text-sky-500"
                              title="Copy UPI ID"
                            >
                              {copiedUpi ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                          <p className="text-[10px] text-slate-500">
                            Scan with GPay, PhonePe, or Paytm and transfer ₹{selectedItem.priceINR}.00
                          </p>
                        </div>
                      ) : (
                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                            Your UPI ID / VPA
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. yourname@okhdfcbank"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            className="w-full p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none"
                          />
                        </div>
                      )}

                      {/* 12-digit UTR input */}
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                            12-Digit Bank UTR / Reference No. <span className="text-rose-500">*</span>
                          </label>
                          <span className="text-[10px] text-slate-400">Required</span>
                        </div>
                        <input
                          type="text"
                          maxLength={12}
                          placeholder="e.g. 481920394812"
                          value={utrNumber}
                          onChange={(e) => setUtrNumber(e.target.value.replace(/\D/g, ''))}
                          className="w-full p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono tracking-wider focus:ring-2 focus:ring-sky-500 focus:outline-none"
                        />
                        <p className="text-[10px] text-slate-400 mt-1">
                          Check your UPI app receipt for the 12-digit UTR/UPI Ref number.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Debit Card Details Form */}
                  {billingMethod === 'card' && (
                    <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5">
                      {/* Card Number */}
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                            Card Number
                          </label>
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-300">
                            {detectCardBrand(cardNumber)}
                          </span>
                        </div>
                        <div className="relative">
                          <input
                            type="text"
                            maxLength={19}
                            placeholder="4532 0158 9238 4242"
                            value={cardNumber}
                            onChange={(e) => handleCardNumberChange(e.target.value)}
                            className="w-full p-2.5 pl-9 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono tracking-wider focus:ring-2 focus:ring-sky-500 focus:outline-none"
                          />
                          <CreditCard className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        </div>
                      </div>

                      {/* Cardholder Name */}
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Cardholder Full Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Alex Rivera"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          className="w-full p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none"
                        />
                      </div>

                      {/* Expiry, CVV, PIN code */}
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                            Expiry (MM/YY)
                          </label>
                          <input
                            type="text"
                            maxLength={5}
                            placeholder="12/28"
                            value={cardExpiry}
                            onChange={(e) => handleExpiryChange(e.target.value)}
                            className="w-full p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono text-center focus:ring-2 focus:ring-sky-500 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                            CVV / CVC
                          </label>
                          <input
                            type="password"
                            maxLength={4}
                            placeholder="•••"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                            className="w-full p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono text-center tracking-widest focus:ring-2 focus:ring-sky-500 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                            PIN / Postal
                          </label>
                          <input
                            type="text"
                            maxLength={6}
                            placeholder="400001"
                            value={billingPin}
                            onChange={(e) => setBillingPin(e.target.value.replace(/\D/g, ''))}
                            className="w-full p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono text-center focus:ring-2 focus:ring-sky-500 focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Error Notification */}
                  {formError && (
                    <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl bg-[#249BFA] hover:bg-sky-600 disabled:opacity-40 text-white font-black text-sm shadow-md flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer font-display"
                    >
                      <Lock className="w-4 h-4" />
                      <span>
                        {isSubmitting ? 'Submitting Details...' : `Submit Payment Details (₹${selectedItem.priceINR}.00)`}
                      </span>
                    </button>
                  </div>
                </form>

                <p className="text-[10px] text-center text-slate-400 mt-3 leading-relaxed">
                  Real-time transaction logging. Verification and unlock processed following administrative audit.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
