import { describe, expect, it } from "vitest";
import { formatEUR, formatMoney } from "./format";

// Intl insère des espaces insécables (U+202F, U+00A0) : on les normalise avant de comparer.
const normalize = (text: string) => text.replace(/\s/g, " ");

describe("formatEUR", () => {
  it.each([
    { cents: 123450, expected: "1 234,50 €" },
    { cents: 0, expected: "0,00 €" },
    { cents: -3000, expected: "-30,00 €" },
  ])("formate $cents centimes en $expected", ({ cents, expected }) => {
    expect(normalize(formatEUR(cents))).toBe(expected);
  });
});

describe("formatMoney", () => {
  it.each([
    { cents: 1000, currency: "EUR", rate: 1, expected: "10,00 €" },
    { cents: 1000, currency: "USD", rate: 1.1, expected: "11,00 $US" },
    { cents: 1000, currency: "CAD", rate: 1.5, expected: "15,00 $CA" },
    { cents: 0, currency: "USD", rate: 1.1, expected: "0,00 $US" },
    { cents: 1000, currency: "USD", rate: 1.23456, expected: "12,35 $US" },
  ] as const)(
    "convertit $cents centimes au taux $rate en $currency",
    ({ cents, currency, rate, expected }) => {
      expect(normalize(formatMoney(cents, currency, rate))).toBe(expected);
    },
  );
});
