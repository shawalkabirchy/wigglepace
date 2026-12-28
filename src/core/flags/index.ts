export type FeatureFlag = 'v2_evening_prep' | 'v2_custom_photos' | 'v3_multi_device_sync';

const DEFAULT_FLAGS: Record<FeatureFlag, boolean> = {
  v2_evening_prep: false,
  v2_custom_photos: false,
  v3_multi_device_sync: false,
};

export function isFlagEnabled(
  flag: FeatureFlag,
  overrides?: Partial<Record<FeatureFlag, boolean>>,
): boolean {
  return overrides?.[flag] ?? DEFAULT_FLAGS[flag];
}
