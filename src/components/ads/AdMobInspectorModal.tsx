import React from 'react';
import { X, Play, ShieldCheck, Activity, Copy, Check, Eye } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdMobInspectorModal: React.FC = () => {
  const {
    showAdInspector,
    setShowAdInspector,
    triggerAppOpenAd,
    triggerInterstitialAd,
    triggerRewardedAd,
    adMetrics,
    user,
  } = useApp();

  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  if (!showAdInspector) return null;

  const testUnits = [
    { format: 'App Open Ad', id: 'ca-app-pub-3940256099942544/3419835461', type: 'app-open', icon: '📱' },
    { format: 'Interstitial Ad', id: 'ca-app-pub-3940256099942544/1033173712', type: 'interstitial', icon: '⚡' },
    { format: 'Rewarded Video', id: 'ca-app-pub-3940256099942544/5224354917', type: 'rewarded', icon: '🎁' },
    { format: 'Banner (320x50)', id: 'ca-app-pub-3940256099942544/6300978111', type: 'banner', icon: '🏷️' },
    { format: 'Native Advanced', id: 'ca-app-pub-3940256099942544/2247696110', type: 'native', icon: '📰' },
  ];

  const handleCopy = (id: string) => {
    navigator.clipboard?.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fade-in select-none">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl relative text-white flex flex-col max-h-[90vh]">
        {/* Top Header */}
        <div className="px-5 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-400 text-amber-950 flex items-center justify-center font-black text-sm">
              Ad
            </div>
            <div>
              <h3 className="text-sm font-black font-display text-white">
                Google AdMob Test Suite & Inspector
              </h3>
              <p className="text-[10px] text-slate-400">All Ad Formats · Real-Time Testing</p>
            </div>
          </div>
          <button
            onClick={() => setShowAdInspector(false)}
            className="p-1 rounded-full text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* Status Banner */}
          <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <div>
                <div className="text-xs font-bold text-white">Google AdMob Test SDK</div>
                <div className="text-[10px] text-emerald-400">Status: Active & Verified</div>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                100% Fill Rate
              </span>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
              <div className="text-[10px] text-slate-400">Ad Impressions</div>
              <div className="text-base font-black text-sky-400 mt-0.5">{adMetrics.impressions}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
              <div className="text-[10px] text-slate-400">Rewards Claimed</div>
              <div className="text-base font-black text-emerald-400 mt-0.5">{adMetrics.rewardsClaimed}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
              <div className="text-[10px] text-slate-400">Ad Status</div>
              <div className={`text-[11px] font-bold mt-1 ${user.isPremium ? 'text-amber-400' : 'text-sky-300'}`}>
                {user.isPremium ? 'Premium (No Ads)' : 'Free (Ads ON)'}
              </div>
            </div>
          </div>

          {/* Test Action Buttons */}
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Test Triggers (Instant Preview)
            </span>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <button
                onClick={() => {
                  setShowAdInspector(false);
                  triggerAppOpenAd();
                }}
                className="p-3 rounded-xl bg-sky-600/20 hover:bg-sky-600/30 border border-sky-500/30 text-sky-300 text-xs font-bold flex items-center justify-between"
              >
                <span>📱 Test App Open</span>
                <Play className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  setShowAdInspector(false);
                  triggerInterstitialAd();
                }}
                className="p-3 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-300 text-xs font-bold flex items-center justify-between"
              >
                <span>⚡ Test Interstitial</span>
                <Play className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  setShowAdInspector(false);
                  triggerRewardedAd('heart', 1, '1 Free Heart ❤️');
                }}
                className="p-3 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/30 text-rose-300 text-xs font-bold flex items-center justify-between"
              >
                <span>❤️ Reward: +1 Heart</span>
                <Play className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  setShowAdInspector(false);
                  triggerRewardedAd('gems', 30, '30 Bonus Gems 💎');
                }}
                className="p-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center justify-between"
              >
                <span>💎 Reward: +30 Gems</span>
                <Play className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Official Test Unit IDs Table */}
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Official AdMob Test Ad Units
            </span>
            <div className="mt-2 space-y-2">
              {testUnits.map((u) => (
                <div
                  key={u.format}
                  className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-between text-xs"
                >
                  <div className="min-w-0 pr-2">
                    <div className="font-bold flex items-center gap-1.5 text-white">
                      <span>{u.icon}</span>
                      <span>{u.format}</span>
                    </div>
                    <div className="font-mono text-[10px] text-slate-400 truncate mt-0.5">
                      {u.id}
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopy(u.id)}
                    className="p-1.5 rounded-lg bg-slate-700/60 hover:bg-slate-700 text-slate-300 hover:text-white shrink-0"
                    title="Copy Unit ID"
                  >
                    {copiedId === u.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <span className="text-[10px] text-slate-500">Google AdMob SDK v23.0+ Compliant</span>
          <button
            onClick={() => setShowAdInspector(false)}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
