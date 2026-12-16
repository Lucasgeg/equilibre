import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderApp } from "./test/renderWithProviders";

describe("routes", () => {
  const getRemaining = () => screen.getByText("Reste à régler").closest("p");

  it("Ajoute une dépense et met à jour le reste", async () => {
    const { user } = renderApp();

    expect(getRemaining()).toHaveTextContent("42,50 €");
    const form = screen.getByRole("form", { name: "Nouvelle dépense" });

    await user.type(screen.getByPlaceholderText("Libellé"), "Café");

    await user.type(screen.getByLabelText("Montant"), "3,50");

    await user.click(within(form).getByRole("button", { name: "Ajouter" }));

    expect(getRemaining()).toHaveTextContent("46,00 €");
  });
});
