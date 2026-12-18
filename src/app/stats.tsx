import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII, SPACING } from '@/theme/tokens';
import { useProgressStore } from '@/store/useProgressStore';
import { LEVELS } from '@/levels/catalog';
import { exportProgressBackup, parseProgressBackup } from '@/store/migrations';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SketchButton } from '@/components/SketchButton';

export default function StatsScreen() {
  const theme = useAppTheme();
  const state = useProgressStore();
  const [restoreText, setRestoreText] = useState('');

  const completedCount = Object.keys(state.completedLevels).length;
  const dailyCount = Object.keys(state.dailyHistory).length;

  const stats = [
    { label: 'Total Stars', value: String(state.totalStars) },
    { label: 'Levels Solved', value: `${completedCount} / ${LEVELS.length}` },
    { label: 'Daily Challenges', value: String(dailyCount) },
    { label: 'Best Daily Streak', value: `${state.bestDailyStreak} days` },
    { label: 'Strokes Drawn', value: String(state.totalStrokesDrawn) },
    { label: 'Hints Used', value: String(state.totalHintsUsed) },
  ];

  const handleExport = async () => {
    const json = exportProgressBackup(state);
    try {
      await Share.share({ message: json, title: 'Fix It! Progress Backup' });
    } catch {
      // Cancelled
    }
  };

  const handleRestore = () => {
    const parsed = parseProgressBackup(restoreText.trim());
    if (!parsed) {
      Alert.alert(
        'Invalid Backup',
        'Please paste a valid Fix It! — Draw & Solve JSON backup.'
      );
      return;
    }
    state.restoreProgress(parsed);
    setRestoreText('');
    Alert.alert('Restored!', 'Your local progress has been restored.');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenHeader title="Statistics & Backup" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {stats.map((s) => (
            <View
              key={s.label}
              style={[
                styles.statCard,
                { backgroundColor: theme.surface, borderColor: theme.outline },
              ]}
            >
              <Text style={[styles.statVal, { color: theme.primary }]}>
                {s.value}
              </Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                {s.label}
              </Text>
            </View>
          ))}
        </View>

        <View
          style={[
            styles.backupCard,
            { backgroundColor: theme.surface, borderColor: theme.outline },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
            Manual Progress Backup & Restore
          </Text>
          <Text style={[styles.note, { color: theme.textSecondary }]}>
            Fix It! stores your progress locally on this device (no cloud account required). Uninstalling the app or clearing storage will erase local data unless you save a backup below.
          </Text>
          <SketchButton
            title="Export Progress Backup"
            variant="secondary"
            onPress={() => void handleExport()}
          />
          <TextInput
            value={restoreText}
            onChangeText={setRestoreText}
            placeholder="Paste exported JSON backup here to restore..."
            placeholderTextColor={theme.textSecondary}
            multiline
            style={[
              styles.input,
              {
                color: theme.textPrimary,
                borderColor: theme.border,
                backgroundColor: theme.background,
              },
            ]}
          />
          <SketchButton
            title="Restore From Backup"
            variant="outline"
            disabled={restoreText.trim().length < 10}
            onPress={handleRestore}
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
    gap: 16,
    paddingBottom: SPACING.xl,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  statCard: {
    width: '48%',
    borderRadius: RADII.md,
    borderWidth: 2,
    padding: SPACING.md,
    alignItems: 'center',
  },
  statVal: {
    fontSize: 22,
    fontWeight: '900',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },
  backupCard: {
    borderRadius: RADII.lg,
    borderWidth: 2,
    padding: SPACING.md,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  note: {
    fontSize: 12,
    lineHeight: 18,
  },
  input: {
    borderWidth: 1.5,
    borderRadius: RADII.sm,
    padding: 10,
    minHeight: 72,
    fontSize: 12,
    textAlignVertical: 'top',
  },
});
