import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII, SPACING } from '@/theme/tokens';
import { useProgressStore } from '@/store/useProgressStore';
import { useMonetizationStore } from '@/store/useMonetizationStore';
import { getDailyChallengeLevel, getLevelById, getUtcDateKey, LEVELS } from '@/levels/catalog';
import { SketchButton } from '@/components/SketchButton';
import { feedbackService } from '@/services/feedbackService';

export default function HomeScreen() {
  const theme = useAppTheme();
  const totalStars = useProgressStore((s) => s.totalStars);
  const completedCount = useProgressStore((s) => Object.keys(s.completedLevels).length);
  const currentLevelId = useProgressStore((s) => s.currentLevelId);
  const dailyHistory = useProgressStore((s) => s.dailyHistory);
  const currentDailyStreak = useProgressStore((s) => s.currentDailyStreak);
  const isAdFree = useMonetizationStore((s) => s.isAdFree);

  const currentLevel = getLevelById(currentLevelId) ?? LEVELS[0];
  const todayKey = getUtcDateKey();
  const dailyLevel = getDailyChallengeLevel(todayKey);
  const isDailyDone = Boolean(dailyHistory[todayKey]);

  const navCards: {
    title: string;
    subtitle: string;
    icon: keyof typeof Ionicons.glyphMap;
    route: string;
    accent: string;
  }[] = [
    {
      title: 'Chapters',
      subtitle: '10 themed worlds',
      icon: 'albums-outline',
      route: '/chapters',
      accent: theme.primary,
    },
    {
      title: 'Ink & Themes',
      subtitle: 'Unlockable styles',
      icon: 'color-palette-outline',
      route: '/cosmetics',
      accent: theme.secondary,
    },
    {
      title: 'Achievements',
      subtitle: 'Milestones & badges',
      icon: 'trophy-outline',
      route: '/achievements',
      accent: theme.accentAmber,
    },
    {
      title: 'Statistics',
      subtitle: 'Progress & backup',
      icon: 'stats-chart-outline',
      route: '/stats',
      accent: theme.accentBlue,
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Bar */}
        <View style={styles.topRow}>
          <View>
            <Text style={[styles.brandTitle, { color: theme.textPrimary }]}>
              Fix It!
            </Text>
            <Text style={[styles.brandSub, { color: theme.textSecondary }]}>
              Draw & Solve
            </Text>
          </View>
          <View style={styles.topActions}>
            <View
              style={[
                styles.starPill,
                { backgroundColor: theme.surface, borderColor: theme.outline },
              ]}
            >
              <Ionicons name="star" size={16} color={theme.accentAmber} />
              <Text style={[styles.starText, { color: theme.textPrimary }]}>
                {totalStars}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Settings"
              onPress={() => {
                void feedbackService.playTap();
                router.push('/settings');
              }}
              style={[
                styles.iconBtn,
                { backgroundColor: theme.surface, borderColor: theme.outline },
              ]}
            >
              <Ionicons name="settings-outline" size={20} color={theme.textPrimary} />
            </Pressable>
          </View>
        </View>

        {/* Primary Play Card */}
        <View
          style={[
            styles.heroCard,
            { backgroundColor: theme.surface, borderColor: theme.outline },
          ]}
        >
          <View style={styles.heroHeader}>
            <Text style={[styles.heroLabel, { color: theme.primary }]}>
              CONTINUE ADVENTURE
            </Text>
            <Text style={[styles.progressBadge, { color: theme.textSecondary }]}>
              {completedCount}/{LEVELS.length} Solved
            </Text>
          </View>
          <Text style={[styles.heroTitle, { color: theme.textPrimary }]}>
            {currentLevel.title}
          </Text>
          <Text style={[styles.heroObjective, { color: theme.textSecondary }]}>
            {currentLevel.objective}
          </Text>
          <SketchButton
            title="Play Now"
            size="lg"
            onPress={() => router.push(`/play/${currentLevel.id}`)}
            style={styles.playBtn}
          />
        </View>

        {/* Daily Challenge Card */}
        <Pressable
          onPress={() => {
            void feedbackService.playTap();
            router.push('/daily');
          }}
          style={[
            styles.dailyCard,
            { backgroundColor: theme.surfaceAlt, borderColor: theme.outline },
          ]}
        >
          <View style={styles.dailyLeft}>
            <View style={[styles.dailyIcon, { backgroundColor: theme.secondary }]}>
              <Ionicons name="calendar-outline" size={22} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.dailyTitle, { color: theme.textPrimary }]}>
                Daily Challenge
              </Text>
              <Text style={[styles.dailySub, { color: theme.textSecondary }]}>
                {isDailyDone
                  ? `Completed! Streak: ${currentDailyStreak} day(s)`
                  : `Today: ${dailyLevel.title}`}
              </Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={theme.textPrimary} />
        </Pressable>

        {/* Grid Menu */}
        <View style={styles.grid}>
          {navCards.map((card) => (
            <Pressable
              key={card.title}
              onPress={() => {
                void feedbackService.playTap();
                router.push(card.route as never);
              }}
              style={[
                styles.gridCard,
                { backgroundColor: theme.surface, borderColor: theme.outline },
              ]}
            >
              <View style={[styles.gridIcon, { backgroundColor: card.accent }]}>
                <Ionicons name={card.icon} size={20} color="#FFFFFF" />
              </View>
              <Text style={[styles.gridTitle, { color: theme.textPrimary }]}>
                {card.title}
              </Text>
              <Text style={[styles.gridSub, { color: theme.textSecondary }]}>
                {card.subtitle}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Secondary Links */}
        <View style={styles.footerLinks}>
          {!isAdFree && (
            <SketchButton
              title="Go Ad-Free"
              variant="secondary"
              size="sm"
              onPress={() => router.push('/premium')}
              style={{ flex: 1 }}
            />
          )}
          <SketchButton
            title="How to Play"
            variant="outline"
            size="sm"
            onPress={() => router.push('/help')}
            style={{ flex: 1 }}
          />
          <SketchButton
            title="About"
            variant="outline"
            size="sm"
            onPress={() => router.push('/about')}
            style={{ flex: 1 }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: {
    padding: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  brandSub: {
    fontSize: 13,
    fontWeight: '700',
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  starPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADII.pill,
    borderWidth: 2,
  },
  starText: {
    fontSize: 15,
    fontWeight: '800',
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCard: {
    borderRadius: RADII.lg,
    borderWidth: 2.5,
    padding: SPACING.lg,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  heroLabel: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  progressBadge: {
    fontSize: 12,
    fontWeight: '700',
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '900',
  },
  heroObjective: {
    fontSize: 14,
    marginTop: 4,
    marginBottom: 16,
  },
  playBtn: {
    width: '100%',
  },
  dailyCard: {
    borderRadius: RADII.md,
    borderWidth: 2,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dailyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  dailyIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dailyTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  dailySub: {
    fontSize: 13,
    marginTop: 2,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridCard: {
    width: '48%',
    borderRadius: RADII.md,
    borderWidth: 2,
    padding: SPACING.md,
  },
  gridIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  gridTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  gridSub: {
    fontSize: 12,
    marginTop: 2,
  },
  footerLinks: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
});
