import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { findLesson, type Exercise } from '@/content/curriculum';
import { t } from '@/i18n/strings';
import { useProgress } from '@/state/progress';
import { useSettings } from '@/state/settings';
import { useAppTheme } from '@/state/theme';
import { CodeBlock } from '@/components/CodeBlock';
import { ExerciseView, L } from '@/components/ExerciseView';

const LESSON_XP = 20;

export default function LessonScreen() {
  const { pathId, lessonId } = useLocalSearchParams<{ pathId: string; lessonId: string }>();
  const data = useMemo(() => findLesson(pathId ?? '', lessonId ?? ''), [pathId, lessonId]);
  const c = useAppTheme();
  const { settings } = useSettings();
  const { completeLesson } = useProgress();
  const router = useRouter();
  const lang = settings.lang;

  const [step, setStep] = useState(-1);
  const [solved, setSolved] = useState(false);
  const [finished, setFinished] = useState(false);

  const exercises: Exercise[] = data?.lesson.exercises ?? [];

  const confirmExit = useCallback(() => {
    Alert.alert(
      lang === 'ar' ? 'الخروج' : 'Exit',
      t('exitLesson', lang),
      [
        { text: t('stay', lang), style: 'cancel' },
        { text: t('leave', lang), style: 'destructive', onPress: () => router.back() },
      ],
    );
  }, [lang, router]);

  if (!data) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]}>
        <Text style={{ color: c.text }}>404</Text>
      </SafeAreaView>
    );
  }

  const goNext = () => {
    if (step + 1 < exercises.length) {
      setStep(step + 1);
      setSolved(false);
    } else {
      completeLesson(data.lesson.id, LESSON_XP);
      setFinished(true);
    }
  };

  const progressPct = finished ? 1 : (step + 1) / (exercises.length + 1);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]}>
      <View style={styles.topBar}>
        <Pressable onPress={confirmExit} style={[styles.exitBtn, { backgroundColor: c.surface }]}>
          <Text style={{ color: c.text, fontWeight: '800' }}>✕</Text>
        </Pressable>
        <View style={[styles.bar, { backgroundColor: c.surfaceStrong }]}>
          <View style={[styles.barFill, { backgroundColor: c.primary, width: `${Math.max(progressPct, 0.04) * 100}%` }]} />
        </View>
      </View>

      {finished ? (
        <View style={styles.doneWrap}>
          <Text style={{ fontSize: 64 }}>🎉</Text>
          <Text style={[styles.doneTitle, { color: c.text }]}>{t('lessonComplete', lang)}</Text>
          <Text style={[styles.doneXp, { color: c.gold }]}>
            {t('xpEarned', lang)} +{LESSON_XP} ⚡
          </Text>
          <Pressable onPress={() => router.replace('/')} style={[styles.doneBtn, { backgroundColor: c.primary }]}>
            <Text style={{ color: c.onPrimary, fontWeight: '800', fontSize: 16 }}>{t('backHome', lang)}</Text>
          </Pressable>
        </View>
      ) : step === -1 ? (
        <View style={styles.body}>
          <Text style={[styles.lessonTitle, { color: c.text }]}>{data.lesson.title[lang]}</Text>
          <L value={data.lesson.theory} style={[styles.theory, { color: c.textDim }]} />
          {data.lesson.theoryCode ? <CodeBlock code={data.lesson.theoryCode} /> : null}
          <View style={styles.spacer} />
          <Pressable onPress={() => setStep(0)} style={[styles.primaryBtn, { backgroundColor: c.primary }]}>
            <Text style={{ color: c.onPrimary, fontWeight: '800', fontSize: 16 }}>{t('start', lang)}</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.body}>
          <ExerciseView exercise={exercises[step]} onSolved={() => setSolved(true)} />
          {solved ? (
            <Pressable onPress={goNext} style={[styles.primaryBtn, { backgroundColor: c.primary }]}>
              <Text style={{ color: c.onPrimary, fontWeight: '800', fontSize: 16 }}>
                {step + 1 < exercises.length ? t('next', lang) : t('finish', lang)}
              </Text>
            </Pressable>
          ) : null}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  exitBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bar: { flex: 1, height: 10, borderRadius: 5, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 5 },
  body: { flex: 1, padding: 20, gap: 6 },
  spacer: { flex: 1 },
  lessonTitle: { fontSize: 24, fontWeight: '900', marginTop: 10 },
  theory: { fontSize: 16, lineHeight: 26, marginTop: 6 },
  primaryBtn: {
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  doneWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  doneTitle: { fontSize: 26, fontWeight: '900' },
  doneXp: { fontSize: 18, fontWeight: '800' },
  doneBtn: {
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 40,
    marginTop: 16,
  },
});
