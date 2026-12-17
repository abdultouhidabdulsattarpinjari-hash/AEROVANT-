import React, { useState } from 'react';
import {
  Flame,
  Gem,
  Heart,
  Home,
  Trophy,
  ShoppingBag,
  User,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  Compass,
  Bot,
  Brain,
  Music,
  GraduationCap,
  Sparkles,
  Settings,
  Shield,
  Layers,
  ChevronRight,
  X,
  Plus,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScreenType } from '../types';

export const TopBar: React.FC = () => {
  const {
    user,
    isDarkMode,
    toggleDarkMode,
    toggleSound,
    navigateTo,
    currentScreen,
    sourceLanguage,
    selectedLanguage,
    setShowLanguagePairModal,
  } = useApp();
  const [showHeartsModal, setShowHeartsModal] = useState(false);

  // Don't show top bar on raw onboarding or splash
  if (currentScreen === 'splash' || currentScreen === 'welcome' || currentScreen === 'auth' || currentScreen === 'onboarding') {
    return null;
  }

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          {/* Brand Wordmark & Mascot Mark */}
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2 group text-left cursor-pointer transition-transform active:scale-95"
            aria-label="AEROVANT Home"
          >
            <div className="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center text-white font-black text-sm shadow-sm group-hover:bg-sky-600 transition-colors">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-slate-900 dark:text-white text-base tracking-tight leading-none font-display">
                AEROVANT
              </span>
              <span className="text-[10px] text-sky-600 dark:text-sky-400 font-semibold tracking-wider uppercase leading-tight">
                Learn • Play • Grow
              </span>
            </div>
          </button>

          {/* Quick Language Pair Pill */}
          <button
            onClick={() => setShowLanguagePairModal(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:border-sky-400 transition-all cursor-pointer"
            title="Change or Swap Language Pair"
          >
            <span>{sourceLanguage.flag}</span>
            <span className="text-[10px] text-slate-400">➔</span>
            <span>{selectedLanguage.flag}</span>
            <span className="hidden md:inline font-semibold">{selectedLanguage.name}</span>
          </button>

          {/* Gamification Stats: Streak, Gems, Hearts */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Streak */}
            <button
              onClick={() => navigateTo('profile')}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-amber-700 dark:text-amber-300 text-xs font-bold transition-all hover:bg-amber-100 dark:hover:bg-amber-900/50"
              title="Daily Streak"
            >
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500 animate-pulse" />
              <span className="tabular-nums">{user.streak}</span>
            </button>

            {/* Gems */}
            <button
              onClick={() => navigateTo('shop')}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/60 text-sky-700 dark:text-sky-300 text-xs font-bold transition-all hover:bg-sky-100 dark:hover:bg-sky-900/50"
              title="Gems Balance"
            >
              <Gem className="w-4 h-4 text-sky-500 fill-sky-500" />
              <span className="tabular-nums">{user.gems}</span>
            </button>

            {/* Hearts */}
            <button
              onClick={() => setShowHeartsModal(true)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300 text-xs font-bold transition-all hover:bg-rose-100 dark:hover:bg-rose-900/50"
              title="Lives / Hearts"
            >
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
              <span className="tabular-nums">
                {user.unlimitedHearts || user.isPremium ? '∞' : user.hearts}
              </span>
            </button>

            {/* Utilities: Sound & Theme */}
            <button
              onClick={toggleSound}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Sound"
              title="Toggle Sound"
            >
              {user.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-rose-500" />}
            </button>

            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Dark Mode"
              title="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Hearts Recharge Modal */}
      {showHeartsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-sm w-full border border-slate-200 dark:border-slate-800 text-center shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-950/60 flex items-center justify-center mx-auto mb-4 text-rose-500">
              <Heart className="w-8 h-8 fill-rose-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 font-display">
              {user.unlimitedHearts || user.isPremium ? 'Unlimited Hearts Active!' : `${user.hearts} Hearts Left`}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
              {user.unlimitedHearts || user.isPremium
                ? 'Your AEROVANT Premium subscription grants you unlimited hearts! Keep learning without limits.'
                : 'Hearts protect your lesson progress. They recharge over time or you can unlock Unlimited Hearts in the shop.'}
            </p>

            <div className="space-y-2">
              <button
                onClick={() => {
                  setShowHeartsModal(false);
                  navigateTo('shop');
                }}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 text-white font-bold text-sm shadow-md hover:brightness-105 active:scale-95 transition-all"
              >
                Get Unlimited Hearts (₹49)
              </button>
              <button
                onClick={() => setShowHeartsModal(false)}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-medium text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const BottomNav: React.FC = () => {
  const { currentScreen, navigateTo, user, setShowAdInspector, setShowLanguagePairModal } = useApp();
  const [showMenuDrawer, setShowMenuDrawer] = useState(false);

  // Hidden on splash/welcome/lesson screens
  if (
    currentScreen === 'splash' ||
    currentScreen === 'welcome' ||
    currentScreen === 'auth' ||
    currentScreen === 'onboarding' ||
    currentScreen === 'lesson' ||
    currentScreen === 'speaking'
  ) {
    return null;
  }

  const navItems: Array<{ screen: ScreenType; label: string; icon: React.ReactNode }> = [
    { screen: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
    { screen: 'leaderboard', label: 'Ranks', icon: <Trophy className="w-5 h-5" /> },
    { screen: 'shop', label: 'Shop', icon: <ShoppingBag className="w-5 h-5" /> },
    { screen: 'profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
  ];

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 safe-bottom">
        <div className="max-w-md mx-auto grid grid-cols-5 items-center h-16 px-2">
          {navItems.map((item) => {
            const isActive = currentScreen === item.screen;
            return (
              <button
                key={item.screen}
                onClick={() => navigateTo(item.screen)}
                className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-transform active:scale-90 ${
                  isActive
                    ? 'text-sky-500 dark:text-sky-400 font-bold'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className={`p-1 rounded-xl transition-colors ${isActive ? 'bg-sky-50 dark:bg-sky-950/60' : ''}`}>
                  {item.icon}
                </div>
                <span className="text-[11px] font-medium tracking-tight mt-0.5">{item.label}</span>
              </button>
            );
          })}

          {/* Quick Academy Launcher Drawer */}
          <button
            onClick={() => setShowMenuDrawer(true)}
            className="flex flex-col items-center justify-center h-full min-h-[44px] text-slate-500 dark:text-slate-400 hover:text-sky-500 transition-transform active:scale-90"
          >
            <div className="p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-sky-600 dark:text-sky-400">
              <Layers className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-medium tracking-tight mt-0.5">More</span>
          </button>
        </div>
      </nav>

      {/* Slide-up Drawer for Academies and Settings */}
      {showMenuDrawer && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-t-3xl border-t border-slate-200 dark:border-slate-800 p-6 max-w-lg mx-auto w-full max-h-[85vh] overflow-y-auto">
            {/* Grab handle */}
            <div className="w-10 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mb-4" />

            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                AEROVANT Academies & Tools
              </h3>
              <button
                onClick={() => setShowMenuDrawer(false)}
                className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                onClick={() => {
                  setShowMenuDrawer(false);
                  navigateTo('chess');
                }}
                className="flex items-center gap-3 p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-left transition-transform hover:scale-[1.02]"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center text-xl font-bold">
                  ♟️
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-sm">Chess Academy</div>
                  <div className="text-xs text-slate-500">Puzzles & Play</div>
                </div>
              </button>

              <button
                onClick={() => {
                  setShowMenuDrawer(false);
                  navigateTo('math');
                }}
                className="flex items-center gap-3 p-3 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-left transition-transform hover:scale-[1.02]"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center text-xl font-bold">
                  🧮
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-sm">Math Academy</div>
                  <div className="text-xs text-slate-500">Fast Drills</div>
                </div>
              </button>

              <button
                onClick={() => {
                  setShowMenuDrawer(false);
                  navigateTo('music');
                }}
                className="flex items-center gap-3 p-3 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-left transition-transform hover:scale-[1.02]"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-500 text-white flex items-center justify-center text-xl font-bold">
                  🎹
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-sm">Music Academy</div>
                  <div className="text-xs text-slate-500">Interactive Piano</div>
                </div>
              </button>

              <button
                onClick={() => {
                  setShowMenuDrawer(false);
                  navigateTo('ai-tutor');
                }}
                className="flex items-center gap-3 p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-left transition-transform hover:scale-[1.02]"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center text-xl font-bold">
                  🤖
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-sm">AI Tutor</div>
                  <div className="text-xs text-slate-500">Gemini Voice & Chat</div>
                </div>
              </button>
            </div>

            {/* Quick Links List */}
            <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4">
              <button
                onClick={() => {
                  setShowMenuDrawer(false);
                  navigateTo('course-catalog');
                }}
                className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Compass className="w-5 h-5 text-sky-500" />
                  <span>40+ Languages Explorer</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                onClick={() => {
                  setShowMenuDrawer(false);
                  navigateTo('focus-mode');
                }}
                className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Brain className="w-5 h-5 text-purple-500" />
                  <span>Focus Mode Study Timer</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                onClick={() => {
                  setShowMenuDrawer(false);
                  navigateTo('settings');
                }}
                className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Settings className="w-5 h-5 text-slate-500" />
                  <span>App Settings & Audio</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                onClick={() => {
                  setShowMenuDrawer(false);
                  setShowLanguagePairModal(true);
                }}
                className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">🌐</span>
                  <span>Change Language Pair (Hindi, English, etc.)</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                onClick={() => {
                  setShowMenuDrawer(false);
                  setShowAdInspector(true);
                }}
                className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">📢</span>
                  <span>Google AdMob Test Suite & All Ads</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                onClick={() => {
                  setShowMenuDrawer(false);
                  navigateTo('admin');
                }}
                className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-rose-500" />
                  <span>Admin Panel & Payment Approvals</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
