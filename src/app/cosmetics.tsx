import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII, SPACING } from '@/theme/tokens';
import { COSMETIC_THEMES } from '@/engine/progression/cosmetics';
import { useProgressStore } from '@/store/useProgressStore';
import { ScreenHeader } from '@/components/ScreenHeader';
import { feedbackService } from '@/services/feedbackService';

export default function CosmeticsScreen() {
  const theme = useAppTheme();
  const totalStars = useProgressStore((s) => s.totalStars);
  const selectedId = useProgressStore((s) => s.selectedCosmeticId);
  const selectCosmetic = useProgressStore((s) => s.selectCosmetic);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenHeader
        title="Ink & Themes"
        subtitle={`${totalStars} ★ Available`}
      />
      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      >
        {COSMETIC_THEMES.map((item) => {
          const isUnlocked = totalStars >= item.unlockStarsRequired;
          const isSelected = selectedId === item.id;

          return (
            <Pressable
              key={item.id}
              disabled={!isUnlocked}
              onPress={() => {
                void feedbackService.playTap();
                selectCosmetic(item.id);
              }}
              style={[
                styles.card,
                {
                  backgroundColor: item.canvasTint,
                  borderColor: isSelected ? theme.primary : theme.outline,
                  borderWidth: isSelected ? 3 : 2,
                  opacity: isUnlocked ? 1 : 0.65,
                },
              ]}
            >
              <View
                style={[
                  styles.swatch,
                  { backgroundColor: item.inkColor, borderColor: '#23202A' },
                ]}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.name}</Text>
                <Text style={styles.desc}>{item.description}</Text>
                {!isUnlocked && (
                  <Text style={styles.req}>
                    Unlocks at {item.unlockStarsRequired} ★
                  </Text>
                )}
              </View>
              {isSelected ? (
                <Ionicons name="checkmark-circle" size={24} color={theme.primary} />
              ) : !isUnlocked ? (
                <Ionicons name="lock-closed" size={20} color="#655E72" />
              ) : null}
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
    padding: SPACING.md,
    gap: 14,
  },
  swatch: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: '#23202A',
  },
  desc: {
    fontSize: 12,
    color: '#655E72',
    marginTop: 2,
  },
  req: {
    fontSize: 11,
    fontWeight: '800',
    color: '#D64550',
    marginTop: 4,
  },
});
