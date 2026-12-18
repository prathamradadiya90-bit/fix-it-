import { ChapterDefinition, LevelDefinition } from '@/types/level';
import { CHAPTERS } from './chapters';
import { MISSING_PART_LEVELS } from './data/missingPartLevels';
import { CONNECT_REPAIR_LEVELS } from './data/connectRepairLevels';
import { DRAW_RESCUE_LEVELS } from './data/drawRescueLevels';
import { THINK_DIFFERENTLY_LEVELS } from './data/thinkDifferentlyLevels';

const chapterOrderMap = new Map<string, number>(
  CHAPTERS.map((ch) => [ch.id, ch.order])
);

export const LEVELS: LevelDefinition[] = [
  ...MISSING_PART_LEVELS,
  ...CONNECT_REPAIR_LEVELS,
  ...DRAW_RESCUE_LEVELS,
  ...THINK_DIFFERENTLY_LEVELS,
].sort((a, b) => {
  const chA = chapterOrderMap.get(a.chapterId) ?? 999;
  const chB = chapterOrderMap.get(b.chapterId) ?? 999;
  if (chA !== chB) return chA - chB;
  return a.order - b.order;
});

export { CHAPTERS };

const levelMap = new Map<string, LevelDefinition>(LEVELS.map((l) => [l.id, l]));

export function getLevelById(id: string): LevelDefinition | undefined {
  return levelMap.get(id);
}

export function getChapterById(id: string): ChapterDefinition | undefined {
  return CHAPTERS.find((c) => c.id === id);
}

export function getLevelsByChapter(chapterId: string): LevelDefinition[] {
  return LEVELS.filter((l) => l.chapterId === chapterId).sort((a, b) => a.order - b.order);
}

export function getNextLevel(currentLevelId: string): LevelDefinition | undefined {
  const idx = LEVELS.findIndex((l) => l.id === currentLevelId);
  if (idx === -1 || idx + 1 >= LEVELS.length) return undefined;
  return LEVELS[idx + 1];
}

/**
 * Returns today's UTC date key in YYYY-MM-DD format.
 * Documented timezone policy: Daily Challenge resets at 00:00 UTC for all players
 * so streaks and challenge history remain consistent offline and across travel.
 */
export function getUtcDateKey(date: Date = new Date()): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Deterministic hash from YYYY-MM-DD date key to select a Daily Challenge level.
 */
export function getDailyChallengeLevel(dateKey: string = getUtcDateKey()): LevelDefinition {
  let hash = 2166136261;
  for (let i = 0; i < dateKey.length; i++) {
    hash ^= dateKey.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const index = Math.abs(hash) % LEVELS.length;
  return LEVELS[index];
}
