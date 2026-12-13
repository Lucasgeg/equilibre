import { useState, type SubmitEvent } from "react";
import type { Group } from "../types";

type NewGroupFormProps = {
  onSave: (group: Group) => void;
  groups: Group[];
};

export const NewGroupForm = ({ onSave, groups }: NewGroupFormProps) => {
  const [name, setName] = useState("");
  const parsedName = name.trim();
  const isValid =
    parsedName.length > 0 &&
    !groups.some((g) => g.name.toLowerCase() === parsedName.toLowerCase());

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isValid) return;
    onSave({ id: crypto.randomUUID(), name: parsedName, members: [] });
    setName("");
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <input
        placeholder="Nom du nouveau groupe"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit" disabled={!isValid}>
        Créer le groupe
      </button>
    </form>
  );
};
