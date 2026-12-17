import React, { useState } from 'react';
import {
  User,
  Bell,
  Globe,
  Volume2,
  Lock,
  Info,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Shield,
  Trash2,
  Check,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SettingsScreen: React.FC = () => {
  const {
    navigateTo,
    user,
    logoutUser,
    toggleSound,
    isDarkMode,
    toggleDarkMode,
    selectedLanguage,
    sourceLanguage,
    setShowAdInspector,
    setShowLanguagePairModal,
  } = useApp();
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [dailyRemindersOn, setDailyRemindersOn] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDeleteAccount = () => {
    localStorage.clear();
    logoutUser();
    alert('Your account and stored progress data have been securely deleted.');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white max-w-lg mx-auto p-4 select-none pb-20">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pt-1 pb-4">
          <button
            onClick={() => navigateTo('home')}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h2 className="text-lg font-bold font-display">Settings</h2>
          <div className="w-8" />
        </div>

        {/* Profile Snapshot */}
        <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between mb-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-sky-100 dark:bg-sky-950/60 flex items-center justify-center text-2xl">
              {user.avatar}
            </div>
            <div>
              <div className="font-extrabold text-sm text-slate-900 dark:text-white">
                {user.name}
              </div>
              <div className="text-xs text-slate-400">{user.email}</div>
            </div>
          </div>
          <button
            onClick={() => navigateTo('profile')}
            className="text-xs font-bold text-sky-500 hover:underline"
          >
            View Stats
          </button>
        </div>

        {/* Settings Groups */}
        <div className="space-y-4">
          {/* Preferences */}
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-1">
              Preferences
            </span>
            <div className="mt-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 shadow-xs overflow-hidden">
              {/* Sound & Music */}
              <div className="p-3.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Volume2 className="w-5 h-5 text-sky-500" />
                  <span className="text-sm font-semibold">Sound Effects & Speech</span>
                </div>
                <button
                  onClick={toggleSound}
                  className={`w-11 h-6 rounded-full transition-colors relative ${
                    user.soundEnabled ? 'bg-sky-500' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
                      user.soundEnabled ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>

              {/* Dark Mode */}
              <div className="p-3.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-lg">🌙</span>
                  <span className="text-sm font-semibold">Dark Theme</span>
                </div>
                <button
                  onClick={toggleDarkMode}
                  className={`w-11 h-6 rounded-full transition-colors relative ${
                    isDarkMode ? 'bg-sky-500' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
                      isDarkMode ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>

              {/* Notifications */}
              <div className="p-3.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-amber-500" />
                  <span className="text-sm font-semibold">Push Notifications</span>
                </div>
                <button
                  onClick={() => setNotificationsOn(!notificationsOn)}
                  className={`w-11 h-6 rounded-full transition-colors relative ${
                    notificationsOn ? 'bg-sky-500' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
                      notificationsOn ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>

              {/* Learning Language Pair */}
              <button
                onClick={() => setShowLanguagePairModal(true)}
                className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-emerald-500" />
                  <div>
                    <span className="text-sm font-semibold block">Language Pair</span>
                    <span className="text-[10px] text-slate-400">Bidirectional Native Learning</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-sky-600 dark:text-sky-400 font-bold">
                  <span>{sourceLanguage.flag} ➔ {selectedLanguage.flag}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </button>
            </div>
          </div>

          {/* Monetization & Advertising */}
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-1">
              Monetization & Ads
            </span>
            <div className="mt-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 shadow-xs overflow-hidden">
              <button
                onClick={() => navigateTo('shop')}
                className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">👑</span>
                  <div>
                    <span className="text-sm font-semibold block">AEROVANT Max Membership</span>
                    <span className="text-[10px] text-slate-400">{user.isPremium ? 'Active (Admin Approved)' : 'Free Tier (Ads Active)'}</span>
                  </div>
                </div>
                <span className={`text-xs font-bold ${user.isPremium ? 'text-amber-500' : 'text-sky-500'}`}>
                  {user.isPremium ? 'Active' : 'Upgrade'}
                </span>
              </button>

              <button
                onClick={() => setShowAdInspector(true)}
                className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">📢</span>
                  <div>
                    <span className="text-sm font-semibold block">Google AdMob Test Suite</span>
                    <span className="text-[10px] text-slate-400">App Open, Interstitial, Rewarded & Banners</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>

          {/* System & Support */}
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-1">
              System & Help
            </span>
            <div className="mt-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 shadow-xs overflow-hidden">
              <button
                onClick={() => navigateTo('admin')}
                className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-rose-500" />
                  <div>
                    <span className="text-sm font-semibold block">Admin Panel & Approvals</span>
                    <span className="text-[10px] text-slate-400">Verify payments, live CMS & telemetry</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <div className="p-3.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Info className="w-5 h-5 text-slate-400" />
                  <div>
                    <span className="text-sm font-semibold block">About AEROVANT</span>
                    <span className="text-[10px] text-slate-400">v2.4.0 Production Build · Learn • Play • Grow</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Account Actions */}
          <div className="space-y-2 pt-2">
            <button
              onClick={logoutUser}
              className="w-full p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 font-bold text-sm flex items-center justify-center gap-2 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>

            {showDeleteConfirm ? (
              <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 text-center space-y-2">
                <p className="text-xs font-bold text-rose-800 dark:text-rose-200">
                  Permanently delete all learning progress and account data?
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={handleDeleteAccount}
                    className="flex-1 py-2 rounded-xl bg-rose-600 text-white font-bold text-xs"
                  >
                    Confirm Delete
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="flex-1 py-2 rounded-xl border border-slate-300 text-slate-600 dark:text-slate-300 font-bold text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full text-center text-xs text-slate-400 hover:text-rose-500 py-1"
              >
                Delete Account & Learning Data
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
