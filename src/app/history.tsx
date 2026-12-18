import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII, SPACING } from '@/theme/tokens';
import { useProgressStore } from '@/store/useProgressStore';
import { getLevelById } from '@/levels/catalog';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SketchButton } from '@/components/SketchButton';

export default function ChallengeHistoryScreen() {
  const theme = useAppTheme();
  const dailyHistory = useProgressStore((s) => s.dailyHistory);

  const entries = Object.values(dailyHistory).sort((a, b) =>
    b.dateKey.localeCompare(a.dateKey)
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenHeader
        title="Challenge History"
        subtitle={`${entries.length} Daily Challenge(s) Completed`}
      />
      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      >
        {entries.length === 0 ? (
          <View
            style={[
              styles.emptyCard,
              { backgroundColor: theme.surface, borderColor: theme.outline },
            ]}
          >
            <Ionicons name="calendar-clear-outline" size={38} color={theme.textSecondary} />
            <Text style={[styles.emptyTitle, { color: theme.textPrimary }]}>
              No Daily Challenges Yet
            </Text>
            <Text style={[styles.emptySub, { color: theme.textSecondary }]}>
              Complete today’s Daily Challenge to start your history log!
            </Text>
            <SketchButton
              title="Go to Daily Challenge"
              onPress={() => router.replace('/daily')}
            />
          </View>
        ) : (
          entries.map((entry) => {
            const lvl = getLevelById(entry.levelId);
            return (
              <View
                key={entry.dateKey}
                style={[
                  styles.item,
                  { backgroundColor: theme.surface, borderColor: theme.outline },
                ]}
              >
                <View style={{ flex: 1 }}>
                  <Text style={[styles.dateText, { color: theme.secondary }]}>
                    {entry.dateKey} (UTC)
                  </Text>
                  <Text style={[styles.levelTitle, { color: theme.textPrimary }]}>
                    {lvl?.title ?? entry.levelId}
                  </Text>
                  <Text style={[styles.meta, { color: theme.textSecondary }]}>
                    {entry.starsEarned} ★ • {entry.attempts} attempt(s)
                  </Text>
                </View>
                <SketchButton
                  title="Replay"
                  size="sm"
                  variant="outline"
                  onPress={() =>
                    router.push({
                      pathname: '/play/[levelId]',
                      params: { levelId: entry.levelId, daily: '1' },
                    })
                  }
                />
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: {
    padding: SPACING.md,
    gap: 12,
  },
  emptyCard: {
    borderRadius: RADII.lg,
    borderWidth: 2,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: 10,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  emptySub: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADII.md,
    borderWidth: 2,
    padding: SPACING.md,
    gap: 12,
  },
  dateText: {
    fontSize: 11,
    fontWeight: '800',
  },
  levelTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginTop: 2,
  },
  meta: {
    fontSize: 12,
    marginTop: 2,
  },
});
