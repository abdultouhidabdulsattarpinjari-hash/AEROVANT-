import React, { useState, useEffect } from 'react';
import {
  Volume2,
  X,
  Heart,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  HelpCircle,
  Lightbulb,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CourseLesson, LessonQuestion } from '../types';
import { SPANISH_LESSONS } from '../data/mockContent';
import { speakText, soundFx } from '../services/sound';

export const LanguageLessonScreen: React.FC = () => {
  const { navigateTo, completeLesson, useHeart, user, selectedLanguage, sourceLanguage, currentLessons, unlockAchievement } = useApp();
  const activeLessonList = currentLessons && currentLessons.length > 0 ? currentLessons : SPANISH_LESSONS;
  const currentLesson: CourseLesson = activeLessonList[0];
  const [questionIndex, setQuestionIndex] = useState(0);

  // User input states
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  // Evaluation states
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [feedback, setFeedback] = useState<string>('');

  const currentQ: LessonQuestion = currentLesson.questions[questionIndex];

  // Initialize word scrambles on question change
  useEffect(() => {
    setStatus('idle');
    setFeedback('');
    setSelectedOption(null);
    setSelectedWords([]);

    if (currentQ?.scrambledWords) {
      setAvailableWords([...currentQ.scrambledWords]);
    } else if (currentQ?.type === 'word-arrange' && currentQ.correctAnswer) {
      const words = currentQ.correctAnswer.split(' ');
      setAvailableWords([...words].sort(() => Math.random() - 0.5));
    }
  }, [questionIndex, currentQ]);

  const handlePlayAudio = () => {
    if (currentQ?.audioText) {
      speakText(currentQ.audioText, selectedLanguage.code || 'es-ES', 0.85);
    }
  };

  const handleSelectWord = (word: string, index: number) => {
    soundFx.click();
    setSelectedWords((prev) => [...prev, word]);
    setAvailableWords((prev) => prev.filter((_, i) => i !== index));
  };

  const handleRemoveWord = (word: string, index: number) => {
    soundFx.click();
    setSelectedWords((prev) => prev.filter((_, i) => i !== index));
    setAvailableWords((prev) => [...prev, word]);
  };

  const handleCheck = () => {
    let isCorrect = false;

    if (currentQ.type === 'word-arrange') {
      const constructed = selectedWords.join(' ');
      isCorrect = constructed.toLowerCase().trim() === currentQ.correctAnswer.toLowerCase().trim();
    } else if (currentQ.type === 'multiple-choice' || currentQ.type === 'translate' || currentQ.type === 'listen-select') {
      isCorrect = selectedOption?.toLowerCase().trim() === currentQ.correctAnswer.toLowerCase().trim();
    } else if (currentQ.type === 'speak') {
      navigateTo('speaking');
      return;
    }

    if (isCorrect) {
      soundFx.correct();
      setStatus('correct');
      setFeedback('Awesome job! That is correct.');
    } else {
      soundFx.incorrect();
      setStatus('wrong');
      const hasHeart = useHeart();
      setFeedback(`Correct answer: ${currentQ.correctAnswer}`);
      if (!hasHeart) {
        setFeedback(`Out of hearts! Correct answer: ${currentQ.correctAnswer}`);
      }
    }
  };

  const handleNext = () => {
    if (questionIndex < currentLesson.questions.length - 1) {
      setQuestionIndex((prev) => prev + 1);
    } else {
      // Completed full lesson
      completeLesson(currentLesson.id, currentLesson.xpReward);
      unlockAchievement('lesson_master');
      unlockAchievement('quick_starter');
      navigateTo('home');
    }
  };

  const progressPercent = Math.round(((questionIndex + 1) / currentLesson.questions.length) * 100);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white max-w-lg mx-auto p-4 select-none">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between gap-3 mb-4 pt-1">
          <button
            onClick={() => navigateTo('home')}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Progress Bar */}
          <div className="flex-1 bg-slate-200 dark:bg-slate-800 h-3.5 rounded-full overflow-hidden relative">
            <div
              className="bg-emerald-500 h-full rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Hearts indicator */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 font-bold text-xs">
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
            <span>{user.unlimitedHearts || user.isPremium ? '∞' : user.hearts}</span>
          </div>
        </div>

        <div className="text-center text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
          {selectedLanguage.name} Lesson {questionIndex + 1} of {currentLesson.questions.length}
        </div>
      </div>

      {/* Main Question Body */}
      <div className="flex-1 flex flex-col justify-center my-auto py-2">
        {/* Prompt Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 text-center shadow-xs mb-6">
          {/* Visual icon/image */}
          {currentQ.imageIcon && (
            <div className="text-6xl mb-3 animate-pulse">{currentQ.imageIcon}</div>
          )}

          <div className="flex items-center justify-center gap-2 mb-2">
            <h2 className="text-2xl font-black font-display text-slate-900 dark:text-white">
              {currentQ.prompt}
            </h2>
            {currentQ.audioText && (
              <button
                onClick={handlePlayAudio}
                className="p-2.5 rounded-full bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 hover:bg-sky-200 transition-transform active:scale-90"
                title="Listen to pronunciation"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            )}
          </div>

          {currentQ.subPrompt && (
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {currentQ.subPrompt}
            </p>
          )}
        </div>

        {/* Word arrangement interaction */}
        {currentQ.type === 'word-arrange' && (
          <div className="space-y-6">
            {/* Answer slot */}
            <div className="min-h-[58px] p-2.5 rounded-2xl border-2 border-dashed border-sky-300 dark:border-sky-800 bg-sky-50/50 dark:bg-sky-950/20 flex flex-wrap gap-2 items-center justify-center">
              {selectedWords.length === 0 ? (
                <span className="text-xs text-sky-400 font-medium">
                  Tap word tiles below in correct sequence
                </span>
              ) : (
                selectedWords.map((word, idx) => (
                  <button
                    key={`${word}-${idx}`}
                    onClick={() => handleRemoveWord(word, idx)}
                    className="px-3.5 py-2 rounded-xl bg-sky-500 text-white font-bold text-sm shadow-xs hover:bg-sky-600 active:scale-95 transition-all cursor-pointer"
                  >
                    {word}
                  </button>
                ))
              )}
            </div>

            {/* Scrambled Word Bank */}
            <div className="flex flex-wrap gap-2 justify-center">
              {availableWords.map((word, idx) => (
                <button
                  key={`${word}-${idx}`}
                  onClick={() => handleSelectWord(word, idx)}
                  className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-bold text-sm shadow-xs hover:border-sky-400 active:scale-95 transition-all cursor-pointer"
                >
                  {word}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Multiple Choice / Translation / Listening options */}
        {(currentQ.type === 'multiple-choice' ||
          currentQ.type === 'translate' ||
          currentQ.type === 'listen-select') &&
          currentQ.options && (
            <div className="space-y-2.5">
              {currentQ.options.map((opt) => {
                const isSelected = selectedOption === opt;
                return (
                  <button
                    key={opt}
                    onClick={() => {
                      soundFx.click();
                      setSelectedOption(opt);
                    }}
                    className={`w-full p-4 rounded-2xl border-2 text-left font-bold text-sm flex items-center justify-between transition-all ${
                      isSelected
                        ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/50 text-sky-900 dark:text-sky-200 shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span>{opt}</span>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? 'border-sky-500 bg-sky-500 text-white' : 'border-slate-300'
                      }`}
                    >
                      {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

        {/* Speaking question redirect */}
        {currentQ.type === 'speak' && (
          <div className="text-center py-4">
            <button
              onClick={() => navigateTo('speaking')}
              className="py-3 px-6 rounded-2xl bg-sky-500 text-white font-bold text-sm shadow-md"
            >
              Open Speaking Studio
            </button>
          </div>
        )}

        {/* Explanation footnote */}
        {currentQ.explanation && status !== 'idle' && (
          <div className="mt-4 p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-200 text-xs flex items-start gap-2">
            <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span>{currentQ.explanation}</span>
          </div>
        )}
      </div>

      {/* Bottom Sticky Evaluation Drawer */}
      <div className="pt-2 pb-4">
        {status === 'idle' ? (
          <button
            onClick={handleCheck}
            disabled={
              (currentQ.type === 'word-arrange' && selectedWords.length === 0) ||
              ((currentQ.type === 'multiple-choice' ||
                currentQ.type === 'translate' ||
                currentQ.type === 'listen-select') &&
                !selectedOption)
            }
            className="w-full py-4 rounded-2xl bg-[#24C76A] hover:bg-[#1eb35e] disabled:opacity-40 disabled:cursor-not-allowed text-white font-black text-base shadow-lg shadow-emerald-900/20 active:scale-[0.98] transition-all cursor-pointer font-display"
          >
            Check
          </button>
        ) : (
          <div
            className={`p-4 rounded-2xl border ${
              status === 'correct'
                ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800'
                : 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800'
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              {status === 'correct' ? (
                <CheckCircle2 className="w-7 h-7 text-emerald-500 shrink-0" />
              ) : (
                <XCircle className="w-7 h-7 text-rose-500 shrink-0" />
              )}
              <div>
                <div
                  className={`font-extrabold text-base ${
                    status === 'correct'
                      ? 'text-emerald-800 dark:text-emerald-200'
                      : 'text-rose-800 dark:text-rose-200'
                  }`}
                >
                  {status === 'correct' ? 'Nicely Done!' : 'Incorrect'}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 font-medium">{feedback}</div>
              </div>
            </div>

            <button
              onClick={handleNext}
              className={`w-full py-3.5 rounded-xl font-black text-sm text-white shadow-md active:scale-[0.98] transition-all cursor-pointer ${
                status === 'correct'
                  ? 'bg-emerald-500 hover:bg-emerald-600'
                  : 'bg-rose-500 hover:bg-rose-600'
              }`}
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
