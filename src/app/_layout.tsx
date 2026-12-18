import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useAppTheme } from '@/theme/useAppTheme';
import { adService } from '@/services/adService';

export default function RootLayout() {
  const theme = useAppTheme();

  useEffect(() => {
    void adService.initialize();
  }, []);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar style={theme.isDark ? 'light' : 'dark'} />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: theme.background },
            animation: 'fade_from_bottom',
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="tutorial" />
          <Stack.Screen name="home" />
          <Stack.Screen name="chapters" />
          <Stack.Screen name="levels/[chapterId]" />
          <Stack.Screen
            name="play/[levelId]"
            options={{ gestureEnabled: false }}
          />
          <Stack.Screen name="complete/[levelId]" />
          <Stack.Screen name="daily" />
          <Stack.Screen name="history" />
          <Stack.Screen name="achievements" />
          <Stack.Screen name="stats" />
          <Stack.Screen name="cosmetics" />
          <Stack.Screen name="settings" />
          <Stack.Screen name="help" />
          <Stack.Screen name="privacy" />
          <Stack.Screen name="about" />
          <Stack.Screen name="premium" />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
