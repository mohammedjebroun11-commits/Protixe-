import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Lang } from '@/i18n/strings';

export type ThemeMode = 'light' | 'dark' | 'auto';

export type Settings = {
  lang: Lang;
  mode: ThemeMode;
};

const DEFAULTS: Settings = { lang: 'ar', mode: 'auto' };
const KEY = 'settings.v1';

const SettingsContext = createContext<{ settings: Settings; setSettings: (s: Settings) => void }>({
  settings: DEFAULTS,
  setSettings: () => {},
});

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULTS);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) setSettings({ ...DEFAULTS, ...(JSON.parse(raw) as Partial<Settings>) });
      })
      .catch(() => {});
  }, []);

  const update = (s: Settings) => {
    setSettings(s);
    AsyncStorage.setItem(KEY, JSON.stringify(s)).catch(() => {});
  };

  return <SettingsContext.Provider value={{ settings, setSettings: update }}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  return useContext(SettingsContext);
}
