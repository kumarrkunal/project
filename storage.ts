import type { Task } from "./types";

/**
 * Storage module. The app only talks to this interface, so swapping
 * localStorage for Vercel Postgres / Supabase means re-implementing these
 * functions (and making them call your API/server actions). See README.
 * All functions are async on purpose, to match a future remote backend.
 */
const KEY = "task-hub:tasks:v1";

export async function loadTasks(): Promise<Task[]> {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Task[]) : [];
  } catch {
    return [];
  }
}

export async function saveTasks(tasks: Task[]): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(tasks));
  } catch {
    // Storage full or unavailable (e.g. private mode); ignore.
  }
}
