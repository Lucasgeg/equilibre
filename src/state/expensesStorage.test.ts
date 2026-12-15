import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { initialExpenses } from "../data";
import { loadExpenses, saveExpenses } from "./expensesStorage";

const KEY = "equilibre.v1.expenses";

// localStorage n'existe pas dans l'environnement Node : on le simule avec une Map.
let store: Map<string, string>;

beforeEach(() => {
  store = new Map();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("loadExpenses", () => {
  it("renvoie les dépenses initiales quand rien n'est stocké", () => {
    expect(loadExpenses(initialExpenses)).toBe(initialExpenses);
  });

  it("renvoie les dépenses stockées, même si la liste est vide", () => {
    store.set(KEY, "[]");

    expect(loadExpenses(initialExpenses)).toEqual([]);
  });

  it("renvoie les dépenses initiales quand le JSON est invalide", () => {
    store.set(KEY, "{pas du json");

    expect(loadExpenses(initialExpenses)).toBe(initialExpenses);
  });

  it.todo("valeur stockée qui n'est pas un tableau : renvoyée telle quelle aujourd'hui");
});

describe("saveExpenses", () => {
  it("écrit des dépenses que loadExpenses sait relire", () => {
    saveExpenses(initialExpenses);

    expect(store.has(KEY)).toBe(true);
    expect(loadExpenses([])).toEqual(initialExpenses);
  });
});
