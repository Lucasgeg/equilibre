import type { Expense, Group } from "../types";

// Solde par membre, en centimes : ce qu'il a payé moins sa part.
export const computeBalances = (expenses: Expense[], group: Group) => {
  const balances: Record<string, number> = {};
  for (const member of group.members) balances[member] = 0;

  for (const expense of expenses) {
    if (expense.settled) continue;
    const part = expense.amountCents / group.members.length;
    for (const member of group.members) balances[member] -= part;
    balances[expense.paidBy] += expense.amountCents;
  }

  return balances;
};
