import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { paths } from '@/content/curriculum';
import { t } from '@/i18n/strings';
import { useProgress } from '@/state/progress';
import { useSettings, type ThemeMode } from '@/state/settings';
import { useAppTheme } from '@/state/theme';

export default function Home() {
  const c = useAppTheme();
  const { settings, setSettings } = useSettings();
  const { progress } = useProgress();
  const router = useRouter();
  const lang = settings.lang;
  const goalDone = progress.lastActiveDay === new Date().toISOString().slice(0, 10);

  const cycleTheme = () => {
    const order: ThemeMode[] = ['auto', 'light', 'dark'];
    const next = order[(order.indexOf(settings.mode) + 1) % order.length];
    setSettings({ ...settings, mode: next });
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: c.text }]}>{t('appName', lang)}</Text>
          <Text style={[styles.tagline, { color: c.textDim }]}>{t('tagline', lang)}</Text>
        </View>
        <View style={styles.headerBtns}>
          <Pressable
            onPress={() => setSettings({ ...settings, lang: lang === 'ar' ? 'en' : 'ar' })}
            style={[styles.pill, { backgroundColor: c.primarySoft }]}
          >
            <Text style={{ color: c.primary, fontWeight: '800' }}>{lang === 'ar' ? 'EN' : 'ع'}</Text>
          </Pressable>
          <Pressable onPress={cycleTheme} style={[styles.pill, { backgroundColor: c.primarySoft }]}>
            <Text style={{ fontSize: 15 }}>{settings.mode === 'dark' ? '☀️' : settings.mode === 'light' ? '🌓' : '⚙️'}</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/profile')} style={[styles.pill, { backgroundColor: c.primarySoft }]}>
            <Text style={{ fontSize: 15 }}>👤</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: c.surface }]}>
            <Text style={{ fontSize: 20 }}>🔥</Text>
            <Text style={[styles.statNum, { color: c.text }]}>{progress.streak}</Text>
            <Text style={[styles.statLabel, { color: c.textDim }]}>{t('streak', lang)}</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: c.surface }]}>
            <Text style={{ fontSize: 20 }}>⚡</Text>
            <Text style={[styles.statNum, { color: c.text }]}>{progress.xp}</Text>
            <Text style={[styles.statLabel, { color: c.textDim }]}>{t('xp', lang)}</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: goalDone ? c.successSoft : c.surface }]}>
            <Text style={{ fontSize: 20 }}>{goalDone ? '✅' : '🎯'}</Text>
            <Text style={[styles.statNum, { color: c.text }]}>1</Text>
            <Text style={[styles.statLabel, { color: c.textDim }]}>{t('dailyGoal', lang)}</Text>
          </View>
        </View>

        {goalDone ? (
          <Text style={[styles.goalDone, { color: c.success }]}>{t('dailyGoalDone', lang)}</Text>
        ) : null}

        {progress.completedLessons.length === 0 ? (
          <View style={[styles.welcome, { backgroundColor: c.primarySoft }]}>
            <Text style={[styles.welcomeTitle, { color: c.text }]}>{t('welcomeTitle', lang)}</Text>
            <Text style={[styles.welcomeBody, { color: c.textDim }]}>{t('welcomeBody', lang)}</Text>
          </View>
        ) : null}

        <Text style={[styles.sectionTitle, { color: c.text }]}>{t('paths', lang)}</Text>

        {paths.map((p) => {
          const total = p.chapters.reduce((n, ch) => n + ch.lessons.length, 0);
          const done = p.chapters
            .flatMap((ch) => ch.lessons)
            .filter((l) => progress.completedLessons.includes(`${p.id}/${l.id}`)).length;
          return (
            <Pressable
              key={p.id}
              onPress={() => router.push({ pathname: '/path', params: { id: p.id } })}
              style={[styles.pathCard, { backgroundColor: c.surface, borderColor: c.border }]}
            >
              <View style={[styles.pathEmoji, { backgroundColor: `${p.color}22` }]}>
                <Text style={{ fontSize: 28 }}>{p.emoji}</Text>
              </View>
              <View style={styles.pathInfo}>
                <Text style={[styles.pathTitle, { color: c.text }]}>{p.title[lang]}</Text>
                <Text style={[styles.pathDesc, { color: c.textDim }]}>{p.description[lang]}</Text>
                <View style={[styles.bar, { backgroundColor: c.surfaceStrong }]}>
                  <View style={[styles.barFill, { backgroundColor: p.color, width: `${total ? (done / total) * 100 : 0}%` }]} />
                </View>
                <Text style={[styles.pathMeta, { color: c.textDim }]}>
                  {t('progress', lang)}: {done}/{total}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  title: { fontSize: 26, fontWeight: '900' },
  tagline: { fontSize: 13, marginTop: 2 },
  headerBtns: { flexDirection: 'row', gap: 8 },
  pill: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { padding: 20, paddingBottom: 40, gap: 14 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: { flex: 1, borderRadius: 16, padding: 12, alignItems: 'center', gap: 2 },
  statNum: { fontSize: 18, fontWeight: '800' },
  statLabel: { fontSize: 11 },
  goalDone: { textAlign: 'center', fontWeight: '700' },
  welcome: { borderRadius: 18, padding: 18, gap: 6 },
  welcomeTitle: { fontSize: 18, fontWeight: '800' },
  welcomeBody: { fontSize: 14, lineHeight: 22 },
  sectionTitle: { fontSize: 20, fontWeight: '800', marginTop: 6 },
  pathCard: {
    flexDirection: 'row',
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 14,
  },
  pathEmoji: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pathInfo: { flex: 1, gap: 6 },
  pathTitle: { fontSize: 17, fontWeight: '800' },
  pathDesc: { fontSize: 13, lineHeight: 19 },
  bar: { height: 8, borderRadius: 4, overflow: 'hidden', marginTop: 4 },
  barFill: { height: '100%', borderRadius: 4 },
  pathMeta: { fontSize: 12, marginTop: 2 },
});

