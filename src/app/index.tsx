import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FREE_LIMITS, getDefaultEntitlement } from '@/core/entitlements';
import {
  WiggleBadge,
  WiggleButton,
  WiggleCard,
  WiggleIllustration,
  useTheme,
} from '@/theme';

export default function HomeScreen() {
  const theme = useTheme();
  const c = theme.colors;
  const router = useRouter();
  const entitlement = getDefaultEntitlement();
  const [checkedStatus, setCheckedStatus] = useState(false);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View
          style={[
            styles.heroCard,
            {
              backgroundColor: c.glow,
              borderColor: c.glowBorder,
              borderRadius: theme.radii.lg,
            },
          ]}
        >
          <View style={styles.brandRow}>
            <WiggleIllustration name="starBurst" size={44} />
            <WiggleBadge label="Sunny Storybook Stage" tone="warning" theme={theme} />
          </View>
          <Text
            accessibilityRole="header"
            style={[theme.typography.title, { color: c.ink, fontSize: 32, lineHeight: 38 }]}
          >
            WigglePace
          </Text>
          <Text style={[theme.typography.body, { color: c.mutedInk }]}>
            Playful, calm morning routine timer for kids ages 5–10.
          </Text>
        </View>

        <WiggleCard theme={theme}>
          <Text style={[theme.typography.label, { color: c.mutedInk }]}>Current tier</Text>
          <Text style={[theme.typography.heading, { color: c.brand }]}>
            {entitlement.tier === 'free' ? 'Free plan' : 'Family Pro'}
          </Text>
          <Text style={[theme.typography.body, { color: c.mutedInk, fontSize: 15, lineHeight: 22 }]}>
            {`Includes ${FREE_LIMITS.maxFreeAutoReplanRuns} free auto-replan mornings, ${FREE_LIMITS.maxChildren} child profile, and ${FREE_LIMITS.maxRoutines} routine slot.`}
          </Text>
        </WiggleCard>

        <WiggleCard theme={theme}>
          <Text style={[theme.typography.label, { color: c.mutedInk }]}>Design system previews</Text>
          <Text style={[theme.typography.body, { color: c.ink, fontSize: 15, lineHeight: 22 }]}>
            Explore the new playful &amp; cozy look, 10-block Bonus Bank, and illustrated icons.
          </Text>
          <View style={styles.previewButtons}>
            <WiggleButton
              label="Open main runner preview"
              icon="shoe"
              onPress={() => router.push('/preview/main')}
              theme={theme}
            />
            <WiggleButton
              label="Open offer paywall preview"
              variant="secondary"
              icon="sparkles"
              onPress={() => router.push('/preview/offer')}
              theme={theme}
            />
            <WiggleButton
              label="Open base components"
              variant="ghost"
              icon="arrowRight"
              onPress={() => router.push('/preview/components')}
              theme={theme}
            />
          </View>
        </WiggleCard>

        <WiggleCard theme={theme}>
          <Text style={[theme.typography.label, { color: c.mutedInk }]}>Skeleton status</Text>
          <Text style={[theme.typography.body, { color: c.ink, fontSize: 15, lineHeight: 22 }]}>
            Core layer, cozy design tokens, and module slots are wired. Routine editor, auto-replan engine, and kid visual runner arrive in Phase 7.
          </Text>
          <WiggleButton
            label={checkedStatus ? 'Ready offline' : 'Check local readiness'}
            icon={checkedStatus ? 'check' : undefined}
            variant="secondary"
            onPress={() => setCheckedStatus(true)}
            accessibilityLabel="Check local readiness"
            theme={theme}
          />
        </WiggleCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scroll: {
    padding: 18,
    gap: 14,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  heroCard: {
    borderWidth: 2,
    borderBottomWidth: 4,
    padding: 20,
    gap: 8,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 2,
  },
  previewButtons: {
    gap: 10,
    marginTop: 4,
  },
});
