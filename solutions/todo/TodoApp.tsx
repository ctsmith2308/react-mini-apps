import { useState, useMemo, useId } from 'react';
import type { Todo, FilterStatus } from './todo.model';
import styles from './TodoApp.module.css';

const FILTERS: FilterStatus[] = ['all', 'completed', 'pending'];

export default function TodoApp() {
  const [todos, setTodos] = useState<Map<string, Todo>>(new Map());
  const [draft, setDraft] = useState('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');

  const inputId = useId();

  const filteredTodos = useMemo(() => {
    const entries = [...todos.entries()];

    if (filterStatus === 'pending') {
      return new Map(entries.filter(([, todo]) => !todo.completed));
    }

    if (filterStatus === 'completed') {
      return new Map(entries.filter(([, todo]) => todo.completed));
    }

    return todos;
  }, [todos, filterStatus]);

  const counts = useMemo(() => {
    let completed = 0;
    for (const todo of todos.values()) {
      if (todo.completed) completed++;
    }
    return { all: todos.size, completed, pending: todos.size - completed };
  }, [todos]);

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = draft.trim();

    if (!text) return;

    const id = crypto.randomUUID();
    setTodos((prev) => {
      const next = new Map(prev);
      next.set(id, {
        id,
        description: text,
        completed: false,
        createdAt: Date.now(),
      });

      return next;
    });

    setDraft('');
  }

  function toggleTodo(todo: Todo) {
    setTodos((prev) => {
      const next = new Map(prev);

      next.set(todo.id, { ...todo, completed: !todo.completed });

      return next;
    });
  }

  function deleteTodo(id: string) {
    setTodos((prev) => {
      const next = new Map(prev);

      next.delete(id);

      return next;
    });
  }

  return (
    <div className={styles.container}>
      <h2>Todo App</h2>

      <form
        onSubmit={handleSubmit}
        className={styles.form}
      >
        <label
          htmlFor={inputId}
          className={styles.srOnly}
        >
          New todo
        </label>

        <input
          id={inputId}
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="What needs to be done?"
          className={styles.input}
        />

        <button type="submit">Add</button>
      </form>

      <div
        role="group"
        aria-label="Filter todos"
        className={styles.filters}
      >
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filterStatus === f}
            onClick={() => setFilterStatus(f)}
            className={
              filterStatus === f ? styles.filterBtnActive : styles.filterBtn
            }
          >
            {f} ({counts[f]})
          </button>
        ))}
      </div>

      {filteredTodos.size > 0 ? (
        <ul
          aria-label="Todos"
          className={styles.list}
        >
          {[...filteredTodos.entries()].map(([id, todo]) => (
            <li
              key={id}
              className={styles.item}
            >
              <span
                className={todo.completed ? styles.descriptionDone : undefined}
              >
                {todo.description}
              </span>

              <div className={styles.actions}>
                <button
                  type="button"
                  aria-label={`Mark '${todo.description}' as ${todo.completed ? 'pending' : 'complete'}`}
                  onClick={() => toggleTodo(todo)}
                >
                  {todo.completed ? 'Undo' : 'Done'}
                </button>

                <button
                  type="button"
                  aria-label={`Delete '${todo.description}'`}
                  onClick={() => deleteTodo(id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>
          {filterStatus === 'all'
            ? 'No todos yet — add one above.'
            : `No ${filterStatus} todos.`}
        </p>
      )}
    </div>
  );
}
