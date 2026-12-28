export type PlanTier = 'free' | 'family_pro';
export type SubscriptionStatus =
  | 'free'
  | 'trial'
  | 'active'
  | 'grace_period'
  | 'account_hold'
  | 'cancelled'
  | 'expired';

export type RoutineKind = 'morning' | 'afternoon' | 'bedtime';

export interface EntitlementSnapshot {
  tier: PlanTier;
  status: SubscriptionStatus;
  expiresAt: string | null;
  productId: string | null;
  lastVerifiedAt: string | null;
}

export const FREE_LIMITS = {
  maxFreeAutoReplanRuns: 3,
  maxChildren: 1,
  maxRoutines: 1,
} as const;

export const PRO_LIMITS = {
  maxChildren: 3,
} as const;

/**
 * Phase 3 skeleton default: everyone starts on Free until server-verified billing arrives.
 */
export function getDefaultEntitlement(): EntitlementSnapshot {
  return {
    tier: 'free',
    status: 'free',
    expiresAt: null,
    productId: null,
    lastVerifiedAt: null,
  };
}

export function isProActive(snapshot: EntitlementSnapshot, nowMs: number = Date.now()): boolean {
  if (snapshot.tier !== 'family_pro') return false;
  if (snapshot.status === 'cancelled' && snapshot.expiresAt) {
    const expiresMs = Date.parse(snapshot.expiresAt);
    if (!Number.isNaN(expiresMs) && expiresMs <= nowMs) return false;
  }
  return (
    snapshot.status === 'active' ||
    snapshot.status === 'trial' ||
    snapshot.status === 'grace_period' ||
    snapshot.status === 'cancelled'
  );
}

export function canStartAutoReplan(snapshot: EntitlementSnapshot, freeRunsUsed: number): boolean {
  if (isProActive(snapshot)) return true;
  return freeRunsUsed < FREE_LIMITS.maxFreeAutoReplanRuns;
}

export function canAddChild(snapshot: EntitlementSnapshot, currentChildCount: number): boolean {
  const limit = isProActive(snapshot) ? PRO_LIMITS.maxChildren : FREE_LIMITS.maxChildren;
  return currentChildCount < limit;
}

export function canUseRoutineType(snapshot: EntitlementSnapshot, routineKind: RoutineKind): boolean {
  if (isProActive(snapshot)) return true;
  return routineKind === 'morning';
}
