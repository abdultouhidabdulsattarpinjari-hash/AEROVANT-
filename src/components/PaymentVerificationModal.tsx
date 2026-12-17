import React from 'react';
import { Crown, CheckCircle2, Sparkles, Heart, Ban, Bot, BookOpen, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { soundFx } from '../services/sound';

export const PaymentVerificationModal: React.FC = () => {
  const { approvedModalOrder, closeApprovedModal, navigateTo } = useApp();

  if (!approvedModalOrder) return null;

  const handleContinue = () => {
    soundFx.click();
    closeApprovedModal();
    navigateTo('home');
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in select-none">
      <div className="bg-gradient-to-b from-[#102B55] via-slate-900 to-slate-950 border border-sky-500/40 rounded-3xl max-w-sm w-full p-6 text-white text-center shadow-2xl relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          {/* Animated Crown Badge */}
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-amber-400 to-amber-500 flex items-center justify-center mx-auto mb-3 shadow-xl shadow-amber-500/30 text-3xl">
            👑
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-extrabold uppercase tracking-wider mb-2">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>Admin Approved & Verified</span>
          </div>

          <h3 className="text-xl font-black font-display leading-tight">
            Welcome to AEROVANT Max!
          </h3>
          <p className="text-xs text-sky-200 mt-1">
            Your real-time payment verification is complete. All premium benefits are now unlocked!
          </p>

          {/* Receipt Info */}
          <div className="my-4 p-3 rounded-2xl bg-white/5 border border-white/10 text-left text-xs space-y-1">
            <div className="flex justify-between text-slate-300">
              <span>Order ID:</span>
              <span className="font-mono font-bold text-white">{approvedModalOrder.id}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Plan:</span>
              <span className="font-bold text-amber-300">{approvedModalOrder.planTitle}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Amount Paid:</span>
              <span className="font-bold text-emerald-400">₹{approvedModalOrder.amountINR}.00</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Method:</span>
              <span className="capitalize">{approvedModalOrder.method === 'upi' ? `UPI (${approvedModalOrder.upiId || 'QR'})` : `Card (•••• ${approvedModalOrder.cardLast4 || 'Card'})`}</span>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="space-y-2 text-left mb-6">
            <div className="flex items-center gap-2.5 p-2 rounded-xl bg-sky-950/50 border border-sky-800/40 text-xs">
              <Heart className="w-4 h-4 text-rose-400 shrink-0 fill-rose-400" />
              <span className="text-slate-200 font-semibold">Unlimited Hearts (Learn without mistakes limit)</span>
            </div>
            <div className="flex items-center gap-2.5 p-2 rounded-xl bg-sky-950/50 border border-sky-800/40 text-xs">
              <Ban className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="text-slate-200 font-semibold">100% Ad-Free (All AdMob ads removed)</span>
            </div>
            <div className="flex items-center gap-2.5 p-2 rounded-xl bg-sky-950/50 border border-sky-800/40 text-xs">
              <Bot className="w-4 h-4 text-purple-400 shrink-0" />
              <span className="text-slate-200 font-semibold">Unlimited AI Tutor Voice & Chat practice</span>
            </div>
            <div className="flex items-center gap-2.5 p-2 rounded-xl bg-sky-950/50 border border-sky-800/40 text-xs">
              <BookOpen className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-slate-200 font-semibold">All 40+ Language Masterclasses & Academies</span>
            </div>
          </div>

          {/* Button */}
          <button
            onClick={handleContinue}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-amber-950 font-black text-sm shadow-xl active:scale-95 transition-transform cursor-pointer font-display"
          >
            Start Learning with AEROVANT Max
          </button>
        </div>
      </div>
    </div>
  );
};
