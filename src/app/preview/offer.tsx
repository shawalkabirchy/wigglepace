import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  PlanCard,
  WiggleBadge,
  WiggleBanner,
  WiggleButton,
  WiggleDock,
  WiggleIcon,
  WiggleIllustration,
  useTheme,
} from '@/theme';

type SelectedPlan = 'annual' | 'monthly';

const PERKS = [
  'Unlimited Bonus-Time auto-replan',
  'Up to 3 kids on one shared screen',
  'Morning, Afternoon & Bedtime routines',
];

export default function OfferPreviewScreen() {
  const theme = useTheme();
  const c = theme.colors;
  const router = useRouter();
  const [plan, setPlan] = useState<SelectedPlan>('annual');
  const [notice, setNotice] = useState<string | null>(null);

  const isAnnual = plan === 'annual';
  const ctaLabel = isAnnual
    ? 'Start 7-day trial · $49.99/yr'
    : 'Start Monthly · $7.99/mo';
  const renewalLine = isAnnual
    ? 'Free for 7 days, then $49.99/year on Google Play. Charges start on day 8 unless you cancel.'
    : '$7.99 today, renews monthly on Google Play until you cancel.';

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]}>
      <View style={styles.shell}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* Curved warm sunrise header */}
          <View
            style={[
              styles.headerBand,
              {
                backgroundColor: c.glow,
                borderBottomColor: c.glowBorder,
              },
            ]}
          >
            <View style={styles.topRow}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Back"
                onPress={() => router.back()}
                style={({ pressed }) => [
                  styles.backBtn,
                  {
                    minHeight: theme.minTouchTarget,
                    minWidth: theme.minTouchTarget,
                    backgroundColor: c.surface,
                    borderColor: c.glowBorder,
                    borderRadius: theme.radii.pill,
                    opacity: pressed ? 0.88 : 1,
                  },
                ]}
              >
                <WiggleIcon name="chevronLeft" size={20} color={c.ink} />
                <Text style={[theme.typography.label, { color: c.ink }]}>Back</Text>
              </Pressable>
              <WiggleBadge label="3 calm mornings done" tone="success" theme={theme} />
            </View>

            <View style={styles.heroRow}>
              <WiggleIllustration name="starBurst" size={50} />
              <View style={styles.heroCopy}>
                <Text
                  accessibilityRole="header"
                  style={[theme.typography.title, { color: c.ink, fontSize: 25, lineHeight: 30 }]}
                >
                  Keep calm mornings going
                </Text>
                <Text style={[theme.typography.caption, { color: c.mutedInk, fontSize: 13 }]}>
                  No yelling, no mental math — every weekday.
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.bodyPad}>
            {/* Compact 3-perk check strip filling screen with real clarity */}
            <View
              style={[
                styles.perkCard,
                {
                  backgroundColor: c.surface,
                  borderColor: c.border,
                  borderRadius: theme.radii.md,
                },
              ]}
            >
              {PERKS.map((perk) => (
                <View key={perk} style={styles.perkRow}>
                  <View style={[styles.perkDot, { backgroundColor: c.successSoft }]}>
                    <WiggleIcon name="check" size={14} color={c.success} strokeWidth={3} />
                  </View>
                  <Text
                    style={[
                      theme.typography.label,
                      { color: c.ink, fontSize: 14, flexShrink: 1 },
                    ]}
                  >
                    {perk}
                  </Text>
                </View>
              ))}
            </View>

            {/* Selectable plans: annual total BIG per Google Play policy */}
            <View accessibilityRole="radiogroup" style={styles.planList}>
              <PlanCard
                name="Annual"
                priceBig="$49.99"
                pricePeriod="/ year"
                priceSub="About $4.17/mo · 7-day free trial included"
                badge="Best pick"
                selected={isAnnual}
                onPress={() => {
                  setPlan('annual');
                  setNotice(null);
                }}
                theme={theme}
              />
              <PlanCard
                name="Monthly"
                priceBig="$7.99"
                pricePeriod="/ month"
                priceSub="Billed monthly · No free trial"
                selected={!isAnnual}
                onPress={() => {
                  setPlan('monthly');
                  setNotice(null);
                }}
                theme={theme}
              />
            </View>

            {notice ? (
              <WiggleBanner
                tone="info"
                title="Preview only"
                body={notice}
                icon="sparkles"
                theme={theme}
              />
            ) : null}
          </View>
        </ScrollView>

        {/* Terms readable before the button without scrolling on 390x844 */}
        <WiggleDock theme={theme} style={{ gap: 9, paddingTop: 12, paddingBottom: 14 }}>
          <View style={styles.termsBlock}>
            <Text style={[theme.typography.caption, { color: c.ink, fontSize: 13, lineHeight: 17 }]}>
              {renewalLine}
            </Text>
            <Text style={[theme.typography.caption, { color: c.mutedInk, fontSize: 12, lineHeight: 16 }]}>
              Cancel anytime in Google Play → Subscriptions.
            </Text>
          </View>

          <WiggleButton
            label={ctaLabel}
            onPress={() =>
              setNotice(
                `Preview confirmed: Google Play Billing sheet opens here for the ${plan} plan.`,
              )
            }
            theme={theme}
          />

          <View style={styles.secondaryRow}>
            <WiggleButton
              label="Keep Free"
              variant="ghost"
              accessibilityLabel="Keep Free with 1 basic fixed timer"
              onPress={() => router.back()}
              theme={theme}
              style={{ flex: 1 }}
            />
            <WiggleButton
              label="Restore purchases"
              variant="ghost"
              onPress={() =>
                setNotice('Preview: Restore checks Google Play for an active Family Pro plan.')
              }
              theme={theme}
              style={{ flex: 1 }}
            />
          </View>
        </WiggleDock>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  shell: {
    flex: 1,
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
  },
  scroll: {
    paddingBottom: 12,
  },
  headerBand: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 16,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    borderBottomWidth: 2,
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: 12,
    borderWidth: 2,
    borderBottomWidth: 3,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  heroCopy: {
    flex: 1,
    gap: 2,
  },
  bodyPad: {
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 11,
  },
  perkCard: {
    borderWidth: 2,
    paddingHorizontal: 13,
    paddingVertical: 10,
    gap: 7,
  },
  perkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  perkDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  planList: {
    gap: 10,
  },
  termsBlock: {
    gap: 2,
  },
  secondaryRow: {
    flexDirection: 'row',
    gap: 8,
  },
});
