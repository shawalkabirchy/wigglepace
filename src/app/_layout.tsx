import { useEffect } from 'react';
import { Platform, useColorScheme } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import {
  Nunito_500Medium,
  Nunito_700Bold,
  Nunito_800ExtraBold,
  Nunito_900Black,
  useFonts,
} from '@expo-google-fonts/nunito';
import { getConfig } from '@/core/config';
import { initErrorMonitoring } from '@/core/errors';
import { getPalette } from '@/theme';

if (Platform.OS !== 'web') {
  SplashScreen.preventAutoHideAsync().catch(() => {});
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const palette = getPalette(colorScheme);
  const [fontsLoaded, fontError] = useFonts({
    Nunito_500Medium,
    Nunito_700Bold,
    Nunito_800ExtraBold,
    Nunito_900Black,
  });

  useEffect(() => {
    getConfig();
    initErrorMonitoring();
  }, []);

  useEffect(() => {
    if ((fontsLoaded || fontError) && Platform.OS !== 'web') {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError && Platform.OS !== 'web') {
    return null;
  }

  return (
    <>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: palette.background },
          headerTintColor: palette.ink,
          contentStyle: { backgroundColor: palette.background },
          headerTitleStyle: { fontWeight: '800' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'WigglePace', headerShown: false }} />
        <Stack.Screen name="preview/main" options={{ title: 'Main Runner Preview', headerShown: false }} />
        <Stack.Screen name="preview/offer" options={{ title: 'Family Pro Offer Preview', headerShown: false }} />
        <Stack.Screen name="preview/components" options={{ title: 'Components Preview', headerShown: false }} />
      </Stack>
    </>
  );
}
