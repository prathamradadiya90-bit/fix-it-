import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII, SPACING } from '@/theme/tokens';
import { getLevelById, getUtcDateKey, LEVELS } from '@/levels/catalog';
import { validateDrawing } from '@/engine/drawing/validator';
import { Stroke } from '@/types/drawing';
import { SceneRenderer } from '@/components/SceneRenderer';
import { DrawingCanvas } from '@/components/DrawingCanvas';
import { SketchButton } from '@/components/SketchButton';
import { useProgressStore } from '@/store/useProgressStore';
import { useMonetizationStore } from '@/store/useMonetizationStore';
import { getCosmeticById } from '@/engine/progression/cosmetics';
import { feedbackService } from '@/services/feedbackService';
import { adService } from '@/services/adService';

export default function PlayLevelScreen() {
  const { levelId, daily } = useLocalSearchParams<{
    levelId: string;
    daily?: string;
  }>();
  const level = getLevelById(levelId ?? '') ?? LEVELS[0];
  return <PlayLevelContent key={level.id} level={level} isDaily={daily === '1'} />;
}

function PlayLevelContent({
  level,
  isDaily,
}: {
  level: NonNullable<ReturnType<typeof getLevelById>>;
  isDaily: boolean;
}) {
  const theme = useAppTheme();
  const selectedCosmeticId = useProgressStore((s) => s.selectedCosmeticId);
  const cosmetic = getCosmeticById(selectedCosmeticId);
  const recordLevelCompletion = useProgressStore((s) => s.recordLevelCompletion);
  const recordDailyCompletion = useProgressStore((s) => s.recordDailyCompletion);
  const addStrokesDrawn = useProgressStore((s) => s.addStrokesDrawn);
  const addHintsUsed = useProgressStore((s) => s.addHintsUsed);

  const rewardedHintsEarned = useMonetizationStore((s) => s.rewardedHintsEarned);
  const consumeRewardedHint = useMonetizationStore((s) => s.consumeRewardedHint);
  const recordNaturalLevelTransition = useMonetizationStore(
    (s) => s.recordNaturalLevelTransition
  );

  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [hintStage, setHintStage] = useState(0); // 0..4
  const [hintsUsedCount, setHintsUsedCount] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [feedbackText, setFeedbackText] = useState<string>(level.objective);
  const [feedbackTone, setFeedbackTone] = useState<'neutral' | 'nudge' | 'success'>('neutral');
  const [isCompleted, setIsCompleted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);

  const completionLockRef = useRef(false);
  const autoEvalTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (autoEvalTimerRef.current) clearTimeout(autoEvalTimerRef.current);
    };
  }, []);

  const evaluateStrokes = useCallback(
    (candidateStrokes: Stroke[], isManualSubmit = false) => {
      if (completionLockRef.current || isCompleted) return;
      const result = validateDrawing(candidateStrokes, level);

      if (result.isValid) {
        completionLockRef.current = true;
        setIsCompleted(true);
        setFeedbackTone('success');
        setFeedbackText(level.scene.characterReaction);
        void feedbackService.playSuccess();

        const finalAttempts = attempts + 1;
        if (isDaily) {
          recordDailyCompletion({
            dateKey: getUtcDateKey(),
            levelId: level.id,
            baseStars: level.starsReward,
            attempts: finalAttempts,
            hintsUsed: hintsUsedCount,
          });
        } else {
          recordLevelCompletion({
            levelId: level.id,
            baseStars: level.starsReward,
            score: result.score,
            attempts: finalAttempts,
            hintsUsed: hintsUsedCount,
            strokeCount: candidateStrokes.length,
          });
        }
        recordNaturalLevelTransition();

        setTimeout(() => {
          router.replace({
            pathname: '/complete/[levelId]',
            params: {
              levelId: level.id,
              daily: isDaily ? '1' : '0',
              hints: String(hintsUsedCount),
            },
          });
        }, 700);
      } else if (isManualSubmit || candidateStrokes.length > 0) {
        setAttempts((a) => a + 1);
        setFeedbackTone('nudge');
        setFeedbackText(result.message);
        if (isManualSubmit) {
          void feedbackService.playGentleNudge();
        }
      }
    },
    [
      attempts,
      hintsUsedCount,
      isCompleted,
      isDaily,
      level,
      recordDailyCompletion,
      recordLevelCompletion,
      recordNaturalLevelTransition,
    ]
  );

  const handleStrokeStart = useCallback(() => {
    setIsDrawing(true);
    if (autoEvalTimerRef.current) {
      clearTimeout(autoEvalTimerRef.current);
      autoEvalTimerRef.current = null;
    }
  }, []);

  const handleStrokeComplete = useCallback(
    (newStroke: Stroke) => {
      setIsDrawing(false);
      addStrokesDrawn(1);
      setStrokes((prev) => {
        const next = [...prev, newStroke];
        const ruleMinStrokes = level.validationRules[0]?.minStrokes ?? 1;
        const requiredPairsLen =
          level.validationRules[0]?.requiredAnchors?.length ?? 1;
        const needsMultiple = ruleMinStrokes > 1 || requiredPairsLen > 1;

        if (autoEvalTimerRef.current) clearTimeout(autoEvalTimerRef.current);
        autoEvalTimerRef.current = setTimeout(
          () => {
            evaluateStrokes(next, false);
          },
          needsMultiple ? 650 : 180
        );
        return next;
      });
    },
    [addStrokesDrawn, evaluateStrokes, level.validationRules]
  );

  const handleUndo = () => {
    if (isCompleted || strokes.length === 0) return;
    if (autoEvalTimerRef.current) clearTimeout(autoEvalTimerRef.current);
    setStrokes((prev) => prev.slice(0, -1));
    setFeedbackTone('neutral');
    setFeedbackText(level.objective);
  };

  const handleClear = () => {
    if (isCompleted) return;
    if (autoEvalTimerRef.current) clearTimeout(autoEvalTimerRef.current);
    setStrokes([]);
    setFeedbackTone('neutral');
    setFeedbackText(level.objective);
  };

  const handleHint = async () => {
    if (isCompleted) return;
    // Stages 1 & 2 are always free so players are never stuck!
    if (hintStage < 2) {
      const nextStage = hintStage + 1;
      setHintStage(nextStage);
      setHintsUsedCount((c) => c + 1);
      addHintsUsed(1);
      if (nextStage === 1) {
        setFeedbackText(`Hint: ${level.hints.clueText}`);
      } else {
        setFeedbackText('Hint: Look inside the highlighted dashed region!');
      }
      return;
    }

    // Stage 3 or 4: use earned hint or optional rewarded ad (with graceful fallback)
    if (hintStage < 4) {
      if (consumeRewardedHint()) {
        const nextStage = hintStage + 1;
        setHintStage(nextStage);
        setHintsUsedCount((c) => c + 1);
        addHintsUsed(1);
        setFeedbackText(
          nextStage === 3
            ? 'Partial guide revealed!'
            : 'Full solution guide revealed!'
        );
        return;
      }

      const adRes = await adService.showRewardedHintAd();
      if (adRes.rewardEarned) {
        consumeRewardedHint();
        const nextStage = hintStage + 1;
        setHintStage(nextStage);
        setHintsUsedCount((c) => c + 1);
        addHintsUsed(1);
      } else {
        // Never trap the player if ads fail offline: still offer free stage 3 guide!
        const nextStage = Math.min(4, hintStage + 1);
        setHintStage(nextStage);
        setHintsUsedCount((c) => c + 1);
        addHintsUsed(1);
        setFeedbackText(
          adRes.error
            ? 'Offline hint unlocked! Follow the dashed guide.'
            : 'Follow the dashed guide!'
        );
      }
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Pause"
          disabled={isDrawing}
          onPress={() => {
            void feedbackService.playTap();
            setIsPaused(true);
          }}
          style={[
            styles.iconBtn,
            { backgroundColor: theme.surface, borderColor: theme.outline },
          ]}
        >
          <Ionicons name="pause" size={18} color={theme.textPrimary} />
        </Pressable>

        <View style={styles.titleCenter}>
          <Text style={[styles.levelTitle, { color: theme.textPrimary }]} numberOfLines={1}>
            {isDaily ? `Daily: ${level.title}` : level.title}
          </Text>
          <Text style={[styles.levelMeta, { color: theme.textSecondary }]}>
            {level.puzzleType.replace('_', ' ')} • {level.difficulty}
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Hint"
          disabled={isDrawing}
          onPress={() => void handleHint()}
          style={[
            styles.hintBtn,
            { backgroundColor: theme.accentAmber, borderColor: theme.outline },
          ]}
        >
          <Ionicons name="bulb" size={16} color="#FFFFFF" />
          <Text style={styles.hintBtnText}>
            {hintStage === 0 ? 'Hint' : `Hint ${hintStage}/4`}
          </Text>
        </Pressable>
      </View>

      {/* Objective / Feedback Banner */}
      <View
        style={[
          styles.banner,
          {
            backgroundColor:
              feedbackTone === 'success'
                ? '#E8F7EA'
                : feedbackTone === 'nudge'
                ? '#FFF3E0'
                : theme.surface,
            borderColor:
              feedbackTone === 'success'
                ? theme.success
                : feedbackTone === 'nudge'
                ? theme.warning
                : theme.border,
          },
        ]}
      >
        <Text
          style={[
            styles.bannerText,
            {
              color:
                feedbackTone === 'success'
                  ? '#255C2B'
                  : feedbackTone === 'nudge'
                  ? '#7A4B00'
                  : theme.textPrimary,
            },
          ]}
        >
          {feedbackText}
        </Text>
      </View>

      {/* Main Puzzle Canvas */}
      <View
        style={[
          styles.canvasCard,
          { borderColor: theme.outline, backgroundColor: cosmetic.canvasTint },
        ]}
      >
        <SceneRenderer
          level={level}
          isCompleted={isCompleted}
          hintStage={hintStage}
        />
        <DrawingCanvas
          logicalWidth={level.logicalWidth}
          logicalHeight={level.logicalHeight}
          strokes={strokes}
          inkColor={cosmetic.inkColor}
          inkWidth={cosmetic.inkWidth}
          disabled={isCompleted}
          onStrokeStart={handleStrokeStart}
          onStrokeComplete={handleStrokeComplete}
        />
      </View>

      {/* Bottom Controls */}
      <View style={styles.controls}>
        <SketchButton
          title="Undo"
          variant="outline"
          size="sm"
          disabled={strokes.length === 0 || isCompleted}
          onPress={handleUndo}
          style={{ flex: 1 }}
        />
        <SketchButton
          title="Clear"
          variant="outline"
          size="sm"
          disabled={strokes.length === 0 || isCompleted}
          onPress={handleClear}
          style={{ flex: 1 }}
        />
        <SketchButton
          title="Check"
          variant="primary"
          size="sm"
          disabled={strokes.length === 0 || isCompleted}
          onPress={() => evaluateStrokes(strokes, true)}
          style={{ flex: 1.3 }}
        />
      </View>

      {/* Pause Modal */}
      <Modal visible={isPaused} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View
            style={[
              styles.modalCard,
              { backgroundColor: theme.surface, borderColor: theme.outline },
            ]}
          >
            <Text style={[styles.modalTitle, { color: theme.textPrimary }]}>
              Paused
            </Text>
            <Text style={[styles.modalSub, { color: theme.textSecondary }]}>
              {level.title} — {rewardedHintsEarned} bonus hint(s) saved
            </Text>
            <View style={styles.modalBtns}>
              <SketchButton
                title="Resume"
                onPress={() => setIsPaused(false)}
              />
              <SketchButton
                title="Restart Puzzle"
                variant="outline"
                onPress={() => {
                  handleClear();
                  setHintStage(0);
                  setIsPaused(false);
                }}
              />
              <SketchButton
                title="Back to Chapters"
                variant="ghost"
                onPress={() => {
                  setIsPaused(false);
                  router.replace('/chapters');
                }}
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACING.md,
    justifyContent: 'space-between',
    paddingBottom: SPACING.sm + 4,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: SPACING.xs,
    gap: 8,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleCenter: {
    flex: 1,
    alignItems: 'center',
  },
  levelTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  levelMeta: {
    fontSize: 11,
    textTransform: 'capitalize',
  },
  hintBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 2,
  },
  hintBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  banner: {
    borderRadius: RADII.md,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginVertical: 6,
  },
  bannerText: {
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  canvasCard: {
    aspectRatio: 360 / 420,
    width: '100%',
    maxHeight: '66%',
    alignSelf: 'center',
    borderRadius: RADII.lg,
    borderWidth: 2.5,
    overflow: 'hidden',
  },
  controls: {
    flexDirection: 'row',
    gap: 10,
    paddingTop: 8,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(20, 18, 28, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  modalCard: {
    width: '100%',
    maxWidth: 340,
    borderRadius: RADII.lg,
    borderWidth: 2.5,
    padding: SPACING.lg,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
  },
  modalSub: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  modalBtns: {
    gap: 10,
  },
});
