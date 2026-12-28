import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import { getConfig } from '@/core/config';
import { initErrorMonitoring } from '@/core/errors';
import { getPalette } from '@/theme';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const palette = getPalette(colorScheme);

  useEffect(() => {
    getConfig();
    initErrorMonitoring();
  }, []);

  return (
    <>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: palette.background },
          headerTintColor: palette.ink,
          contentStyle: { backgroundColor: palette.background },
          headerTitleStyle: { fontWeight: '600' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'WigglePace', headerShown: false }} />
      </Stack>
    </>
  );
}
