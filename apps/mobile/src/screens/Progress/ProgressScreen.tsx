import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useT } from '@fits/core';
import { Screen } from '../../components/Screen';
import { GlassCard } from '../../components/GlassCard';
import { useTheme } from '../../theme/ThemeProvider';

export function ProgressScreen() {
  const theme = useTheme();
  const t = useT();
  return (
    <Screen hero>
      <ScrollView contentContainerStyle={styles.wrap}>
        <Text style={[styles.title, { color: theme.colors.text }]}>{t('progress.title')}</Text>

        <GlassCard style={{ marginBottom: 12 }}>
          <Text style={[styles.label, { color: theme.colors.textSubtle }]}>{t('progress.volume')}</Text>
          <Text style={[styles.metric, { color: theme.colors.text }]}>42,890 kg</Text>
          <Text style={{ color: theme.colors.success, marginTop: 4 }}>+8.4% vs last week</Text>
        </GlassCard>

        <GlassCard style={{ marginBottom: 12 }}>
          <Text style={[styles.label, { color: theme.colors.textSubtle }]}>{t('progress.fatigue')}</Text>
          {[
            { name: 'Pectorals', value: 22, color: theme.colors.recoveryFresh },
            { name: 'Lats', value: 48, color: theme.colors.recoveryMild },
            { name: 'Quads', value: 76, color: theme.colors.recoveryOvertrained },
            { name: 'Delts', value: 34, color: theme.colors.recoveryFresh },
          ].map((row) => (
            <View key={row.name} style={{ marginTop: 12 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: theme.colors.text }}>{row.name}</Text>
                <Text style={{ color: theme.colors.textMuted }}>{row.value}%</Text>
              </View>
              <View style={{ height: 6, backgroundColor: theme.colors.border, borderRadius: 4, marginTop: 6 }}>
                <View
                  style={{
                    height: 6,
                    width: `${row.value}%`,
                    backgroundColor: row.color,
                    borderRadius: 4,
                  }}
                />
              </View>
            </View>
          ))}
        </GlassCard>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 24, paddingBottom: 120 },
  title: { fontSize: 32, fontWeight: '800', letterSpacing: -0.6, marginBottom: 24 },
  label: { fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 8 },
  metric: { fontSize: 32, fontWeight: '800', letterSpacing: -0.8 },
});
