import React from 'react';
import { Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII, SPACING } from '@/theme/tokens';
import { getDailyChallengeLevel, getUtcDateKey } from '@/levels/catalog';
import { useProgressStore } from '@/store/useProgressStore';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SketchButton } from '@/components/SketchButton';

export default function DailyChallengeScreen() {
  const theme = useAppTheme();
  const todayKey = getUtcDateKey();
  const dailyLevel = getDailyChallengeLevel(todayKey);
  const dailyHistory = useProgressStore((s) => s.dailyHistory);
  const currentDailyStreak = useProgressStore((s) => s.currentDailyStreak);
  const bestDailyStreak = useProgressStore((s) => s.bestDailyStreak);

  const todayRecord = dailyHistory[todayKey];

  const handleShare = async () => {
    const msg = todayRecord
      ? `Fix It! — Draw & Solve Daily Challenge (${todayKey} UTC): Solved in ${todayRecord.attempts} attempt(s) for ${todayRecord.starsEarned} stars! Current streak: ${currentDailyStreak} day(s).`
      : `Join today's Fix It! — Draw & Solve Daily Challenge (${todayKey} UTC)!`;
    try {
      await Share.share({ message: msg });
    } catch {
      // Cancelled
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenHeader
        title="Daily Challenge"
        subtitle={`UTC Date: ${todayKey}`}
      />
      <View style={styles.content}>
        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.outline },
          ]}
        >
          <View style={styles.streakRow}>
            <View style={styles.streakItem}>
              <Ionicons name="flame" size={22} color={theme.primary} />
              <Text style={[styles.streakNum, { color: theme.textPrimary }]}>
                {currentDailyStreak}
              </Text>
              <Text style={[styles.streakLabel, { color: theme.textSecondary }]}>
                Current Streak
              </Text>
            </View>
            <View style={styles.streakItem}>
              <Ionicons name="trophy" size={22} color={theme.accentAmber} />
              <Text style={[styles.streakNum, { color: theme.textPrimary }]}>
                {bestDailyStreak}
              </Text>
              <Text style={[styles.streakLabel, { color: theme.textSecondary }]}>
                Best Streak
              </Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <Text style={[styles.label, { color: theme.secondary }]}>
            TODAY’S PUZZLE
          </Text>
          <Text style={[styles.title, { color: theme.textPrimary }]}>
            {dailyLevel.title}
          </Text>
          <Text style={[styles.objective, { color: theme.textSecondary }]}>
            {dailyLevel.objective}
          </Text>

          {todayRecord ? (
            <View style={[styles.doneBox, { backgroundColor: '#E8F7EA' }]}>
              <Ionicons name="checkmark-circle" size={20} color="#255C2B" />
              <Text style={styles.doneText}>
                Completed today! Earned {todayRecord.starsEarned} stars.
              </Text>
            </View>
          ) : null}

          <View style={styles.btnCol}>
            <SketchButton
              title={todayRecord ? 'Replay Today’s Challenge' : 'Play Daily Challenge'}
              size="lg"
              onPress={() =>
                router.push({
                  pathname: '/play/[levelId]',
                  params: { levelId: dailyLevel.id, daily: '1' },
                })
              }
            />
            {todayRecord && (
              <SketchButton
                title="Share Result Card"
                variant="secondary"
                onPress={() => void handleShare()}
              />
            )}
            <SketchButton
              title="View Challenge History"
              variant="outline"
              onPress={() => router.push('/history')}
            />
          </View>
        </View>

        <Text style={[styles.policyNote, { color: theme.textSecondary }]}>
          Daily Challenges reset at 00:00 UTC so your streaks stay consistent offline. Missing a day gently resets your streak without penalties.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'space-between',
  },
  card: {
    borderRadius: RADII.lg,
    borderWidth: 2.5,
    padding: SPACING.lg,
  },
  streakRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  streakItem: {
    alignItems: 'center',
    gap: 4,
  },
  streakNum: {
    fontSize: 24,
    fontWeight: '900',
  },
  streakLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    marginVertical: SPACING.md,
  },
  label: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    marginTop: 4,
  },
  objective: {
    fontSize: 14,
    marginTop: 4,
    marginBottom: SPACING.md,
  },
  doneBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
    borderRadius: RADII.sm,
    marginBottom: SPACING.md,
  },
  doneText: {
    color: '#255C2B',
    fontSize: 13,
    fontWeight: '700',
  },
  btnCol: {
    gap: 10,
  },
  policyNote: {
    fontSize: 12,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
});
