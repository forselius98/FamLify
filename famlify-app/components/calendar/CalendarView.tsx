"use client";

import { useEffect, useState } from "react";
import ParentSidebar from "../parent/ParentSidebar";

// function: add days to a date
function addDays(date: Date, amount: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

function getMonday(date: Date) {
  const monday = new Date(date);
  monday.setHours(0, 0, 0, 0);

  const day = monday.getDay();
  const difference = day === 0 ? -6 : 1 - day;

  monday.setDate(monday.getDate() + difference);

  return monday;
}
type FamilyMember = "Parent" | "Child 1" | "Child 2" | "Everyone";

type Activity = {
  title: string;
  time: string;
  person: FamilyMember;
  day: number;
  color: string;
};
type CalendarViewProps = {
  role?: "parent" | "child";
  selectedChild?: string;
};
export default function CalendarView({
  role,
  selectedChild = "Child 1",
}: CalendarViewProps) {
  const [activities, setActivities] = useState<Activity[]>([
    {
      title: "Football practice",
      time: "16:00",
      person: "Child 1",
      day: 0,
      color: "bg-[#DCEAF7]",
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
  ]);

  const [weekStart, setWeekStart] = useState<Date>(new Date(2026, 0, 5));

  const [selectedDay, setSelectedDay] = useState(0);

  const [selectedMember, setSelectedMember] = useState<"All" | FamilyMember>(
    "All",
  );
  const [showEventForm, setShowEventForm] = useState<boolean>(false);

  const [newEventTitle, setNewEventTitle] = useState("");
  const [newEventTime, setEventTime] = useState("12:00");
  const [newEventPerson, setEventPerson] = useState<FamilyMember>("Parent");

  const [isLoaded, setIsLoaded] = useState(false);

  // Set current week and day
  useEffect(() => {
    const today = new Date();

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWeekStart(getMonday(today));
    setSelectedDay((today.getDay() + 6) % 7);
  }, []);

  // Load saved activities from localStorage
  useEffect(() => {
    try {
      const savedActivities = localStorage.getItem("famlify-activities");

      if (savedActivities) {
        const loadedActivities = JSON.parse(savedActivities) as Activity[];

        const correctedActivities = loadedActivities.map((activity) => ({
          ...activity,
          color:
            activity.person === "Child 1"
              ? "bg-[#DCEAF7]"
              : activity.person === "Parent"
              ? "bg-[#EDE9F7]"
              : activity.person === "Child 2"
              ? "bg-[#FCEEDC]"
              : "bg-[#E7F3ED]",
        }));
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setActivities(correctedActivities);
      }
    } catch {
      console.error("Could not load saved activities");
    }

    setIsLoaded(true);
  }, []);

  // Save activities to localStorage
  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem("famlify-activities", JSON.stringify(activities));
  }, [activities, isLoaded]);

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

  function addEvent() {
    if (!newEventTitle.trim()) return;

    const newEvent: Activity = {
      title: newEventTitle,
      time: newEventTime,
      person: newEventPerson,
      day: selectedDay,
      color:
        newEventPerson === "Child 1"
          ? "bg-[#DCEAF7]"
          : newEventPerson === "Parent"
          ? "bg-[#EDE9F7]"
          : newEventPerson === "Child 2"
          ? "bg-[#FCEEDC]"
          : "bg-[#E7F3ED]",
    };

    setActivities((current: Activity[]) => [...current, newEvent]);
    setNewEventTitle("");
    setEventTime("12:00");
    setEventPerson("Parent");
    setShowEventForm(false);
  }

  const selectedActivities = activities.filter((activity) => {
    if (activity.day !== selectedDay) return false;

    if (role === "child") {
      return (
        activity.person === selectedChild || activity.person === "Everyone"
      );
    }

    return (
      selectedMember === "All" ||
      activity.person === selectedMember ||
      activity.person === "Everyone"
    );
  });

  return (
    <div className="min-h-screen bg-[#F8F7F4] md:flex">
      {role === "parent" && <ParentSidebar />}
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

        <div className="flex flex-wrap gap-2 mb-6">
          {(["All", "Parent", "Child 1", "Child 2"] as const).map((member) => (
            <button
              key={member}
              onClick={() => setSelectedMember(member)}
              className={`px-4 py-2 rounded-xl text-sm font-medium ${
                selectedMember === member
                  ? "bg-[#8B7DBE] text-white"
                  : "bg-white text-[#667085] border border-[#EAE7EF]"
              }`}
            >
              {member === "All" ? "All family members" : member}
            </button>
          ))}
        </div>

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

        {role === "parent" && (
          <>
            {/** Create event button */}
            <div className="flex justify-end mb-4">
              <button
                onClick={() => setShowEventForm(true)}
                className="px-5 py-3 rounded-xl bg-[#8B7DBE] text-white font-medium hover:bg-[#7667A8]"
              >
                + Create event
              </button>
            </div>

            {showEventForm && (
              <div className="bg-white rounded-2xl border border-[#EAE7EF] p-6 mb-6">
                <h2 className="text-lg font-semibold text-[#344054] mb-4">
                  Create new event
                </h2>

                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Event title"
                    value={newEventTitle}
                    onChange={(e) => setNewEventTitle(e.target.value)}
                    className="w-full border border-[#EAE7EF] rounded-xl p-3"
                  />

                  <input
                    type="time"
                    value={newEventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                    className="w-full border border-[#EAE7EF] rounded-xl p-3"
                  />

                  <select
                    value={newEventPerson}
                    onChange={(e) =>
                      setEventPerson(e.target.value as FamilyMember)
                    }
                    className="w-full border border-[#EAE7EF] rounded"
                  >
                    <option value="Parent">Parent</option>
                    <option value="Child 1">Child 1</option>
                    <option value="Child 2">Child 2</option>
                    <option value="Everyone">Everyone</option>
                  </select>

                  <div className="flex gap-3">
                    <button
                      onClick={addEvent}
                      className="px-5 py-3 rounded-xl bg-[#8B7DBE] text-white font-medium"
                    >
                      Save event
                    </button>

                    <button
                      onClick={() => setShowEventForm(false)}
                      className="px-5 py-3 rounded-xl bg-[#F8F7F4] text-[#667085]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        <div className="mb-5 flex flex-wrap gap-4 text-sm text-[#667085]">
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#DCEAF7]" />
            Child 1
          </span>

          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#EDE9F7]" />
            Parent
          </span>

          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#FCEEDC]" />
            Child 2
          </span>

          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#E7F3ED]" />
            Everyone
          </span>
        </div>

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
