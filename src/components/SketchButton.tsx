import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useAppTheme } from '@/theme/useAppTheme';
import { RADII } from '@/theme/tokens';
import { feedbackService } from '@/services/feedbackService';

interface SketchButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  accessibilityLabel?: string;
  testID?: string;
}

export function SketchButton({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  style,
  textStyle,
  accessibilityLabel,
  testID,
}: SketchButtonProps) {
  const theme = useAppTheme();

  const bgColor =
    variant === 'primary'
      ? theme.primary
      : variant === 'secondary'
      ? theme.secondary
      : variant === 'outline'
      ? theme.surface
      : 'transparent';

  const fgColor =
    variant === 'primary' || variant === 'secondary'
      ? '#FFFFFF'
      : theme.textPrimary;

  const borderColor =
    variant === 'ghost' ? 'transparent' : theme.outline;

  const paddingVertical = size === 'sm' ? 9 : size === 'lg' ? 15 : 12;
  const paddingHorizontal = size === 'sm' ? 14 : size === 'lg' ? 24 : 18;
  const fontSize = size === 'sm' ? 14 : size === 'lg' ? 17 : 15;

  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      disabled={disabled}
      onPress={() => {
        void feedbackService.playTap();
        onPress();
      }}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: bgColor,
          borderColor,
          borderWidth: variant === 'ghost' ? 0 : 2,
          paddingVertical,
          paddingHorizontal,
          opacity: disabled ? 0.45 : pressed ? 0.88 : 1,
          transform: [{ scale: pressed && !disabled ? 0.97 : 1 }],
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: fgColor, fontSize },
          textStyle,
        ]}
        numberOfLines={1}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  text: {
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
