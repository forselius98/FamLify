"use client";

import { useEffect, useState } from "react";
import type { Task } from "@/types";
import { getTasks, saveTasks } from "@/lib/storage";

export default function ChildTaskList({
  selectedChild,
}: {
  selectedChild: string;
}) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const savedTasks = getTasks().map((task) => ({
        ...task,
        status: task.status ?? "pending",
      }));

      setTasks(savedTasks);
      saveTasks(savedTasks);
      setIsLoaded(true);
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  const childTasks = tasks
    .filter((task) => task.assignedTo === selectedChild)
    .sort((a, b) => b.id - a.id);

  function handleCompleteTask(taskId: number) {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, status: "completed" as const } : task,
    );

    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  }

  if (!isLoaded) return null;

  return (
    <section className="mt-8">
      <h2 className="mb-4 text-lg font-semibold text-[#344054]">My Tasks</h2>

      {childTasks.length === 0 ? (
        <div className="rounded-2xl border border-[#EAE7EF] bg-white p-5">
          <p className="text-sm text-gray-500">No tasks assigned to you yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {childTasks.map((task) => (
            <div
              key={task.id}
              className="rounded-2xl border border-[#EAE7EF] bg-white p-5"
            >
              <h3 className="font-medium text-[#344054]">{task.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{task.points} points</p>
              {task.status === "pending" && (
                <button
                  onClick={() => handleCompleteTask(task.id)}
                  className="mt-3 rounded-xl bg-[#8B7DBE] px-4 py-2 text-sm font-medium text-white hover:bg-[#7869AA]"
                >
                  Mark as completed
                </button>
              )}

              {task.status === "completed" && (
                <span className="mt-3 inline-block text-sm font-medium text-green-600">
                  Waiting for parent approval
                </span>
              )}

              {task.status === "approved" && (
                <span className="mt-3 inline-block text-sm font-medium text-[#8B7DBE]">
                  Approved ✓
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
