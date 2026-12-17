import React, { useState, useEffect } from 'react';
import { X, Sparkles, ExternalLink, ShieldAlert, Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { soundFx } from '../../services/sound';

export const InterstitialAd: React.FC = () => {
  const { showInterstitialAd, closeInterstitialAd, setShowAdInspector } = useApp();
  const [secondsRemaining, setSecondsRemaining] = useState(5);
  const [canClose, setCanClose] = useState(false);

  useEffect(() => {
    if (!showInterstitialAd) return;
    setSecondsRemaining(5);
    setCanClose(false);

    const interval = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setCanClose(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [showInterstitialAd]);

  if (!showInterstitialAd) return null;

  const testUnitId = 'ca-app-pub-3940256099942544/1033173712';

  const handleClose = () => {
    soundFx.click();
    closeInterstitialAd();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in select-none">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl relative text-white flex flex-col">
        {/* Top Header Bar */}
        <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="px-1.5 py-0.5 rounded bg-amber-400 text-amber-950 font-black text-[9px] uppercase tracking-wider">
              Ad · Test
            </span>
            <span className="text-[11px] font-semibold text-slate-300">
              Google AdMob Interstitial
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAdInspector(true)}
              className="text-[10px] text-sky-400 hover:underline"
            >
              Info
            </button>
            {canClose ? (
              <button
                onClick={handleClose}
                className="w-7 h-7 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-white"
                title="Close Ad"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-[11px] font-mono font-bold text-amber-400">
                {secondsRemaining}
              </div>
            )}
          </div>
        </div>

        {/* Ad Body */}
        <div className="p-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-sky-600 flex items-center justify-center mx-auto mb-4 text-3xl shadow-lg">
            🏆
          </div>

          <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold mb-2">
            Level Up Today
          </div>

          <h3 className="text-xl font-black font-display leading-tight">
            Certified Masterclasses for Modern Creators
          </h3>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            Gain recognized industry credentials in AI engineering, polyglot fluency, and interactive design.
          </p>

          <div className="mt-5 p-3 rounded-xl bg-slate-800/80 border border-slate-700/60 text-left flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center text-xl shrink-0">
              🎓
            </div>
            <div>
              <div className="text-xs font-bold text-white">Google Career Certificates</div>
              <div className="text-[10px] text-slate-400">100% online · Learn at your own pace</div>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <button
              onClick={() => {
                alert(`[AdMob Test Click] Interstitial converted. Unit: ${testUnitId}`);
                handleClose();
              }}
              className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-md flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
            >
              <span>Explore Certification</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            {canClose && (
              <button
                onClick={handleClose}
                className="w-full py-2.5 rounded-xl text-slate-400 hover:text-white text-xs font-bold"
              >
                Continue Learning in AEROVANT
              </button>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-2 bg-slate-950 border-t border-slate-800/80 text-[10px] text-slate-500 flex items-center justify-between">
          <span>Test Ad ID: ca-app-pub...1033173712</span>
          <span>Google AdMob Test</span>
        </div>
      </div>
    </div>
  );
};
