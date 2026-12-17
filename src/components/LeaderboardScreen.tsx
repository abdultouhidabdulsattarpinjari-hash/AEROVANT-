import React, { useState } from 'react';
import {
  Trophy,
  Medal,
  Users,
  Globe,
  Share2,
  Sparkles,
  ChevronLeft,
  Check,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LeaderboardUser } from '../types';

export const LeaderboardScreen: React.FC = () => {
  const { navigateTo, user } = useApp();
  const [tab, setTab] = useState<'friends' | 'global'>('global');
  const [copiedInvite, setCopiedInvite] = useState(false);

  const globalUsers: LeaderboardUser[] = [
    { id: 'u1', name: 'Emma Vance', avatar: '👩‍🎨', xp: 2450, rank: 1 },
    { id: 'u2', name: 'Noah Chen', avatar: '👨‍🚀', xp: 2320, rank: 2 },
    { id: 'user_current', name: `${user.name} (You)`, avatar: user.avatar, xp: user.xp, rank: 3, isCurrentUser: true },
    { id: 'u3', name: 'Sophia Miller', avatar: '👩‍🔬', xp: 1980, rank: 4 },
    { id: 'u4', name: 'James Wilson', avatar: '👨‍🎓', xp: 1760, rank: 5 },
    { id: 'u5', name: 'Liam Patel', avatar: '🧑‍💻', xp: 1610, rank: 6 },
    { id: 'u6', name: 'Olivia Rossi', avatar: '👩‍🏫', xp: 1490, rank: 7 },
  ].sort((a, b) => b.xp - a.xp).map((u, i) => ({ ...u, rank: i + 1 }));

  const friendUsers: LeaderboardUser[] = [
    { id: 'u1', name: 'Emma Vance', avatar: '👩‍🎨', xp: 2450, rank: 1 },
    { id: 'user_current', name: `${user.name} (You)`, avatar: user.avatar, xp: user.xp, rank: 2, isCurrentUser: true },
    { id: 'u4', name: 'James Wilson', avatar: '👨‍🎓', xp: 1760, rank: 3 },
  ].sort((a, b) => b.xp - a.xp).map((u, i) => ({ ...u, rank: i + 1 }));

  const currentList = tab === 'global' ? globalUsers : friendUsers;

  const handleInviteFriends = () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator.share({
        title: 'Join me on AEROVANT!',
        text: `I have a ${user.streak}-day streak on AEROVANT! Can you beat my ${user.xp} XP?`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedInvite(true);
      setTimeout(() => setCopiedInvite(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white max-w-lg mx-auto p-4 select-none">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pt-1 pb-3">
          <button
            onClick={() => navigateTo('home')}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500 fill-amber-500" />
            <h2 className="text-lg font-bold font-display">Leaderboards</h2>
          </div>
          <div className="w-8" />
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-200/80 dark:bg-slate-900 rounded-2xl mb-4 text-xs font-bold">
          <button
            onClick={() => setTab('friends')}
            className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
              tab === 'friends'
                ? 'bg-sky-500 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Friends</span>
          </button>
          <button
            onClick={() => setTab('global')}
            className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
              tab === 'global'
                ? 'bg-sky-500 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Global League</span>
          </button>
        </div>

        {/* League Tier Badge */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-sky-500/10 to-purple-500/10 border border-amber-200 dark:border-amber-900/50 flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">🏆</span>
            <div>
              <div className="text-xs font-extrabold text-amber-700 dark:text-amber-400 uppercase tracking-wide">
                Diamond League
              </div>
              <div className="text-[11px] text-slate-500">Top 3 advance to Master Division</div>
            </div>
          </div>
          <span className="text-xs font-bold text-slate-500 tabular-nums">4d left</span>
        </div>

        {/* Rankings List */}
        <div className="space-y-2">
          {currentList.map((item) => {
            const isTop3 = item.rank <= 3;
            return (
              <div
                key={item.id}
                className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                  item.isCurrentUser
                    ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-400 dark:border-sky-700 ring-2 ring-sky-400/30 shadow-xs'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Rank Badge */}
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-black text-xs ${
                      item.rank === 1
                        ? 'bg-amber-400 text-amber-950 shadow-xs'
                        : item.rank === 2
                        ? 'bg-slate-300 text-slate-900'
                        : item.rank === 3
                        ? 'bg-amber-700 text-white'
                        : 'text-slate-400'
                    }`}
                  >
                    {item.rank}
                  </div>

                  {/* Avatar */}
                  <div className="text-2xl">{item.avatar}</div>

                  {/* Name */}
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    {item.name}
                  </div>
                </div>

                {/* Score */}
                <div className="flex items-center gap-1 font-black text-sm text-slate-700 dark:text-slate-300 tabular-nums">
                  <span>{item.xp.toLocaleString()}</span>
                  <span className="text-[10px] font-bold text-slate-400">XP</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Invite Friends Button */}
      <div className="pt-4 pb-4">
        <button
          onClick={handleInviteFriends}
          className="w-full py-4 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-sm shadow-md flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer font-display"
        >
          {copiedInvite ? (
            <>
              <Check className="w-4 h-4 text-white" />
              <span>Invite Link Copied!</span>
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4" />
              <span>Invite Friends to AEROVANT</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
