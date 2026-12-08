import * as money from "./money"
import { tip } from "./tip"

/** What each person pays when a bill and its tip are split evenly. */
export function split(bill: number, percent: number, people: number) {
  const total = bill + tip(bill, percent)
  // Half-even rounding, so the shares never add up to more than the total.
  return money.roundHalfEven(total / people)
}
