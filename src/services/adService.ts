import { Platform } from 'react-native';
import { useMonetizationStore } from '@/store/useMonetizationStore';
import { useSettingsStore } from '@/store/useSettingsStore';

/**
 * Official Google Mobile Ads Test IDs used in development.
 * Replace production IDs via environment/app config before store release.
 */
export const AD_UNIT_IDS = {
  interstitial: __DEV__
    ? 'ca-app-pub-3940256099942544/1033173712'
    : Platform.select({
        ios: 'ca-app-pub-3940256099942544/4411468910',
        android: 'ca-app-pub-3940256099942544/1033173712',
        default: 'ca-app-pub-3940256099942544/1033173712',
      }),
  rewarded: __DEV__
    ? 'ca-app-pub-3940256099942544/5224354917'
    : Platform.select({
        ios: 'ca-app-pub-3940256099942544/1712485313',
        android: 'ca-app-pub-3940256099942544/5224354917',
        default: 'ca-app-pub-3940256099942544/5224354917',
      }),
};

const INTERSTITIAL_MIN_LEVELS = 3;
const INTERSTITIAL_COOLDOWN_MS = 90_000;

export interface AdResult {
  shown: boolean;
  rewardEarned: boolean;
  error?: string;
}

class AdService {
  private initialized = false;
  private lastFailureAt = 0;
  private readonly retryBackoffMs = 30_000;

  async initialize(): Promise<void> {
    if (this.initialized) return;
    try {
      const mobileAds = await import('react-native-google-mobile-ads');
      if (mobileAds?.default) {
        await mobileAds.default().initialize();
      }
      this.initialized = true;
    } catch {
      // Safe fallback in Expo Go, web, or test environments
      this.initialized = false;
    }
  }

  canShowInterstitial(isActivelyDrawing: boolean): boolean {
    if (isActivelyDrawing) return false;
    const settings = useSettingsStore.getState();
    if (!settings.hasSeenTutorial) return false;

    const mono = useMonetizationStore.getState();
    if (mono.isAdFree) return false;
    if (mono.levelsCompletedSinceInterstitial < INTERSTITIAL_MIN_LEVELS) return false;
    if (Date.now() - mono.lastInterstitialAt < INTERSTITIAL_COOLDOWN_MS) return false;
    if (Date.now() - this.lastFailureAt < this.retryBackoffMs) return false;

    return true;
  }

  async maybeShowInterstitial(isActivelyDrawing: boolean): Promise<AdResult> {
    if (!this.canShowInterstitial(isActivelyDrawing)) {
      return { shown: false, rewardEarned: false };
    }

    try {
      const { InterstitialAd, AdEventType } = await import(
        'react-native-google-mobile-ads'
      );
      const unitId = AD_UNIT_IDS.interstitial ?? 'ca-app-pub-3940256099942544/1033173712';

      return await new Promise<AdResult>((resolve) => {
        const interstitial = InterstitialAd.createForAdRequest(unitId, {
          requestNonPersonalizedAdsOnly: true,
        });

        const timeout = setTimeout(() => {
          resolve({ shown: false, rewardEarned: false, error: 'Ad load timeout' });
        }, 4000);

        interstitial.addAdEventListener(AdEventType.LOADED, () => {
          clearTimeout(timeout);
          interstitial.show().catch(() => {
            this.lastFailureAt = Date.now();
            resolve({ shown: false, rewardEarned: false, error: 'Show failed' });
          });
        });

        interstitial.addAdEventListener(AdEventType.CLOSED, () => {
          useMonetizationStore.getState().recordInterstitialShown();
          resolve({ shown: true, rewardEarned: false });
        });

        interstitial.addAdEventListener(AdEventType.ERROR, () => {
          clearTimeout(timeout);
          this.lastFailureAt = Date.now();
          resolve({ shown: false, rewardEarned: false, error: 'Load error' });
        });

        interstitial.load();
      });
    } catch {
      this.lastFailureAt = Date.now();
      return { shown: false, rewardEarned: false, error: 'SDK unavailable' };
    }
  }

  async showRewardedHintAd(): Promise<AdResult> {
    const mono = useMonetizationStore.getState();
    if (mono.isAdFree) {
      // Ad-free premium users get instant hint without watching an ad
      mono.grantRewardedHint();
      return { shown: false, rewardEarned: true };
    }

    if (Date.now() - this.lastFailureAt < this.retryBackoffMs) {
      return {
        shown: false,
        rewardEarned: false,
        error: 'Ads are temporarily unavailable. Please try again shortly.',
      };
    }

    try {
      const { RewardedAd, RewardedAdEventType, AdEventType } = await import(
        'react-native-google-mobile-ads'
      );
      const unitId = AD_UNIT_IDS.rewarded ?? 'ca-app-pub-3940256099942544/5224354917';

      return await new Promise<AdResult>((resolve) => {
        const rewarded = RewardedAd.createForAdRequest(unitId, {
          requestNonPersonalizedAdsOnly: true,
        });
        let earned = false;

        const timeout = setTimeout(() => {
          resolve({
            shown: false,
            rewardEarned: false,
            error: 'Rewarded ad timed out.',
          });
        }, 5000);

        rewarded.addAdEventListener(RewardedAdEventType.LOADED, () => {
          clearTimeout(timeout);
          rewarded.show().catch(() => {
            this.lastFailureAt = Date.now();
            resolve({
              shown: false,
              rewardEarned: false,
              error: 'Could not display ad.',
            });
          });
        });

        rewarded.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => {
          earned = true;
          useMonetizationStore.getState().grantRewardedHint();
        });

        rewarded.addAdEventListener(AdEventType.CLOSED, () => {
          resolve({ shown: true, rewardEarned: earned });
        });

        rewarded.addAdEventListener(AdEventType.ERROR, () => {
          clearTimeout(timeout);
          this.lastFailureAt = Date.now();
          resolve({
            shown: false,
            rewardEarned: false,
            error: 'No ad available right now.',
          });
        });

        rewarded.load();
      });
    } catch {
      this.lastFailureAt = Date.now();
      return {
        shown: false,
        rewardEarned: false,
        error: 'Rewarded ads require a native development/production build.',
      };
    }
  }
}

export const adService = new AdService();
