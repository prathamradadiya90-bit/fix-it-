import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII, SPACING } from '@/theme/tokens';
import { ScreenHeader } from '@/components/ScreenHeader';

const SECTIONS = [
  {
    title: '1. Missing Part',
    body: 'Look closely at the illustrated scene and draw the missing piece right where it belongs—like a mug handle, bicycle wheel, or umbrella top.',
  },
  {
    title: '2. Connect & Repair',
    body: 'Draw lines or curves to link matching anchor dots. Avoid any hazard or puddle zones along the way!',
  },
  {
    title: '3. Draw & Rescue',
    body: 'Build bridges, ramps, covers, or barriers to keep characters safe. Our built-in physics engine tests your structure automatically.',
  },
  {
    title: '4. Think Differently',
    body: 'Read the clue carefully—sometimes you need to complete a pattern, shade a shadow, or transform a letter with one clever stroke.',
  },
  {
    title: 'Progressive Hints',
    body: 'Stuck? Tap Hint up to 4 times: (1) Written clue, (2) Highlighted region, (3) Partial guide, (4) Full solution guide.',
  },
  {
    title: 'Daily Challenge Policy',
    body: 'A new Daily Challenge unlocks every day at 00:00 UTC using a deterministic offline schedule.',
  },
];

export default function HelpScreen() {
  const theme = useAppTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenHeader title="How to Play" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {SECTIONS.map((sec) => (
          <View
            key={sec.title}
            style={[
              styles.card,
              { backgroundColor: theme.surface, borderColor: theme.outline },
            ]}
          >
            <Text style={[styles.title, { color: theme.primary }]}>{sec.title}</Text>
            <Text style={[styles.body, { color: theme.textPrimary }]}>{sec.body}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    padding: SPACING.md,
    gap: 12,
    paddingBottom: SPACING.xl,
  },
  card: {
    borderRadius: RADII.md,
    borderWidth: 2,
    padding: SPACING.md,
    gap: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
  },
});
