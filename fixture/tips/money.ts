/** Rounds an amount to whole cents. */
export function round(amount: number) {
  return Math.round(amount * 100) / 100
}
