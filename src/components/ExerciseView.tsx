import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import type { Exercise, LocalizedText } from '@/content/curriculum';
import { useSettings } from '@/state/settings';
import { useAppTheme } from '@/state/theme';
import { CodeBlock } from '@/components/CodeBlock';

export function L({ value, style }: { value: LocalizedText; style?: object }) {
  const { settings } = useSettings();
  const lang = settings.lang;
  return <Text style={style}>{value[lang]}</Text>;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

type CheckState = null | 'correct' | 'wrong';

export function ExerciseView({
  exercise,
  onSolved,
}: {
  exercise: Exercise;
  onSolved: () => void;
}) {
  const c = useAppTheme();
  const { settings } = useSettings();
  const [checked, setChecked] = useState<CheckState>(null);

  return (
    <View style={styles.container}>
      <L value={exercise.prompt} style={[styles.prompt, { color: c.text }]} />
      {'code' in exercise && exercise.code ? <CodeBlock code={exercise.code} /> : null}

      <Body exercise={exercise} checked={setChecked} solved={checked !== null} />

      {checked ? (
        <View
          style={[
            styles.feedback,
            { backgroundColor: checked === 'correct' ? c.successSoft : c.dangerSoft },
          ]}
        >
          <Text style={{ color: checked === 'correct' ? c.success : c.danger, fontWeight: '700', fontSize: 16 }}>
            {checked === 'correct'
              ? settings.lang === 'ar'
                ? 'مزيان! ✅'
                : 'Correct! ✅'
              : settings.lang === 'ar'
                ? 'ماشي هكاك ❌'
                : 'Not quite ❌'}
          </Text>
          <L value={exercise.explain} style={{ color: c.textDim, marginTop: 4 }} />
        </View>
      ) : null}
    </View>
  );
}

function Body({
  exercise,
  checked,
  solved,
}: {
  exercise: Exercise;
  checked: (state: CheckState) => void;
  solved: boolean;
}) {
  if (exercise.kind === 'mcq') return <McqBody exercise={exercise} checked={checked} solved={solved} />;
  if (exercise.kind === 'fill') return <FillBody exercise={exercise} checked={checked} solved={solved} />;
  return <ArrangeBody exercise={exercise} checked={checked} solved={solved} />;
}

function McqBody({
  exercise,
  checked,
  solved,
}: {
  exercise: Extract<Exercise, { kind: 'mcq' }>;
  checked: (state: CheckState) => void;
  solved: boolean;
}) {
  const c = useAppTheme();
  const { settings } = useSettings();
  const lang = settings.lang;
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <>
      <View style={styles.options}>
        {exercise.options.map((opt, i) => {
          const isSelected = selected === i;
          const isRight = i === exercise.answer;
          const bg = solved && isRight ? c.successSoft : isSelected ? c.primarySoft : c.surface;
          const border = solved && isRight ? c.success : isSelected ? c.primary : c.border;
          return (
            <Pressable
              key={i}
              disabled={solved}
              onPress={() => setSelected(i)}
              style={[styles.option, { backgroundColor: bg, borderColor: border }]}
            >
              <L value={opt} style={{ color: c.text, fontWeight: '600' }} />
            </Pressable>
          );
        })}
      </View>
      <CheckBar
        disabled={selected === null}
        onCheck={() => checked(selected === exercise.answer ? 'correct' : 'wrong')}
        label={lang === 'ar' ? 'تحقق' : 'Check'}
      />
    </>
  );
}

function FillBody({
  exercise,
  checked,
  solved,
}: {
  exercise: Extract<Exercise, { kind: 'fill' }>;
  checked: (state: CheckState) => void;
  solved: boolean;
}) {
  const c = useAppTheme();
  const { settings } = useSettings();
  const lang = settings.lang;
  const [value, setValue] = useState('');

  return (
    <>
      <View style={[styles.fillBox, { backgroundColor: c.codeBg }]}>
        {exercise.codeTemplate.map((line, i) => {
          const [before, after] = line.split('___');
          return (
            <View key={i} style={styles.fillLine}>
              {before ? <Text style={[styles.fillText, { color: c.codeText }]}>{before}</Text> : null}
              <TextInput
                editable={!solved}
                value={value}
                onChangeText={setValue}
                autoCapitalize="none"
                autoCorrect={false}
                spellCheck={false}
                style={[
                  styles.fillInput,
                  { borderColor: solved ? (c.success) : c.primary, color: c.text },
                ]}
              />
              {after ? <Text style={[styles.fillText, { color: c.codeText }]}>{after}</Text> : null}
            </View>
          );
        })}
      </View>
      <CheckBar
        disabled={value.trim().length === 0}
        onCheck={() => checked(value.trim() === exercise.answer ? 'correct' : 'wrong')}
        label={lang === 'ar' ? 'تحقق' : 'Check'}
      />
    </>
  );
}

