import React, { useState, useEffect } from 'react';
import { X, Sparkles, Smartphone, ShieldCheck, ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { soundFx } from '../../services/sound';

export const AppOpenAd: React.FC = () => {
  const { showAppOpenAd, closeAppOpenAd, setShowAdInspector } = useApp();
  const [countdown, setCountdown] = useState(5);
  const [canSkip, setCanSkip] = useState(false);

  useEffect(() => {
    if (!showAppOpenAd) return;
    setCountdown(5);
    setCanSkip(false);

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setCanSkip(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [showAppOpenAd]);

  if (!showAppOpenAd) return null;

  const testUnitId = 'ca-app-pub-3940256099942544/3419835461';

  const handleClose = () => {
    soundFx.click();
    closeAppOpenAd();
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col justify-between bg-slate-950 text-white animate-fade-in select-none">
      {/* Top AdMob Test Header */}
      <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-amber-400 text-amber-950 font-black text-[10px] tracking-wide">
            Ad · Test
          </span>
          <span className="text-xs font-semibold text-slate-300">Google AdMob App Open</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAdInspector(true)}
            className="text-[10px] text-sky-400 hover:underline px-2 py-1 rounded bg-slate-800"
          >
            Unit ID
          </button>

          {canSkip ? (
            <button
              onClick={handleClose}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white font-bold text-xs transition-colors"
            >
              <span>Skip Ad</span>
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <div className="px-3 py-1.5 rounded-full bg-slate-800 text-slate-300 text-xs font-bold font-mono">
              Skip in {countdown}s
            </div>
          )}
        </div>
      </div>

      {/* Main Fullscreen Creative */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-sm mx-auto">
        <div className="relative mb-6">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-sky-500 via-indigo-600 to-purple-600 flex items-center justify-center text-4xl shadow-2xl shadow-sky-500/30 animate-pulse">
            📱
          </div>
          <div className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-black tracking-wider uppercase shadow-md">
            Official
          </div>
        </div>

        <span className="text-[11px] font-extrabold uppercase tracking-widest text-sky-400 mb-1">
          Google Android Ecosystem
        </span>
        <h2 className="text-2xl font-black font-display leading-tight">
          Supercharge Your Learning with Google AI
        </h2>
        <p className="text-xs text-slate-400 mt-2 leading-relaxed">
          Experience low-latency conversational speech, intelligent multilingual translations, and camera visual tutoring.
        </p>

        {/* Ad Features Pills */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <span className="px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-[11px] font-medium text-slate-300">
            ⚡ Instant Response
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-[11px] font-medium text-slate-300">
            🔒 On-Device Privacy
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-[11px] font-medium text-slate-300">
            🌐 100+ Languages
          </span>
        </div>

        {/* Call to Action Button */}
        <div className="w-full mt-8 space-y-2.5">
          <button
            onClick={() => {
              alert(`[AdMob Test Click] Simulated Ad conversion. Test Ad Unit: ${testUnitId}`);
              handleClose();
            }}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-black text-sm shadow-xl flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform"
          >
            <span>Learn More & Install</span>
            <ExternalLink className="w-4 h-4" />
          </button>

          <p className="text-[10px] text-slate-500 font-mono">
            Test Unit ID: {testUnitId}
          </p>
        </div>
      </div>

      {/* Bottom Footer Info */}
      <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Google Play Protect Verified</span>
        </div>
        <button
          onClick={handleClose}
          className="text-slate-400 hover:text-white font-semibold underline"
        >
          Close Preview
        </button>
      </div>
    </div>
  );
};
