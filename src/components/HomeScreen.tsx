import React from 'react';
import {
  Play,
  Flame,
  Gem,
  Heart,
  Sparkles,
  Bot,
  Brain,
  Music,
  Trophy,
  Compass,
  ArrowRight,
  Shield,
  Clock,
  Layers,
  ArrowLeftRight,
  Tv,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Mascot } from './Mascot';
import { FEATURED_LANGUAGE_PAIRS } from '../data/mockContent';
import { AdMobBanner } from './ads/AdMobBanner';
import { soundFx } from '../services/sound';

export const HomeScreen: React.FC = () => {
  const {
    navigateTo,
    user,
    selectedLanguage,
    sourceLanguage,
    setLanguagePair,
    setShowLanguagePairModal,
    triggerRewardedAd,
    setShowAdInspector,
  } = useApp();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white max-w-lg mx-auto p-4 select-none pb-24">
      {/* Top Greeting & Language Pair Button */}
      <div className="pt-2 mb-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-xl font-black font-display text-slate-900 dark:text-white leading-tight">
              Good Morning, {user.name.split(' ')[0]}!
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {sourceLanguage.name} ➔ {selectedLanguage.name} course
            </p>
          </div>

          {/* 1-Tap Language Pair Selector Button */}
          <button
            onClick={() => {
              soundFx.click();
              setShowLanguagePairModal(true);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-sky-300 dark:border-sky-800 text-xs font-bold shadow-xs hover:border-sky-500 transition-all cursor-pointer active:scale-95 shrink-0"
            title="Change or Swap Language Pair"
          >
            <span className="text-sm">{sourceLanguage.flag}</span>
            <span className="text-slate-400 text-[10px]">➔</span>
            <span className="text-sm">{selectedLanguage.flag}</span>
            <span className="text-slate-800 dark:text-slate-200">{selectedLanguage.name}</span>
            <ArrowLeftRight className="w-3.5 h-3.5 text-sky-500 ml-0.5" />
          </button>
        </div>
      </div>

      {/* Featured Language Pairs Quick Pills */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5 px-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          <span>Quick Language Pairs</span>
          <button
            onClick={() => setShowLanguagePairModal(true)}
            className="text-sky-500 hover:underline capitalize"
          >
            View All (40+)
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none">
          {FEATURED_LANGUAGE_PAIRS.map((pair) => {
            const isCurrent =
              sourceLanguage.id === pair.sourceId &&
              selectedLanguage.id === pair.targetId;

            return (
              <button
                key={pair.id}
                onClick={() => {
                  soundFx.click();
                  setLanguagePair(pair.sourceId, pair.targetId);
                }}
                className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold whitespace-nowrap flex items-center gap-1.5 transition-all cursor-pointer shrink-0 active:scale-95 ${
                  isCurrent
                    ? 'bg-sky-500 border-sky-500 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-300'
                }`}
              >
                <span>{pair.flagPair}</span>
                <span>{pair.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Hero "Start Lesson ▶" Banner featuring Aero Mascot */}
      <div className="p-5 rounded-3xl bg-gradient-to-r from-sky-500 via-sky-600 to-[#102B55] text-white shadow-lg mb-5 relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-sky-300/20 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between relative z-10">
          <div className="max-w-[60%]">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-black uppercase tracking-wider text-amber-300 mb-2">
              {sourceLanguage.flag} ➔ {selectedLanguage.flag} · Unit 1
            </span>
            <h2 className="text-xl md:text-2xl font-black font-display leading-tight">
              Start {selectedLanguage.name}
            </h2>
            <p className="text-xs text-sky-100 mt-1 line-clamp-2">
              Learn vocabulary, grammar, and native pronunciation spoken from {sourceLanguage.name}.
            </p>

            <button
              onClick={() => navigateTo('lesson')}
              className="mt-4 px-5 py-3 rounded-2xl bg-[#24C76A] hover:bg-[#1fb35e] text-white font-extrabold text-sm shadow-md flex items-center gap-2 active:scale-95 transition-all cursor-pointer font-display"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Continue Lesson</span>
            </button>
          </div>

          <div className="flex flex-col items-center">
            <Mascot mood="waving" size="lg" />
          </div>
        </div>
      </div>

      {/* Low Hearts AdMob Rewarded Ad Refill Option */}
      {user.hearts < 5 && !user.isPremium && (
        <div className="mb-4 p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 flex items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            <div>
              <div className="text-xs font-bold text-rose-900 dark:text-rose-200">
                Low on Hearts ({user.hearts}/5)
              </div>
              <div className="text-[10px] text-rose-600 dark:text-rose-400">
                Watch a short AdMob video ad to get +1 Free Heart!
              </div>
            </div>
          </div>

          <button
            onClick={() => triggerRewardedAd('heart', 1, '1 Free Heart ❤️')}
            className="px-3 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-black text-xs shadow-xs flex items-center gap-1 cursor-pointer active:scale-95 shrink-0"
          >
            <Tv className="w-3.5 h-3.5" />
            <span>Watch Ad</span>
          </button>
        </div>
      )}

      {/* 5 Core Academies & Tools Grid */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-3 px-1">
          <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">
            Choose Your Academy
          </span>
          <button
            onClick={() => navigateTo('course-catalog')}
            className="text-xs text-sky-500 font-bold hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>40+ Languages</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {/* Languages */}
          <button
            onClick={() => navigateTo('lesson')}
            className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center text-center transition-all hover:scale-[1.03] active:scale-95 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center text-2xl mb-2 shadow-xs">
              🌍
            </div>
            <span className="font-bold text-xs text-slate-900 dark:text-white">Languages</span>
            <span className="text-[10px] text-slate-400">Lessons & Quiz</span>
          </button>

          {/* Chess */}
          <button
            onClick={() => navigateTo('chess')}
            className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center text-center transition-all hover:scale-[1.03] active:scale-95 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center text-2xl mb-2 shadow-xs">
              ♟️
            </div>
            <span className="font-bold text-xs text-slate-900 dark:text-white">Chess</span>
            <span className="text-[10px] text-slate-400">Tactics & AI</span>
          </button>

          {/* Math */}
          <button
            onClick={() => navigateTo('math')}
            className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center text-center transition-all hover:scale-[1.03] active:scale-95 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-2xl mb-2 shadow-xs">
              🧮
            </div>
            <span className="font-bold text-xs text-slate-900 dark:text-white">Math</span>
            <span className="text-[10px] text-slate-400">Speed Drills</span>
          </button>

          {/* Music */}
          <button
            onClick={() => navigateTo('music')}
            className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center text-center transition-all hover:scale-[1.03] active:scale-95 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center text-2xl mb-2 shadow-xs">
              🎹
            </div>
            <span className="font-bold text-xs text-slate-900 dark:text-white">Music</span>
            <span className="text-[10px] text-slate-400">Piano Synthesizer</span>
          </button>

          {/* AI Tutor */}
          <button
            onClick={() => navigateTo('ai-tutor')}
            className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center text-center transition-all hover:scale-[1.03] active:scale-95 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center text-2xl mb-2 shadow-xs">
              🤖
            </div>
            <span className="font-bold text-xs text-slate-900 dark:text-white">AI Tutor</span>
            <span className="text-[10px] text-slate-400">Gemini Live</span>
          </button>

          {/* More Academies */}
          <button
            onClick={() => navigateTo('course-catalog')}
            className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center text-center transition-all hover:scale-[1.03] active:scale-95 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center text-2xl mb-2 shadow-xs">
              📚
            </div>
            <span className="font-bold text-xs text-slate-900 dark:text-white">Catalog</span>
            <span className="text-[10px] text-slate-400">Explore All</span>
          </button>
        </div>
      </div>

      {/* AdMob Banner (320x50) */}
      <AdMobBanner format="banner_320x50" className="my-3" />

      {/* Quick Tools Row: Speaking Practice & Focus Mode */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div
          onClick={() => navigateTo('speaking')}
          className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs cursor-pointer hover:border-sky-300 transition-colors"
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">🎙️</span>
            <span className="text-xs font-bold font-display">Speaking Drills</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-tight mb-1">
            AI-powered pronunciation scoring in {selectedLanguage.name}.
          </p>
          <span className="text-[10px] font-bold text-sky-500">Practice Now &rarr;</span>
        </div>

        <div
          onClick={() => navigateTo('focus-mode')}
          className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs cursor-pointer hover:border-purple-300 transition-colors"
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">🧠</span>
            <span className="text-xs font-bold font-display">Focus Mode</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-tight mb-1">
            Block distractions and study with alpha waves.
          </p>
          <span className="text-[10px] font-bold text-purple-500">Start 25m Timer &rarr;</span>
        </div>
      </div>

      {/* Trophies & Achievements Strip */}
      <div
        onClick={() => navigateTo('profile')}
        className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs mb-5 cursor-pointer hover:border-amber-300 transition-colors flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-500 flex items-center justify-center text-xl shadow-xs">
            🏆
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black font-display text-slate-900 dark:text-white">
                Trophy Showcase
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                {user.badges.length} Badges
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Tap to view all unlockable achievement medals
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-bold text-sky-500">
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* AEROVANT Max Promo Card & AdMob Inspector Trigger */}
      {!user.isPremium ? (
        <div
          onClick={() => navigateTo('shop')}
          className="p-4 rounded-3xl bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md flex items-center justify-between cursor-pointer active:scale-98 transition-transform mb-3"
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">👑</span>
            <div>
              <div className="font-extrabold text-sm font-display leading-tight">
                Get AEROVANT Max
              </div>
              <div className="text-[11px] text-amber-100">
                ₹249 · Unlimited Hearts, Zero Ads & Real-time Verification
              </div>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-white" />
        </div>
      ) : null}

      {/* AdMob Test Hub Chip */}
      <div className="text-center">
        <button
          onClick={() => setShowAdInspector(true)}
          className="text-[11px] font-semibold text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 flex items-center justify-center gap-1.5 mx-auto px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
        >
          <span className="px-1.5 py-0.2 rounded bg-amber-300 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 font-black text-[9px]">
            AdMob
          </span>
          <span>Google AdMob Test Suite & Inspector</span>
        </button>
      </div>
    </div>
  );
};
