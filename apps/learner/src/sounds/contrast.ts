/** A cold group may need three reference recordings as well as loading the encoder. */
export const contrastWait = 35_000;

const reasons = ['quiet', 'noise', 'short', 'long', 'different', 'uncertain', 'bandwidth'] as const;
export type Contrast = { choice: number } | { reason: (typeof reasons)[number] };

/** Neither side of the HTTP boundary accepts scores, words or arbitrary text from the model. */
export function contrastOf(value: unknown, size: number): Contrast | undefined {
  if (!value || typeof value !== 'object' || Object.keys(value).length !== 1) return;
  const { choice, reason } = value as Record<string, unknown>;
  if (typeof choice === 'number' && Number.isInteger(choice) && choice >= 0 && choice < size)
    return { choice };
  const known = reasons.find((r) => r === reason);
  if (known) return { reason: known };
}
