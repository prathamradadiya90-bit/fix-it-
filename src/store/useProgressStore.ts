import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  computeConsecutiveDayStreak,
  computeStarsForAttempt,
  computeUnlockedAchievements,
  computeUnlockedChapters,
  computeUnlockedCosmetics,
} from '@/engine/progression/rules';
import { getNextLevel } from '@/levels/catalog';
import {
  DailyChallengeRecord,
  LevelCompletionRecord,
  PlayerProgressState,
} from '@/types/progression';
import {
  createInitialProgressState,
  migrateAndSanitizeProgress,
} from './migrations';

interface ProgressActions {
  recordLevelCompletion: (params: {
    levelId: string;
    baseStars: number;
    score: number;
    attempts: number;
    hintsUsed: number;
    strokeCount: number;
  }) => { newStarsEarned: number; newlyUnlockedAchievements: string[] };
  recordDailyCompletion: (params: {
    dateKey: string;
    levelId: string;
    baseStars: number;
    attempts: number;
    hintsUsed: number;
  }) => { alreadyCompleted: boolean; starsEarned: number };
  setCurrentLevel: (levelId: string) => void;
  selectCosmetic: (cosmeticId: string) => boolean;
  addStrokesDrawn: (count: number) => void;
  addHintsUsed: (count: number) => void;
  restoreProgress: (nextState: PlayerProgressState) => void;
  resetProgress: () => void;
}

export type ProgressStore = PlayerProgressState & ProgressActions;

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      ...createInitialProgressState(),

      recordLevelCompletion: ({
        levelId,
        baseStars,
        score,
        attempts,
        hintsUsed,
        strokeCount,
      }) => {
        const state = get();
        const existing = state.completedLevels[levelId];
        const starsThisRun = computeStarsForAttempt(baseStars, hintsUsed);

        // Prevent duplicate stars on replay: only award the delta if improved!
        const prevStars = existing?.starsEarned ?? 0;
        const bestStars = Math.max(prevStars, starsThisRun);
        const newStarsEarned = Math.max(0, bestStars - prevStars);

        const record: LevelCompletionRecord = {
          levelId,
          completedAt: existing?.completedAt ?? new Date().toISOString(),
          starsEarned: bestStars,
          bestScore: Math.max(existing?.bestScore ?? 0, score),
          attempts: (existing?.attempts ?? 0) + attempts,
          hintsUsed: existing ? Math.min(existing.hintsUsed, hintsUsed) : hintsUsed,
          strokeCount: existing
            ? Math.min(existing.strokeCount, strokeCount)
            : strokeCount,
        };

        const updatedCompleted = {
          ...state.completedLevels,
          [levelId]: record,
        };
        const updatedStars = state.totalStars + newStarsEarned;
        const nextLevel = getNextLevel(levelId);

        const draftState: PlayerProgressState = {
          ...state,
          currentLevelId: nextLevel?.id ?? levelId,
          totalStars: updatedStars,
          completedLevels: updatedCompleted,
          unlockedChapters: computeUnlockedChapters(updatedStars),
          unlockedCosmetics: computeUnlockedCosmetics(updatedStars),
          lastUpdatedAt: new Date().toISOString(),
        };

        const updatedAchievements = computeUnlockedAchievements(draftState);
        const newlyUnlockedAchievements = updatedAchievements.filter(
          (id) => !state.unlockedAchievements.includes(id)
        );
        draftState.unlockedAchievements = updatedAchievements;

        set(draftState);
        return { newStarsEarned, newlyUnlockedAchievements };
      },

      recordDailyCompletion: ({
        dateKey,
        levelId,
        baseStars,
        attempts,
        hintsUsed,
      }) => {
        const state = get();
        if (state.dailyHistory[dateKey]) {
          // Prevent duplicate daily rewards
          return { alreadyCompleted: true, starsEarned: 0 };
        }

        const starsEarned = computeStarsForAttempt(baseStars, hintsUsed);
        const record: DailyChallengeRecord = {
          dateKey,
          levelId,
          completedAt: new Date().toISOString(),
          starsEarned,
          attempts,
          hintsUsed,
        };

        const updatedHistory = {
          ...state.dailyHistory,
          [dateKey]: record,
        };
        const streak = computeConsecutiveDayStreak(state.dailyHistory, dateKey);
        const bestStreak = Math.max(state.bestDailyStreak, streak);
        const updatedStars = state.totalStars + starsEarned;

        const draftState: PlayerProgressState = {
          ...state,
          totalStars: updatedStars,
          dailyHistory: updatedHistory,
          currentDailyStreak: streak,
          bestDailyStreak: bestStreak,
          unlockedChapters: computeUnlockedChapters(updatedStars),
          unlockedCosmetics: computeUnlockedCosmetics(updatedStars),
          lastUpdatedAt: new Date().toISOString(),
        };
        draftState.unlockedAchievements = computeUnlockedAchievements(draftState);

        set(draftState);
        return { alreadyCompleted: false, starsEarned };
      },

      setCurrentLevel: (levelId) =>
        set({ currentLevelId: levelId, lastUpdatedAt: new Date().toISOString() }),

      selectCosmetic: (cosmeticId) => {
        const state = get();
        if (!state.unlockedCosmetics.includes(cosmeticId)) {
          return false;
        }
        set({ selectedCosmeticId: cosmeticId, lastUpdatedAt: new Date().toISOString() });
        return true;
      },

      addStrokesDrawn: (count) =>
        set((s) => ({
          totalStrokesDrawn: s.totalStrokesDrawn + Math.max(0, count),
        })),

      addHintsUsed: (count) =>
        set((s) => ({
          totalHintsUsed: s.totalHintsUsed + Math.max(0, count),
        })),

      restoreProgress: (nextState) =>
        set(migrateAndSanitizeProgress(nextState)),

      resetProgress: () => set(createInitialProgressState()),
    }),
    {
      name: 'fixit-progress-storage',
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
      migrate: (persistedState) => migrateAndSanitizeProgress(persistedState),
    }
  )
);
