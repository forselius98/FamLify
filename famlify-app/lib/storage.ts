import type { Task } from "@/types";

const TASKS_KEY = "famlify-tasks";

export function getTasks(): Task[] {
  if (typeof window === "undefined") return [];

  const savedTasks = localStorage.getItem(TASKS_KEY);

  return savedTasks ? JSON.parse(savedTasks) as Task[] : [];
}

export function saveTasks(tasks: Task[]) {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  window.dispatchEvent(new Event("tasksUpdated"));
}