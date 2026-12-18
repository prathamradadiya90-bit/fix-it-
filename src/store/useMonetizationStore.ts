import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface MonetizationState {
  isAdFree: boolean;
  levelsCompletedSinceInterstitial: number;
  lastInterstitialAt: number;
  rewardedHintsEarned: number;
}

interface MonetizationActions {
  grantAdFree: () => void;
  revokeAdFreeForTest: () => void;
  recordNaturalLevelTransition: () => void;
  recordInterstitialShown: () => void;
  grantRewardedHint: () => void;
  consumeRewardedHint: () => boolean;
}

export type MonetizationStore = MonetizationState & MonetizationActions;

const initialMonetizationState: MonetizationState = {
  isAdFree: false,
  levelsCompletedSinceInterstitial: 0,
  lastInterstitialAt: 0,
  rewardedHintsEarned: 0,
};

export const useMonetizationStore = create<MonetizationStore>()(
  persist(
    (set, get) => ({
      ...initialMonetizationState,

      grantAdFree: () => set({ isAdFree: true }),
      revokeAdFreeForTest: () => set({ isAdFree: false }),

      recordNaturalLevelTransition: () =>
        set((s) => ({
          levelsCompletedSinceInterstitial: s.levelsCompletedSinceInterstitial + 1,
        })),

      recordInterstitialShown: () =>
        set({
          levelsCompletedSinceInterstitial: 0,
          lastInterstitialAt: Date.now(),
        }),

      grantRewardedHint: () =>
        set((s) => ({
          rewardedHintsEarned: s.rewardedHintsEarned + 1,
        })),

      consumeRewardedHint: () => {
        const current = get().rewardedHintsEarned;
        if (current <= 0) return false;
        set({ rewardedHintsEarned: current - 1 });
        return true;
      },
    }),
    {
      name: 'fixit-monetization-storage',
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
    }
  )
);
