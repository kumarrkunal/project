"use client";

import { useEffect, useMemo, useState } from "react";
import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";
import { loadTasks, saveTasks } from "@/lib/storage";
import { filterTasks, newId, sortTasks, todayStr, type SortKey, type View } from "@/lib/tasks";
import type { Task, TaskInput } from "@/lib/types";

const VIEWS: { id: View; label: string }[] = [
  { id: "all", label: "All" },
  { id: "today", label: "Today" },
  { id: "upcoming", label: "Upcoming" },
  { id: "completed", label: "Completed" },
];

const EMPTY: Record<View, string> = {
  all: "No tasks yet. Add your first task above.",
  today: "Nothing due today. Enjoy the calm.",
  upcoming: "No upcoming tasks with a future due date.",
  completed: "No completed tasks yet.",
};

export default function TaskApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [view, setView] = useState<View>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("due");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(todayStr());
    loadTasks().then((t) => {
      setTasks(t);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) void saveTasks(tasks);
  }, [tasks, loaded]);

  const visible = useMemo(
    () => sortTasks(filterTasks(tasks, view, query, today), sort),
    [tasks, view, query, sort, today],
  );

  function add(input: TaskInput) {
    setTasks((prev) => [...prev, { ...input, id: newId(), completed: false, createdAt: Date.now() }]);
  }
  function update(id: string, input: TaskInput) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...input } : t)));
    setEditingId(null);
  }
  function toggle(id: string) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }
  function remove(id: string) {
    if (window.confirm("Delete this task?")) setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const editing = tasks.find((t) => t.id === editingId);
  const control =
    "rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <header>
        <h1 className="text-2xl font-bold">Task Hub</h1>
        <p className="text-sm text-slate-600">Your tasks are saved in this browser only.</p>
      </header>

      <section aria-label="Add task">
        <TaskForm onSubmit={add} />
      </section>

      <nav aria-label="Task views" className="flex flex-wrap gap-2">
        {VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setView(v.id)}
            aria-pressed={view === v.id}
            className={`rounded-full px-4 py-1.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
              view === v.id ? "bg-indigo-600 text-white" : "border border-slate-300 bg-white hover:bg-slate-100"
            }`}
          >
            {v.label}
          </button>
        ))}
      </nav>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="search" className="sr-only">Search by title</label>
          <input id="search" type="search" placeholder="Search by title" value={query} onChange={(e) => setQuery(e.target.value)} className={`${control} w-full`} />
        </div>
        <div>
          <label htmlFor="sort" className="sr-only">Sort by</label>
          <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className={`${control} w-full sm:w-auto`}>
            <option value="due">Sort: Due date</option>
            <option value="priority">Sort: Priority</option>
          </select>
        </div>
      </div>

      <section aria-label="Tasks" aria-live="polite">
        {!loaded ? (
          <p className="text-sm text-slate-500">Loading…</p>
        ) : visible.length === 0 ? (
          <p className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
            {query.trim() ? "No tasks match your search." : EMPTY[view]}
          </p>
        ) : (
          <ul className="space-y-3">
            {visible.map((t) =>
              t.id === editingId && editing ? (
                <li key={t.id}>
                  <TaskForm initial={editing} onSubmit={(i) => update(t.id, i)} onCancel={() => setEditingId(null)} />
                </li>
              ) : (
                <TaskItem key={t.id} task={t} today={today} onToggle={toggle} onEdit={setEditingId} onDelete={remove} />
              ),
            )}
          </ul>
        )}
      </section>
    </main>
  );
}
