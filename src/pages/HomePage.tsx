import { useExpenses } from "../context/ExpensesContex";

export const HomePage = () => {
  const { groups, expenses } = useExpenses();
  return (
    <section>
      <h2>Mes groupes</h2>
      <ul>
        {groups.map((g) => {
          const count = expenses.filter((e) => e.groupId === g.id).length;
          return (
            <li key={g.id}>
              {g.name} : {count} dépense(s)
            </li>
          );
        })}
      </ul>
    </section>
  );
};
