import { LEVELS, CHAPTERS, getDailyChallengeLevel } from '@/levels/catalog';
import { validateLevelCatalog } from '@/levels/levelValidator';

describe('Level Catalog & Automated Validator', () => {
  it('contains at least 100 original levels across 10 chapters', () => {
    expect(CHAPTERS.length).toBe(10);
    expect(LEVELS.length).toBeGreaterThanOrEqual(100);
  });

  it('has expected mode distribution (35 missing_part, 25 connect_repair, 20 draw_rescue, 20 think_differently)', () => {
    const counts = LEVELS.reduce<Record<string, number>>((acc, l) => {
      acc[l.puzzleType] = (acc[l.puzzleType] ?? 0) + 1;
      return acc;
    }, {});
    expect(counts.missing_part).toBe(35);
    expect(counts.connect_repair).toBe(25);
    expect(counts.draw_rescue).toBe(20);
    expect(counts.think_differently).toBe(20);
  });

  it('passes automated level schema and solution fixture validation for every level', () => {
    const result = validateLevelCatalog(LEVELS);
    if (!result.valid) {
      console.error('Level validation issues:', result.issues);
    }
    expect(result.issues.filter((i) => i.severity === 'error')).toEqual([]);
    expect(result.valid).toBe(true);
  });

  it('selects deterministic daily challenge levels by UTC date key', () => {
    const a1 = getDailyChallengeLevel('2026-12-18');
    const a2 = getDailyChallengeLevel('2026-12-18');
    const b = getDailyChallengeLevel('2026-12-19');
    expect(a1.id).toBe(a2.id);
    expect(a1.id).not.toBe(b.id);
  });
});
