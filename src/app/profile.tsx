import { Link } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { paths } from '@/content/curriculum';
import { t } from '@/i18n/strings';
import { useProgress } from '@/state/progress';
import { useSettings } from '@/state/settings';
import { useAppTheme } from '@/state/theme';

export default function Profile() {
  const c = useAppTheme();
  const { settings, setSettings } = useSettings();
  const { progress, reset } = useProgress();
  const lang = settings.lang;

  const total = paths.reduce(
    (n, p) => n + p.chapters.reduce((m, ch) => m + ch.lessons.length, 0),
    0,
  );

  const confirmReset = () =>
    Alert.alert(t('resetProgress', lang), t('resetConfirm', lang), [
      { text: t('cancel', lang), style: 'cancel' },
      { text: t('confirm', lang), style: 'destructive', onPress: reset },
    ]);

  const dark = settings.mode === 'dark';

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]}>
      <View style={styles.header}>
        <Link href="/" asChild>
          <Pressable style={[styles.backBtn, { backgroundColor: c.surface }]}>
            <Text style={{ color: c.text, fontSize: 18 }}>←</Text>
          </Pressable>
        </Link>
        <Text style={[styles.title, { color: c.text }]}>{t('profile', lang)}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsRow}>
          <View style={[styles.stat, { backgroundColor: c.surface }]}>
            <Text style={[styles.statNum, { color: c.text }]}>{progress.xp}</Text>
            <Text style={[styles.statLabel, { color: c.textDim }]}>{t('xp', lang)}</Text>
          </View>
          <View style={[styles.stat, { backgroundColor: c.surface }]}>
            <Text style={[styles.statNum, { color: c.text }]}>{progress.streak}</Text>
            <Text style={[styles.statLabel, { color: c.textDim }]}>{t('streak', lang)}</Text>
          </View>
          <View style={[styles.stat, { backgroundColor: c.surface }]}>
            <Text style={[styles.statNum, { color: c.text }]}>
              {progress.completedLessons.length}/{total}
            </Text>
            <Text style={[styles.statLabel, { color: c.textDim }]}>{t('lessonsDone', lang)}</Text>
          </View>
        </View>

        <View style={[styles.rowCard, { backgroundColor: c.surface }]}>
          <Text style={[styles.rowLabel, { color: c.text }]}>{t('language', lang)}</Text>
          <View style={styles.seg}>
            {(['ar', 'en'] as const).map((l) => (
              <Pressable
                key={l}
                onPress={() => setSettings({ ...settings, lang: l })}
                style={[styles.segBtn, { backgroundColor: settings.lang === l ? c.primary : 'transparent' }]}
              >
                <Text style={{ color: settings.lang === l ? c.onPrimary : c.textDim, fontWeight: '700' }}>
                  {l === 'ar' ? 'العربية' : 'English'}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={[styles.rowCard, { backgroundColor: c.surface }]}>
          <Text style={[styles.rowLabel, { color: c.text }]}>{t('theme', lang)}</Text>
          <View style={styles.seg}>
            {(['light', 'dark', 'auto'] as const).map((m) => (
              <Pressable
                key={m}
                onPress={() => setSettings({ ...settings, mode: m })}
                style={[styles.segBtn, { backgroundColor: settings.mode === m ? c.primary : 'transparent' }]}
              >
                <Text style={{ color: settings.mode === m ? c.onPrimary : c.textDim, fontWeight: '700' }}>
                  {t(m, lang)}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={[styles.rowCard, { backgroundColor: c.surface, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
          <Text style={[styles.rowLabel, { color: c.text }]}>{t('dark', lang)}</Text>
          <Switch
            value={dark}
            onValueChange={(v) => setSettings({ ...settings, mode: v ? 'dark' : 'light' })}
            trackColor={{ true: c.primary, false: c.surfaceStrong }}
          />
        </View>

        <Pressable onPress={confirmReset} style={[styles.dangerBtn, { backgroundColor: c.dangerSoft }]}>
          <Text style={{ color: c.danger, fontWeight: '800' }}>{t('resetProgress', lang)}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  backBtn: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '800' },
  content: { padding: 20, paddingBottom: 40, gap: 12 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 8 },
  stat: { flex: 1, borderRadius: 16, padding: 14, alignItems: 'center' },
  statNum: { fontSize: 20, fontWeight: '900' },
  statLabel: { fontSize: 12, marginTop: 2 },
  rowCard: { borderRadius: 16, padding: 16, gap: 12 },
  rowLabel: { fontSize: 15, fontWeight: '700' },
  seg: { flexDirection: 'row', backgroundColor: 'transparent', borderRadius: 12, overflow: 'hidden', gap: 4 },
  segBtn: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 10 },
  dangerBtn: { borderRadius: 16, padding: 16, alignItems: 'center', marginTop: 8 },
});
