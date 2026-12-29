import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  BonusRibbon,
  FocusRing,
  SiblingPill,
  StepTrail,
  WiggleButton,
  WiggleDialog,
  WiggleDock,
  WiggleIllustration,
  WiggleInput,
  useTheme,
  type StepTrailItem,
} from '@/theme';

type KidId = 'maya' | 'chris';

interface KidPreviewData {
  id: KidId;
  name: string;
  initial: string;
  avatarTone: 'coral' | 'indigo';
  pillSub: string;
  stepTitle: string;
  minutesLeft: number;
  plannedMinutes: number;
  bonusCurrent: number;
  bonusPlanned: number;
  bonusMsg: string;
  nextMeta: string;
  trail: StepTrailItem[];
}

const KID_DATA: Record<KidId, KidPreviewData> = {
  maya: {
    id: 'maya',
    name: 'Maya',
    initial: 'M',
    avatarTone: 'coral',
    pillSub: '6m bonus',
    stepTitle: 'Put on Shoes & Coat',
    minutesLeft: 4,
    plannedMinutes: 6,
    bonusCurrent: 6,
    bonusPlanned: 10,
    bonusMsg: 'Breakfast ran 4m long — finish early to earn 4m back!',
    nextMeta: 'Pack Lunchbox & Library Book (4m)',
    trail: [
      { label: 'Teeth +2m', status: 'win' },
      { label: 'Shoes', status: 'now' },
      { label: 'Lunch 4m', status: 'next' },
      { label: 'TV 6m', status: 'bonus' },
    ],
  },
  chris: {
    id: 'chris',
    name: 'Christopher-James',
    initial: 'C',
    avatarTone: 'indigo',
    pillSub: '12m bonus · 2m ahead',
    stepTitle: 'Pack Backpack',
    minutesLeft: 3,
    plannedMinutes: 5,
    bonusCurrent: 10,
    bonusPlanned: 10,
    bonusMsg: '2 min ahead! Extra minutes are saved in your Bonus Bank.',
    nextMeta: 'Check Water Bottle (2m)',
    trail: [
      { label: 'Shoes +2m', status: 'win' },
      { label: 'Pack', status: 'now' },
      { label: 'Water 2m', status: 'next' },
      { label: 'Book 12m', status: 'bonus' },
    ],
  },
};

