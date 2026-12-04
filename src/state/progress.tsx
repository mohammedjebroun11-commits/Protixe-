import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Progress = {
  xp: number;
  completedLessons: string[];
  lastActiveDay: string;
  streak: number;
};

const DEFAULTS: Progress = { xp: 0, completedLessons: [], lastActiveDay: '', streak: 0 };
const KEY = 'progress.v1';

type ProgressContextValue = {
  progress: Progress;
  loaded: boolean;
  completeLesson: (lessonId: string, xp: number) => void;
  reset: () => void;
};

const ProgressContext = createContext<ProgressContextValue>({
  progress: DEFAULTS,
  loaded: false,
  completeLesson: () => {},
  reset: () => {},
});

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(DEFAULTS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) setProgress({ ...DEFAULTS, ...(JSON.parse(raw) as Partial<Progress>) });
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  const completeLesson = useCallback((lessonId: string, xp: number) => {
    setProgress((prev) => {
      const day = today();
      const streak =
        prev.lastActiveDay === day
          ? prev.streak || 1
          : prev.lastActiveDay === yesterday()
            ? prev.streak + 1
            : 1;
      const next: Progress = {
        xp: prev.xp + xp,
        completedLessons: prev.completedLessons.includes(lessonId)
          ? prev.completedLessons
          : [...prev.completedLessons, lessonId],
        lastActiveDay: day,
        streak,
      };
      AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setProgress(DEFAULTS);
    AsyncStorage.setItem(KEY, JSON.stringify(DEFAULTS)).catch(() => {});
  }, []);

  const value = useMemo(
    () => ({ progress, loaded, completeLesson, reset }),
    [progress, loaded, completeLesson, reset],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  return useContext(ProgressContext);
}
