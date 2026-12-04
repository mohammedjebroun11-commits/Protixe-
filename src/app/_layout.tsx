import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import { ProgressProvider } from '@/state/progress';
import { SettingsProvider, useSettings } from '@/state/settings';

function RootNavigator() {
  const { settings } = useSettings();
  const mode = settings.mode;
  const system = useColorScheme();
  const dark = (mode === 'auto' ? (system ?? 'light') : mode) === 'dark';

  const navTheme = {
    ...(dark ? DarkTheme : DefaultTheme),
    colors: {
      ...(dark ? DarkTheme : DefaultTheme).colors,
      primary: '#6C5CE7',
      background: dark ? '#121016' : '#FFFFFF',
      card: dark ? '#1E1B24' : '#FFFFFF',
    },
  };

  return (
    <ThemeProvider value={navTheme}>
      <StatusBar style={dark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: navTheme.colors.background },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="path" />
        <Stack.Screen name="lesson" options={{ gestureEnabled: false }} />
        <Stack.Screen name="profile" />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <SettingsProvider>
      <ProgressProvider>
        <RootNavigator />
      </ProgressProvider>
    </SettingsProvider>
  );
}
