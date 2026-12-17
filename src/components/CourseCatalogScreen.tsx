import React, { useState } from 'react';
import {
  ChevronLeft,
  Search,
  Sparkles,
  Users,
  BookOpen,
  Check,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_LANGUAGES } from '../data/mockContent';
import { LanguageInfo } from '../types';

export const CourseCatalogScreen: React.FC = () => {
  const { navigateTo, selectLanguage, selectedLanguage, unlockAchievement } = useApp();
  const [search, setSearch] = useState('');

  const filtered = ALL_LANGUAGES.filter(
    (l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.nativeName.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (lang: LanguageInfo) => {
    selectLanguage(lang.id);
    unlockAchievement('polyglot_explorer');
    navigateTo('home');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white max-w-lg mx-auto p-4 select-none pb-20">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pt-1 pb-3">
          <button
            onClick={() => navigateTo('home')}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="text-center">
            <h2 className="text-lg font-bold font-display">40+ Languages</h2>
            <p className="text-[11px] text-slate-400">Choose a course to start learning</p>
          </div>
          <div className="w-8" />
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search language or country..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        {/* Languages list */}
        <div className="space-y-2.5 max-h-[72vh] overflow-y-auto pr-1">
          {filtered.map((lang) => {
            const isCurrent = selectedLanguage.id === lang.id;
            return (
              <div
                key={lang.id}
                onClick={() => handleSelect(lang)}
                className={`p-3.5 rounded-2xl border flex items-center justify-between transition-all cursor-pointer ${
                  isCurrent
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 shadow-xs'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{lang.flag}</span>
                  <div>
                    <div className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                      <span>{lang.name}</span>
                      {isCurrent && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500 text-white">
                          Current
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400">{lang.nativeName}</div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    {lang.learnersCount} Learners
                  </div>
                  <div className="text-[10px] text-slate-400">{lang.totalLessons} Lessons</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
