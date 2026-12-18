import {
  exportProgressBackup,
  migrateAndSanitizeProgress,
  parseProgressBackup,
} from '@/store/migrations';
import { useProgressStore } from '@/store/useProgressStore';
import { useMonetizationStore } from '@/store/useMonetizationStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { adService } from '@/services/adService';
import { purchaseService } from '@/services/purchaseService';

describe('Progression, Persistence, Daily Challenge & Monetization', () => {
  beforeEach(() => {
    useProgressStore.getState().resetProgress();
    useSettingsStore.getState().resetSettings();
    useMonetizationStore.getState().revokeAdFreeForTest();
  });

  it('prevents duplicate star rewards when replaying a completed level', () => {
    const store = useProgressStore.getState();
    const first = store.recordLevelCompletion({
      levelId: 'mp-01-mug',
      baseStars: 2,
      score: 0.9,
      attempts: 1,
      hintsUsed: 0,
      strokeCount: 1,
    });
    expect(first.newStarsEarned).toBe(2);
    expect(useProgressStore.getState().totalStars).toBe(2);

    const replay = useProgressStore.getState().recordLevelCompletion({
      levelId: 'mp-01-mug',
      baseStars: 2,
      score: 0.95,
      attempts: 1,
      hintsUsed: 0,
      strokeCount: 1,
    });
    expect(replay.newStarsEarned).toBe(0);
    expect(useProgressStore.getState().totalStars).toBe(2);
  });

  it('tracks daily challenge streaks and prevents duplicate daily rewards', () => {
    const d1 = useProgressStore.getState().recordDailyCompletion({
      dateKey: '2026-12-17',
      levelId: 'mp-01-mug',
      baseStars: 3,
      attempts: 1,
      hintsUsed: 0,
    });
    expect(d1.alreadyCompleted).toBe(false);
    expect(d1.starsEarned).toBe(3);

    const dup = useProgressStore.getState().recordDailyCompletion({
      dateKey: '2026-12-17',
      levelId: 'mp-01-mug',
      baseStars: 3,
      attempts: 1,
      hintsUsed: 0,
    });
    expect(dup.alreadyCompleted).toBe(true);
    expect(dup.starsEarned).toBe(0);

    useProgressStore.getState().recordDailyCompletion({
      dateKey: '2026-12-18',
      levelId: 'mp-02-bike',
      baseStars: 3,
      attempts: 1,
      hintsUsed: 0,
    });
    expect(useProgressStore.getState().currentDailyStreak).toBe(2);
  });

  it('safely migrates corrupted storage data and supports JSON backup/restore', () => {
    const corrupted = migrateAndSanitizeProgress({
      totalStars: -500,
      currentLevelId: '',
      selectedCosmeticId: 'non-existent-theme',
    });
    expect(corrupted.totalStars).toBe(0);
    expect(corrupted.selectedCosmeticId).toBe('ink-charcoal');

    useProgressStore.getState().recordLevelCompletion({
      levelId: 'mp-01-mug',
      baseStars: 3,
      score: 1,
      attempts: 1,
      hintsUsed: 0,
      strokeCount: 1,
    });
    const backup = exportProgressBackup(useProgressStore.getState());
    useProgressStore.getState().resetProgress();
    expect(useProgressStore.getState().totalStars).toBe(0);

    const restored = parseProgressBackup(backup);
    expect(restored).not.toBeNull();
    useProgressStore.getState().restoreProgress(restored!);
    expect(useProgressStore.getState().totalStars).toBe(3);
  });

  it('never shows interstitials while drawing and respects Ad-Free purchases', async () => {
    useSettingsStore.getState().setHasSeenTutorial(true);
    for (let i = 0; i < 4; i++) {
      useMonetizationStore.getState().recordNaturalLevelTransition();
    }
    expect(adService.canShowInterstitial(true)).toBe(false);
    expect(adService.canShowInterstitial(false)).toBe(true);

    const buy = await purchaseService.purchasePremiumAdFree();
    expect(buy.isAdFree).toBe(true);
    expect(adService.canShowInterstitial(false)).toBe(false);

    const restore = await purchaseService.restorePurchases();
    expect(restore.isAdFree).toBe(true);
  });
});
