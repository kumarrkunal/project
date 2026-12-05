import type { Priority, Task } from "./types";

export type View = "all" | "today" | "upcoming" | "completed";
export type SortKey = "due" | "priority";

export function todayStr(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

const rank: Record<Priority, number> = { High: 0, Med: 1, Low: 2 };

export function filterTasks(tasks: Task[], view: View, query: string, today: string): Task[] {
  const q = query.trim().toLowerCase();
  return tasks.filter((t) => {
    if (q && !t.title.toLowerCase().includes(q)) return false;
    switch (view) {
      case "completed":
        return t.completed;
      case "today":
        return !t.completed && t.dueDate !== "" && t.dueDate <= today;
      case "upcoming":
        return !t.completed && t.dueDate > today;
      default:
        return true;
    }
  });
}

export function sortTasks(tasks: Task[], key: SortKey): Task[] {
  const due = (t: Task) => (t.dueDate === "" ? "9999-99-99" : t.dueDate);
  return [...tasks].sort((a, b) => {
    if (key === "priority") {
      return rank[a.priority] - rank[b.priority] || due(a).localeCompare(due(b));
    }
    return due(a).localeCompare(due(b)) || rank[a.priority] - rank[b.priority];
  });
}

export function newId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
