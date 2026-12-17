"use client";

import { useEffect, useState } from "react";
import type { Task } from "@/types";
import { getTasks } from "@/lib/storage";

export default function ChildTaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setTasks(getTasks());
      setIsLoaded(true);
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  const childTasks = tasks.filter((task) => task.assignedTo === "Child 1");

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
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
