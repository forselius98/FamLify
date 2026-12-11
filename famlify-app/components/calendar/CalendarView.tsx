"use client";

import { useState } from "react";
import ParentSidebar from "../parent/ParentSidebar";

// Helper function: get the Monday of a given week
function getMonday(date: Date) {
  const monday = new Date(date);
  monday.setHours(0, 0, 0, 0);

  const day = monday.getDay();
  const difference = day === 0 ? -6 : 1 - day;

  monday.setDate(monday.getDate() + difference);

  return monday;
}

// function: add days to a date
function addDays(date: Date, amount: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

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
    time: "18:00",
    person: "Everyone",
    day: 5,
    color: "bg-[#E7F3ED]",
  },
];

export default function CalendarView() {
  const [weekStart, setWeekStart] = useState(() => getMonday(new Date()));

  const [selectedDay, setSelectedDay] = useState((new Date().getDay() + 6) % 7);

  // Generate seven days of the selected week
  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const date = addDays(weekStart, index);

    return {
      date,
      day: date.toLocaleDateString("en-GB", {
        weekday: "short",
      }),
    };
  });

  // Format the week date range
  const weekRange = `${weekStart.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  })} – ${addDays(weekStart, 6).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })}`;

  // Navigate between weeks
  function previousWeek() {
    setWeekStart((current) => addDays(current, -7));
  }

  function nextWeek() {
    setWeekStart((current) => addDays(current, 7));
  }

  function goToToday() {
    const today = new Date();

    setWeekStart(getMonday(today));
    setSelectedDay((today.getDay() + 6) % 7);
  }

  const selectedActivities = activities.filter(
    (activity) => activity.day === selectedDay,
  );

  return (
    <div className="min-h-screen bg-[#F8F7F4] md:flex">
      <ParentSidebar />

      <main className="flex-1 p-6 md:p-10">
        <header className="mb-8">
          <p className="text-sm text-[#8B7DBE] font-medium">
            Plan your family life
          </p>

          <h1 className="text-3xl font-bold text-[#344054] mt-1">
            Family Calendar
          </h1>

          <p className="text-[#667085] mt-2">
            Keep track of everything happening in your family.
          </p>
        </header>

        {/* Week overview */}
        <section className="bg-white rounded-2xl border border-[#EAE7EF] p-5 md:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-[#344054]">
                Week overview
              </h2>

              <p className="text-sm text-[#98A2B3] mt-1">{weekRange}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={previousWeek}
                className="px-3 py-2 rounded-xl bg-[#F8F7F4] text-[#667085] hover:bg-[#EDE9F7]"
              >
                ←
              </button>

              <button
                onClick={goToToday}
                className="px-4 py-2 rounded-xl bg-[#EDE9F7] text-[#6D5AA6] text-sm font-medium"
              >
                Today
              </button>

              <button
                onClick={nextWeek}
                className="px-3 py-2 rounded-xl bg-[#F8F7F4] text-[#667085] hover:bg-[#EDE9F7]"
              >
                →
              </button>
            </div>
          </div>

          {/* Week days */}
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day, index) => (
              <button
                key={day.date.toISOString()}
                onClick={() => setSelectedDay(index)}
                className={`rounded-xl p-2 md:p-4 text-center transition-colors ${
                  selectedDay === index
                    ? "bg-[#8B7DBE] text-white"
                    : "bg-[#F8F7F4] text-[#667085] hover:bg-[#EDE9F7]"
                }`}
              >
                <span className="block text-xs md:text-sm">{day.day}</span>

                <span className="block text-lg md:text-xl font-semibold mt-1">
                  {day.date.getDate()}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Activities */}
        <section className="mt-8">
          <h2 className="text-lg font-semibold text-[#344054] mb-4">
            Activities
          </h2>

          <div className="space-y-3">
            {selectedActivities.map((activity) => (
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

            {selectedActivities.length === 0 && (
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
