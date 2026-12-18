import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Constants from 'expo-constants';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII, SPACING } from '@/theme/tokens';
import { LEVELS } from '@/levels/catalog';
import { ScreenHeader } from '@/components/ScreenHeader';

export default function AboutScreen() {
  const theme = useAppTheme();
  const version = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenHeader title="About & Credits" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.outline },
          ]}
        >
          <Text style={[styles.title, { color: theme.textPrimary }]}>
            Fix It! — Draw & Solve
          </Text>
          <Text style={[styles.meta, { color: theme.primary }]}>
            Version {version} • {LEVELS.length} Original Puzzles
          </Text>
          <Text style={[styles.body, { color: theme.textSecondary }]}>
            An original, family-friendly offline drawing puzzle game crafted with React Native, Expo, Skia, Gesture Handler, and a custom deterministic geometric & 2D physics recognition engine.
          </Text>
          <Text style={[styles.subhead, { color: theme.textPrimary }]}>
            Open-Source Technologies
          </Text>
          <Text style={[styles.body, { color: theme.textSecondary }]}>
            • Expo & Expo Router{'\n'}
            • React Native Skia{'\n'}
            • React Native Gesture Handler & Reanimated{'\n'}
            • React Native SVG & Zustand
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    padding: SPACING.md,
  },
  card: {
    borderRadius: RADII.lg,
    borderWidth: 2,
    padding: SPACING.lg,
    gap: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
  },
  meta: {
    fontSize: 13,
    fontWeight: '800',
  },
  subhead: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: 8,
  },
  body: {
    fontSize: 14,
    lineHeight: 21,
  },
});
