"use client";

import { useEffect, useState } from "react";
import { getTasks } from "@/lib/storage";
import type { Task } from "@/types";
import WalletConnect from "../wallet/WalletConnect";
import TaskApproval from "./TaskApproval";
import ParentSidebar from "./ParentSidebar";

type Activity = {
  title: string;
  time: string;
  person: "Parent" | "Child 1" | "Child 2" | "Everyone";
  day: number;
  color: string;
};

export default function ParentDashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);

  const visibleTasks = tasks
    .filter((task) => task.status !== "approved")
    .slice(0, 5);

  useEffect(() => {
    const updateTasks = () => {
      setTasks(getTasks());
    };

    updateTasks();

    window.addEventListener("tasksUpdated", updateTasks);

    return () => {
      window.removeEventListener("tasksUpdated", updateTasks);
    };
  }, []);

  useEffect(() => {
    const updateActivities = () => {
      const savedActivities = localStorage.getItem("famlify-activities");

      setActivities(
        savedActivities ? (JSON.parse(savedActivities) as Activity[]) : [],
      );
    };

    updateActivities();

    window.addEventListener("activitiesUpdated", updateActivities);

    return () => {
      window.removeEventListener("activitiesUpdated", updateActivities);
    };
  }, []);

  const completedTasks = tasks.filter(
    (task) => task.status === "approved",
  ).length;

  const pendingApprovals = tasks.filter(
    (task) => task.status === "completed",
  ).length;

  const totalPoints = tasks
    .filter((task) => task.status === "approved")
    .reduce((sum, task) => sum + task.points, 0);

  const todayActivitiesCount = activities.filter(
    (activity) => activity.day === (new Date().getDay() + 6) % 7,
  ).length;

  useEffect(() => {
    const scrollToTasks = () => {
      if (window.location.hash === "#tasks") {
        window.setTimeout(() => {
          document.getElementById("tasks")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 150);
      }
    };

    scrollToTasks();
    window.addEventListener("hashchange", scrollToTasks);

    return () => {
      window.removeEventListener("hashchange", scrollToTasks);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F7F4] md:flex">
      <ParentSidebar />

      <main className="flex-1 p-6 md:p-10">
        <header className="mb-10">
          <p className="text-sm text-[#8B7DBE] font-medium">
            Your family at a glance
          </p>

          <h1 className="text-3xl font-bold text-[#344054] mt-1">
            Welcome back, Parent!
          </h1>

          <p className="text-[#667085] mt-2">
            Here`s what`s happening with your family today.
          </p>
        </header>

        <div className="mb-8">
          <WalletConnect />
        </div>

        {/* Family overview */}
        <section>
          <h2 className="text-lg font-semibold text-[#344054] mb-4">
            Family overview
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {[
              { label: "Activities today", value: todayActivitiesCount },
              { label: "Tasks completed", value: completedTasks },
              { label: "Family points", value: totalPoints },
              { label: "Pending approvals", value: pendingApprovals },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-2xl p-5 border border-[#EAE7EF]"
              >
                <p className="text-sm text-[#667085]">{item.label}</p>
                <p className="text-3xl font-bold text-[#344054] mt-3">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Today's Tasks */}
        <section className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#344054]">
              Today`s Tasks
            </h2>

            <button className="text-sm font-medium text-[#8B7DBE]">
              View all
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-[#EAE7EF] overflow-hidden">
            {visibleTasks.map((task) => {
              const item = {
                task: task.title,
                person: task.assignedTo,
                status:
                  task.status === "pending"
                    ? "Pending"
                    : task.status === "completed"
                    ? "Pending approval"
                    : "Approved",
              };

              return (
                <div
                  key={task.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 border-b border-[#EAE7EF] last:border-0"
                >
                  <div>
                    <p className="font-medium text-[#344054]">{item.task}</p>
                    <p className="text-sm text-[#98A2B3] mt-1">{item.person}</p>
                  </div>

                  <span className="text-sm text-[#667085] bg-[#F8F7F4] px-3 py-1 rounded-full w-fit">
                    {item.status}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
        <TaskApproval />
      </main>
    </div>
  );
}
