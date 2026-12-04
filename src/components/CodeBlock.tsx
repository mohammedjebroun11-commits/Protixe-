import { Text, View, StyleSheet } from 'react-native';
import { useAppTheme } from '@/state/theme';

export function CodeBlock({ code }: { code: string }) {
  const c = useAppTheme();
  return (
    <View style={[styles.block, { backgroundColor: c.codeBg }]}>
      <Text style={[styles.code, { color: c.codeText }]} selectable>
        {code}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    borderRadius: 12,
    padding: 14,
    marginVertical: 10,
  },
  code: {
    fontFamily: 'monospace',
    fontSize: 15,
    lineHeight: 24,
  },
});
