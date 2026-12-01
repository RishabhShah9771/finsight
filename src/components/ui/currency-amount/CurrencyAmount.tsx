import { formatCurrency } from "@/lib/formatters/currency";

interface CurrencyAmountProps {
  amountInCents: number;
}

export function CurrencyAmount({ amountInCents }: CurrencyAmountProps) {
  return <span>{formatCurrency(amountInCents)}</span>;
}
