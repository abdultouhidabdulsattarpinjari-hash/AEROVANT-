/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { TopBar, BottomNav } from './components/Navigation';
import { SplashScreen, WelcomeScreen, LanguageSelectScreen, AuthScreen } from './components/SplashAndWelcome';
import { HomeScreen } from './components/HomeScreen';
import { LanguageLessonScreen } from './components/LanguageLesson';
import { SpeakingLessonScreen } from './components/SpeakingLesson';
import { ChessAcademyScreen } from './components/ChessAcademy';
import { MathAcademyScreen } from './components/MathAcademy';
import { MusicAcademyScreen } from './components/MusicAcademy';
import { AITutorScreen } from './components/AITutorScreen';
import { LeaderboardScreen } from './components/LeaderboardScreen';
import { ShopScreen } from './components/ShopScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { FocusModeScreen } from './components/FocusModeScreen';
import { AdminPanelScreen } from './components/AdminPanel';
import { CourseCatalogScreen } from './components/CourseCatalogScreen';
import { RewardModal } from './components/RewardModal';
import { AchievementModal } from './components/AchievementModal';
import { PaymentVerificationModal } from './components/PaymentVerificationModal';
import { LanguagePairModal } from './components/LanguagePairModal';
import { AppOpenAd } from './components/ads/AppOpenAd';
import { InterstitialAd } from './components/ads/InterstitialAd';
import { RewardedAdModal } from './components/ads/RewardedAdModal';
import { AdMobInspectorModal } from './components/ads/AdMobInspectorModal';

const MainRouter: React.FC = () => {
  const { currentScreen, showLanguagePairModal, setShowLanguagePairModal } = useApp();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white flex flex-col font-sans transition-colors">
      <TopBar />
      <main className="flex-1 w-full">
        {currentScreen === 'splash' && <SplashScreen />}
        {currentScreen === 'welcome' && <WelcomeScreen />}
        {currentScreen === 'language-select' && <LanguageSelectScreen />}
        {currentScreen === 'auth' && <AuthScreen />}
        {currentScreen === 'home' && <HomeScreen />}
        {currentScreen === 'lesson' && <LanguageLessonScreen />}
        {currentScreen === 'speaking' && <SpeakingLessonScreen />}
        {currentScreen === 'chess' && <ChessAcademyScreen />}
        {currentScreen === 'math' && <MathAcademyScreen />}
        {currentScreen === 'music' && <MusicAcademyScreen />}
        {currentScreen === 'ai-tutor' && <AITutorScreen />}
        {currentScreen === 'leaderboard' && <LeaderboardScreen />}
        {currentScreen === 'shop' && <ShopScreen />}
        {currentScreen === 'profile' && <ProfileScreen />}
        {currentScreen === 'settings' && <SettingsScreen />}
        {currentScreen === 'focus-mode' && <FocusModeScreen />}
        {currentScreen === 'admin' && <AdminPanelScreen />}
        {currentScreen === 'course-catalog' && <CourseCatalogScreen />}
      </main>
      <BottomNav />
      <RewardModal />
      <AchievementModal />
      <PaymentVerificationModal />
      <LanguagePairModal
        isOpen={showLanguagePairModal}
        onClose={() => setShowLanguagePairModal(false)}
      />
      <AppOpenAd />
      <InterstitialAd />
      <RewardedAdModal />
      <AdMobInspectorModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainRouter />
    </AppProvider>
  );
}
