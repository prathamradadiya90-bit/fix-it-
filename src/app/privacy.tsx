import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII, SPACING } from '@/theme/tokens';
import { ScreenHeader } from '@/components/ScreenHeader';

export default function PrivacyPolicyScreen() {
  const theme = useAppTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenHeader title="Privacy Policy" />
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
          <Text style={[styles.heading, { color: theme.textPrimary }]}>
            Offline-First & Local Storage
          </Text>
          <Text style={[styles.body, { color: theme.textSecondary }]}>
            Fix It! — Draw & Solve does not require an account, login, or cloud server. Your puzzle drawings are evaluated 100% locally on your device using deterministic geometric algorithms and are never uploaded to any external AI service.
          </Text>

          <Text style={[styles.heading, { color: theme.textPrimary }]}>
            Data Saved on Your Device
          </Text>
          <Text style={[styles.body, { color: theme.textSecondary }]}>
            Completed levels, stars, unlocked cosmetics, daily challenge history, and preferences are stored locally via AsyncStorage. Uninstalling the app or clearing app storage deletes this local data unless you export a manual backup.
          </Text>

          <Text style={[styles.heading, { color: theme.textPrimary }]}>
            Advertising (Google AdMob)
          </Text>
          <Text style={[styles.body, { color: theme.textSecondary }]}>
            When configured with AdMob, the Google Mobile Ads SDK may collect device advertising identifiers and diagnostic data in accordance with Google’s privacy policy and your regional consent choices. Non-personalized ad requests are used by default, and Premium Ad-Free removes all advertisements.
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
    paddingBottom: SPACING.xl,
  },
  card: {
    borderRadius: RADII.lg,
    borderWidth: 2,
    padding: SPACING.lg,
    gap: 10,
  },
  heading: {
    fontSize: 16,
    fontWeight: '800',
    marginTop: 6,
  },
  body: {
    fontSize: 14,
    lineHeight: 21,
  },
});