export default function MainPreviewScreen() {
  const theme = useTheme();
  const c = theme.colors;
  const router = useRouter();
  const [selectedKid, setSelectedKid] = useState<KidId>('maya');
  const [stepDone, setStepDone] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const [mathAnswer, setMathAnswer] = useState('');
  const [gateMsg, setGateMsg] = useState<string | null>(null);

  const kid = KID_DATA[selectedKid];
  const bonusNow = stepDone ? Math.min(kid.bonusPlanned, kid.bonusCurrent + 1) : kid.bonusCurrent;
  const progress = stepDone ? 1 : kid.minutesLeft / kid.plannedMinutes;

  function handleSelectKid(id: KidId) {
    setSelectedKid(id);
    setStepDone(false);
  }

  function handleGateSubmit() {
    if (mathAnswer.trim() === '28') {
      setGateOpen(false);
      setMathAnswer('');
      setGateMsg(null);
      router.push('/preview/offer');
    } else {
      setGateMsg('Try again: 7 × 4 equals 28.');
    }
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: c.background }]}>
      <View style={styles.shell}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Cozy curved sunrise top zone */}
          <View
            style={[
              styles.topZone,
              {
                backgroundColor: c.glow,
                borderBottomColor: c.glowBorder,
              },
            ]}
          >
            <View style={styles.topRow}>
              <View style={styles.kidSwitch}>
                <SiblingPill
                  name={KID_DATA.maya.name}
                  subtitle={KID_DATA.maya.pillSub}
                  avatarInitial={KID_DATA.maya.initial}
                  avatarTone={KID_DATA.maya.avatarTone}
                  selected={selectedKid === 'maya'}
                  shrink={false}
                  onPress={() => handleSelectKid('maya')}
                  theme={theme}
                />
                <SiblingPill
                  name={KID_DATA.chris.name}
                  subtitle={KID_DATA.chris.pillSub}
                  avatarInitial={KID_DATA.chris.initial}
                  avatarTone={KID_DATA.chris.avatarTone}
                  selected={selectedKid === 'chris'}
                  onPress={() => handleSelectKid('chris')}
                  theme={theme}
                />
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Parent controls (math gate)"
                onPress={() => {
                  setGateMsg(null);
                  setGateOpen(true);
                }}
                style={({ pressed }) => [
                  styles.parentBtn,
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
                <WiggleIllustration name="lock" size={16} />
                <Text style={[theme.typography.label, { color: c.ink, fontSize: 13 }]}>
                  Parent
                </Text>
              </Pressable>
            </View>

            <StepTrail items={kid.trail} theme={theme} />
          </View>

          {/* Calm sunny center focus stage */}
          <View style={styles.stage}>
            <View style={styles.busLine}>
              <WiggleIllustration name="bus" size={26} />
              <Text
                style={[
                  theme.typography.label,
                  { color: c.mutedInk, fontVariant: ['tabular-nums'] },
                ]}
              >
                {'Tue · '}
                <Text style={{ color: c.ink }}>Bus 7:50 AM</Text>
                {' · 22m left'}
              </Text>
            </View>

            <FocusRing
              valueLabel={stepDone ? 'Done!' : `${kid.minutesLeft} min`}
              subLabel={stepDone ? 'Bonus block earned' : `of ${kid.plannedMinutes} min left`}
              progress={progress}
              illustration={stepDone ? undefined : 'sneaker'}
              icon={stepDone ? 'check' : undefined}
              size={240}
              accessibilityLabel={
                stepDone
                  ? `${kid.stepTitle} finished`
                  : `${kid.minutesLeft} minutes left out of ${kid.plannedMinutes}`
              }
              theme={theme}
            />

            <Text
              accessibilityRole="header"
              style={[theme.typography.title, { color: c.ink, textAlign: 'center' }]}
            >
              {kid.stepTitle}
            </Text>

            <Text
              style={[
                theme.typography.caption,
                { color: c.mutedInk, fontSize: 13, textAlign: 'center' },
              ]}
            >
              <Text style={{ color: c.ink, fontFamily: theme.fonts.bold }}>Next: </Text>
              {kid.nextMeta}
            </Text>
          </View>
        </ScrollView>

        {/* Unified cozy thumb dock */}
        <WiggleDock theme={theme}>
          <BonusRibbon
            title="Cartoons Bonus"
            currentMinutes={bonusNow}
            plannedMinutes={kid.bonusPlanned}
            message={
              stepDone
                ? `Awesome job, ${kid.name}! You earned 1 golden block back.`
                : kid.bonusMsg
            }
            theme={theme}
          />
          <WiggleButton
            label={stepDone ? 'Undo step' : 'All Done!'}
            icon={stepDone ? 'refresh' : 'check'}
            onPress={() => setStepDone((prev) => !prev)}
            theme={theme}
          />
        </WiggleDock>
      </View>

      <WiggleDialog
        visible={gateOpen}
        title="Parents only"
        onClose={() => setGateOpen(false)}
        theme={theme}
      >
        <Text style={[theme.typography.body, { color: c.mutedInk, fontSize: 15 }]}>
          Solve this quick math check to open Family Pro or settings.
        </Text>
        <WiggleInput
          label="What is 7 × 4?"
          placeholder="Enter 28"
          keyboardType="number-pad"
          value={mathAnswer}
          onChangeText={setMathAnswer}
          error={gateMsg ?? undefined}
          theme={theme}
        />
        <View style={styles.dialogActions}>
          <WiggleButton
            label="Cancel"
            variant="secondary"
            onPress={() => setGateOpen(false)}
            theme={theme}
            style={{ flex: 1 }}
          />
          <WiggleButton
            label="Unlock"
            onPress={handleGateSubmit}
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
  shell: {
    flex: 1,
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
  },
  scrollContent: {
    flexGrow: 1,
  },
  topZone: {
    paddingHorizontal: 13,
    paddingTop: 10,
    paddingBottom: 12,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    borderBottomWidth: 2,
    gap: 9,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 5,
  },
  kidSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flex: 1,
    minWidth: 0,
  },
  parentBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    borderWidth: 2,
    borderBottomWidth: 3,
    flexShrink: 0,
  },
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    gap: 10,
  },
  busLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  dialogActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
});
