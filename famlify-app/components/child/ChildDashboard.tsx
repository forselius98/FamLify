"use client";

import ChildTaskList from "./ChildTaskList";
import ChildSidebar from "./ChildSidebar";

export default function ChildDashboard() {
  return (
    <div className="min-h-screen bg-[#F8F7F4] md:flex">
      <ChildSidebar />

      <main className="flex-1 p-6 md:p-10">
        <h1 className="text-2xl font-bold text-[#344054]">Welcome back!</h1>
        <p className="mt-2 text-sm text-gray-500">
          Here are your tasks and activities.
        </p>

        <ChildTaskList />
      </main>
    </div>
  );
}
