import React, { useState } from 'react';
import {
  ChevronLeft,
  Play,
  RotateCcw,
  Sparkles,
  Music2,
  Volume2,
  Headphones,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { soundFx, NOTE_FREQUENCIES } from '../services/sound';
import { MUSIC_SONGS } from '../data/mockContent';
import { MusicSong } from '../types';

const WHITE_KEYS = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5'];
const BLACK_KEYS: Array<{ note: string; leftPercent: number }> = [
  { note: 'C#4', leftPercent: 7.2 },
  { note: 'D#4', leftPercent: 17.2 },
  { note: 'F#4', leftPercent: 37.2 },
  { note: 'G#4', leftPercent: 47.2 },
  { note: 'A#4', leftPercent: 57.2 },
  { note: 'C#5', leftPercent: 77.2 },
  { note: 'D#5', leftPercent: 87.2 },
];

export const MusicAcademyScreen: React.FC = () => {
  const { navigateTo, addXP, unlockAchievement } = useApp();
  const [tab, setTab] = useState<'keyboard' | 'songs' | 'ear'>('keyboard');
  const [activeKey, setActiveKey] = useState<string | null>(null);

  // Song playback states
  const [selectedSong, setSelectedSong] = useState<MusicSong>(MUSIC_SONGS[0]);
  const [isPlayingMelody, setIsPlayingMelody] = useState(false);
  const [highlightedNote, setHighlightedNote] = useState<string | null>(null);

  // Ear training game states
  const [secretNote, setSecretNote] = useState<string>('C4');
  const [earScore, setEarScore] = useState(0);
  const [earFeedback, setEarFeedback] = useState<string | null>(null);

  const playNote = (noteName: string, duration: number = 0.6) => {
    const freq = NOTE_FREQUENCIES[noteName];
    if (freq) {
      soundFx.pianoNote(freq, duration);
      setActiveKey(noteName);
      setTimeout(() => setActiveKey(null), 180);
    }
  };

  // Play whole melody sequentially
  const handlePlaySong = async (song: MusicSong) => {
    if (isPlayingMelody) return;
    setIsPlayingMelody(true);

    let delay = 0;
    song.notes.forEach((item, index) => {
      setTimeout(() => {
        playNote(item.note, item.duration / 1000);
        setHighlightedNote(item.note);

        if (index === song.notes.length - 1) {
          setTimeout(() => {
            setIsPlayingMelody(false);
            setHighlightedNote(null);
            soundFx.correct();
            addXP(30);
            unlockAchievement('music_maestro');
          }, item.duration);
        }
      }, delay);
      delay += item.duration;
    });
  };

  // Ear Training: play mystery note
  const startEarChallenge = () => {
    const notes = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4'];
    const chosen = notes[Math.floor(Math.random() * notes.length)];
    setSecretNote(chosen);
    setEarFeedback(null);
    playNote(chosen, 0.8);
  };

  const handleGuessNote = (guess: string) => {
    if (guess === secretNote) {
      soundFx.correct();
      setEarScore((prev) => prev + 1);
      setEarFeedback(`Correct! That was ${secretNote}!`);
      addXP(15);
      setTimeout(startEarChallenge, 1200);
    } else {
      soundFx.incorrect();
      setEarFeedback(`Not quite. Tap "Listen Again" or try another note.`);
    }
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
            <span className="text-xl">🎹</span>
            <h2 className="text-lg font-bold font-display">Music Academy</h2>
          </div>
          <div className="w-8" />
        </div>

        {/* Mode Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-200/80 dark:bg-slate-900 rounded-2xl mb-4 text-xs font-bold">
          <button
            onClick={() => setTab('keyboard')}
            className={`flex-1 py-2 rounded-xl transition-all ${
              tab === 'keyboard'
                ? 'bg-white dark:bg-slate-800 text-purple-600 dark:text-purple-400 shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Piano Free Play
          </button>
          <button
            onClick={() => setTab('songs')}
            className={`flex-1 py-2 rounded-xl transition-all ${
              tab === 'songs'
                ? 'bg-white dark:bg-slate-800 text-purple-600 dark:text-purple-400 shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Song Trainer
          </button>
          <button
            onClick={() => {
              setTab('ear');
              startEarChallenge();
            }}
            className={`flex-1 py-2 rounded-xl transition-all ${
              tab === 'ear'
                ? 'bg-white dark:bg-slate-800 text-purple-600 dark:text-purple-400 shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Ear Training
          </button>
        </div>
      </div>

      {/* Main Music Area */}
      <div className="my-auto flex flex-col items-center">
        {/* Interactive Piano Keyboard */}
        <div className="w-full max-w-md bg-slate-900 p-3 rounded-3xl shadow-2xl border-4 border-slate-800 mb-6 relative">
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Synthesizer Engine C4 - E5
            </span>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-emerald-400 font-mono">WebAudio</span>
            </div>
          </div>

          {/* White and Black Keys container */}
          <div className="relative h-44 rounded-2xl overflow-hidden flex bg-slate-200">
            {/* White Keys */}
            {WHITE_KEYS.map((note) => {
              const isHighlight = highlightedNote === note || activeKey === note;
              return (
                <button
                  key={note}
                  onClick={() => playNote(note)}
                  className={`flex-1 border-r border-slate-300 dark:border-slate-700 rounded-b-lg flex flex-col justify-end items-center pb-2 transition-all cursor-pointer select-none active:scale-y-[0.98] ${
                    isHighlight
                      ? 'bg-purple-300 text-purple-900 font-extrabold'
                      : 'bg-white hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <span className="text-[10px] font-bold tracking-tighter">{note}</span>
                </button>
              );
            })}

            {/* Black Keys */}
            {BLACK_KEYS.map((item) => {
              const isHighlight = highlightedNote === item.note || activeKey === item.note;
              return (
                <button
                  key={item.note}
                  onClick={() => playNote(item.note)}
                  style={{ left: `${item.leftPercent}%` }}
                  className={`absolute top-0 w-7 h-28 rounded-b-md z-10 transition-all cursor-pointer active:scale-y-[0.97] ${
                    isHighlight ? 'bg-purple-500 text-white' : 'bg-slate-950 hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  <span className="text-[8px] font-semibold block mt-16">{item.note.replace('4', '').replace('5', '')}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab-Specific Content */}
        {tab === 'songs' && (
          <div className="w-full space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-1">
              <span>Select Song to Learn</span>
              <span className="text-purple-500">{isPlayingMelody ? 'Playing melody...' : 'Ready'}</span>
            </div>
            {MUSIC_SONGS.map((song) => (
              <div
                key={song.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between shadow-xs"
              >
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white font-display">
                    {song.title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">{song.description}</p>
                </div>
                <button
                  onClick={() => handlePlaySong(song)}
                  disabled={isPlayingMelody}
                  className="px-3.5 py-2 rounded-xl bg-purple-500 hover:bg-purple-600 disabled:opacity-40 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Play</span>
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'ear' && (
          <div className="w-full text-center space-y-3 p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span className="flex items-center gap-1">
                <Headphones className="w-4 h-4 text-purple-500" />
                <span>Ear Pitch Training</span>
              </span>
              <span>Score: {earScore}</span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300">
              Listen to the mystery note, then tap the matching key!
            </p>

            <button
              onClick={() => playNote(secretNote, 0.8)}
              className="py-2.5 px-5 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold text-xs inline-flex items-center gap-2 hover:bg-purple-200"
            >
              <Volume2 className="w-4 h-4" />
              <span>Listen Again</span>
            </button>

            {/* Note Choice Buttons */}
            <div className="flex flex-wrap gap-2 justify-center pt-2">
              {['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4'].map((note) => (
                <button
                  key={note}
                  onClick={() => handleGuessNote(note)}
                  className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-purple-500 hover:text-white font-extrabold text-sm transition-colors"
                >
                  {note}
                </button>
              ))}
            </div>

            {earFeedback && (
              <div className="text-xs font-bold text-purple-600 dark:text-purple-400 pt-2">
                {earFeedback}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Action */}
      <div className="pt-2 pb-4">
        <button
          onClick={() => navigateTo('home')}
          className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-800 dark:hover:bg-slate-700 font-bold text-sm shadow-md"
        >
          Return to Dashboard
        </button>
      </div>
    </div>
  );
};
