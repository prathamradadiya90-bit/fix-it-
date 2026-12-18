import { CHAPTERS } from '@/levels/chapters';
import { PlayerProgressState } from '@/types/progression';
import { COSMETIC_THEMES } from './cosmetics';

export function computeUnlockedChapters(totalStars: number): string[] {
  return CHAPTERS.filter((c) => totalStars >= c.unlockStarsRequired).map((c) => c.id);
}

export function computeUnlockedCosmetics(totalStars: number): string[] {
  return COSMETIC_THEMES.filter((t) => totalStars >= t.unlockStarsRequired).map((t) => t.id);
}

export function computeUnlockedAchievements(state: PlayerProgressState): string[] {
  const completedCount = Object.keys(state.completedLevels).length;
  const dailyCount = Object.keys(state.dailyHistory).length;
  const noHintCount = Object.values(state.completedLevels).filter(
    (r) => r.hintsUsed === 0
  ).length;

  const unlocked = new Set<string>(state.unlockedAchievements);

  if (completedCount >= 1) unlocked.add('ach-first-fix');
  if (completedCount >= 10) unlocked.add('ach-ten-fixes');
  if (completedCount >= 25) unlocked.add('ach-twentyfive-fixes');
  if (completedCount >= 50) unlocked.add('ach-fifty-fixes');
  if (completedCount >= 100) unlocked.add('ach-hundred-fixes');
  if (dailyCount >= 1) unlocked.add('ach-daily-first');
  if (state.bestDailyStreak >= 3) unlocked.add('ach-daily-streak-3');
  if (noHintCount >= 10) unlocked.add('ach-no-hints-10');

  return Array.from(unlocked);
}

export function computeStarsForAttempt(
  baseStars: number,
  hintsUsed: number
): number {
  const penalty = hintsUsed >= 3 ? 1 : 0;
  return Math.max(1, baseStars - penalty);
}

export function computeConsecutiveDayStreak(
  dailyHistory: Record<string, unknown>,
  newDateKey: string
): number {
  const keys = new Set(Object.keys(dailyHistory));
  keys.add(newDateKey);

  let streak = 0;
  const [y, m, d] = newDateKey.split('-').map(Number);
  const cursor = new Date(Date.UTC(y, m - 1, d));

  while (true) {
    const k = `${cursor.getUTCFullYear()}-${String(
      cursor.getUTCMonth() + 1
    ).padStart(2, '0')}-${String(cursor.getUTCDate()).padStart(2, '0')}`;
    if (!keys.has(k)) break;
    streak++;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}
