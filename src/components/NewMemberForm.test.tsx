import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import { NewMemberForm } from "./NewMemberForm";

describe("<NewMemberForm />", () => {
  it("enregitre un nouveau membre", async () => {
    const onSave = vi.fn();
    const user = userEvent.setup();

    render(<NewMemberForm groupId="g1" members={["Léa"]} onSave={onSave} />);

    expect(screen.getByRole("button")).toBeInTheDocument();

    await user.type(screen.getByRole("textbox"), "Tom");
    await user.click(screen.getByRole("button", { name: "Ajouter" }));

    expect(onSave).toHaveBeenCalledWith("g1", "Tom");
  });
});
