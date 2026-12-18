import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII, SPACING } from '@/theme/tokens';
import { getLevelById } from '@/levels/catalog';
import { validateDrawing } from '@/engine/drawing/validator';
import { Stroke } from '@/types/drawing';
import { SceneRenderer } from '@/components/SceneRenderer';
import { DrawingCanvas } from '@/components/DrawingCanvas';
import { SketchButton } from '@/components/SketchButton';
import { useSettingsStore } from '@/store/useSettingsStore';
import { feedbackService } from '@/services/feedbackService';

export default function TutorialScreen() {
  const theme = useAppTheme();
  const setHasSeenTutorial = useSettingsStore((s) => s.setHasSeenTutorial);
  const tutorialLevel = getLevelById('mp-01-mug')!;

  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [solved, setSolved] = useState(false);
  const [message, setMessage] = useState(
    'Draw a curved handle on the right side of the mug!'
  );

  const handleStrokeComplete = (stroke: Stroke) => {
    const next = [...strokes, stroke];
    setStrokes(next);
    const result = validateDrawing(next, tutorialLevel);
    if (result.isValid) {
      setSolved(true);
      setMessage('Awesome! You fixed it!');
      void feedbackService.playSuccess();
    } else {
      setMessage(result.message);
      void feedbackService.playGentleNudge();
    }
  };

  const finishTutorial = () => {
    setHasSeenTutorial(true);
    router.replace('/home');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.kicker, { color: theme.primary }]}>WELCOME TO FIX IT!</Text>
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          One Finger, Endless Fixes
        </Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          {message}
        </Text>
      </View>

      <View
        style={[
          styles.canvasCard,
          { borderColor: theme.outline, backgroundColor: theme.surface },
        ]}
      >
        <SceneRenderer
          level={tutorialLevel}
          isCompleted={solved}
          hintStage={solved ? 0 : 2}
        />
        <DrawingCanvas
          logicalWidth={tutorialLevel.logicalWidth}
          logicalHeight={tutorialLevel.logicalHeight}
          strokes={strokes}
          inkColor="#23202A"
          inkWidth={6}
          disabled={solved}
          onStrokeComplete={handleStrokeComplete}
        />
      </View>

      <View style={styles.footer}>
        {!solved ? (
          <View style={styles.row}>
            <SketchButton
              title="Clear"
              variant="outline"
              onPress={() => {
                setStrokes([]);
                setMessage('Try drawing a curved handle on the right!');
              }}
              style={{ flex: 1 }}
            />
            <SketchButton
              title="Skip Tutorial"
              variant="ghost"
              onPress={finishTutorial}
              style={{ flex: 1 }}
            />
          </View>
        ) : (
          <SketchButton
            title="Start Playing!"
            variant="primary"
            size="lg"
            onPress={finishTutorial}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACING.md,
    justifyContent: 'space-between',
    paddingBottom: SPACING.md,
  },
  header: {
    paddingTop: SPACING.sm,
    alignItems: 'center',
  },
  kicker: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    marginTop: 4,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    marginTop: 6,
    paddingHorizontal: 10,
  },
  canvasCard: {
    aspectRatio: 360 / 420,
    width: '100%',
    maxHeight: '64%',
    alignSelf: 'center',
    borderRadius: RADII.lg,
    borderWidth: 2.5,
    overflow: 'hidden',
  },
  footer: {
    paddingTop: SPACING.sm,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
});
