/** Cents in a dollar amount. */
export function cents(amount: number) {
  return Math.round(amount * 100)
}

/** A dollar amount from cents. */
export function dollars(cents: number) {
  return cents / 100
}
