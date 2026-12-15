import { expect, it } from "vitest";
import type { Expense, Group } from "../types";
import { computeBalances } from "./balances";

const group: Group = { id: "g", name: "Trio", members: ["Léa", "Tom", "Sam"] };

const courses: Expense = {
  id: "e",
  label: "Courses",
  amountCents: 9000,
  paidBy: "Léa",
  settled: false,
  groupId: "g",
};

it("Léa paie 90 € pour 3 : +60 €", () => {
  expect(computeBalances([courses], group)).toEqual({
    Léa: 6000,
    Tom: -3000,
    Sam: -3000,
  });
});

it("deux dépenses : les soldes se cumulent", () => {
  const taxi: Expense = { ...courses, id: "e2", amountCents: 3000, paidBy: "Tom" };

  expect(computeBalances([courses, taxi], group)).toEqual({
    Léa: 5000,
    Tom: -1000,
    Sam: -4000,
  });
});

it("ignore une dépense soldée", () => {
  expect(computeBalances([{ ...courses, settled: true }], group)).toEqual({
    Léa: 0,
    Tom: 0,
    Sam: 0,
  });
});

it("la somme des soldes vaut 0", () => {
  const taxi: Expense = { ...courses, id: "e2", amountCents: 3000, paidBy: "Tom" };
  const balances = computeBalances([courses, taxi], group);

  expect(Object.values(balances).reduce((sum, b) => sum + b, 0)).toBe(0);
});

// Règle métier à décider : à qui va le centime restant ?
it.todo("29,99 € à 3 : répartir des centimes entiers");
