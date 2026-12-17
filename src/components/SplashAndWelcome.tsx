import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Check,
  Mail,
  Lock,
  User as UserIcon,
  Globe2,
  Clock,
  ShieldCheck,
  ChevronLeft,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Mascot } from './Mascot';
import { ALL_LANGUAGES } from '../data/mockContent';
import { LanguageInfo } from '../types';

export const SplashScreen: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <div className="min-h-screen flex flex-col justify-between items-center bg-gradient-to-b from-sky-400 via-sky-500 to-[#102B55] text-white p-6 relative overflow-hidden select-none">
      {/* Background ambient lighting */}
      <div className="absolute top-10 left-10 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-sky-300/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top spacer */}
      <div className="pt-8 text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold tracking-wide uppercase shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          The Super Educational App
        </span>
      </div>

      {/* Mascot & Brand center */}
      <div className="flex flex-col items-center text-center my-auto">
        <Mascot mood="waving" size="hero" showSpeechBubble="Welcome to AEROVANT!" />
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mt-4 font-display">
          AEROVANT
        </h1>
        <p className="text-sky-100 font-semibold text-lg md:text-xl tracking-wide mt-1">
          Learn • Play • Grow
        </p>
        <p className="text-sky-200/90 text-sm max-w-xs mt-3">
          Master languages, chess, math & music with your intelligent AI Tutor.
        </p>
      </div>

      {/* Actions */}
      <div className="w-full max-w-sm space-y-3 pb-8">
        <button
          onClick={() => navigateTo('welcome')}
          className="w-full py-4 rounded-2xl bg-[#24C76A] hover:bg-[#1fb35e] text-white font-extrabold text-base tracking-wide shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer"
        >
          <span>Get Started</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <button
          onClick={() => navigateTo('auth')}
          className="w-full py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white font-bold text-sm tracking-wide active:scale-[0.98] transition-all cursor-pointer"
        >
          I Already Have An Account
        </button>
      </div>
    </div>
  );
};

export const WelcomeScreen: React.FC = () => {
  const { navigateTo, loginUser } = useApp();

  const handleGoogleSignIn = () => {
    loginUser('google.learner@aerovant.app', 'Google Student');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between items-center bg-white dark:bg-slate-950 text-slate-900 dark:text-white p-6 relative">
      <div className="w-full max-w-sm flex items-center justify-between pt-4">
        <button
          onClick={() => navigateTo('splash')}
          className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-900"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <span className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-widest">
          AEROVANT
        </span>
        <div className="w-8" />
      </div>

      <div className="flex flex-col items-center text-center my-auto max-w-sm">
        <Mascot mood="happy" size="lg" />
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mt-4 font-display">
          Welcome to AEROVANT
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 leading-relaxed">
          Unlock your potential across 40+ languages, real chess gameplay, mental math challenges, and musical training.
        </p>
      </div>

      <div className="w-full max-w-sm space-y-3 pb-8">
        <button
          onClick={() => navigateTo('language-select')}
          className="w-full py-4 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-base shadow-md shadow-sky-500/20 active:scale-[0.98] transition-all cursor-pointer"
        >
          Create Account
        </button>

        <div className="relative flex items-center justify-center my-2">
          <div className="border-t border-slate-200 dark:border-slate-800 w-full" />
          <span className="bg-white dark:bg-slate-950 px-3 text-xs text-slate-400 font-semibold uppercase">or</span>
        </div>

        <button
          onClick={handleGoogleSignIn}
          className="w-full py-3.5 rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-bold text-sm flex items-center justify-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/80 active:scale-[0.98] transition-all cursor-pointer"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        <button
          onClick={() => navigateTo('auth')}
          className="w-full py-3 text-center text-sky-600 dark:text-sky-400 font-bold text-sm hover:underline"
        >
          Sign In with Email
        </button>
      </div>
    </div>
  );
};

