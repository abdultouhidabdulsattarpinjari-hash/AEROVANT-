import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  ScreenType,
  UserProfile,
  LanguageInfo,
  Achievement,
  CourseLesson,
  PaymentOrder,
  AdRewardType,
} from '../types';
import {
  ALL_LANGUAGES,
  MASTER_ACHIEVEMENTS,
  getLessonsForLanguagePair,
} from '../data/mockContent';
import { soundFx } from '../services/sound';

interface AppContextType {
  currentScreen: ScreenType;
  navigateTo: (screen: ScreenType) => void;
  user: UserProfile;
  selectedLanguage: LanguageInfo;
  sourceLanguage: LanguageInfo;
  selectLanguage: (langId: string) => void;
  setSourceLanguage: (langId: string) => void;
  setLanguagePair: (sourceId: string, targetId: string) => void;
  swapLanguages: () => void;
  showLanguagePairModal: boolean;
  setShowLanguagePairModal: (show: boolean) => void;
  currentLessons: CourseLesson[];
  addXP: (amount: number) => void;
  addGems: (amount: number) => void;
  useHeart: () => boolean;
  refillHearts: () => void;
  completeLesson: (lessonId: string, earnedXP: number) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  toggleSound: () => void;
  loginUser: (email: string, name?: string) => void;
  registerUser: (name: string, email: string) => void;
  logoutUser: () => void;
  activatePremium: (unlimitedHearts?: boolean) => void;
  showRewardModal: boolean;
  rewardDetails: { title: string; xp: number; gems: number } | null;
  closeRewardModal: () => void;
  unlockedAchievement: Achievement | null;
  closeAchievementModal: () => void;
  unlockAchievement: (badgeId: string) => boolean;
  achievementsHistory: Record<string, string>;
  allAchievements: Achievement[];
  // Real-time Payment & Order Verification
  activePaymentOrder: PaymentOrder | null;
  setActivePaymentOrder: (order: PaymentOrder | null) => void;
  submitPaymentOrder: (orderData: Partial<PaymentOrder>) => Promise<{ success: boolean; order?: PaymentOrder; error?: string }>;
  checkOrderStatus: (orderId: string) => Promise<PaymentOrder | null>;
  approvedModalOrder: PaymentOrder | null;
  closeApprovedModal: () => void;
  // AdMob integration & test ads
  adsEnabled: boolean;
  showAppOpenAd: boolean;
  triggerAppOpenAd: () => void;
  closeAppOpenAd: () => void;
  showInterstitialAd: boolean;
  triggerInterstitialAd: (onClosed?: () => void) => void;
  closeInterstitialAd: () => void;
  rewardedAdState: { isOpen: boolean; rewardType: AdRewardType; amount: number; label: string; onGranted?: () => void } | null;
  triggerRewardedAd: (rewardType: AdRewardType, amount: number, label: string, onGranted?: () => void) => void;
  closeRewardedAd: () => void;
  claimRewardedAd: () => void;
  showAdInspector: boolean;
  setShowAdInspector: (show: boolean) => void;
  adMetrics: { impressions: number; rewardsClaimed: number };
  incrementAdImpression: () => void;
}

