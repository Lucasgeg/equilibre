import { describe, expect, it } from "vitest";
import { parseAmountToCents } from "./money";

describe("parseAmountToCents", () => {
  // Nominaux et limites. "19,99" vérifie aussi l'arrondi : 19.99 * 100 = 1998.9999999999998
  it.each([
    { input: "19,99", expected: 1999 },
    { input: "19.99", expected: 1999 },
    { input: "5", expected: 500 },
    { input: "0,01", expected: 1 },
  ])('convertit "$input" en $expected centimes', ({ input, expected }) => {
    expect(parseAmountToCents(input)).toBe(expected);
  });

  it.each(["", "abc", "0", "-5"])('refuse "%s"', (input) => {
    expect(parseAmountToCents(input)).toBeNull();
  });

  // Règles métier à décider avant d'écrire le résultat attendu.
  it.todo('"1,005" : 100 (résultat actuel) ou 101 ?');
  it.todo('"0,001" : renvoie 0 aujourd\'hui, faut-il refuser (null) ?');
  it.todo('"1 234,50" : renvoie null aujourd\'hui, faut-il accepter l\'espace ?');
});
