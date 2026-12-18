import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII, SPACING } from '@/theme/tokens';
import { getChapterById, getLevelsByChapter } from '@/levels/catalog';
import { useProgressStore } from '@/store/useProgressStore';
import { ScreenHeader } from '@/components/ScreenHeader';
import { feedbackService } from '@/services/feedbackService';

export default function ChapterLevelsScreen() {
  const { chapterId } = useLocalSearchParams<{ chapterId: string }>();
  const theme = useAppTheme();
  const completedLevels = useProgressStore((s) => s.completedLevels);

  const chapter = getChapterById(chapterId ?? '');
  const levels = getLevelsByChapter(chapterId ?? '');

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenHeader
        title={chapter?.title ?? 'Levels'}
        subtitle={chapter?.subtitle}
      />
      <ScrollView
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
      >
        {levels.map((lvl, idx) => {
          const rec = completedLevels[lvl.id];
          const stars = rec?.starsEarned ?? 0;

          return (
            <Pressable
              key={lvl.id}
              onPress={() => {
                void feedbackService.playTap();
                router.push(`/play/${lvl.id}`);
              }}
              style={[
                styles.card,
                {
                  backgroundColor: rec ? theme.surfaceAlt : theme.surface,
                  borderColor: theme.outline,
                },
              ]}
            >
              <View style={styles.topRow}>
                <Text style={[styles.num, { color: theme.primary }]}>
                  #{idx + 1}
                </Text>
                {rec ? (
                  <View style={styles.stars}>
                    <Ionicons name="star" size={14} color={theme.accentAmber} />
                    <Text style={[styles.starVal, { color: theme.textPrimary }]}>
                      {stars}
                    </Text>
                  </View>
                ) : (
                  <Text style={[styles.diff, { color: theme.textSecondary }]}>
                    {lvl.difficulty.toUpperCase()}
                  </Text>
                )}
              </View>
              <Text style={[styles.title, { color: theme.textPrimary }]} numberOfLines={2}>
                {lvl.title}
              </Text>
              <Text style={[styles.mode, { color: theme.textSecondary }]}>
                {lvl.puzzleType.replace('_', ' ')}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  grid: {
    padding: SPACING.md,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    paddingBottom: SPACING.xl,
  },
  card: {
    width: '48%',
    borderRadius: RADII.md,
    borderWidth: 2,
    padding: SPACING.md,
    minHeight: 112,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  num: {
    fontSize: 13,
    fontWeight: '900',
  },
  stars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  starVal: {
    fontSize: 13,
    fontWeight: '800',
  },
  diff: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  title: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: 8,
  },
  mode: {
    fontSize: 11,
    textTransform: 'capitalize',
    marginTop: 4,
  },
});
