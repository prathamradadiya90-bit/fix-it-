import React, { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII, SPACING } from '@/theme/tokens';
import { useMonetizationStore } from '@/store/useMonetizationStore';
import { purchaseService } from '@/services/purchaseService';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SketchButton } from '@/components/SketchButton';

export default function PremiumScreen() {
  const theme = useAppTheme();
  const isAdFree = useMonetizationStore((s) => s.isAdFree);
  const [busy, setBusy] = useState(false);

  const handleBuy = async () => {
    setBusy(true);
    const res = await purchaseService.purchasePremiumAdFree();
    setBusy(false);
    Alert.alert(res.success ? 'Unlocked!' : 'Notice', res.message);
  };

  const handleRestore = async () => {
    setBusy(true);
    const res = await purchaseService.restorePurchases();
    setBusy(false);
    Alert.alert('Restore Purchases', res.message);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenHeader title="Premium Ad-Free" />
      <View style={styles.content}>
        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.outline },
          ]}
        >
          <View style={[styles.iconWrap, { backgroundColor: theme.secondary }]}>
            <Ionicons name="sparkles" size={28} color="#FFFFFF" />
          </View>
          <Text style={[styles.title, { color: theme.textPrimary }]}>
            {isAdFree ? 'Premium Active' : 'Remove All Ads'}
          </Text>
          <Text style={[styles.body, { color: theme.textSecondary }]}>
            Enjoy uninterrupted puzzle solving with zero interstitial ads and instant bonus hints whenever you need them.
          </Text>

          <View style={styles.actions}>
            {!isAdFree ? (
              <SketchButton
                title={busy ? 'Processing...' : 'Unlock Ad-Free'}
                size="lg"
                disabled={busy}
                onPress={() => void handleBuy()}
              />
            ) : (
              <View style={[styles.activePill, { backgroundColor: '#E8F7EA' }]}>
                <Ionicons name="checkmark-circle" size={20} color="#255C2B" />
                <Text style={styles.activeText}>Ad-Free Unlocked</Text>
              </View>
            )}
            <SketchButton
              title="Restore Purchases"
              variant="outline"
              disabled={busy}
              onPress={() => void handleRestore()}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'center',
  },
  card: {
    borderRadius: RADII.lg,
    borderWidth: 2.5,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: 12,
  },
  iconWrap: {
    width: 60,
    height: 60,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
  },
  body: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
  },
  actions: {
    width: '100%',
    gap: 10,
    marginTop: 8,
  },
  activePill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 12,
    borderRadius: RADII.md,
  },
  activeText: {
    color: '#255C2B',
    fontWeight: '800',
    fontSize: 15,
  },
});
