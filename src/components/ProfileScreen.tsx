import React, { useState } from 'react';
import {
  Trophy,
  Flame,
  Gem,
  Heart,
  Award,
  Calendar,
  Clock,
  Sparkles,
  ChevronLeft,
  Settings,
  Share2,
  CheckCircle2,
  Lock,
  Star,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ProfileScreen: React.FC = () => {
  const {
    navigateTo,
    user,
    selectedLanguage,
    allAchievements,
    unlockAchievement,
    achievementsHistory,
  } = useApp();
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const filteredAchievements = allAchievements.filter((a) => {
    if (filterCategory === 'all') return true;
    return a.category === filterCategory;
  });

  const unlockedCount = allAchievements.filter((a) => user.badges.includes(a.id)).length;

  const formatDate = (isoString?: string) => {
    if (!isoString) return 'Unlocked';
    try {
      const d = new Date(isoString);
      return `Unlocked ${d.toLocaleDateString([], { month: 'short', day: 'numeric' })}`;
    } catch {
      return 'Unlocked';
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white max-w-lg mx-auto p-4 select-none pb-20">
      <div>
        {/* Top Header */}
        <div className="flex items-center justify-between pt-1 pb-4">
          <button
            onClick={() => navigateTo('home')}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h2 className="text-lg font-bold font-display">Your Progress</h2>
          <button
            onClick={() => navigateTo('settings')}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>

        {/* User Card */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs text-center mb-5">
          <div className="w-20 h-20 rounded-full bg-sky-100 dark:bg-sky-950/60 border-4 border-sky-400 flex items-center justify-center text-4xl mx-auto mb-3 shadow-md">
            {user.avatar}
          </div>
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">
            {user.name}
          </h3>
          <p className="text-xs text-slate-400">{user.email}</p>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold mt-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Learning {selectedLanguage.name} ({user.level})</span>
          </div>

          {/* 3 Core Stats Row */}
          <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1 text-amber-500 font-extrabold text-lg tabular-nums">
                <Flame className="w-4 h-4 fill-amber-500" />
                <span>{user.streak}</span>
              </div>
              <span className="text-[11px] text-slate-400 font-semibold">Day Streak</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1 text-sky-500 font-extrabold text-lg tabular-nums">
                <Trophy className="w-4 h-4 fill-sky-500" />
                <span>{user.xp}</span>
              </div>
              <span className="text-[11px] text-slate-400 font-semibold">Total XP</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1 text-purple-500 font-extrabold text-lg tabular-nums">
                <Gem className="w-4 h-4 fill-purple-500" />
                <span>{user.gems}</span>
              </div>
              <span className="text-[11px] text-slate-400 font-semibold">Gems</span>
            </div>
          </div>
        </div>

        {/* Daily Goal Card */}
        <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs mb-5">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">🎯</span>
              <span className="font-extrabold text-sm font-display text-slate-900 dark:text-white">
                Daily Goal
              </span>
            </div>
            <span className="text-xs font-bold text-sky-600 dark:text-sky-400">
              {user.dailyLessonsCompleted} / {user.dailyGoalTarget} Lessons
            </span>
          </div>

          <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
            <div
              className="bg-amber-400 h-full rounded-full transition-all duration-300"
              style={{
                width: `${Math.min(100, (user.dailyLessonsCompleted / user.dailyGoalTarget) * 100)}%`,
              }}
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Complete {Math.max(0, user.dailyGoalTarget - user.dailyLessonsCompleted)} more lessons to hit your daily goal!
          </p>
        </div>

        {/* Badges & Achievements Showcase Header */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-2 px-1">
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">
                Trophy Showcase
              </span>
            </div>
            <span className="text-xs font-black text-amber-500">
              {unlockedCount} / {allAchievements.length} Unlocked
            </span>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
            {[
              { id: 'all', label: 'All Badges' },
              { id: 'learning', label: 'Learning' },
              { id: 'games', label: 'Games & Academies' },
              { id: 'ai', label: 'AI Tutor' },
              { id: 'streak', label: 'Streaks' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilterCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all ${
                  filterCategory === cat.id
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Achievements Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          {filteredAchievements.map((item) => {
            const isUnlocked = user.badges.includes(item.id);
            const unlockedDate = achievementsHistory[item.id];

            return (
              <div
                key={item.id}
                onClick={() => {
                  if (!isUnlocked) {
                    unlockAchievement(item.id);
                  }
                }}
                className={`p-3.5 rounded-2xl border flex flex-col justify-between transition-all cursor-pointer ${
                  isUnlocked
                    ? 'bg-white dark:bg-slate-900 border-amber-300/80 dark:border-amber-500/40 shadow-xs hover:border-amber-400'
                    : 'bg-slate-100/60 dark:bg-slate-900/40 border-dashed border-slate-300 dark:border-slate-800 hover:border-sky-400 hover:bg-white dark:hover:bg-slate-900'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-1 mb-2">
                    <div className="text-3xl drop-shadow-sm">{item.icon}</div>
                    {isUnlocked ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Done</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400 bg-slate-200/60 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                        <Lock className="w-3 h-3" />
                        <span>Tap to Unlock</span>
                      </span>
                    )}
                  </div>

                  <h4 className="font-extrabold text-xs text-slate-900 dark:text-white leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-1 line-clamp-2 leading-snug">
                    {item.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[10px]">
                  {isUnlocked ? (
                    <span className="text-slate-400 font-medium">
                      {formatDate(unlockedDate)}
                    </span>
                  ) : (
                    <div className="flex items-center gap-1.5 text-amber-500 font-bold">
                      <Star className="w-3 h-3 fill-amber-500" />
                      <span>+{item.xpReward} XP</span>
                    </div>
                  )}

                  <span className="text-sky-500 font-bold tabular-nums">
                    +{item.gemsReward} 💎
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-6 pb-2">
        <button
          onClick={() => navigateTo('home')}
          className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-800 dark:hover:bg-slate-700 font-bold text-sm shadow-md"
        >
          Back to Learning
        </button>
      </div>
    </div>
  );
};
