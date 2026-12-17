import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Trophy,
  Gem,
  Star,
  CheckCircle,
  Share2,
  Download,
  Copy,
  Check,
  X,
  ExternalLink,
  Flame,
  Award,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { soundFx } from '../services/sound';

export const AchievementModal: React.FC = () => {
  const { unlockedAchievement, closeAchievementModal, user } = useApp();
  const [showShareCard, setShowShareCard] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Trigger Web Audio API crystalline celebration chime on open
  useEffect(() => {
    if (unlockedAchievement && user.soundEnabled) {
      soundFx.celebrationChime();
    }
    setShowShareCard(false);
    setCopiedLink(false);
  }, [unlockedAchievement, user.soundEnabled]);

  if (!unlockedAchievement) return null;

  const handleClaim = () => {
    soundFx.click();
    closeAchievementModal();
  };

  const shareText = `🏆 I just unlocked "${unlockedAchievement.title}" on AEROVANT! Earned +${unlockedAchievement.xpReward} XP with my ${user.streak}-day streak! Learn languages, chess, math & music at AEROVANT.`;
  const shareUrl = typeof window !== 'undefined' ? window.location.origin : 'https://aerovant.app';

  // Native share or copy fallback
  const handleNativeShare = async () => {
    soundFx.click();
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `AEROVANT Achievement: ${unlockedAchievement.title}`,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch (err) {
        // User cancelled or share failed, fallback to copy
      }
    }
    handleCopyText();
  };

  const handleCopyText = () => {
    soundFx.click();
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  // High-Resolution PNG Canvas Generator
  const generateAndDownloadCard = () => {
    soundFx.click();
    setIsGeneratingImage(true);

    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1080;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 1. Background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1080);
      bgGrad.addColorStop(0, '#0F172A');
      bgGrad.addColorStop(0.4, '#102B55');
      bgGrad.addColorStop(1, '#0284C7');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1080, 1080);

      // 2. Ambient radial golden glow
      const radialGrad = ctx.createRadialGradient(540, 460, 40, 540, 460, 450);
      radialGrad.addColorStop(0, 'rgba(251, 191, 36, 0.35)');
      radialGrad.addColorStop(0.5, 'rgba(36, 155, 250, 0.15)');
      radialGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = radialGrad;
      ctx.fillRect(0, 0, 1080, 1080);

      // 3. Card Border
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 14;
      ctx.strokeRect(40, 40, 1000, 1000);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 2;
      ctx.strokeRect(60, 60, 960, 960);

      // 4. Header: AEROVANT wordmark & Tagline
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 48px "Outfit", sans-serif';
      ctx.fillText('AEROVANT', 540, 130);

      ctx.fillStyle = '#38BDF8';
      ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
      ctx.letterSpacing = '4px';
      ctx.fillText('LEARN • PLAY • GROW', 540, 165);

      // 5. User Profile Header Pill
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.beginPath();
      ctx.roundRect(320, 200, 440, 70, 35);
      ctx.fill();

      ctx.font = '32px sans-serif';
      ctx.fillText(user.avatar, 365, 246);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 28px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(user.name, 410, 246);

      // 6. Glowing Medallion Circle
      ctx.textAlign = 'center';
      const medalX = 540;
      const medalY = 460;
      const medalR = 140;

      // Outer gold ring
      const goldGrad = ctx.createLinearGradient(medalX - medalR, medalY - medalR, medalX + medalR, medalY + medalR);
      goldGrad.addColorStop(0, '#FDE68A');
      goldGrad.addColorStop(0.5, '#F59E0B');
      goldGrad.addColorStop(1, '#B45309');

      ctx.beginPath();
      ctx.arc(medalX, medalY, medalR + 15, 0, Math.PI * 2);
      ctx.fillStyle = goldGrad;
      ctx.fill();

      // Inner medallion
      ctx.beginPath();
      ctx.arc(medalX, medalY, medalR, 0, Math.PI * 2);
      ctx.fillStyle = '#0F172A';
      ctx.fill();

      // Icon inside medallion
      ctx.font = '110px sans-serif';
      ctx.fillText(unlockedAchievement.icon, medalX, medalY + 38);

      // 7. Achievement Tag
      ctx.fillStyle = '#F59E0B';
      ctx.font = '900 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('★ OFFICIAL ACHIEVEMENT UNLOCKED ★', 540, 670);

      // 8. Title
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 56px "Outfit", sans-serif';
      ctx.fillText(unlockedAchievement.title, 540, 740);

      // 9. Description
      ctx.fillStyle = '#CBD5E1';
      ctx.font = '500 26px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(unlockedAchievement.description, 540, 790);

      // 10. Reward & Streak Badges Strip
      // XP badge
      ctx.fillStyle = 'rgba(245, 158, 11, 0.2)';
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(160, 840, 220, 70, 20);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FBBF24';
      ctx.font = 'bold 30px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`+${unlockedAchievement.xpReward} XP`, 270, 885);

      // Gems badge
      ctx.fillStyle = 'rgba(14, 165, 233, 0.2)';
      ctx.strokeStyle = '#0EA5E9';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(430, 840, 220, 70, 20);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#38BDF8';
      ctx.font = 'bold 30px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`+${unlockedAchievement.gemsReward} GEMS`, 540, 885);

      // Streak badge
      ctx.fillStyle = 'rgba(239, 68, 68, 0.2)';
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(700, 840, 220, 70, 20);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#F87171';
      ctx.font = 'bold 30px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`🔥 ${user.streak} DAYS`, 810, 885);

      // 11. Footer watermark
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Verified on AEROVANT · https://aerovant.app', 540, 970);

      // Trigger download
      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `AEROVANT_${unlockedAchievement.id}_achievement.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (err) {
      console.error('Failed to export card image:', err);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md select-none animate-fade-in">
      {!showShareCard ? (
        /* Primary Achievement Unlock Modal with Spring Bounce & Glowing Badge */
        <div className="bg-gradient-to-b from-slate-900 via-[#102B55] to-slate-950 border-2 border-amber-400/90 rounded-3xl p-6 max-w-sm w-full text-center shadow-2xl relative overflow-hidden animate-spring-bounce">
          {/* Close Button */}
          <button
            onClick={handleClaim}
            className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-white bg-white/10 hover:bg-white/20 transition-colors z-20"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Ambient Rotating Golden Sunburst Rays */}
          <div className="absolute top-1/2 left-1/2 w-96 h-96 pointer-events-none opacity-40 animate-sunburst">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <defs>
                <radialGradient id="sunGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.8" />
                  <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#102B55" stopOpacity="0" />
                </radialGradient>
              </defs>
              <g fill="url(#sunGrad)">
                {Array.from({ length: 16 }).map((_, i) => (
                  <polygon
                    key={i}
                    points="100,100 95,0 105,0"
                    transform={`rotate(${i * 22.5} 100 100)`}
                  />
                ))}
              </g>
            </svg>
          </div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Top Banner Tag */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-black text-[11px] uppercase tracking-widest shadow-md shadow-amber-500/30 mb-3 animate-bounce">
              <Sparkles className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
              <span>Achievement Unlocked!</span>
            </div>

            {/* Glowing Badge Reveal Frame */}
            <div className="relative my-3 flex items-center justify-center">
              {/* Outer pulsing illumination halo */}
              <div className="absolute -inset-4 rounded-full bg-radial from-amber-400/80 via-amber-500/40 to-transparent blur-lg animate-pulse" />

              {/* Medallion Badge with Spring & Luminous Reveal */}
              <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 p-1.5 shadow-2xl flex items-center justify-center animate-badge-reveal">
                <div className="w-full h-full rounded-full bg-slate-950/95 border-2 border-amber-300/70 flex items-center justify-center text-5xl drop-shadow-[0_4px_12px_rgba(245,158,11,0.5)]">
                  {unlockedAchievement.icon}
                </div>
              </div>
            </div>

            {/* Title & Description */}
            <h3 className="text-2xl font-black text-white font-display mt-3 tracking-tight">
              {unlockedAchievement.title}
            </h3>
            <p className="text-xs text-slate-300 max-w-xs mt-1.5 leading-relaxed font-medium">
              {unlockedAchievement.description}
            </p>

            {/* Rewards Badge Strip */}
            <div className="flex items-center justify-center gap-2.5 my-4">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 font-extrabold text-xs shadow-xs">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>+{unlockedAchievement.xpReward} XP</span>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/20 border border-sky-400/40 text-sky-300 font-extrabold text-xs shadow-xs">
                <Gem className="w-4 h-4 fill-sky-400 text-sky-400" />
                <span>+{unlockedAchievement.gemsReward} Gems</span>
              </div>

              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-300 font-extrabold text-xs shadow-xs">
                <Flame className="w-4 h-4 fill-rose-400 text-rose-400" />
                <span>{user.streak}d</span>
              </div>
            </div>

            {/* Persistence Tag */}
            <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold mb-4">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Saved permanently to your Trophy Showcase</span>
            </div>

            {/* Action Buttons Row: Social Share + Claim */}
            <div className="w-full space-y-2">
              <button
                onClick={() => {
                  soundFx.click();
                  setShowShareCard(true);
                }}
                className="w-full py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer shadow-xs"
              >
                <Share2 className="w-4 h-4 text-sky-400" />
                <span>Share Accomplishment Card</span>
              </button>

              <button
                onClick={handleClaim}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:brightness-110 text-slate-950 font-black text-sm uppercase tracking-wider shadow-lg shadow-amber-500/30 active:scale-95 transition-all cursor-pointer font-display"
              >
                Claim & Continue
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Shareable Accomplishment Card Preview & Sharing Actions */
        <div className="bg-slate-900 border-2 border-sky-400/70 rounded-3xl p-5 max-w-sm w-full shadow-2xl relative animate-spring-bounce">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Share2 className="w-4 h-4 text-sky-400" />
              <h4 className="text-sm font-extrabold text-white font-display">
                Accomplishment Card
              </h4>
            </div>
            <button
              onClick={() => setShowShareCard(false)}
              className="p-1 rounded-full text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Card Preview Preview Canvas/DOM */}
          <div className="my-4 p-4 rounded-2xl bg-gradient-to-br from-[#102B55] to-slate-950 border border-amber-400/60 text-center relative overflow-hidden shadow-inner">
            <div className="flex items-center justify-between text-[10px] text-sky-300 font-bold uppercase tracking-wider mb-2">
              <span>AEROVANT</span>
              <span className="text-amber-400">Official Honor</span>
            </div>

            {/* User profile strip */}
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-xl">{user.avatar}</span>
              <span className="text-xs font-bold text-white">{user.name}</span>
            </div>

            {/* Big Badge */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-300 to-amber-600 p-1 mx-auto my-2 flex items-center justify-center shadow-md">
              <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center text-3xl">
                {unlockedAchievement.icon}
              </div>
            </div>

            <h5 className="text-lg font-black text-white font-display leading-tight">
              {unlockedAchievement.title}
            </h5>
            <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
              {unlockedAchievement.description}
            </p>

            <div className="flex items-center justify-center gap-2 mt-3 pt-2 border-t border-slate-800 text-[10px] font-black">
              <span className="text-amber-400">+{unlockedAchievement.xpReward} XP</span>
              <span className="text-slate-500">•</span>
              <span className="text-sky-400">+{unlockedAchievement.gemsReward} GEMS</span>
              <span className="text-slate-500">•</span>
              <span className="text-rose-400">🔥 {user.streak}D STREAK</span>
            </div>
          </div>

          {/* Social Share Action Buttons */}
          <div className="space-y-2">
            <button
              onClick={handleNativeShare}
              className="w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>Share to Friends & Socials</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={generateAndDownloadCard}
                disabled={isGeneratingImage}
                className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-700 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-amber-400" />
                <span>{isGeneratingImage ? 'Exporting...' : 'Save PNG Card'}</span>
              </button>

              <button
                onClick={handleCopyText}
                className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-700 transition-colors"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-sky-400" />
                    <span>Copy Post</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Link Out to WhatsApp & X */}
            <div className="flex gap-2 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2 rounded-xl bg-emerald-600/30 hover:bg-emerald-600/50 border border-emerald-500/40 text-emerald-300 font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>WhatsApp</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <a
                href={tweetUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2 rounded-xl bg-sky-600/30 hover:bg-sky-600/50 border border-sky-500/40 text-sky-300 font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Post on X</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
