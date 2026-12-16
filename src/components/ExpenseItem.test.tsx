import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ExpenseItem } from "./ExpenseItem";
import { renderWithProviders } from "../test/renderWithProviders";
import userEvent from "@testing-library/user-event";

describe("<ExpenseItem />", () => {
  const props = {
    label: "Courses",
    amountCents: 4250,
    paidBy: "Léa",
    settled: false,
    onDelete: vi.fn(),
    onToggle: vi.fn(),
    onEdit: vi.fn(),
  };
  it("affiche le libellé, le payeur, et le montant", () => {
    renderWithProviders(<ExpenseItem {...props} />);
    expect(screen.getByText("42,50 €")).toBeInTheDocument();
  });

  it.each([true, false])(
    "La case « Réglée : Courses » reflète settled",
    (checked) => {
      renderWithProviders(<ExpenseItem {...props} settled={checked} />);
      expect(screen.getByRole("checkbox")).toHaveProperty("checked", checked);
    },
  );

  it("La fonction onToggle et onDelete sont apellées", async () => {
    const onToggle = vi.fn();
    const onDelete = vi.fn();

    const { user } = renderWithProviders(
      <ExpenseItem {...props} onToggle={onToggle} onDelete={onDelete} />,
    );
    const checkboxToTest = screen.getByRole("checkbox");

    await user.click(checkboxToTest);

    expect(onToggle).toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Supprimer" }));

    expect(onDelete).toHaveBeenCalled();
  });
});
