import React, { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { useAppTheme } from '@/theme/useAppTheme';
import { useSettingsStore } from '@/store/useSettingsStore';

export default function SplashScreen() {
  const theme = useAppTheme();
  const hasSeenTutorial = useSettingsStore((s) => s.hasSeenTutorial);
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);

  const [scaleAnim] = useState(() => new Animated.Value(reducedMotion ? 1 : 0.82));
  const [opacityAnim] = useState(() => new Animated.Value(reducedMotion ? 1 : 0));

  useEffect(() => {
    if (!reducedMotion) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 6,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 420,
          useNativeDriver: true,
        }),
      ]).start();
    }

    const timer = setTimeout(() => {
      if (hasSeenTutorial) {
        router.replace('/home');
      } else {
        router.replace('/tutorial');
      }
    }, reducedMotion ? 450 : 1200);

    return () => clearTimeout(timer);
  }, [hasSeenTutorial, opacityAnim, reducedMotion, scaleAnim]);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Animated.View
        style={[
          styles.logoWrap,
          { opacity: opacityAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <View
          style={[
            styles.badge,
            { backgroundColor: theme.surface, borderColor: theme.outline },
          ]}
        >
          <Svg width={92} height={92} viewBox="0 0 100 100">
            <Circle cx={50} cy={50} r={42} fill="#FFE8D6" stroke="#23202A" strokeWidth={4} />
            <Path
              d="M 28 66 L 62 32 L 72 42 L 38 76 L 24 78 Z"
              fill="#FF7A59"
              stroke="#23202A"
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <Rect
              x={62}
              y={26}
              width={14}
              height={14}
              rx={3}
              transform="rotate(45 69 33)"
              fill="#F4A236"
              stroke="#23202A"
              strokeWidth={3.5}
            />
          </Svg>
        </View>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Fix It!</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Draw & Solve
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrap: {
    alignItems: 'center',
  },
  badge: {
    width: 124,
    height: 124,
    borderRadius: 34,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 17,
    fontWeight: '700',
    marginTop: 4,
  },
});
