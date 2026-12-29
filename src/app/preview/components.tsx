import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  BonusRibbon,
  EmptyState,
  StepTrail,
  WiggleBadge,
  WiggleBanner,
  WiggleButton,
  WiggleCard,
  WiggleDialog,
  WiggleIcon,
  WiggleInput,
  WiggleSwitchRow,
  useTheme,
} from '@/theme';

export default function ComponentsPreviewScreen() {
  const theme = useTheme();
  const c = theme.colors;
  const router = useRouter();
  const [name, setName] = useState('Maya');
  const [showError, setShowError] = useState(false);
  const [chimeOn, setChimeOn] = useState(true);
  const [voiceOn, setVoiceOn] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]}>
      <ScrollView contentContainerStyle={styles.scroll}>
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
                borderColor: c.border,
                borderRadius: theme.radii.pill,
                opacity: pressed ? 0.88 : 1,
              },
            ]}
          >
            <WiggleIcon name="chevronLeft" size={20} color={c.ink} />
            <Text style={[theme.typography.label, { color: c.ink }]}>Back</Text>
          </Pressable>
          <WiggleBadge label="Base kit" tone="warning" theme={theme} />
        </View>

        <Text accessibilityRole="header" style={[theme.typography.title, { color: c.ink }]}>
          Base components
        </Text>

        <WiggleCard tone="glow" theme={theme}>
          <Text style={[theme.typography.label, { color: c.mutedInk }]}>Morning path &amp; Bonus blocks</Text>
          <StepTrail
            items={[
              { label: 'Teeth +2m', status: 'win' },
              { label: 'Shoes', status: 'now' },
              { label: 'Lunch 4m', status: 'next' },
              { label: 'TV 6m', status: 'bonus' },
            ]}
            theme={theme}
          />
          <BonusRibbon
            title="Cartoons Bonus"
            currentMinutes={6}
            plannedMinutes={10}
            message="Breakfast ran 4m long — finish early to earn 4m back!"
            theme={theme}
          />
        </WiggleCard>

        <WiggleCard theme={theme}>
          <Text style={[theme.typography.label, { color: c.mutedInk }]}>3D tactile buttons</Text>
          <WiggleButton label="All Done!" icon="check" onPress={() => {}} theme={theme} />
          <WiggleButton
            label="Edit morning routine"
            variant="secondary"
            onPress={() => {}}
            theme={theme}
          />
          <WiggleButton
            label="Restore purchases"
            variant="ghost"
            onPress={() => {}}
            theme={theme}
          />
          <WiggleButton
            label="Delete account"
            variant="danger"
            icon="trash"
            onPress={() => setDialogOpen(true)}
            theme={theme}
          />
        </WiggleCard>

        <WiggleCard theme={theme}>
          <Text style={[theme.typography.label, { color: c.mutedInk }]}>Inputs &amp; validation</Text>
          <WiggleInput
            label="Child nickname"
            value={name}
            onChangeText={setName}
            helperText="First name or nickname only — kept private."
            error={showError ? 'Enter a name between 1 and 15 letters.' : undefined}
            theme={theme}
          />
          <WiggleButton
            label={showError ? 'Hide error state' : 'Show error state'}
            variant="secondary"
            onPress={() => setShowError((prev) => !prev)}
            theme={theme}
          />
        </WiggleCard>

        <WiggleCard theme={theme}>
          <Text style={[theme.typography.label, { color: c.mutedInk }]}>Switches &amp; badges</Text>
          <WiggleSwitchRow
            label="Gentle chime"
            description="Soft bell when a step finishes. Never a loud alarm."
            value={chimeOn}
            onValueChange={setChimeOn}
            theme={theme}
          />
          <WiggleSwitchRow
            label="Read steps aloud"
            description="Says each step name and minutes out loud."
            value={voiceOn}
            onValueChange={setVoiceOn}
            theme={theme}
          />
          <View style={styles.badgeRow}>
            <WiggleBadge label="On track" tone="brand" theme={theme} />
            <WiggleBadge label="Bonus trimmed" tone="warning" theme={theme} />
            <WiggleBadge label="+2m saved" tone="success" theme={theme} />
            <WiggleBadge label="Free plan" tone="neutral" theme={theme} />
          </View>
        </WiggleCard>

        <WiggleBanner
          tone="info"
          title="Offline mode"
          body="Offline — routines still work on this phone."
          theme={theme}
        />

        <WiggleBanner
          tone="warning"
          title="Payment couldn't go through"
          body="Your routines are safe. Update your card in Google Play to keep Family Pro."
          actionLabel="Fix in Google Play"
          onAction={() => {}}
          theme={theme}
        />

        <EmptyState
          title="No routines yet"
          body="Pick a starter morning routine and try the live Bonus-Time preview in 2 minutes."
          actionLabel="Pick morning template"
          onAction={() => router.push('/preview/main')}
          theme={theme}
        />
      </ScrollView>

      <WiggleDialog
        visible={dialogOpen}
        title="Delete account forever?"
        onClose={() => setDialogOpen(false)}
        theme={theme}
      >
        <Text style={[theme.typography.body, { color: c.mutedInk, fontSize: 15 }]}>
          This removes your parent login and synced routines from the cloud. It cannot be undone.
        </Text>
        <View style={styles.dialogActions}>
          <WiggleButton
            label="Cancel"
            variant="secondary"
            onPress={() => setDialogOpen(false)}
            theme={theme}
            style={{ flex: 1 }}
          />
          <WiggleButton
            label="Delete forever"
            variant="danger"
            onPress={() => setDialogOpen(false)}
            theme={theme}
            style={{ flex: 1 }}
          />
        </View>
      </WiggleDialog>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scroll: {
    padding: 16,
    gap: 14,
    maxWidth: 430,
    width: '100%',
    alignSelf: 'center',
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
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingTop: 4,
  },
  dialogActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
});
