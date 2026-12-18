import { LEVELS } from '@/levels/catalog';
import {
  PlayerProgressState,
  STORAGE_SCHEMA_VERSION,
  UserPreferences,
} from '@/types/progression';
import {
  computeUnlockedAchievements,
  computeUnlockedChapters,
  computeUnlockedCosmetics,
} from '@/engine/progression/rules';

export function createInitialProgressState(): PlayerProgressState {
  return {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    currentLevelId: LEVELS[0]?.id ?? 'mp-01-mug',
    totalStars: 0,
    completedLevels: {},
    unlockedChapters: ['ch-01-everyday'],
    unlockedAchievements: [],
    unlockedCosmetics: ['ink-charcoal'],
    selectedCosmeticId: 'ink-charcoal',
    dailyHistory: {},
    currentDailyStreak: 0,
    bestDailyStreak: 0,
    totalStrokesDrawn: 0,
    totalHintsUsed: 0,
    lastUpdatedAt: new Date().toISOString(),
  };
}

export function createInitialPreferences(): UserPreferences {
  return {
    soundEnabled: true,
    hapticsEnabled: true,
    reducedMotion: false,
    darkMode: 'system',
    hasSeenTutorial: false,
    consentGiven: false,
  };
}

export function migrateAndSanitizeProgress(raw: unknown): PlayerProgressState {
  const base = createInitialProgressState();
  if (!raw || typeof raw !== 'object') {
    return base;
  }

  const obj = raw as Record<string, unknown>;
  const completedLevels =
    obj.completedLevels && typeof obj.completedLevels === 'object'
      ? (obj.completedLevels as PlayerProgressState['completedLevels'])
      : {};

  const dailyHistory =
    obj.dailyHistory && typeof obj.dailyHistory === 'object'
      ? (obj.dailyHistory as PlayerProgressState['dailyHistory'])
      : {};

  // Recompute totalStars safely from completedLevels + dailyHistory to prevent tampering/negatives
  const levelStars = Object.values(completedLevels).reduce(
    (sum, r) => sum + Math.max(0, Number(r?.starsEarned ?? 0)),
    0
  );
  const dailyStars = Object.values(dailyHistory).reduce(
    (sum, r) => sum + Math.max(0, Number(r?.starsEarned ?? 0)),
    0
  );
  const safeStars = Math.max(0, levelStars + dailyStars);

  const sanitized: PlayerProgressState = {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    currentLevelId:
      typeof obj.currentLevelId === 'string' && obj.currentLevelId.length > 0
        ? obj.currentLevelId
        : base.currentLevelId,
    totalStars: safeStars,
    completedLevels,
    unlockedChapters: computeUnlockedChapters(safeStars),
    unlockedAchievements: Array.isArray(obj.unlockedAchievements)
      ? obj.unlockedAchievements.filter((x): x is string => typeof x === 'string')
      : [],
    unlockedCosmetics: computeUnlockedCosmetics(safeStars),
    selectedCosmeticId:
      typeof obj.selectedCosmeticId === 'string'
        ? obj.selectedCosmeticId
        : base.selectedCosmeticId,
    dailyHistory,
    currentDailyStreak: Math.max(0, Number(obj.currentDailyStreak ?? 0) || 0),
    bestDailyStreak: Math.max(0, Number(obj.bestDailyStreak ?? 0) || 0),
    totalStrokesDrawn: Math.max(0, Number(obj.totalStrokesDrawn ?? 0) || 0),
    totalHintsUsed: Math.max(0, Number(obj.totalHintsUsed ?? 0) || 0),
    lastUpdatedAt:
      typeof obj.lastUpdatedAt === 'string'
        ? obj.lastUpdatedAt
        : new Date().toISOString(),
  };

  if (!sanitized.unlockedCosmetics.includes(sanitized.selectedCosmeticId)) {
    sanitized.selectedCosmeticId = 'ink-charcoal';
  }
  sanitized.unlockedAchievements = computeUnlockedAchievements(sanitized);

  return sanitized;
}

export function exportProgressBackup(state: PlayerProgressState): string {
  return JSON.stringify(
    {
      app: 'FixItDrawAndSolve',
      exportedAt: new Date().toISOString(),
      progress: state,
    },
    null,
    2
  );
}

export function parseProgressBackup(jsonText: string): PlayerProgressState | null {
  try {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object') return null;
    const candidate =
      parsed.app === 'FixItDrawAndSolve' && parsed.progress
        ? parsed.progress
        : parsed;
    if (
      typeof candidate !== 'object' ||
      candidate === null ||
      typeof candidate.schemaVersion !== 'number'
    ) {
      return null;
    }
    return migrateAndSanitizeProgress(candidate);
  } catch {
    return null;
  }
}
