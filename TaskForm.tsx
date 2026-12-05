"use client";

import { useState } from "react";
import type { Priority, Task, TaskInput } from "@/lib/types";

interface Props {
  initial?: Task;
  onSubmit: (input: TaskInput) => void;
  onCancel?: () => void;
}

const field =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500";

export default function TaskForm({ initial, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [dueDate, setDueDate] = useState(initial?.dueDate ?? "");
  const [priority, setPriority] = useState<Priority>(initial?.priority ?? "Med");
  const [tag, setTag] = useState(initial?.tag ?? "");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is required.");
      return;
    }
    onSubmit({ title: title.trim(), notes: notes.trim(), dueDate, priority, tag: tag.trim() });
    if (!initial) {
      setTitle("");
      setNotes("");
      setDueDate("");
      setPriority("Med");
      setTag("");
      setError("");
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm" noValidate>
      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium">
          Title <span aria-hidden="true">*</span>
        </label>
        <input
          id="title"
          className={field}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-required="true"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "title-error" : undefined}
        />
        {error && (
          <p id="title-error" role="alert" className="mt-1 text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="notes" className="mb-1 block text-sm font-medium">Notes</label>
        <textarea id="notes" rows={2} className={field} value={notes} onChange={(e) => setNotes(e.target.value)} />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="due" className="mb-1 block text-sm font-medium">Due date</label>
          <input id="due" type="date" className={field} value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        </div>
        <div>
          <label htmlFor="priority" className="mb-1 block text-sm font-medium">Priority</label>
          <select id="priority" className={field} value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
            <option value="Low">Low</option>
            <option value="Med">Med</option>
            <option value="High">High</option>
          </select>
        </div>
        <div>
          <label htmlFor="tag" className="mb-1 block text-sm font-medium">Tag</label>
          <input id="tag" className={field} value={tag} onChange={(e) => setTag(e.target.value)} />
        </div>
      </div>
      <div className="flex gap-2">
        <button type="submit" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
          {initial ? "Save changes" : "Add task"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
