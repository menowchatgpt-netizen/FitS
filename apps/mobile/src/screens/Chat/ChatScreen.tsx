import { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Alert,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  Easing,
  FadeInUp,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore, useChatStore, useT, useUserStore } from '@fits/core';
import { Screen } from '../../components/Screen';
import { useTheme } from '../../theme/ThemeProvider';

export function ChatScreen() {
  const theme = useTheme();
  const t = useT();
  const userId = useAuthStore((s) => s.userId);
  const profile = useUserStore((s) => s.profile);
  const onboarding = useUserStore((s) => s.onboarding);
  const messages = useChatStore((s) => s.messages);
  const thinking = useChatStore((s) => s.thinking);
  const load = useChatStore((s) => s.load);
  const send = useChatStore((s) => s.send);
  const [draft, setDraft] = useState('');
  const listRef = useRef<FlashList<unknown>>(null);

  // ambient AI glow
  const glow = useSharedValue(0);
  useEffect(() => {
    glow.value = withRepeat(withTiming(1, { duration: 2400, easing: Easing.inOut(Easing.ease) }), -1, true);
  }, [glow]);
  const glowStyle = useAnimatedStyle(() => ({ opacity: 0.35 + glow.value * 0.45 }));

  useEffect(() => {
    if (userId) void load(userId);
  }, [userId, load]);

  const submit = async () => {
    if (!userId || !draft.trim()) return;
    const text = draft.trim();
    setDraft('');
    try {
      await send({
        userId,
        text,
        context: {
          locale: profile?.locale ?? 'en',
          profile_summary: onboarding
            ? `Goal: ${onboarding.goal}. Experience: ${onboarding.experience}. Days/week: ${onboarding.weekly_days}.`
            : 'New athlete.',
          recent_history: '(populated by engine in M2)',
          fatigue_snapshot: '(populated by engine in M2)',
          allowed_exercise_ids: [],
        },
      });
    } catch (e) {
      Alert.alert('AI', (e as Error).message);
    }
  };

  return (
    <Screen>
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, glowStyle]}>
        <LinearGradient
          colors={theme.gradients.aiAmbient as unknown as readonly [string, string, ...string[]]}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 8 }}>
        <Text style={{ color: theme.colors.text, fontSize: 28, fontWeight: '800', letterSpacing: -0.4 }}>
          {t('chat.title')}
        </Text>
      </View>

      <FlashList
        ref={listRef}
        data={messages}
        estimatedItemSize={80}
        contentContainerStyle={{ padding: 20, paddingBottom: 140 }}
        ListEmptyComponent={
          <View style={{ paddingTop: 80, alignItems: 'center', gap: 8 }}>
            <Text style={{ color: theme.colors.text, fontSize: 22, fontWeight: '700' }}>
              {t('chat.empty_title')}
            </Text>
            <Text style={{ color: theme.colors.textMuted, fontSize: 15, textAlign: 'center', paddingHorizontal: 32 }}>
              {t('chat.empty_subtitle')}
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const mine = item.role === 'user';
          return (
            <Animated.View entering={FadeInUp.duration(240)} style={{ marginVertical: 6, alignItems: mine ? 'flex-end' : 'flex-start' }}>
              <View
                style={{
                  maxWidth: '82%',
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  borderRadius: 18,
                  borderTopRightRadius: mine ? 4 : 18,
                  borderTopLeftRadius: mine ? 18 : 4,
                  backgroundColor: mine ? theme.colors.accentMuted : theme.colors.surface,
                  borderWidth: 1,
                  borderColor: theme.colors.border,
                }}
              >
                <Text style={{ color: theme.colors.text, fontSize: 15, lineHeight: 22 }}>{item.content}</Text>
              </View>
            </Animated.View>
          );
        }}
      />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View
          style={[
            styles.composer,
            {
              borderColor: theme.colors.border,
              backgroundColor: theme.colors.glass,
            },
          ]}
        >
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder={t('chat.placeholder')}
            placeholderTextColor={theme.colors.textSubtle}
            style={{ flex: 1, color: theme.colors.text, fontSize: 15 }}
            multiline
          />
          <Pressable
            onPress={submit}
            disabled={thinking}
            style={{
              paddingHorizontal: 16,
              paddingVertical: 10,
              borderRadius: 999,
              backgroundColor: theme.colors.accent,
              opacity: thinking ? 0.5 : 1,
            }}
          >
            <Text style={{ color: theme.name === 'dark' ? '#06070A' : '#FFFFFF', fontWeight: '700' }}>
              {thinking ? t('chat.thinking') : '→'}
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    marginBottom: 100,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 24,
    borderWidth: 1,
    gap: 8,
  },
});
