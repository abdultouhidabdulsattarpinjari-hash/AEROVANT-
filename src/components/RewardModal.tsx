import React, { useEffect } from 'react';
import { Sparkles, Trophy, Gem, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Mascot } from './Mascot';
import { soundFx } from '../services/sound';

export const RewardModal: React.FC = () => {
  const { showRewardModal, rewardDetails, closeRewardModal, user } = useApp();

  useEffect(() => {
    if (showRewardModal && user.soundEnabled) {
      soundFx.rewardChime();
    }
  }, [showRewardModal, user.soundEnabled]);

  if (!showRewardModal || !rewardDetails) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-fade-in select-none">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-sm w-full border border-slate-200 dark:border-slate-800 text-center shadow-2xl relative overflow-hidden animate-spring-bounce">
        {/* Glow behind star */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-40 h-40 bg-amber-400/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10">
          <Mascot mood="celebrating" size="md" />

          <div className="my-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-black text-xs uppercase tracking-wider mb-2">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              Lesson Complete!
            </span>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white font-display">
              You Earned {rewardDetails.xp} XP!
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Your dedication is paying off. Keep your streak alive!
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 my-4">
            <div className="px-4 py-2 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-center gap-2">
              <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
              <span className="font-extrabold text-sm text-amber-700 dark:text-amber-300">
                +{rewardDetails.xp} XP
              </span>
            </div>

            <div className="px-4 py-2 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 flex items-center gap-2">
              <Gem className="w-5 h-5 fill-sky-500 text-sky-500" />
              <span className="font-extrabold text-sm text-sky-700 dark:text-sky-300">
                +{rewardDetails.gems} Gems
              </span>
            </div>
          </div>

          <button
            onClick={closeRewardModal}
            className="w-full py-4 rounded-2xl bg-[#24C76A] hover:bg-[#1eb35e] text-white font-black text-base shadow-lg shadow-emerald-900/20 active:scale-95 transition-all cursor-pointer font-display"
          >
            Awesome!
          </button>
        </div>
      </div>
    </div>
  );
};
