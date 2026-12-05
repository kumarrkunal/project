export type Priority = "Low" | "Med" | "High";

export interface Task {
  id: string;
  title: string;
  notes: string;
  dueDate: string; // "YYYY-MM-DD" or ""
  priority: Priority;
  tag: string;
  completed: boolean;
  createdAt: number;
}

export type TaskInput = Omit<Task, "id" | "completed" | "createdAt">;
