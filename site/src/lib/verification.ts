import type { Entity, Verification } from '../data/entities';

export const VERIFICATION_LABELS: Record<Verification, string> = {
  verified: 'Verified',
  partially_verified: 'Partially verified',
  unverified: 'Unverified',
  sample: 'Sample',
};

export const VERIFICATION_BADGE_CLASSES: Record<Verification, string> = {
  verified: 'badge-verified',
  partially_verified: 'badge-partial',
  unverified: 'badge-unverified',
  sample: 'badge-sample',
};

const RECORD_BOUNDARIES: Record<Verification, string> = {
  verified: 'Core fields were checked against the named public sources and reviewed. Confirm current status before relying on a field.',
  partially_verified: 'Some fields are supported by public source references; unsupported fields remain gaps. Verify before relying on a field.',
  unverified: 'Held for review; fields are not confirmed facts. Use only as a starting point for source checks.',
  sample: 'Demonstration record only; not a verified commercial, clinical or regulatory fact.',
};

export interface VerificationCounts extends Record<Verification, number> {
  total: number;
}

export function verificationLabel(verification: Verification): string {
  return VERIFICATION_LABELS[verification];
}

export function verificationBadgeClass(verification: Verification): string {
  return VERIFICATION_BADGE_CLASSES[verification];
}

export function verificationCounts(entities: readonly Pick<Entity, 'verification'>[]): VerificationCounts {
  const counts: VerificationCounts = {
    total: entities.length,
    verified: 0,
    partially_verified: 0,
    unverified: 0,
    sample: 0,
  };

  for (const entity of entities) {
    counts[entity.verification] += 1;
  }

  return counts;
}

export function recordBoundary(verification: Verification): string {
  return RECORD_BOUNDARIES[verification];
}
