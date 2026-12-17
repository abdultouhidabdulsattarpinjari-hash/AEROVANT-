import React, { useState } from 'react';
import { Info, Sparkles, ExternalLink, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface AdMobBannerProps {
  format?: 'banner_320x50' | 'medium_rectangle_300x250';
  className?: string;
}

export const AdMobBanner: React.FC<AdMobBannerProps> = ({
  format = 'banner_320x50',
  className = '',
}) => {
  const { user, setShowAdInspector } = useApp();
  const [isDismissed, setIsDismissed] = useState(false);

  // If user has unlocked premium, no ads are displayed!
  if (user.isPremium || isDismissed) {
    return null;
  }

  const testUnitId = 'ca-app-pub-3940256099942544/6300978111';

  if (format === 'medium_rectangle_300x250') {
    return (
      <div className={`w-full max-w-[320px] mx-auto my-3 overflow-hidden rounded-2xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm select-none ${className}`}>
        {/* Top Ad Label */}
        <div className="flex items-center justify-between px-3 py-1 bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[10px] text-slate-500">
          <div className="flex items-center gap-1.5 font-semibold">
            <span className="px-1.5 py-0.2 rounded bg-amber-200 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 font-bold text-[9px]">
              Ad · Test Ad
            </span>
            <span>Google AdMob 300x250</span>
          </div>
          <button
            onClick={() => setShowAdInspector(true)}
            className="flex items-center gap-0.5 text-sky-600 hover:underline"
            title="AdMob Inspector"
          >
            <Info className="w-3 h-3" />
            <span>AdChoices</span>
          </button>
        </div>

        {/* Medium Ad Creative */}
        <div className="p-4 bg-gradient-to-br from-indigo-900 via-slate-900 to-sky-950 text-white relative">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-sky-500 flex items-center justify-center font-bold text-lg shadow-md">
                ⚡
              </div>
              <div>
                <h4 className="font-extrabold text-xs">Google Cloud for Developers</h4>
                <p className="text-[10px] text-sky-200">Build intelligent AI mobile apps</p>
              </div>
            </div>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-400/30">
              Sponsored
            </span>
          </div>

          <p className="text-xs text-slate-200 mt-3 leading-relaxed">
            Deploy Gemini 2.5 and multi-modal models with low latency and global scale.
          </p>

          <div className="mt-3 flex items-center justify-between pt-2 border-t border-white/10">
            <span className="text-[10px] text-slate-300 font-mono">Unit: {testUnitId.slice(0, 20)}...</span>
            <button
              onClick={() => setShowAdInspector(true)}
              className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-bold text-[11px] shadow-sm flex items-center gap-1 cursor-pointer"
            >
              <span>Explore</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Standard 320x50 Banner
  return (
    <div className={`w-full max-w-sm mx-auto my-2 rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden select-none ${className}`}>
      {/* Test Ad Bar */}
      <div className="flex items-center justify-between px-2.5 py-0.5 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-800 text-[9px] text-slate-500">
        <div className="flex items-center gap-1">
          <span className="px-1 rounded bg-amber-200 dark:bg-amber-950 text-amber-900 dark:text-amber-200 font-bold">
            Ad · Test
          </span>
          <span className="text-slate-400">AdMob Banner</span>
        </div>
        <button
          onClick={() => setShowAdInspector(true)}
          className="flex items-center gap-0.5 text-slate-400 hover:text-sky-500"
          title="AdMob Test Info"
        >
          <Info className="w-2.5 h-2.5" />
          <span>Info</span>
        </button>
      </div>

      {/* 50px Height Banner Content */}
      <div className="px-3 py-2 flex items-center justify-between gap-2 bg-gradient-to-r from-sky-50 dark:from-slate-900 via-white dark:via-slate-850 to-sky-50 dark:to-slate-900">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white text-sm shrink-0 shadow-xs font-bold">
            🎯
          </div>
          <div className="min-w-0">
            <h5 className="font-bold text-[11px] text-slate-900 dark:text-white truncate">
              Google Play Pass: 1,000+ Games & Apps
            </h5>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
              Ad-free games with no in-app purchases.
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowAdInspector(true)}
          className="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-[10px] shrink-0 cursor-pointer shadow-xs whitespace-nowrap"
        >
          Install
        </button>
      </div>
    </div>
  );
};