export const LanguageSelectScreen: React.FC = () => {
  const { navigateTo, selectLanguage, selectedLanguage } = useApp();
  const [chosenLang, setChosenLang] = useState<string>(selectedLanguage.id);
  const [dailyGoal, setDailyGoal] = useState<number>(15);
  const [filterQuery, setFilterQuery] = useState('');

  const displayedLanguages = ALL_LANGUAGES.filter(
    (l) =>
      l.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      l.nativeName.toLowerCase().includes(filterQuery.toLowerCase())
  );

  const handleContinue = () => {
    selectLanguage(chosenLang);
    navigateTo('home');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white p-4 max-w-lg mx-auto">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pt-2 pb-4">
          <button
            onClick={() => navigateTo('welcome')}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h2 className="text-lg font-bold font-display">Choose Learning Language</h2>
          <div className="w-8" />
        </div>

        <div className="text-center mb-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Which language would you like to master first?
          </p>
        </div>

        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search from 40+ languages..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        {/* Language Cards Grid */}
        <div className="grid grid-cols-2 gap-2.5 max-h-[46vh] overflow-y-auto pr-1">
          {displayedLanguages.map((lang: LanguageInfo) => {
            const isSelected = chosenLang === lang.id;
            return (
              <button
                key={lang.id}
                onClick={() => setChosenLang(lang.id)}
                className={`flex items-center gap-3 p-3 rounded-2xl border-2 text-left transition-all ${
                  isSelected
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
                }`}
              >
                <span className="text-2xl">{lang.flag}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-slate-900 dark:text-white text-sm truncate">
                    {lang.name}
                  </div>
                  <div className="text-[11px] text-slate-400 truncate">{lang.nativeName}</div>
                </div>
                {isSelected && <Check className="w-4 h-4 text-sky-500 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Daily Goal Picker */}
        <div className="mt-5 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 mb-2 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
            <Clock className="w-4 h-4 text-sky-500" />
            <span>Daily Goal</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { min: 5, label: 'Casual (5m)' },
              { min: 15, label: 'Regular (15m)' },
              { min: 30, label: 'Intense (30m)' },
            ].map((goal) => (
              <button
                key={goal.min}
                onClick={() => setDailyGoal(goal.min)}
                className={`py-2 px-2 text-xs font-bold rounded-xl border transition-all ${
                  dailyGoal === goal.min
                    ? 'bg-sky-500 text-white border-sky-500 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent hover:bg-slate-100'
                }`}
              >
                {goal.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Bottom Continue CTA */}
      <div className="pt-4 pb-6">
        <button
          onClick={handleContinue}
          className="w-full py-4 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-base shadow-md shadow-sky-500/25 active:scale-[0.98] transition-all cursor-pointer"
        >
          Continue to AEROVANT
        </button>
      </div>
    </div>
  );
};

export const AuthScreen: React.FC = () => {
  const { navigateTo, loginUser, registerUser } = useApp();
  const [mode, setMode] = useState<'login' | 'register' | 'forgot' | 'otp'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'register') {
      if (!name.trim()) return setError('Please enter your name.');
      if (!email.includes('@')) return setError('Please enter a valid email.');
      if (password.length < 6) return setError('Password must be at least 6 characters.');
      registerUser(name, email);
    } else if (mode === 'login') {
      if (!email.includes('@')) return setError('Please enter a valid email.');
      if (!password) return setError('Please enter your password.');
      loginUser(email, email.split('@')[0]);
    } else if (mode === 'forgot') {
      if (!email.includes('@')) return setError('Enter your email to receive an OTP.');
      setSuccessMsg('A 6-digit verification code has been dispatched.');
      setMode('otp');
    } else if (mode === 'otp') {
      if (otp.length < 4) return setError('Enter the 4 to 6 digit verification code.');
      loginUser(email);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white p-6 max-w-sm mx-auto">
      <div>
        <div className="flex items-center justify-between pt-2 pb-6">
          <button
            onClick={() => navigateTo('welcome')}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h2 className="text-lg font-bold font-display">
            {mode === 'login' ? 'Sign In' : mode === 'register' ? 'Create Account' : 'Verification'}
          </h2>
          <div className="w-8" />
        </div>

        <div className="text-center mb-6">
          <Mascot mood="smart" size="sm" />
          <h3 className="text-2xl font-black mt-2 font-display">
            {mode === 'login'
              ? 'Welcome Back!'
              : mode === 'register'
              ? 'Join AEROVANT'
              : 'Password Recovery'}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {mode === 'login'
              ? 'Enter your credentials to continue your streak'
              : mode === 'register'
              ? 'Start your learning journey today'
              : 'Verify your email to reset credentials'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-300 text-xs font-semibold">
            {error}
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                Full Name
              </label>
              <div className="relative">
                <UserIcon className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="e.g. Alex Rivera"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          {mode !== 'otp' && (
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="email"
                  placeholder="name@aerovant.app"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          {(mode === 'login' || mode === 'register') && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Password
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-xs text-sky-500 hover:underline"
                  >
                    Forgot?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          {mode === 'otp' && (
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                Enter Verification OTP
              </label>
              <input
                type="text"
                placeholder="123456"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                className="w-full text-center tracking-widest text-lg font-bold py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm shadow-md shadow-sky-500/25 active:scale-[0.98] transition-all cursor-pointer mt-2"
          >
            {mode === 'login'
              ? 'Sign In'
              : mode === 'register'
              ? 'Create My Account'
              : mode === 'forgot'
              ? 'Send Verification Code'
              : 'Verify & Sign In'}
          </button>
        </form>

        <div className="mt-4 text-center">
          {mode === 'login' ? (
            <p className="text-xs text-slate-500">
              Don't have an account?{' '}
              <button
                onClick={() => setMode('register')}
                className="text-sky-600 dark:text-sky-400 font-bold hover:underline"
              >
                Sign Up
              </button>
            </p>
          ) : (
            <p className="text-xs text-slate-500">
              Already registered?{' '}
              <button
                onClick={() => setMode('login')}
                className="text-sky-600 dark:text-sky-400 font-bold hover:underline"
              >
                Sign In
              </button>
            </p>
          )}
        </div>
      </div>

      <div className="text-center py-4 text-[11px] text-slate-400">
        By continuing, you agree to AEROVANT's Terms of Service & Privacy Policy.
      </div>
    </div>
  );
};
