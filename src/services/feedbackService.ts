import * as Haptics from 'expo-haptics';
import { useSettingsStore } from '@/store/useSettingsStore';

/**
 * Centralized audio and haptic feedback service.
 * Respects user preferences and degrades gracefully in headless/test environments.
 */
class FeedbackService {
  async playTap(): Promise<void> {
    const { hapticsEnabled } = useSettingsStore.getState();
    if (!hapticsEnabled) return;
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {
      // Ignore on unsupported platforms/simulators
    }
  }

  async playStrokeStart(): Promise<void> {
    const { hapticsEnabled } = useSettingsStore.getState();
    if (!hapticsEnabled) return;
    try {
      await Haptics.selectionAsync();
    } catch {
      // Ignore
    }
  }

  async playSuccess(): Promise<void> {
    const { hapticsEnabled } = useSettingsStore.getState();
    if (hapticsEnabled) {
      try {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch {
        // Ignore
      }
    }
  }

  async playGentleNudge(): Promise<void> {
    const { hapticsEnabled } = useSettingsStore.getState();
    if (hapticsEnabled) {
      try {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft);
      } catch {
        // Ignore
      }
    }
  }
}

export const feedbackService = new FeedbackService();
