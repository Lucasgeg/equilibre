import { describe, expect, it } from "vitest";
import { initialExpenses } from "../data";
import { expensesReducer, type ExpensesAction } from "./expensesReducer";

const run = (action: ExpensesAction) =>
  expensesReducer(initialExpenses, action);

describe("expensesReducer", () => {
  it("saved : ajoute une dépense", () => {
    const cinema = { ...initialExpenses[0], id: "e4", label: "Cinéma" };

    expect(run({ type: "saved", expense: cinema })).toEqual([
      ...initialExpenses,
      cinema,
    ]);
  });

  it("saved : remplace une dépense existante", () => {
    const edited = { ...initialExpenses[0], label: "Supermarché" };

    expect(run({ type: "saved", expense: edited })).toEqual([
      edited,
      ...initialExpenses.slice(1),
    ]);
  });

  it("deleted : retire la dépense", () => {
    const next = run({ type: "deleted", id: "e2" });

    expect(next.map((e) => e.id)).toEqual(["e1", "e3"]);
  });

  it("toggled : inverse settled sans toucher aux autres", () => {
    const next = run({ type: "toggled", id: "e1" });

    expect(next[0].settled).toBe(true);
    expect(next[1]).toBe(initialExpenses[1]);
  });

  it.each(["toggled", "deleted"] as const)(
    "%s avec un id inconnu : liste inchangée",
    (type) => {
      expect(run({ type, id: "zzz" })).toEqual(initialExpenses);
    },
  );

  it("deleted sur une liste vide : reste vide", () => {
    expect(expensesReducer([], { type: "deleted", id: "e1" })).toEqual([]);
  });

  it.each<ExpensesAction>([
    { type: "saved", expense: { ...initialExpenses[0], label: "Modifiée" } },
    { type: "saved", expense: { ...initialExpenses[0], id: "e4" } },
    { type: "deleted", id: "e1" },
    { type: "toggled", id: "e1" },
  ])("$type ne modifie pas le tableau d'entrée", (action) => {
    const before = structuredClone(initialExpenses);

    run(action);

    expect(initialExpenses).toEqual(before);
  });
});
