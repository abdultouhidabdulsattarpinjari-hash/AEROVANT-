import React from 'react';

export type MascotMood = 'happy' | 'waving' | 'celebrating' | 'thinking' | 'smart' | 'tutor';

interface MascotProps {
  mood?: MascotMood;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  className?: string;
  showSpeechBubble?: string;
}

export const Mascot: React.FC<MascotProps> = ({
  mood = 'happy',
  size = 'md',
  className = '',
  showSpeechBubble,
}) => {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-24 h-24',
    lg: 'w-36 h-36',
    xl: 'w-48 h-48',
    hero: 'w-64 h-64 md:w-72 md:h-72',
  }[size];

  return (
    <div className={`relative inline-flex flex-col items-center justify-center select-none ${className}`}>
      {/* Optional Speech Bubble */}
      {showSpeechBubble && (
        <div className="mb-2 px-3 py-1.5 bg-white dark:bg-slate-800 border-2 border-sky-400 text-slate-800 dark:text-slate-100 rounded-2xl shadow-md text-xs font-semibold relative animate-bounce">
          {showSpeechBubble}
          <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white dark:bg-slate-800 border-r-2 border-b-2 border-sky-400 rotate-45"></div>
        </div>
      )}

      {/* Vector Original Mascot "Aero" */}
      <div className={`${sizeClasses} relative flex items-center justify-center transition-transform hover:scale-105 active:scale-95 duration-200`}>
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bodyGrad" x1="100" y1="40" x2="100" y2="180" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="0.5" stopColor="#0284C7" />
              <stop offset="1" stopColor="#0369A1" />
            </linearGradient>
            <linearGradient id="bellyGrad" x1="100" y1="100" x2="100" y2="175" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#E0F2FE" />
            </linearGradient>
            <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#FBBF24" />
              <stop offset="1" stopColor="#F59E0B" />
            </linearGradient>
            <radialGradient id="eyeGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="60%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#000000" />
            </radialGradient>
          </defs>

          {/* Feet */}
          <ellipse cx="75" cy="182" rx="14" ry="7" fill="#F59E0B" />
          <ellipse cx="125" cy="182" rx="14" ry="7" fill="#F59E0B" />

          {/* Tail / Back feathers */}
          <path d="M85 165 C100 185 100 185 115 165 Z" fill="#0284C7" />

          {/* Left Wing */}
          {mood === 'waving' ? (
            <path
              d="M48 100 C20 70 10 50 25 45 C40 40 55 70 60 95 Z"
              fill="url(#bodyGrad)"
              className="animate-pulse origin-bottom-right"
            />
          ) : mood === 'celebrating' ? (
            <path d="M45 105 C15 75 10 40 30 35 C50 30 60 70 65 100 Z" fill="url(#bodyGrad)" />
          ) : (
            <path d="M52 105 C35 115 28 135 40 150 C52 165 62 145 65 125 Z" fill="url(#bodyGrad)" />
          )}

          {/* Right Wing */}
          {mood === 'celebrating' ? (
            <path d="M155 105 C185 75 190 40 170 35 C150 30 140 70 135 100 Z" fill="url(#bodyGrad)" />
          ) : (
            <path d="M148 105 C165 115 172 135 160 150 C148 165 138 145 135 125 Z" fill="url(#bodyGrad)" />
          )}

          {/* Main Body */}
          <ellipse cx="100" cy="115" rx="58" ry="62" fill="url(#bodyGrad)" stroke="#0284C7" strokeWidth="2" />

          {/* White Belly */}
          <path
            d="M68 115 C68 152 82 172 100 172 C118 172 132 152 132 115 C132 95 118 90 100 90 C82 90 68 95 68 115 Z"
            fill="url(#bellyGrad)"
          />

          {/* Feathers on chest */}
          <path d="M92 125 Q100 132 108 125" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />
          <path d="M88 140 Q100 148 112 140" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />

          {/* Head & Face circles */}
          {/* Eye patches / glasses rims */}
          <circle cx="76" cy="88" r="22" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          <circle cx="124" cy="88" r="22" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />

          {/* Iris */}
          <circle cx="78" cy="88" r="14" fill="url(#eyeGrad)" />
          <circle cx="122" cy="88" r="14" fill="url(#eyeGrad)" />

          {/* Eye reflections (sparkle) */}
          <circle cx="74" cy="84" r="5" fill="#FFFFFF" />
          <circle cx="82" cy="92" r="2" fill="#FFFFFF" />
          <circle cx="118" cy="84" r="5" fill="#FFFFFF" />
          <circle cx="126" cy="92" r="2" fill="#FFFFFF" />

          {/* Cheeks */}
          <ellipse cx="60" cy="104" rx="7" ry="4" fill="#F472B6" opacity="0.6" />
          <ellipse cx="140" cy="104" rx="7" ry="4" fill="#F472B6" opacity="0.6" />

          {/* Golden Beak */}
          <polygon points="100,88 88,102 112,102" fill="url(#goldGrad)" stroke="#D97706" strokeWidth="1" />
          <polygon points="100,108 92,102 108,102" fill="#D97706" />

          {/* Graduation Cap */}
          <g transform="translate(100, 42)">
            {/* Diamond top */}
            <polygon points="0,-18 55,0 0,18 -55,0" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
            {/* Cap base skull */}
            <path d="M-22 4 C-22 14 22 14 22 4 Z" fill="#0F172A" />
            {/* Gold button */}
            <circle cx="0" cy="0" r="4" fill="url(#goldGrad)" />
            {/* Gold tassel string and pompom */}
            <path d="M0 0 C18 6 32 18 36 32" stroke="#F59E0B" strokeWidth="2" fill="none" />
            <circle cx="36" cy="33" r="3.5" fill="url(#goldGrad)" />
          </g>

          {/* Sparkles if celebrating */}
          {mood === 'celebrating' && (
            <g className="animate-spin origin-center">
              <path d="M30 30 L32 38 L40 40 L32 42 L30 50 L28 42 L20 40 L28 38 Z" fill="#FBBF24" />
              <path d="M170 30 L172 38 L180 40 L172 42 L170 50 L168 42 L160 40 L168 38 Z" fill="#FBBF24" />
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};
