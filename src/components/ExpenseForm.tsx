import { useRef, useState, type SubmitEvent } from "react";
import { parseAmountToCents } from "../lib/money";
import type { Expense } from "../types";

export type FormValues = { label: string; amount: string; paidBy: string };

type ExpenseFormProps = {
  members: string[];
  onSave: (expense: Expense) => void;
  groupId: string;
  initial?: Expense;
};

export const ExpenseForm = ({
  members,
  groupId,
  onSave,
  initial,
}: ExpenseFormProps) => {
  const initialState = {
    label: initial ? initial.label : "",
    paidBy: initial ? initial.paidBy : "",
    amount: initial ? (initial.amountCents / 100).toString() : "",
  };

  const [values, setValues] = useState<FormValues>(initialState);
  const labelRef = useRef<HTMLInputElement>(null);

  const update = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };
  const amountCents = parseAmountToCents(values.amount);
  const labelError = values.label.trim() === "";
  const paidBy = values.paidBy || members[0];
  const isValid = !labelError && amountCents !== null && paidBy !== undefined;

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid || amountCents === null) return;
    onSave({
      amountCents,
      groupId,
      id: initial?.id ?? crypto.randomUUID(),
      label: values.label.trim(),
      paidBy,
      settled: initial?.settled ?? false,
    });
    setValues(initialState);
    labelRef.current?.focus();
  };

  return (
    <form
      className="expense-form"
      aria-label="Nouvelle dépense"
      onSubmit={handleSubmit}
    >
      <input
        ref={labelRef}
        placeholder="Libellé"
        value={values.label}
        onChange={(e) => update("label", e.target.value)}
      />
      <input
        placeholder="Montant"
        value={values.amount}
        onChange={(e) => update("amount", e.target.value)}
        aria-label="Montant"
      />
      <select
        value={paidBy ?? ""}
        onChange={(e) => update("paidBy", e.target.value)}
      >
        {members.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
      <button type="submit" disabled={!isValid}>
        {initial ? "Modifier" : "Ajouter"}
      </button>
    </form>
  );
};
