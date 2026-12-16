import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ExpenseForm } from "./ExpenseForm";
import userEvent from "@testing-library/user-event";

describe("<ExpenseForm />", () => {
  const props = {
    members: ["Léa", "Tom"],
    groupId: "g1",
    onSave: vi.fn(),
  };
  it("le bouton ajouter est désactiver", () => {
    render(<ExpenseForm {...props} />);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("onSave est apellé avec les bonnes données", async () => {
    const onSave = vi.fn();
    const user = userEvent.setup();

    render(
      <ExpenseForm groupId="g1" members={["Léa", "Tom"]} onSave={onSave} />,
    );
    await user.type(screen.getByPlaceholderText("Libellé"), "Internet");
    await user.type(screen.getByPlaceholderText("Montant"), "65");
    await user.click(screen.getByRole("button"));

    expect(onSave).toHaveBeenCalledWith({
      amountCents: 6500,
      groupId: "g1",
      id: expect.any(String),
      label: "Internet",
      paidBy: "Léa",
      settled: false,
    });
  });

  it("Après l’envoi, le formulaire est vidé et le libellé a le focus", async () => {
    const onSave = vi.fn();
    const user = userEvent.setup();

    render(
      <ExpenseForm groupId="g1" members={["Léa", "Tom"]} onSave={onSave} />,
    );
    await user.type(screen.getByPlaceholderText("Libellé"), "Internet");
    await user.type(screen.getByPlaceholderText("Montant"), "65");
    await user.click(screen.getByRole("button"));

    const inputs = screen.getAllByRole("textbox");

    inputs.forEach((i) => expect(i).toHaveValue(""));
    expect(inputs[0]).toHaveFocus();
  });

  it.each(["''", "abc", "0", "-5"])("Le montant '%s' est refusé", async (m) => {
    const onSave = vi.fn();
    const user = userEvent.setup();

    render(
      <ExpenseForm groupId="g1" members={["Léa", "Tom"]} onSave={onSave} />,
    );
    await user.type(screen.getByPlaceholderText("Libellé"), "Internet");
    await user.type(screen.getByPlaceholderText("Montant"), m);
    expect(screen.getByRole("button")).toBeDisabled();
    await user.click(screen.getByRole("button"));

    expect(onSave).not.toHaveBeenCalled();
  });
});
