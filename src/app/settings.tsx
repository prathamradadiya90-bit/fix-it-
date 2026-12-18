import React from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII, SPACING } from '@/theme/tokens';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useProgressStore } from '@/store/useProgressStore';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SketchButton } from '@/components/SketchButton';

export default function SettingsScreen() {
  const theme = useAppTheme();
  const settings = useSettingsStore();
  const resetProgress = useProgressStore((s) => s.resetProgress);

  const confirmReset = () => {
    Alert.alert(
      'Reset All Progress?',
      'This will erase all completed levels, stars, and daily challenge history on this device.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            resetProgress();
            Alert.alert('Reset Complete', 'Your local progress has been reset.');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenHeader title="Settings" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.outline },
          ]}
        >
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.label, { color: theme.textPrimary }]}>
                Sound Effects
              </Text>
              <Text style={[styles.sub, { color: theme.textSecondary }]}>
                Play gentle completion chimes
              </Text>
            </View>
            <Switch
              value={settings.soundEnabled}
              onValueChange={settings.setSoundEnabled}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.label, { color: theme.textPrimary }]}>
                Haptic Feedback
              </Text>
              <Text style={[styles.sub, { color: theme.textSecondary }]}>
                Subtle vibration on ink and completion
              </Text>
            </View>
            <Switch
              value={settings.hapticsEnabled}
              onValueChange={settings.setHapticsEnabled}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.label, { color: theme.textPrimary }]}>
                Reduced Motion
              </Text>
              <Text style={[styles.sub, { color: theme.textSecondary }]}>
                Minimize splash and transition animations
              </Text>
            </View>
            <Switch
              value={settings.reducedMotion}
              onValueChange={settings.setReducedMotion}
            />
          </View>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.outline },
          ]}
        >
          <Text style={[styles.label, { color: theme.textPrimary }]}>
            Appearance
          </Text>
          <View style={styles.modeRow}>
            {(['system', 'light', 'dark'] as const).map((mode) => (
              <SketchButton
                key={mode}
                title={mode.charAt(0).toUpperCase() + mode.slice(1)}
                size="sm"
                variant={settings.darkMode === mode ? 'primary' : 'outline'}
                onPress={() => settings.setDarkMode(mode)}
                style={{ flex: 1 }}
              />
            ))}
          </View>
        </View>

        <View style={styles.links}>
          <SketchButton
            title="Replay Tutorial"
            variant="outline"
            onPress={() => router.push('/tutorial')}
          />
          <SketchButton
            title="Privacy Policy"
            variant="outline"
            onPress={() => router.push('/privacy')}
          />
          <SketchButton
            title="Premium & Purchases"
            variant="secondary"
            onPress={() => router.push('/premium')}
          />
          <SketchButton
            title="Reset Local Progress"
            variant="ghost"
            textStyle={{ color: theme.danger }}
            onPress={confirmReset}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    padding: SPACING.md,
    gap: 14,
    paddingBottom: SPACING.xl,
  },
  card: {
    borderRadius: RADII.md,
    borderWidth: 2,
    padding: SPACING.md,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  label: {
    fontSize: 15,
    fontWeight: '800',
  },
  sub: {
    fontSize: 12,
    marginTop: 2,
  },
  divider: {
    height: 1,
  },
  modeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  links: {
    gap: 10,
    marginTop: 4,
  },
});
