import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII, SPACING } from '@/theme/tokens';
import { ACHIEVEMENTS } from '@/engine/progression/achievements';
import { useProgressStore } from '@/store/useProgressStore';
import { ScreenHeader } from '@/components/ScreenHeader';

export default function AchievementsScreen() {
  const theme = useAppTheme();
  const unlocked = useProgressStore((s) => s.unlockedAchievements);
  const completedLevels = useProgressStore((s) => s.completedLevels);
  const dailyHistory = useProgressStore((s) => s.dailyHistory);
  const bestDailyStreak = useProgressStore((s) => s.bestDailyStreak);

  const completedCount = Object.keys(completedLevels).length;
  const dailyCount = Object.keys(dailyHistory).length;
  const noHintCount = Object.values(completedLevels).filter(
    (r) => r.hintsUsed === 0
  ).length;

  const getProgressFor = (id: string) => {
    if (id === 'ach-daily-first') return dailyCount;
    if (id === 'ach-daily-streak-3') return bestDailyStreak;
    if (id === 'ach-no-hints-10') return noHintCount;
    return completedCount;
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenHeader
        title="Achievements"
        subtitle={`${unlocked.length}/${ACHIEVEMENTS.length} Unlocked`}
      />
      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      >
        {ACHIEVEMENTS.map((ach) => {
          const isDone = unlocked.includes(ach.id);
          const current = Math.min(ach.target, getProgressFor(ach.id));
          const pct = Math.round((current / ach.target) * 100);

          return (
            <View
              key={ach.id}
              style={[
                styles.card,
                {
                  backgroundColor: isDone ? theme.surfaceAlt : theme.surface,
                  borderColor: theme.outline,
                },
              ]}
            >
              <View
                style={[
                  styles.iconWrap,
                  {
                    backgroundColor: isDone ? theme.accentAmber : theme.border,
                  },
                ]}
              >
                <Ionicons
                  name={isDone ? 'trophy' : 'lock-closed-outline'}
                  size={20}
                  color={isDone ? '#FFFFFF' : theme.textSecondary}
                />
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.row}>
                  <Text style={[styles.title, { color: theme.textPrimary }]}>
                    {ach.title}
                  </Text>
                  <Text style={[styles.count, { color: theme.textSecondary }]}>
                    {current}/{ach.target}
                  </Text>
                </View>
                <Text style={[styles.desc, { color: theme.textSecondary }]}>
                  {ach.description}
                </Text>
                <View style={[styles.track, { backgroundColor: theme.background }]}>
                  <View
                    style={[
                      styles.fill,
                      {
                        width: `${pct}%`,
                        backgroundColor: isDone ? theme.success : theme.primary,
                      },
                    ]}
                  />
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: {
    padding: SPACING.md,
    gap: 12,
    paddingBottom: SPACING.xl,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADII.md,
    borderWidth: 2,
    padding: SPACING.md,
    gap: 14,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: '800',
  },
  count: {
    fontSize: 12,
    fontWeight: '700',
  },
  desc: {
    fontSize: 12,
    marginTop: 2,
  },
  track: {
    height: 6,
    borderRadius: 99,
    marginTop: 8,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 99,
  },
});