const DEFAULT_USER: UserProfile = {
  id: 'user_aerovant_01',
  name: 'Alex Rivera',
  email: 'alex@aerovant.app',
  avatar: '👨‍🎓',
  xp: 850,
  gems: 120,
  hearts: 5,
  maxHearts: 5,
  streak: 12,
  lastActiveDate: new Date().toISOString(),
  isPremium: false,
  unlimitedHearts: false,
  dailyGoalMinutes: 15,
  dailyLessonsCompleted: 3,
  dailyGoalTarget: 5,
  selectedLanguage: 'en',
  sourceLanguage: 'hi',
  learningLanguages: ['en', 'hi', 'te', 'ar', 'ur', 'ta', 'es', 'fr'],
  level: 'Beginner',
  role: 'user',
  soundEnabled: true,
  hapticEnabled: true,
  focusModeMinutes: 0,
  badges: ['quick_starter', 'streak_7', 'polyglot_novice'],
  completedLessonIds: [],
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load state from localStorage if available
  const [currentScreen, setCurrentScreen] = useState<ScreenType>(() => {
    if (typeof window !== 'undefined') {
      const savedScreen = localStorage.getItem('aerovant_screen');
      if (savedScreen) return savedScreen as ScreenType;
    }
    return 'splash';
  });

  const [user, setUser] = useState<UserProfile>(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('aerovant_user');
      if (savedUser) {
        try {
          return { ...DEFAULT_USER, ...JSON.parse(savedUser) };
        } catch {}
      }
    }
    return DEFAULT_USER;
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('aerovant_dark_mode') === 'true';
    }
    return false;
  });

  const [showRewardModal, setShowRewardModal] = useState(false);
  const [rewardDetails, setRewardDetails] = useState<{ title: string; xp: number; gems: number } | null>(null);

  const [unlockedAchievement, setUnlockedAchievement] = useState<Achievement | null>(null);
  const [achievementsHistory, setAchievementsHistory] = useState<Record<string, string>>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('aerovant_achievements_history');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {}
      }
    }
    return {
      quick_starter: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      streak_7: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    };
  });

  // Real-time Payment & Order Verification State
  const [activePaymentOrder, setActivePaymentOrder] = useState<PaymentOrder | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('aerovant_active_order');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {}
      }
    }
    return null;
  });
  const [approvedModalOrder, setApprovedModalOrder] = useState<PaymentOrder | null>(null);

  // AdMob State
  const [showAppOpenAd, setShowAppOpenAd] = useState(false);
  const [showInterstitialAd, setShowInterstitialAd] = useState(false);
  const interstitialCallbackRef = useRef<(() => void) | undefined>(undefined);
  const [rewardedAdState, setRewardedAdState] = useState<{
    isOpen: boolean;
    rewardType: AdRewardType;
    amount: number;
    label: string;
    onGranted?: () => void;
  } | null>(null);
  const [showAdInspector, setShowAdInspector] = useState(false);
  const [showLanguagePairModal, setShowLanguagePairModal] = useState(false);
  const [adMetrics, setAdMetrics] = useState<{ impressions: number; rewardsClaimed: number }>({
    impressions: 14,
    rewardsClaimed: 3,
  });

  const adsEnabled = !user.isPremium;

  // Sync dark mode class on <html>
  useEffect(() => {
    if (typeof document !== 'undefined') {
      if (isDarkMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('aerovant_dark_mode', 'true');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('aerovant_dark_mode', 'false');
      }
    }
  }, [isDarkMode]);

  // Persist user and screen
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('aerovant_user', JSON.stringify(user));
      localStorage.setItem('aerovant_screen', currentScreen);
    }
  }, [user, currentScreen]);

  // Persist active payment order
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (activePaymentOrder) {
        localStorage.setItem('aerovant_active_order', JSON.stringify(activePaymentOrder));
      } else {
        localStorage.removeItem('aerovant_active_order');
      }
    }
  }, [activePaymentOrder]);

  // Real-time background poller for active payment order
  useEffect(() => {
    if (!activePaymentOrder || activePaymentOrder.status !== 'pending') return;

    const intervalId = setInterval(async () => {
      try {
        const res = await fetch(`/api/payment/order/${activePaymentOrder.id}`);
        if (!res.ok) return;
        const data = await res.json();
        if (data.success && data.order) {
          const updated: PaymentOrder = data.order;
          if (updated.status !== activePaymentOrder.status) {
            setActivePaymentOrder(updated);

            if (updated.status === 'approved') {
              // REAL-TIME UNLOCK!
              activatePremium(true);
              setApprovedModalOrder(updated);
              soundFx.xpFanfare();
              confetti({
                particleCount: 120,
                spread: 100,
                origin: { y: 0.5 },
                colors: ['#249BFA', '#24C76A', '#FFAD36', '#8058E8', '#FFD700'],
              });
            } else if (updated.status === 'rejected') {
              soundFx.incorrect();
            }
          }
        }
      } catch (err) {
        // Polling network blip, continue
      }
    }, 2000);

    return () => clearInterval(intervalId);
  }, [activePaymentOrder]);

  const navigateTo = (screen: ScreenType) => {
    if (user.soundEnabled) soundFx.click();
    setCurrentScreen(screen);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Language pair calculation
  const sourceLanguage =
    ALL_LANGUAGES.find((l) => l.id === user.sourceLanguage) ||
    ALL_LANGUAGES.find((l) => l.id === 'hi') ||
    ALL_LANGUAGES[0];

  const selectedLanguage =
    ALL_LANGUAGES.find((l) => l.id === user.selectedLanguage) ||
    ALL_LANGUAGES.find((l) => l.id === 'en') ||
    ALL_LANGUAGES[0];

  const currentLessons = getLessonsForLanguagePair(
    user.sourceLanguage || 'hi',
    user.selectedLanguage || 'en'
  );

  const selectLanguage = (langId: string) => {
    setUser((prev) => ({
      ...prev,
      selectedLanguage: langId,
      learningLanguages: prev.learningLanguages.includes(langId)
        ? prev.learningLanguages
        : [...prev.learningLanguages, langId],
    }));
  };

  const setSourceLanguage = (langId: string) => {
    setUser((prev) => ({
      ...prev,
      sourceLanguage: langId,
    }));
  };

  const setLanguagePair = (sourceId: string, targetId: string) => {
    setUser((prev) => ({
      ...prev,
      sourceLanguage: sourceId,
      selectedLanguage: targetId,
      learningLanguages: prev.learningLanguages.includes(targetId)
        ? prev.learningLanguages
        : [...prev.learningLanguages, targetId],
    }));
  };

  const swapLanguages = () => {
    soundFx.click();
    setUser((prev) => ({
      ...prev,
      sourceLanguage: prev.selectedLanguage,
      selectedLanguage: prev.sourceLanguage,
    }));
  };

  const addXP = (amount: number) => {
    setUser((prev) => ({
      ...prev,
      xp: prev.xp + amount,
    }));
  };

  const addGems = (amount: number) => {
    setUser((prev) => ({
      ...prev,
      gems: prev.gems + amount,
    }));
  };

  const useHeart = (): boolean => {
    if (user.unlimitedHearts || user.isPremium) return true;
    if (user.hearts <= 0) return false;
    setUser((prev) => ({
      ...prev,
      hearts: Math.max(0, prev.hearts - 1),
    }));
    return true;
  };

  const refillHearts = () => {
    setUser((prev) => ({
      ...prev,
      hearts: prev.maxHearts,
    }));
  };

  const completeLesson = (lessonId: string, earnedXP: number) => {
    if (user.soundEnabled) soundFx.xpFanfare();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#249BFA', '#24C76A', '#FFAD36', '#8058E8'],
    });

    setUser((prev) => {
      const alreadyCompleted = prev.completedLessonIds.includes(lessonId);
      const newStreak = prev.streak + (alreadyCompleted ? 0 : 1);
      const newDailyCount = Math.min(prev.dailyGoalTarget, prev.dailyLessonsCompleted + 1);

      return {
        ...prev,
        xp: prev.xp + earnedXP,
        gems: prev.gems + 15,
        streak: newStreak,
        dailyLessonsCompleted: newDailyCount,
        completedLessonIds: alreadyCompleted
          ? prev.completedLessonIds
          : [...prev.completedLessonIds, lessonId],
      };
    });

    setRewardDetails({
      title: 'Lesson Mastered!',
      xp: earnedXP,
      gems: 15,
    });
    setShowRewardModal(true);

    // If free user, occasionally show interstitial ad after lesson
    if (!user.isPremium && Math.random() > 0.4) {
      setTimeout(() => {
        triggerInterstitialAd();
      }, 1500);
    }
  };

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

  const toggleSound = () => {
    setUser((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const loginUser = (email: string, name?: string) => {
    setUser((prev) => ({
      ...prev,
      email,
      name: name || (email.split('@')[0] || 'Learner'),
      role: email.includes('admin') ? 'admin' : 'user',
    }));
    navigateTo('home');
  };

  const registerUser = (name: string, email: string) => {
    setUser((prev) => ({
      ...prev,
      name,
      email,
      role: email.includes('admin') ? 'admin' : 'user',
      xp: 100, // Welcome bonus
      gems: 50,
    }));
    navigateTo('language-select');
  };

  const logoutUser = () => {
    setUser(DEFAULT_USER);
    navigateTo('welcome');
  };

  const activatePremium = (unlimitedHearts: boolean = true) => {
    setUser((prev) => ({
      ...prev,
      isPremium: true,
      unlimitedHearts,
      hearts: 999,
    }));
  };

  const closeRewardModal = () => {
    setShowRewardModal(false);
    setRewardDetails(null);
  };

  const unlockAchievement = (badgeId: string): boolean => {
    if (user.badges.includes(badgeId)) return false;
    const target = MASTER_ACHIEVEMENTS.find((a) => a.id === badgeId);
    if (!target) return false;

    const now = new Date().toISOString();
    const updatedBadges = [...user.badges, badgeId];
    const updatedHistory = { ...achievementsHistory, [badgeId]: now };

    setUser((prev) => ({
      ...prev,
      badges: updatedBadges,
      xp: prev.xp + target.xpReward,
      gems: prev.gems + target.gemsReward,
    }));

    setAchievementsHistory(updatedHistory);
    if (typeof window !== 'undefined') {
      localStorage.setItem('aerovant_achievements_history', JSON.stringify(updatedHistory));
    }

    if (typeof window !== 'undefined') {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#FFAD36', '#249BFA', '#24C76A', '#8058E8', '#FFD700'],
      });
    }

    if (user.soundEnabled) {
      soundFx.xpFanfare();
    }

    setUnlockedAchievement(target);
    return true;
  };

  const closeAchievementModal = () => {
    setUnlockedAchievement(null);
  };

  // Submit payment order for real-time verification
  const submitPaymentOrder = async (orderData: Partial<PaymentOrder>): Promise<{ success: boolean; order?: PaymentOrder; error?: string }> => {
    try {
      const payload = {
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        ...orderData,
      };

      const res = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success && data.order) {
        setActivePaymentOrder(data.order);
        return { success: true, order: data.order };
      } else {
        return { success: false, error: data.error || 'Failed to submit payment order' };
      }
    } catch (err: unknown) {
      return { success: false, error: err instanceof Error ? err.message : 'Network error submitting order' };
    }
  };

  const checkOrderStatus = async (orderId: string): Promise<PaymentOrder | null> => {
    try {
      const res = await fetch(`/api/payment/order/${orderId}`);
      if (!res.ok) return null;
      const data = await res.json();
      if (data.success && data.order) {
        return data.order;
      }
    } catch {}
    return null;
  };

  const closeApprovedModal = () => {
    setApprovedModalOrder(null);
  };

  // AdMob Triggers & Handlers
  const incrementAdImpression = () => {
    setAdMetrics((prev) => ({ ...prev, impressions: prev.impressions + 1 }));
  };

  const triggerAppOpenAd = () => {
    if (user.isPremium) return;
    incrementAdImpression();
    setShowAppOpenAd(true);
  };

  const closeAppOpenAd = () => {
    setShowAppOpenAd(false);
  };

  const triggerInterstitialAd = (onClosed?: () => void) => {
    if (user.isPremium) {
      if (onClosed) onClosed();
      return;
    }
    incrementAdImpression();
    interstitialCallbackRef.current = onClosed;
    setShowInterstitialAd(true);
  };

  const closeInterstitialAd = () => {
    setShowInterstitialAd(false);
    if (interstitialCallbackRef.current) {
      interstitialCallbackRef.current();
      interstitialCallbackRef.current = undefined;
    }
  };

  const triggerRewardedAd = (rewardType: AdRewardType, amount: number, label: string, onGranted?: () => void) => {
    incrementAdImpression();
    setRewardedAdState({
      isOpen: true,
      rewardType,
      amount,
      label,
      onGranted,
    });
  };

  const closeRewardedAd = () => {
    setRewardedAdState(null);
  };

  const claimRewardedAd = () => {
    if (!rewardedAdState) return;
    const { rewardType, amount, onGranted } = rewardedAdState;

    if (rewardType === 'heart') {
      setUser((prev) => ({ ...prev, hearts: Math.min(prev.maxHearts, prev.hearts + amount) }));
    } else if (rewardType === 'gems') {
      addGems(amount);
    } else if (rewardType === 'xp') {
      addXP(amount);
    }

    setAdMetrics((prev) => ({ ...prev, rewardsClaimed: prev.rewardsClaimed + 1 }));
    soundFx.xpFanfare();
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#24C76A', '#FFAD36', '#249BFA'],
    });

    if (onGranted) onGranted();
    setRewardedAdState(null);
  };

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        navigateTo,
        user,
        selectedLanguage,
        sourceLanguage,
        selectLanguage,
        setSourceLanguage,
        setLanguagePair,
        swapLanguages,
        showLanguagePairModal,
        setShowLanguagePairModal,
        currentLessons,
        addXP,
        addGems,
        useHeart,
        refillHearts,
        completeLesson,
        isDarkMode,
        toggleDarkMode,
        toggleSound,
        loginUser,
        registerUser,
        logoutUser,
        activatePremium,
        showRewardModal,
        rewardDetails,
        closeRewardModal,
        unlockedAchievement,
        closeAchievementModal,
        unlockAchievement,
        achievementsHistory,
        allAchievements: MASTER_ACHIEVEMENTS,
        // Payment & Verification
        activePaymentOrder,
        setActivePaymentOrder,
        submitPaymentOrder,
        checkOrderStatus,
        approvedModalOrder,
        closeApprovedModal,
        // AdMob Ads
        adsEnabled,
        showAppOpenAd,
        triggerAppOpenAd,
        closeAppOpenAd,
        showInterstitialAd,
        triggerInterstitialAd,
        closeInterstitialAd,
        rewardedAdState,
        triggerRewardedAd,
        closeRewardedAd,
        claimRewardedAd,
        showAdInspector,
        setShowAdInspector,
        adMetrics,
        incrementAdImpression,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
