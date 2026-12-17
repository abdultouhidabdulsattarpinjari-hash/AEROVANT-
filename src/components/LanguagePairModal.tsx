import React, { useState } from 'react';
import { ArrowLeftRight, Check, X, Globe, Sparkles, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_LANGUAGES, FEATURED_LANGUAGE_PAIRS } from '../data/mockContent';
import { soundFx } from '../services/sound';

interface LanguagePairModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LanguagePairModal: React.FC<LanguagePairModalProps> = ({ isOpen, onClose }) => {
  const {
    sourceLanguage,
    selectedLanguage,
    setLanguagePair,
    swapLanguages,
    user,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'featured' | 'custom'>('featured');
  const [tempSource, setTempSource] = useState(sourceLanguage.id);
  const [tempTarget, setTempTarget] = useState(selectedLanguage.id);

  if (!isOpen) return null;

  const handleSelectFeatured = (sourceId: string, targetId: string) => {
    soundFx.correct();
    setLanguagePair(sourceId, targetId);
    onClose();
  };

  const handleApplyCustom = () => {
    if (tempSource === tempTarget) {
      alert('Source and target language cannot be identical. Please pick distinct languages.');
      return;
    }
    soundFx.correct();
    setLanguagePair(tempSource, tempTarget);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in select-none overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 max-w-md w-full border border-slate-200 dark:border-slate-800 shadow-2xl relative my-auto max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-500 flex items-center justify-center font-bold text-sm">
              🌐
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white font-display">
                Language Learning Pairs
              </h3>
              <p className="text-[10px] text-slate-400">Bidirectional Native Learning</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Active Pair Bar with 1-Tap Swap */}
        <div className="my-3 p-3.5 rounded-2xl bg-gradient-to-r from-sky-50 dark:from-slate-800/80 via-white dark:via-slate-850 to-sky-50 dark:to-slate-800/80 border border-sky-200 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">{sourceLanguage.flag}</span>
            <div className="text-left">
              <div className="text-[10px] uppercase font-bold text-slate-400">I Speak</div>
              <div className="font-black text-xs text-slate-800 dark:text-slate-200">
                {sourceLanguage.name} ({sourceLanguage.nativeName})
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              swapLanguages();
              soundFx.click();
            }}
            className="p-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white shadow-xs active:scale-95 transition-all cursor-pointer"
            title="Swap source and target languages"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 text-right">
            <div className="text-right">
              <div className="text-[10px] uppercase font-bold text-slate-400">Learning</div>
              <div className="font-black text-xs text-slate-800 dark:text-slate-200">
                {selectedLanguage.name} ({selectedLanguage.nativeName})
              </div>
            </div>
            <span className="text-xl">{selectedLanguage.flag}</span>
          </div>
        </div>

        {/* Tab switch */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-3 text-xs font-bold">
          <button
            onClick={() => setActiveTab('featured')}
            className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'featured'
                ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-xs'
                : 'text-slate-500'
            }`}
          >
            Featured Pairs (7 Presets)
          </button>
          <button
            onClick={() => setActiveTab('custom')}
            className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'custom'
                ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-xs'
                : 'text-slate-500'
            }`}
          >
            All 40+ Languages
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 max-h-72">
          {activeTab === 'featured' ? (
            FEATURED_LANGUAGE_PAIRS.map((pair) => {
              const isSelected =
                sourceLanguage.id === pair.sourceId &&
                selectedLanguage.id === pair.targetId;

              return (
                <button
                  key={pair.id}
                  onClick={() => handleSelectFeatured(pair.sourceId, pair.targetId)}
                  className={`w-full p-3 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'border-sky-500 bg-sky-50/70 dark:bg-sky-950/50 shadow-xs'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl shrink-0">{pair.flagPair}</span>
                    <div>
                      <div className="font-extrabold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                        <span>{pair.title}</span>
                        <span className="text-[10px] text-sky-600 dark:text-sky-400 font-normal">
                          {pair.nativeTitle}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {pair.description}
                      </p>
                    </div>
                  </div>

                  {isSelected ? (
                    <div className="w-5 h-5 rounded-full bg-sky-500 text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </div>
                  ) : (
                    <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
              );
            })
          ) : (
            <div className="space-y-3 py-1">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Step 1: Your Native / Source Language (I Speak)
                </label>
                <select
                  value={tempSource}
                  onChange={(e) => setTempSource(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                >
                  {ALL_LANGUAGES.map((l) => (
                    <option key={`src_${l.id}`} value={l.id}>
                      {l.flag} {l.name} ({l.nativeName})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Step 2: Language You Want to Learn (Target)
                </label>
                <select
                  value={tempTarget}
                  onChange={(e) => setTempTarget(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                >
                  {ALL_LANGUAGES.map((l) => (
                    <option key={`tgt_${l.id}`} value={l.id}>
                      {l.flag} {l.name} ({l.nativeName})
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleApplyCustom}
                className="w-full mt-2 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-xs shadow-md cursor-pointer active:scale-95 transition-all"
              >
                Apply Language Pair
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
