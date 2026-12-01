import { describe, expect, it } from "vitest";
import { formatCurrency } from "./currency";

describe("formatCurrency", () => {
  it("formats positive amounts", () => {
    expect(formatCurrency(123456)).toBe("$1,234.56");
  });

  it("formats negative amounts", () => {
    expect(formatCurrency(-2500)).toBe("-$25.00");
  });

  it("formats zero", () => {
    expect(formatCurrency(0)).toBe("$0.00");
  });

  it("rejects non-integer amounts", () => {
    expect(() => formatCurrency(123.5)).toThrow(RangeError);
  });
});
