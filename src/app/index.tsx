import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FREE_LIMITS, getDefaultEntitlement } from '@/core/entitlements';
import { getPalette, MIN_TOUCH_TARGET_DP, radii, spacing } from '@/theme';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const palette = getPalette(colorScheme);
  const entitlement = getDefaultEntitlement();
  const [checkedStatus, setCheckedStatus] = useState(false);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: palette.background }]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <Text
            accessibilityRole="header"
            style={[styles.title, { color: palette.ink }]}
          >
            WigglePace
          </Text>
          <Text style={[styles.subtitle, { color: palette.mutedInk }]}>
            Calm, offline-first morning routine timer for kids ages 5–10.
          </Text>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <Text style={[styles.cardLabel, { color: palette.mutedInk }]}>
            Current tier
          </Text>
          <Text style={[styles.cardValue, { color: palette.teal }]}>
            {entitlement.tier === 'free' ? 'Free plan' : 'Family Pro'}
          </Text>
          <Text style={[styles.cardBody, { color: palette.mutedInk }]}>
            {`Includes ${FREE_LIMITS.maxFreeAutoReplanRuns} free auto-replan mornings, ${FREE_LIMITS.maxChildren} child profile, and ${FREE_LIMITS.maxRoutines} routine slot.`}
          </Text>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <Text style={[styles.cardLabel, { color: palette.mutedInk }]}>
            Skeleton status
          </Text>
          <Text style={[styles.cardBody, { color: palette.ink }]}>
            Core layer and module slots are wired. Routine editor, Bonus-Time auto-replan engine, and kid visual runner arrive in Phase 7.
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Check local readiness"
            onPress={() => setCheckedStatus(true)}
            style={({ pressed }) => [
              styles.button,
              {
                backgroundColor: palette.teal,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <Text style={[styles.buttonText, { color: palette.tealInk }]}>
              {checkedStatus ? 'Ready offline' : 'Check local readiness'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scroll: {
    padding: spacing.lg,
    gap: spacing.md,
    maxWidth: 640,
    width: '100%',
    alignSelf: 'center',
  },
  hero: {
    gap: spacing.sm,
    paddingVertical: spacing.sm,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 38,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
  },
  card: {
    borderWidth: 1,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  cardLabel: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  cardValue: {
    fontSize: 22,
    fontWeight: '700',
  },
  cardBody: {
    fontSize: 15,
    lineHeight: 22,
  },
  button: {
    minHeight: MIN_TOUCH_TARGET_DP,
    borderRadius: radii.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
