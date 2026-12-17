import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Mic,
  MicOff,
  Volume2,
  ChevronLeft,
  Sparkles,
  Bot,
  User,
  RotateCcw,
  BookOpen,
  Briefcase,
  Utensils,
  Plane,
  AlertCircle,
  Lightbulb,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { speakText, startSpeechListening, soundFx } from '../services/sound';

interface ChatMessage {
  id: string;
  sender: 'user' | 'tutor';
  text: string;
  translation?: string;
  correction?: string | null;
  suggestions?: string[];
  timestamp: string;
}

const ROLEPLAY_SCENARIOS = [
  { id: 'general', title: 'Casual Practice', icon: <Sparkles className="w-4 h-4" />, topic: 'Everyday friendly chat' },
  { id: 'restaurant', title: 'At the Cafe', icon: <Utensils className="w-4 h-4" />, topic: 'Ordering food and drinks at a local cafe' },
  { id: 'travel', title: 'Airport & Travel', icon: <Plane className="w-4 h-4" />, topic: 'Navigating customs, flight boarding and taxis' },
  { id: 'interview', title: 'Job Interview', icon: <Briefcase className="w-4 h-4" />, topic: 'Professional self-introduction and work experience' },
];

export const AITutorScreen: React.FC = () => {
  const { navigateTo, selectedLanguage, sourceLanguage, user, unlockAchievement } = useApp();
  const [scenario, setScenario] = useState(ROLEPLAY_SCENARIOS[0]);
  const [level, setLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome_1',
      sender: 'tutor',
      text: `Hello ${user.name}! I am Aero, your AEROVANT AI Tutor. Let's practice ${selectedLanguage.name} together! What would you like to talk about today?`,
      translation: `¡Hola ${user.name}! Soy Aero, tu tutor de IA. ¡Practiquemos juntos!`,
      suggestions: ['How are you?', 'Teach me 3 new words', 'Let\'s order food!'],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    soundFx.click();
    setErrorMsg('');
    setInputMessage('');

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          language: selectedLanguage.name,
          sourceLanguage: sourceLanguage.name,
          topic: scenario.topic,
          level,
          history: messages.slice(-5),
        }),
      });

      if (!response.ok) {
        throw new Error('AI response error');
      }

      const data = await response.json();
      const tutorMsg: ChatMessage = {
        id: `t_${Date.now()}`,
        sender: 'tutor',
        text: data.reply || 'Great effort! Keep practicing!',
        translation: data.translation,
        correction: data.correction,
        suggestions: data.suggestions || ['Continue', 'Ask a question'],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, tutorMsg]);
      soundFx.click();
      unlockAchievement('ai_conversationalist');

      // Read reply aloud if user has sound turned on
      if (user.soundEnabled) {
        speakText(data.reply, selectedLanguage.code || 'en-US', 0.9);
      }
    } catch (err: unknown) {
      setErrorMsg('AEROVANT AI service is currently unavailable. Please check your connection or retry.');
    } finally {
      setIsLoading(false);
    }
  };

  // Voice Speech Recognition
  const handleVoiceInput = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    soundFx.click();
    const controller = startSpeechListening(
      selectedLanguage.code || 'en-US',
      (transcript) => {
        setInputMessage(transcript);
      },
      () => {
        setIsListening(false);
      },
      () => {
        setIsListening(false);
      }
    );

    if (controller) {
      setIsListening(true);
    }
  };

  const handleSpeakTutor = (text: string) => {
    speakText(text, selectedLanguage.code || 'en-US', 0.85);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white max-w-lg mx-auto p-4 select-none">
      {/* Top Bar */}
      <div>
        <div className="flex items-center justify-between pt-1 pb-3">
          <button
            onClick={() => navigateTo('home')}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shadow-xs">
              🤖
            </div>
            <div>
              <h2 className="text-sm font-bold font-display leading-tight">Aero AI Tutor</h2>
              <div className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Practicing {selectedLanguage.name}</span>
              </div>
            </div>
          </div>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as any)}
            className="text-xs font-bold py-1 px-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        {/* Roleplay Scenarios Carousel */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {ROLEPLAY_SCENARIOS.map((sc) => {
            const isSelected = scenario.id === sc.id;
            return (
              <button
                key={sc.id}
                onClick={() => {
                  soundFx.click();
                  setScenario(sc);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all ${
                  isSelected
                    ? 'bg-emerald-500 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                {sc.icon}
                <span>{sc.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-3.5 my-3 pr-1">
        {messages.map((msg) => {
          const isTutor = msg.sender === 'tutor';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isTutor ? 'items-start' : 'items-end'}`}
            >
              <div
                className={`max-w-[85%] rounded-3xl p-4 shadow-xs text-sm leading-relaxed ${
                  isTutor
                    ? 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-tl-sm'
                    : 'bg-sky-500 text-white rounded-tr-sm font-medium'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p>{msg.text}</p>
                  {isTutor && (
                    <button
                      onClick={() => handleSpeakTutor(msg.text)}
                      className="p-1 rounded-full text-slate-400 hover:text-sky-500 shrink-0"
                      title="Speak message"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Translation subtitle */}
                {msg.translation && (
                  <p className="text-xs text-slate-400 dark:text-slate-400 mt-1 italic border-t border-slate-100 dark:border-slate-800/80 pt-1">
                    {msg.translation}
                  </p>
                )}

                {/* Pedagogical Correction callout */}
                {msg.correction && (
                  <div className="mt-2 p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-200 text-xs flex items-start gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">Grammar Tip: </span>
                      {msg.correction}
                    </div>
                  </div>
                )}
              </div>

              {/* Suggestions chips */}
              {isTutor && msg.suggestions && msg.suggestions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2 ml-1">
                  {msg.suggestions.map((sug, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(sug)}
                      className="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-[11px] font-semibold text-sky-700 dark:text-sky-300 hover:bg-sky-100 transition-colors cursor-pointer"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              )}

              <span className="text-[10px] text-slate-400 mt-1 px-1">{msg.timestamp}</span>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 w-fit">
            <Bot className="w-4 h-4 text-emerald-500 animate-spin" />
            <span>Aero is typing a thoughtful response...</span>
          </div>
        )}

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center justify-between">
            <span>{errorMsg}</span>
            <button
              onClick={() => handleSendMessage('Can you help me practice?')}
              className="px-2 py-1 rounded bg-rose-500 text-white text-[10px] font-bold"
            >
              Retry
            </button>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Composer */}
      <div className="pt-2 pb-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2 p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
        >
          <button
            type="button"
            onClick={handleVoiceInput}
            className={`p-2.5 rounded-xl transition-all ${
              isListening
                ? 'bg-rose-500 text-white animate-pulse'
                : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title="Speech Input"
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          <input
            type="text"
            placeholder={`Message Aero in ${selectedLanguage.name}...`}
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            disabled={isLoading}
            className="flex-1 text-sm bg-transparent border-none focus:outline-none text-slate-900 dark:text-white px-1"
          />

          <button
            type="submit"
            disabled={!inputMessage.trim() || isLoading}
            className="p-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 disabled:opacity-30 text-white shadow-xs transition-transform active:scale-95 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
