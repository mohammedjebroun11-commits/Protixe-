import { Link, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { findPath, lessonOrder } from '@/content/curriculum';
import { t } from '@/i18n/strings';
import { useProgress } from '@/state/progress';
import { useSettings } from '@/state/settings';
import { useAppTheme } from '@/state/theme';

export default function PathScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const path = findPath(id ?? '');
  const c = useAppTheme();
  const { settings } = useSettings();
  const { progress } = useProgress();
  const lang = settings.lang;

  if (!path) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]}>
        <Text style={{ color: c.text }}>404</Text>
      </SafeAreaView>
    );
  }

  const order = lessonOrder(path.id);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]}>
      <View style={styles.header}>
        <Link href="/" asChild>
          <Pressable style={[styles.backBtn, { backgroundColor: c.surface }]}>
            <Text style={{ color: c.text, fontSize: 18 }}>←</Text>
          </Pressable>
        </Link>
        <Text style={[styles.title, { color: c.text }]}>
          {path.emoji} {path.title[lang]}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {path.chapters.map((chapter, ci) => (
          <View key={chapter.id} style={styles.chapter}>
            <Text style={[styles.chapterTitle, { color: c.textDim }]}>
              {t('chapterN', lang)} {ci + 1} · {chapter.title[lang]}
            </Text>
            {chapter.lessons.map((lesson) => {
              const key = `${path.id}/${lesson.id}`;
              const done = progress.completedLessons.includes(key);
              const idx = order.indexOf(lesson.id);
              const unlocked = idx === 0 || progress.completedLessons.includes(`${path.id}/${order[idx - 1]}`);
              return (
                <Link
                  key={lesson.id}
                  href={{ pathname: '/lesson', params: { pathId: path.id, lessonId: lesson.id } }}
                  asChild
                  disabled={!unlocked}
                >
                  <Pressable
                    style={[
                      styles.lessonRow,
                      { backgroundColor: done ? c.successSoft : c.surface, borderColor: unlocked ? c.border : c.surfaceStrong },
                      !unlocked && { opacity: 0.55 },
                    ]}
                  >
                    <View style={[styles.statusDot, { backgroundColor: done ? c.success : unlocked ? c.primarySoft : c.surfaceStrong }]}>
                      <Text style={{ fontSize: 13 }}>{done ? '✓' : unlocked ? '▶' : '🔒'}</Text>
                    </View>
                    <View style={styles.lessonInfo}>
                      <Text style={[styles.lessonTitle, { color: c.text }]}>{lesson.title[lang]}</Text>
                      <Text style={[styles.lessonMeta, { color: c.textDim }]}>
                        {lesson.exercises.length} {lang === 'ar' ? 'تمارين' : 'exercises'} · +20 XP
                      </Text>
                    </View>
                  </Pressable>
                </Link>
              );
            })}
          </View>
        ))}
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
    paddingBottom: 6,
  },
  backBtn: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '800', flex: 1 },
  content: { padding: 20, paddingBottom: 40, gap: 20 },
  chapter: { gap: 10 },
  chapterTitle: { fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
  },
  statusDot: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lessonInfo: { flex: 1, gap: 2 },
  lessonTitle: { fontSize: 16, fontWeight: '700' },
  lessonMeta: { fontSize: 12 },
});
