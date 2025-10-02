
type Todo = { userId: number; id: number; title: string; completed: boolean };

async function getTodos(): Promise<Todo[]> {
  // Fake typed fetch example (no external calls at build time)
  return [
    { userId: 1, id: 1, title: "Learn branches", completed: true },
    { userId: 1, id: 2, title: "Practice PRs", completed: false }
  ];
}

export default async function DataPage() {
  const todos = await getTodos();
  return (
    <section>
      <h2>Data (typed)</h2>
      <ul>
        {todos.map(t => (
          <li key={t.id}>
            <strong>#{t.id}</strong> {t.title} – {t.completed ? "done" : "pending"}
          </li>
        ))}
      </ul>
    </section>
  );
}
