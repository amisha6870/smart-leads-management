import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

const KEY = "smart-leads:tasks";

type Task = { id: string; text: string };

function load(): Task[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const p = JSON.parse(raw) as Task[];
    return Array.isArray(p) ? p : [];
  } catch {
    return [];
  }
}

function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(
    []
  );
  const [text, setText] = useState("");

  useEffect(() => {
    setTasks(load());
  }, []);

  const persist = (next: Task[]) => {
    setTasks(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const add = () => {
    const t = text.trim();
    if (!t) return;
    persist([
      ...tasks,
      { id: crypto.randomUUID(), text: t },
    ]);
    setText("");
  };

  const remove = (id: string) => {
    persist(tasks.filter((x) => x.id !== id));
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white md:text-3xl">
          Tasks
        </h1>
        <p className="mt-1 text-gray-400">
          Your personal follow-up list (saved in
          this browser).
        </p>
      </div>

      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) =>
            setText(e.target.value)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") add();
          }}
          placeholder="Follow up with…"
          className="flex-1 rounded-xl border border-indigo-500/25 bg-[#070b18] px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500/40"
        />
        <button
          type="button"
          onClick={add}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 font-semibold text-white shadow-lg"
        >
          <Plus className="h-5 w-5" />
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {tasks.length === 0 ? (
          <li className="rounded-2xl border border-dashed border-indigo-500/30 bg-[#0a0f22]/60 py-12 text-center text-gray-500">
            No tasks yet. Add your first reminder
            above.
          </li>
        ) : (
          tasks.map((t) => (
            <li
              key={t.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-indigo-500/20 bg-[#0a0f22]/90 px-4 py-3"
            >
              <span className="text-white">
                {t.text}
              </span>
              <button
                type="button"
                aria-label="Remove task"
                onClick={() => remove(t.id)}
                className="rounded-lg p-2 text-red-400 hover:bg-red-500/10"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default TasksPage;
