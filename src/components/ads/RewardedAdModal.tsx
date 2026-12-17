import React, { useState, useEffect } from 'react';
import { Play, CheckCircle2, AlertTriangle, Gift, Volume2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { soundFx } from '../../services/sound';

export const RewardedAdModal: React.FC = () => {
  const { rewardedAdState, closeRewardedAd, claimRewardedAd, setShowAdInspector } = useApp();
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showExitWarning, setShowExitWarning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const durationSeconds = 8;

  useEffect(() => {
    if (!rewardedAdState?.isOpen) {
      setProgress(0);
      setIsCompleted(false);
      setShowExitWarning(false);
      return;
    }

    setProgress(0);
    setIsCompleted(false);
    setShowExitWarning(false);
    setIsPlaying(true);

    const stepMs = 100;
    const totalSteps = (durationSeconds * 1000) / stepMs;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 100 / totalSteps;
        if (next >= 100) {
          clearInterval(timer);
          setIsCompleted(true);
          return 100;
        }
        return next;
      });
    }, stepMs);

    return () => clearInterval(timer);
  }, [rewardedAdState?.isOpen]);

  if (!rewardedAdState?.isOpen) return null;

  const testUnitId = 'ca-app-pub-3940256099942544/5224354917';
  const remainingSeconds = Math.max(0, Math.ceil(durationSeconds * (1 - progress / 100)));

  const handleAttemptClose = () => {
    if (isCompleted) {
      claimRewardedAd();
    } else {
      setShowExitWarning(true);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-fade-in select-none">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl relative text-white flex flex-col">
        {/* Top Header */}
        <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="px-1.5 py-0.5 rounded bg-emerald-400 text-emerald-950 font-black text-[9px] uppercase tracking-wider">
              Rewarded Ad · Test
            </span>
            <span className="text-[11px] font-semibold text-slate-300">Google AdMob</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAdInspector(true)}
              className="text-[10px] text-sky-400 hover:underline"
            >
              Info
            </button>
            <button
              onClick={handleAttemptClose}
              className="w-7 h-7 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Video Simulation Screen */}
        <div className="relative aspect-video bg-black flex flex-col items-center justify-center overflow-hidden border-b border-slate-800">
          {/* Animated Background simulation */}
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-950 via-slate-900 to-sky-950 flex items-center justify-center">
            <div className="w-32 h-32 rounded-full bg-sky-500/10 blur-xl animate-pulse" />
          </div>

          {/* Video Center Badge */}
          <div className="relative z-10 text-center px-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 to-amber-600 flex items-center justify-center text-3xl mx-auto mb-2 shadow-xl">
              {rewardedAdState.rewardType === 'heart' && '❤️'}
              {rewardedAdState.rewardType === 'gems' && '💎'}
              {rewardedAdState.rewardType === 'xp' && '⚡'}
              {rewardedAdState.rewardType === 'ai-session' && '🤖'}
            </div>
            <div className="text-xs font-black text-amber-300">
              Reward: {rewardedAdState.label}
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">
              {isCompleted ? 'Reward ready to claim!' : `Watch to end (${remainingSeconds}s remaining)`}
            </div>
          </div>

          {/* Bottom Video Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-slate-800">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-sky-400 transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/60 text-[10px] font-mono flex items-center gap-1 text-slate-300">
            <Volume2 className="w-3 h-3 text-emerald-400" />
            <span>Ad Audio ON</span>
          </div>
        </div>

        {/* Bottom Reward Action Content */}
        <div className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-sm font-bold text-white">AdMob Rewarded Test Ad</h4>
              <p className="text-[11px] text-slate-400">Unit ID: {testUnitId.slice(0, 24)}...</p>
            </div>
            <div className="text-right">
              <span className="text-xs font-extrabold text-emerald-400">
                +{rewardedAdState.amount} {rewardedAdState.rewardType.toUpperCase()}
              </span>
            </div>
          </div>

          {isCompleted ? (
            <button
              onClick={() => claimRewardedAd()}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-emerald-950 font-black text-sm shadow-xl flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Claim Your {rewardedAdState.label}!</span>
            </button>
          ) : (
            <div className="w-full py-3 rounded-xl bg-slate-800 text-slate-400 text-xs font-bold text-center">
              Reward unlocking in {remainingSeconds}s...
            </div>
          )}
        </div>

        {/* Exit Warning Dialog */}
        {showExitWarning && (
          <div className="absolute inset-0 bg-slate-950/95 flex flex-col items-center justify-center p-6 text-center z-20 animate-fade-in">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center text-2xl mx-auto mb-3">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h4 className="text-base font-extrabold text-white">Close without reward?</h4>
            <p className="text-xs text-slate-400 mt-1 mb-5">
              If you close this ad now, your {rewardedAdState.label} will NOT be credited.
            </p>
            <div className="space-y-2 w-full">
              <button
                onClick={() => setShowExitWarning(false)}
                className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs"
              >
                Keep Watching ({remainingSeconds}s left)
              </button>
              <button
                onClick={() => {
                  setShowExitWarning(false);
                  closeRewardedAd();
                }}
                className="w-full py-2.5 rounded-xl text-slate-400 hover:text-rose-400 text-xs font-semibold"
              >
                Discard Reward and Exit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
