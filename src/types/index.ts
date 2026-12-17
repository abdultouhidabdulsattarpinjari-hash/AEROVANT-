export type ScreenType =
  | 'splash'
  | 'welcome'
  | 'onboarding'
  | 'auth'
  | 'language-select'
  | 'home'
  | 'lesson'
  | 'speaking'
  | 'chess'
  | 'math'
  | 'music'
  | 'ai-tutor'
  | 'leaderboard'
  | 'shop'
  | 'profile'
  | 'settings'
  | 'focus-mode'
  | 'admin'
  | 'course-catalog';

export type UserLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  xp: number;
  gems: number;
  hearts: number;
  maxHearts: number;
  streak: number;
  lastActiveDate: string;
  isPremium: boolean;
  unlimitedHearts: boolean;
  dailyGoalMinutes: number;
  dailyLessonsCompleted: number;
  dailyGoalTarget: number;
  selectedLanguage: string;
  sourceLanguage: string;
  learningLanguages: string[];
  level: UserLevel;
  role: 'user' | 'admin';
  soundEnabled: boolean;
  hapticEnabled: boolean;
  focusModeMinutes: number;
  badges: string[];
  completedLessonIds: string[];
}

export interface LanguageInfo {
  id: string;
  name: string;
  nativeName: string;
  flag: string;
  code: string;
  learnersCount: string;
  totalLessons: number;
  isImplemented: boolean;
}

export interface LanguagePair {
  id: string;
  sourceId: string;
  targetId: string;
  title: string;
  nativeTitle: string;
  flagPair: string;
  description: string;
}

export type QuestionType =
  | 'word-arrange'
  | 'multiple-choice'
  | 'translate'
  | 'listen-select'
  | 'speak';

export interface LessonQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  subPrompt?: string;
  imageIcon?: string;
  correctAnswer: string;
  options?: string[];
  scrambledWords?: string[];
  audioText?: string;
  explanation: string;
}

export interface CourseLesson {
  id: string;
  title: string;
  description: string;
  unit: number;
  xpReward: number;
  icon: string;
  questions: LessonQuestion[];
}

export interface ChessPuzzle {
  id: string;
  title: string;
  fen: string;
  playerColor: 'w' | 'b';
  objective: string;
  solutionMoves: string[]; // e.g. ["Qh7#"] or SAN moves
  hint: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface MathChallenge {
  id: string;
  category: 'Arithmetic' | 'Fractions' | 'Geometry' | 'Algebra' | 'Number Patterns';
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface MusicSong {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  notes: Array<{ note: string; duration: number }>;
  description: string;
}

export interface LeaderboardUser {
  id: string;
  name: string;
  avatar: string;
  xp: number;
  rank: number;
  isCurrentUser?: boolean;
}

export interface ShopItem {
  id: string;
  title: string;
  description: string;
  priceINR: number;
  priceGems?: number;
  type: 'hearts' | 'ads' | 'premium' | 'gems' | 'streak';
  tag?: string;
  badge?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  gemsReward: number;
  category: 'learning' | 'games' | 'streak' | 'ai';
  unlockedAt?: string;
}

export type PaymentMethodType = 'card' | 'upi' | 'play';
export type PaymentStatus = 'pending' | 'approved' | 'rejected';

export interface PaymentOrder {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  planId: string;
  planTitle: string;
  amountINR: number;
  method: PaymentMethodType;
  // Card specific fields
  cardLast4?: string;
  cardBrand?: string;
  cardHolder?: string;
  cardExpiry?: string;
  billingPin?: string;
  // UPI specific fields
  upiId?: string;
  utrNumber?: string;
  // Lifecycle
  status: PaymentStatus;
  rejectionReason?: string;
  createdAt: string;
  verifiedAt?: string;
  adminNotes?: string;
}

export type AdType = 'app-open' | 'interstitial' | 'rewarded' | 'banner';
export type AdRewardType = 'heart' | 'gems' | 'xp' | 'ai-session';

export interface AdRewardInfo {
  type: AdRewardType;
  amount: number;
  label: string;
}


