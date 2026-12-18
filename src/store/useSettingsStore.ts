import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { UserPreferences } from '@/types/progression';
import { createInitialPreferences } from './migrations';

interface SettingsActions {
  setSoundEnabled: (enabled: boolean) => void;
  setHapticsEnabled: (enabled: boolean) => void;
  setReducedMotion: (enabled: boolean) => void;
  setDarkMode: (mode: 'system' | 'light' | 'dark') => void;
  setHasSeenTutorial: (seen: boolean) => void;
  setConsentGiven: (given: boolean) => void;
  resetSettings: () => void;
}

export type SettingsStore = UserPreferences & SettingsActions;

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      ...createInitialPreferences(),
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
      setHapticsEnabled: (hapticsEnabled) => set({ hapticsEnabled }),
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
      setDarkMode: (darkMode) => set({ darkMode }),
      setHasSeenTutorial: (hasSeenTutorial) => set({ hasSeenTutorial }),
      setConsentGiven: (consentGiven) => set({ consentGiven }),
      resetSettings: () => set(createInitialPreferences()),
    }),
    {
      name: 'fixit-settings-storage',
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
    }
  )
);
