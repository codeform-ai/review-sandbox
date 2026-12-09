import * as money from "./money"
import { roundBankers } from "./money"

/** The card fee on an amount, in dollars, rounded half to even at the cent. */
export function cardFee(amount: number, rate: number) {
  if (amount < 0) throw new Error("amount can't be negative")
  return money.dollars(money.roundHalfEven(money.cents(amount) * rate))
}

/** The wire fee on an amount, in dollars, with banker's rounding at the cent. */
export function wireFee(amount: number, rate: number) {
  if (amount < 0) throw new Error("amount can't be negative")
  return money.dollars(roundBankers(money.cents(amount) * rate))
}
