"use client";

import type { Task } from "@/lib/types";

interface Props {
  task: Task;
  today: string;
  onToggle: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const badge: Record<Task["priority"], string> = {
  High: "bg-red-100 text-red-800",
  Med: "bg-amber-100 text-amber-800",
  Low: "bg-emerald-100 text-emerald-800",
};

const btn =
  "rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500";

export default function TaskItem({ task, today, onToggle, onEdit, onDelete }: Props) {
  const overdue = !task.completed && task.dueDate !== "" && task.dueDate < today;
  return (
    <li className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-start">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.title}" as ${task.completed ? "not completed" : "completed"}`}
        className="mt-1 h-5 w-5 shrink-0 rounded border-slate-300 text-indigo-600 focus:ring-2 focus:ring-indigo-500"
      />
      <div className="min-w-0 flex-1">
        <p className={`break-words font-medium ${task.completed ? "text-slate-400 line-through" : ""}`}>{task.title}</p>
        {task.notes && <p className="mt-1 whitespace-pre-wrap break-words text-sm text-slate-600">{task.notes}</p>}
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
          <span className={`rounded-full px-2 py-0.5 font-medium ${badge[task.priority]}`}>{task.priority}</span>
          {task.dueDate && (
            <span className={overdue ? "font-medium text-red-600" : "text-slate-600"}>
              {overdue ? "Overdue: " : "Due "}
              {task.dueDate}
            </span>
          )}
          {task.tag && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">#{task.tag}</span>}
        </div>
      </div>
      <div className="flex gap-2">
        <button type="button" className={btn} onClick={() => onEdit(task.id)} aria-label={`Edit "${task.title}"`}>Edit</button>
        <button type="button" className={btn} onClick={() => onDelete(task.id)} aria-label={`Delete "${task.title}"`}>Delete</button>
      </div>
    </li>
  );
}
