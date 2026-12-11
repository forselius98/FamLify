"use client";

import { useState } from "react";
import ParentSidebar from "../parent/ParentSidebar";

const weekDays = [
  { day: "Mon", date: 7 },
  { day: "Tue", date: 8 },
  { day: "Wed", date: 9 },
  { day: "Thu", date: 10 },
  { day: "Fri", date: 11 },
  { day: "Sat", date: 12 },
  { day: "Sun", date: 13 },
];

const activities = [
  {
    title: "Football practice",
    time: "16:00",
    person: "Child 1",
    day: 0,
    color: "bg-[#E7F3ED]",
  },
  {
    title: "Doctor appointment",
    time: "10:30",
    person: "Parent",
    day: 2,
    color: "bg-[#EDE9F7]",
  },
  {
    title: "Piano lesson",
    time: "17:00",
    person: "Child 2",
    day: 3,
    color: "bg-[#FCEEDC]",
  },
  {
    title: "Family dinner",
    time: "18.00",
    person: "Everyone",
    day: 5,
    color: "bg-[#E7F3ED]",
  },
];

export default function CalenderView() {
  const [selectedDay, setSelectDay] = useState(0);

  return (
    <div className="min-h-screen bg-[#F8F7F4]md:flex">
      <ParentSidebar />
      <main className="flex-1 p-6 md:p-10">
        <header className="mb-8">
          <p className="text-sm text-[#8B7DBE] font-medium">
            Plan your family life
          </p>
          <h1 className="text-3xl font-bold text-[#344054]mt-1">
            Family Calender
          </h1>
          <p className="text-[#667085]">
            Keep track of everything happining in your family.
          </p>
        </header>

        <section className="bg-white rounded-2xl border border-[#EAE7EF] p-5 md:p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-[#344054]">
                Week Overview
              </h2>
              <p className="text-sm text-[#98A2B3] mt-1">
                December 7 - 13, 2026
              </p>
            </div>
            <button className="gb-[#EDE9F7] text-[#6D5AA6] px-4 py-2 rounded-xl text-sm font-medium">
              + Add activity
            </button>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day, index) => (
              <button
                key={day.day}
                onClick={() => setSelectDay(index)}
                className={`rounded-xl p-2 md:p-4 text-center transition-colors ${
                  selectedDay === index
                    ? "bg-[#8B7DBE] text-white"
                    : "bg-[#F8F7F4] text-[#667085] hover:bg-[#EDE9F7]"
                }`}
              >
                <span className="block text-xs md:text-sm">{day.day}</span>

                <span className="block text-lg md:text-xl font-semibold mt-1">
                  {day.date}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold text-[#344054] mb-4">
            Activities
          </h2>

          <div className="space-y-3">
            {activities
              .filter((activity) => activity.day === selectedDay)
              .map((activity) => (
                <div
                  key={activity.title}
                  className={`${activity.color} rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
                >
                  <div>
                    <h3 className="font-semibold text-[#344054]">
                      {activity.title}
                    </h3>

                    <p className="text-sm text-[#667085] mt-1">
                      {activity.person}
                    </p>
                  </div>

                  <span className="text-sm font-medium text-[#344054]">
                    {activity.time}
                  </span>
                </div>
              ))}

            {activities.filter((activity) => activity.day === selectedDay)
              .length === 0 && (
              <div className="bg-white rounded-2xl border border-[#EAE7EF] p-8 text-center">
                <p className="text-[#667085]">
                  No activities planned for this day.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
