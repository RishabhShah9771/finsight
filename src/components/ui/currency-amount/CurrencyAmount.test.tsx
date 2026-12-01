import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CurrencyAmount } from "./CurrencyAmount";

describe("CurrencyAmount", () => {
  it("displays the formatted currency amount", () => {
    render(<CurrencyAmount amountInCents={123456} />);

    expect(screen.getByText("$1,234.56")).toBeInTheDocument();
  });
});