function ArrangeBody({
  exercise,
  checked,
  solved,
}: {
  exercise: Extract<Exercise, { kind: 'arrange' }>;
  checked: (state: CheckState) => void;
  solved: boolean;
}) {
  const c = useAppTheme();
  const { settings } = useSettings();
  const lang = settings.lang;
  const shuffled = useMemo(() => shuffle(exercise.lines), [exercise]);
  const [picked, setPicked] = useState<string[]>([]);

  const remaining = shuffled.filter((l) => !picked.includes(l));
  const right = picked.join('\n') === exercise.lines.join('\n');

  return (
    <>
      <View style={[styles.arrangeAnswer, { borderColor: c.border, backgroundColor: c.surface }]}>
        {picked.length === 0 ? (
          <Text style={{ color: c.textDim, fontStyle: 'italic', fontSize: 13 }}>
            {lang === 'ar' ? 'رتّب السطور…' : 'Arrange the lines…'}
          </Text>
        ) : (
          picked.map((line, i) => (
            <Pressable
              key={`${line}-${i}`}
              disabled={solved}
              onPress={() => setPicked(picked.filter((_, idx) => idx !== i))}
            >
              <Text style={[styles.codeLine, { color: c.text }]}>{line}</Text>
            </Pressable>
          ))
        )}
      </View>

      {solved ? null : (
        <View style={styles.pool}>
          {remaining.map((line) => (
            <Pressable
              key={line}
              onPress={() => setPicked([...picked, line])}
              style={[styles.poolItem, { backgroundColor: c.primarySoft, borderColor: c.border }]}
            >
              <Text style={[styles.codeLine, { color: c.text }]}>{line}</Text>
            </Pressable>
          ))}
        </View>
      )}

      <CheckBar
        disabled={picked.length !== exercise.lines.length}
        onCheck={() => checked(right ? 'correct' : 'wrong')}
        label={lang === 'ar' ? 'تحقق' : 'Check'}
      />
    </>
  );
}

function CheckBar({ disabled, onCheck, label }: { disabled: boolean; onCheck: () => void; label: string }) {
  const c = useAppTheme();
  return (
    <Pressable
      disabled={disabled}
      onPress={onCheck}
      style={[styles.checkBtn, { backgroundColor: disabled ? c.surfaceStrong : c.primary }]}
    >
      <Text style={{ color: disabled ? c.textDim : c.onPrimary, fontWeight: '800', fontSize: 16 }}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  prompt: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 28,
  },
  options: {
    gap: 10,
    marginTop: 14,
  },
  option: {
    borderWidth: 2,
    borderRadius: 14,
    padding: 14,
  },
  fillBox: {
    borderRadius: 12,
    padding: 14,
    marginTop: 14,
    gap: 8,
  },
  fillLine: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  fillText: {
    fontFamily: 'monospace',
    fontSize: 15,
  },
  fillInput: {
    fontFamily: 'monospace',
    fontSize: 15,
    borderWidth: 2,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    minWidth: 90,
  },
  arrangeAnswer: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 12,
    minHeight: 90,
    padding: 12,
    marginTop: 14,
    gap: 6,
  },
  codeLine: {
    fontFamily: 'monospace',
    fontSize: 14,
  },
  pool: {
    marginTop: 14,
    gap: 8,
  },
  poolItem: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
  },
  checkBtn: {
    marginTop: 'auto',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  feedback: {
    marginTop: 14,
    borderRadius: 12,
    padding: 14,
  },
});
