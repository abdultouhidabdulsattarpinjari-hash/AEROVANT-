import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Sparkles,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { soundFx } from '../services/sound';

export const FocusModeScreen: React.FC = () => {
  const { navigateTo, addXP, unlockAchievement } = useApp();
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [ambientSound, setAmbientSound] = useState(false);
  const [oscillatorNode, setOscillatorNode] = useState<OscillatorNode | null>(null);

  // Countdown timer
  useEffect(() => {
    let interval: any = null;
    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0 && isActive) {
      setIsActive(false);
      soundFx.xpFanfare();
      addXP(100);
      unlockAchievement('focus_monk');
    }
    return () => clearInterval(interval);
  }, [isActive, secondsLeft]);

  // Ambient Alpha Waves Audio synthesizer generator (low binaural sine ~190 Hz)
  const toggleAmbientSound = () => {
    if (ambientSound) {
      if (oscillatorNode) {
        try {
          oscillatorNode.stop();
        } catch {}
      }
      setAmbientSound(false);
      setOscillatorNode(null);
    } else {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(196, ctx.currentTime); // G3 calming drone
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        setOscillatorNode(osc);
        setAmbientSound(true);
      } catch {}
    }
  };

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleReset = () => {
    setIsActive(false);
    setSecondsLeft(25 * 60);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-900 text-white max-w-lg mx-auto p-6 select-none relative overflow-hidden">
      {/* Soft pulsating backdrop */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
        <div
          className={`w-96 h-96 rounded-full bg-purple-500 blur-3xl transition-transform duration-1000 ${
            isActive ? 'scale-125 animate-pulse' : 'scale-100'
          }`}
        />
      </div>

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between">
        <button
          onClick={() => {
            if (oscillatorNode) {
              try {
                oscillatorNode.stop();
              } catch {}
            }
            navigateTo('home');
          }}
          className="p-2 rounded-xl text-slate-400 hover:text-white"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-400">
            AEROVANT Deep Study
          </span>
          <h2 className="text-base font-extrabold font-display">Focus Mode</h2>
        </div>
        <button
          onClick={toggleAmbientSound}
          className={`p-2 rounded-xl transition-colors ${
            ambientSound ? 'text-purple-400 bg-purple-950/60' : 'text-slate-400'
          }`}
          title="Toggle Calming Alpha Sound Waves"
        >
          {ambientSound ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </button>
      </div>

      {/* Central Timer Display */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto">
        <div className="w-64 h-64 rounded-full border-4 border-purple-500/40 flex flex-col items-center justify-center relative shadow-2xl">
          <div className="text-5xl font-black font-mono tracking-tight text-white tabular-nums">
            {formatTime(secondsLeft)}
          </div>
          <span className="text-xs text-purple-300 font-bold uppercase tracking-widest mt-2">
            {isActive ? 'Session in Progress' : 'Ready to Focus'}
          </span>
        </div>

        <p className="text-xs text-slate-400 max-w-xs mt-6 leading-relaxed">
          Notifications silenced. Distractions filtered. Keep your mind engaged on mastery.
        </p>
      </div>

      {/* Bottom Controls */}
      <div className="relative z-10 space-y-3 pb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsActive(!isActive)}
            className="flex-1 py-4 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-base shadow-lg shadow-purple-900/40 flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer font-display"
          >
            {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white" />}
            <span>{isActive ? 'Pause Session' : 'Turn On Focus Mode'}</span>
          </button>

          <button
            onClick={handleReset}
            className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 active:scale-95 transition-all"
            title="Reset Timer"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
