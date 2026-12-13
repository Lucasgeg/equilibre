import { useEffect } from "react";
import { Link } from "react-router";
import { NewGroupForm } from "../components/NewGroupForm";
import { useExpenses } from "../context/ExpensesContex";

export const HomePage = () => {
  const { groups, expenses, addGroup } = useExpenses();

  useEffect(() => {
    window.document.title = "Equilibre";
  }, []);

  return (
    <main className="app">
      <h2>Mes groupes</h2>
      <ul>
        {groups.map((g) => {
          const count = expenses.filter((e) => e.groupId === g.id).length;
          return (
            <li key={g.id}>
              <Link to={`/groupes/${g.id}`}>{g.name}</Link> : {count} dépense(s)
            </li>
          );
        })}
      </ul>
      <NewGroupForm groups={groups} onSave={addGroup} />
    </main>
  );
};
