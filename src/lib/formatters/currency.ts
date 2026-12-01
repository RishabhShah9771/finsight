const currencyFormatter = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
});

export function formatCurrency(amountInCents: number): string {
  if (!Number.isSafeInteger(amountInCents)) {
    throw new RangeError("Amount must be a safe integer in cents.");
  }

  return currencyFormatter.format(amountInCents / 100);
}
