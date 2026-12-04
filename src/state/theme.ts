import { useSettings } from '@/state/settings';
import { useColorScheme } from 'react-native';

export const palette = {
  light: {
    background: '#FFFFFF',
    surface: '#F4F2FB',
    surfaceStrong: '#ECE9F7',
    text: '#1B1830',
    textDim: '#6E6A80',
    primary: '#6C5CE7',
    primarySoft: '#EDEAFE',
    onPrimary: '#FFFFFF',
    success: '#2FB37A',
    successSoft: '#E2F7EE',
    danger: '#E0455A',
    dangerSoft: '#FBE6E9',
    gold: '#F5A524',
    border: '#E5E2EF',
    codeBg: '#F0EEF9',
    codeText: '#4A3FA3',
  },
  dark: {
    background: '#121016',
    surface: '#1E1B24',
    surfaceStrong: '#2A2633',
    text: '#F2F0F7',
    textDim: '#A29DB5',
    primary: '#8B7BFF',
    primarySoft: '#2B2550',
    onPrimary: '#FFFFFF',
    success: '#4CD497',
    successSoft: '#1D3329',
    danger: '#FF7080',
    dangerSoft: '#3A2027',
    gold: '#FFC24D',
    border: '#2E2A3A',
    codeBg: '#241F31',
    codeText: '#B3A6FF',
  },
} as const;

export type Palette = Record<keyof (typeof palette)['light'], string>;

export function useAppTheme(): Palette {
  const { settings } = useSettings();
  const mode = settings.mode;
  const system = useColorScheme();
  const dark = (mode === 'auto' ? (system ?? 'light') : mode) === 'dark';
  return dark ? palette.dark : palette.light;
}

export function useIsDark(): boolean {
  const { settings } = useSettings();
  const mode = settings.mode;
  const system = useColorScheme();
  return (mode === 'auto' ? (system ?? 'light') : mode) === 'dark';
}
