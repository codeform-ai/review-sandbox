import * as money from "./money"

/** The card fee on an amount, in dollars, rounded half to even at the cent. */
export function fee(amount: number, rate: number) {
  if (amount < 0) throw new Error("amount can't be negative")
  return money.dollars(money.roundHalfEven(money.cents(amount) * rate))
}
