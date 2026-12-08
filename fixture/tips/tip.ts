import { round } from "./money"

/** The tip on a bill, at a percent of it. */
export function tip(bill: number, percent: number) {
  if (bill < 0 || percent < 0) throw new Error("A bill and a tip can't be negative")
  return round((bill * percent) / 100)
}
