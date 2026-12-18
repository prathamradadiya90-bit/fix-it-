import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII, SPACING } from '@/theme/tokens';
import { CHAPTERS, getLevelsByChapter } from '@/levels/catalog';
import { useProgressStore } from '@/store/useProgressStore';
import { ScreenHeader } from '@/components/ScreenHeader';
import { feedbackService } from '@/services/feedbackService';

export default function ChaptersScreen() {
  const theme = useAppTheme();
  const totalStars = useProgressStore((s) => s.totalStars);
  const completedLevels = useProgressStore((s) => s.completedLevels);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenHeader
        title="Chapters"
        subtitle={`${totalStars} Stars Earned`}
      />
      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      >
        {CHAPTERS.map((ch) => {
          const levels = getLevelsByChapter(ch.id);
          const solved = levels.filter((l) => Boolean(completedLevels[l.id])).length;
          const isUnlocked = totalStars >= ch.unlockStarsRequired;
          const pct = levels.length > 0 ? Math.round((solved / levels.length) * 100) : 0;

          return (
            <Pressable
              key={ch.id}
              disabled={!isUnlocked}
              onPress={() => {
                void feedbackService.playTap();
                router.push(`/levels/${ch.id}`);
              }}
              style={[
                styles.card,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.outline,
                  opacity: isUnlocked ? 1 : 0.65,
                },
              ]}
            >
              <View style={[styles.badge, { backgroundColor: ch.accentColor }]}>
                <Text style={styles.badgeText}>{ch.order}</Text>
              </View>
              <View style={styles.body}>
                <View style={styles.titleRow}>
                  <Text style={[styles.title, { color: theme.textPrimary }]}>
                    {ch.title}
                  </Text>
                  {!isUnlocked ? (
                    <View style={styles.lockRow}>
                      <Ionicons name="lock-closed" size={14} color={theme.textSecondary} />
                      <Text style={[styles.lockText, { color: theme.textSecondary }]}>
                        {ch.unlockStarsRequired} ★
                      </Text>
                    </View>
                  ) : (
                    <Text style={[styles.countText, { color: theme.textSecondary }]}>
                      {solved}/{levels.length}
                    </Text>
                  )}
                </View>
                <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                  {ch.subtitle}
                </Text>
                <View style={[styles.track, { backgroundColor: theme.surfaceAlt }]}>
                  <View
                    style={[
                      styles.fill,
                      { width: `${pct}%`, backgroundColor: ch.accentColor },
                    ]}
                  />
                </View>
              </View>
            </Pressable>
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
  badge: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  body: {
    flex: 1,
    gap: 5,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 13,
  },
  countText: {
    fontSize: 13,
    fontWeight: '700',
  },
  lockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  lockText: {
    fontSize: 12,
    fontWeight: '700',
  },
  track: {
    height: 7,
    borderRadius: 99,
    overflow: 'hidden',
    marginTop: 4,
  },
  fill: {
    height: '100%',
    borderRadius: 99,
  },
});
