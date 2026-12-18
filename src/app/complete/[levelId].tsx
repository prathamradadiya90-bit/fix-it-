import React, { useEffect } from 'react';
import { Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII, SPACING } from '@/theme/tokens';
import { getLevelById, getNextLevel, LEVELS } from '@/levels/catalog';
import { SceneRenderer } from '@/components/SceneRenderer';
import { SketchButton } from '@/components/SketchButton';
import { computeStarsForAttempt } from '@/engine/progression/rules';
import { adService } from '@/services/adService';

export default function LevelCompleteScreen() {
  const { levelId, daily, hints } = useLocalSearchParams<{
    levelId: string;
    daily?: string;
    hints?: string;
  }>();
  const theme = useAppTheme();
  const level = getLevelById(levelId ?? '') ?? LEVELS[0];
  const nextLevel = getNextLevel(level.id);
  const hintsUsed = Number(hints ?? 0) || 0;
  const starsEarned = computeStarsForAttempt(level.starsReward, hintsUsed);
  const isDaily = daily === '1';

  useEffect(() => {
    void adService.maybeShowInterstitial(false);
  }, []);

  const handleShare = async () => {
    const shareText = isDaily
      ? `I solved today's Fix It! — Draw & Solve Daily Challenge ("${level.title}") and earned ${starsEarned} stars!`
      : `I fixed "${level.title}" in Fix It! — Draw & Solve and earned ${starsEarned} stars!`;
    try {
      await Share.share({ message: shareText });
    } catch {
      // User cancelled share sheet
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.top}>
        <View style={[styles.badge, { backgroundColor: theme.success }]}>
          <Ionicons name="checkmark" size={28} color="#FFFFFF" />
        </View>
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          Fixed It!
        </Text>
        <Text style={[styles.reaction, { color: theme.primary }]}>
          “{level.scene.characterReaction}”
        </Text>
        <View style={styles.starRow}>
          {Array.from({ length: starsEarned }).map((_, i) => (
            <Ionicons key={i} name="star" size={28} color={theme.accentAmber} />
          ))}
        </View>
      </View>

      <View
        style={[
          styles.previewCard,
          { borderColor: theme.outline, backgroundColor: theme.surface },
        ]}
      >
        <SceneRenderer level={level} isCompleted hintStage={0} />
      </View>

      <View style={styles.actions}>
        {nextLevel && !isDaily ? (
          <SketchButton
            title={`Next: ${nextLevel.title}`}
            size="lg"
            onPress={() => router.replace(`/play/${nextLevel.id}`)}
          />
        ) : (
          <SketchButton
            title={isDaily ? 'Back to Daily Challenge' : 'All Chapters'}
            size="lg"
            onPress={() => router.replace(isDaily ? '/daily' : '/chapters')}
          />
        )}
        <View style={styles.secondaryRow}>
          <SketchButton
            title="Replay"
            variant="outline"
            onPress={() =>
              router.replace({
                pathname: '/play/[levelId]',
                params: { levelId: level.id, daily: isDaily ? '1' : '0' },
              })
            }
            style={{ flex: 1 }}
          />
          <SketchButton
            title="Share Result"
            variant="secondary"
            onPress={() => void handleShare()}
            style={{ flex: 1 }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'space-between',
  },
  top: {
    alignItems: 'center',
    paddingTop: SPACING.xs,
  },
  badge: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
  },
  reaction: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 4,
    textAlign: 'center',
  },
  starRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 10,
  },
  previewCard: {
    aspectRatio: 360 / 420,
    width: '74%',
    alignSelf: 'center',
    borderRadius: RADII.lg,
    borderWidth: 2.5,
    overflow: 'hidden',
  },
  actions: {
    gap: 10,
  },
  secondaryRow: {
    flexDirection: 'row',
    gap: 10,
  },
});
