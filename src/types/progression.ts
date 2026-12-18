export const STORAGE_SCHEMA_VERSION = 1;

export interface LevelCompletionRecord {
  levelId: string;
  completedAt: string; // ISO string
  starsEarned: number;
  bestScore: number; // 0..1
  attempts: number;
  hintsUsed: number;
  strokeCount: number;
}

export interface DailyChallengeRecord {
  dateKey: string; // YYYY-MM-DD in UTC
  levelId: string;
  completedAt: string;
  starsEarned: number;
  attempts: number;
  hintsUsed: number;
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  iconName: string;
  target: number;
}

export interface CosmeticTheme {
  id: string;
  name: string;
  description: string;
  inkColor: string;
  inkWidth: number;
  canvasTint: string;
  unlockStarsRequired: number;
}

export interface UserPreferences {
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  reducedMotion: boolean;
  darkMode: 'system' | 'light' | 'dark';
  hasSeenTutorial: boolean;
  consentGiven: boolean;
}

export interface PlayerProgressState {
  schemaVersion: number;
  currentLevelId: string;
  totalStars: number;
  completedLevels: Record<string, LevelCompletionRecord>;
  unlockedChapters: string[];
  unlockedAchievements: string[];
  unlockedCosmetics: string[];
  selectedCosmeticId: string;
  dailyHistory: Record<string, DailyChallengeRecord>;
  currentDailyStreak: number;
  bestDailyStreak: number;
  totalStrokesDrawn: number;
  totalHintsUsed: number;
  lastUpdatedAt: string;
}
