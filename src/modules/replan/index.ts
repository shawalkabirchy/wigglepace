export type ReplanTone = 'on_track' | 'bonus_trimmed' | 'bonus_paused';

export interface ReplanSummary {
  tone: ReplanTone;
  bonusMinutesRemaining: number;
  projectedMinutesPastTarget: number;
}
