import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  Timer,
  Sparkles,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { soundFx } from '../services/sound';
import { MATH_CHALLENGES } from '../data/mockContent';
import { MathChallenge } from '../types';

export const MathAcademyScreen: React.FC = () => {
  const { navigateTo, addXP, addGems, unlockAchievement } = useApp();
  const [mode, setMode] = useState<'practice' | 'sprint'>('practice');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [score, setScore] = useState(0);

  // Timed Sprint mode states
  const [timeLeft, setTimeLeft] = useState(60);
  const [isSprintRunning, setIsSprintRunning] = useState(false);
  const [sprintScore, setSprintScore] = useState(0);

  const currentQ: MathChallenge = MATH_CHALLENGES[currentIndex % MATH_CHALLENGES.length];

  // Timer countdown for sprint
  useEffect(() => {
    let interval: any = null;
    if (mode === 'sprint' && isSprintRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isSprintRunning) {
      setIsSprintRunning(false);
      soundFx.xpFanfare();
      addXP(sprintScore * 10);
      addGems(Math.floor(sprintScore / 2));
    }
    return () => clearInterval(interval);
  }, [mode, isSprintRunning, timeLeft, sprintScore]);

  const handleSelect = (option: string) => {
    soundFx.click();
    setSelectedAnswer(option);
  };

  const handleCheck = () => {
    if (!selectedAnswer) return;

    const isCorrect = selectedAnswer === currentQ.correctAnswer;
    if (isCorrect) {
      soundFx.correct();
      setStatus('correct');
      const newScore = score + 1;
      setScore(newScore);
      addXP(20);
      if (newScore >= 2) {
        unlockAchievement('math_whiz');
      }

      if (mode === 'sprint') {
        setSprintScore((prev) => prev + 1);
        setTimeout(() => {
          setSelectedAnswer(null);
          setStatus('idle');
          setCurrentIndex((prev) => prev + 1);
        }, 300);
      }
    } else {
      soundFx.incorrect();
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    setStatus('idle');
    setSelectedAnswer(null);
    setCurrentIndex((prev) => (prev + 1) % MATH_CHALLENGES.length);
  };

  const startSprint = () => {
    setTimeLeft(60);
    setSprintScore(0);
    setIsSprintRunning(true);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setStatus('idle');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white max-w-lg mx-auto p-4 select-none">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between pt-1 pb-3">
          <button
            onClick={() => navigateTo('home')}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xl">🧮</span>
            <h2 className="text-lg font-bold font-display">Math Academy</h2>
          </div>
          <div className="px-2.5 py-1 rounded-xl bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 font-bold text-xs">
            Score: {mode === 'practice' ? score : sprintScore}
          </div>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-200/80 dark:bg-slate-900 rounded-2xl mb-4 text-xs font-bold">
          <button
            onClick={() => {
              setMode('practice');
              setIsSprintRunning(false);
            }}
            className={`flex-1 py-2 rounded-xl transition-all ${
              mode === 'practice'
                ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Practice Drills
          </button>
          <button
            onClick={() => {
              setMode('sprint');
              startSprint();
            }}
            className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
              mode === 'sprint'
                ? 'bg-white dark:bg-slate-800 text-amber-500 shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>60s Speed Sprint</span>
          </button>
        </div>

        {/* Sprint Timer bar */}
        {mode === 'sprint' && isSprintRunning && (
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 text-xs font-bold text-amber-800 dark:text-amber-200 mb-3">
            <div className="flex items-center gap-1.5">
              <Timer className="w-4 h-4 text-amber-500 animate-spin" />
              <span>Time Left: {timeLeft}s</span>
            </div>
            <span>Correct: {sprintScore}</span>
          </div>
        )}
      </div>

      {/* Main Question Area */}
      {mode === 'sprint' && !isSprintRunning && timeLeft === 0 ? (
        /* Sprint Summary */
        <div className="my-auto text-center p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <Trophy className="w-16 h-16 text-amber-400 mx-auto mb-3" />
          <h3 className="text-2xl font-black font-display mb-1">Time's Up!</h3>
          <p className="text-sm text-slate-500 mb-4">
            You solved <span className="font-bold text-sky-500">{sprintScore}</span> math challenges in 60 seconds!
          </p>
          <div className="inline-flex gap-3 text-xs font-bold text-slate-600 dark:text-slate-300 mb-6">
            <span className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600">
              +{sprintScore * 10} XP
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-sky-50 dark:bg-sky-950/40 text-sky-600">
              +{Math.floor(sprintScore / 2)} Gems
            </span>
          </div>
          <button
            onClick={startSprint}
            className="w-full py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md"
          >
            Play Sprint Again
          </button>
        </div>
      ) : (
        <div className="my-auto flex flex-col justify-center">
          {/* Question Banner */}
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center shadow-xs mb-6">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-500 dark:text-sky-400">
              {currentQ.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mt-2 font-display">
              {currentQ.question}
            </h1>
          </div>

          {/* Multiple Choice Answers 2x2 grid */}
          <div className="grid grid-cols-2 gap-3">
            {currentQ.options.map((opt) => {
              const isSelected = selectedAnswer === opt;
              return (
                <button
                  key={opt}
                  onClick={() => handleSelect(opt)}
                  className={`py-5 px-4 rounded-2xl border-2 text-center text-xl font-black transition-all cursor-pointer font-display ${
                    isSelected
                      ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 shadow-md scale-[1.02]'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-slate-300'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Explanation if answered */}
          {status !== 'idle' && (
            <div
              className={`mt-4 p-3.5 rounded-2xl border text-xs font-semibold ${
                status === 'correct'
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 text-emerald-800 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 text-rose-800 dark:text-rose-200'
              }`}
            >
              {status === 'correct' ? 'Correct! ' : 'Not quite. '}
              {currentQ.explanation}
            </div>
          )}
        </div>
      )}

      {/* Bottom Check / Next Button */}
      {!(mode === 'sprint' && !isSprintRunning && timeLeft === 0) && (
        <div className="pt-2 pb-4">
          {status === 'idle' ? (
            <button
              onClick={handleCheck}
              disabled={!selectedAnswer}
              className="w-full py-4 rounded-2xl bg-[#249BFA] hover:bg-[#1f8ee8] disabled:opacity-40 disabled:cursor-not-allowed text-white font-extrabold text-base shadow-lg shadow-sky-500/20 active:scale-[0.98] transition-all cursor-pointer font-display"
            >
              Check Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="w-full py-4 rounded-2xl bg-[#24C76A] hover:bg-[#1fb35e] text-white font-extrabold text-base shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-all cursor-pointer font-display"
            >
              Next Problem (+20 XP)
            </button>
          )}
        </div>
      )}
    </div>
  );
};
