"use client";

import CalendarView from "@/components/calendar/CalendarView";
import ChildSidebar from "./ChildSidebar";

export default function ChildCalendar() {
  return (
    <div className="md:flex">
      <ChildSidebar />
      <div className="flex-1">
        <CalendarView role="child" />
      </div>
    </div>
  );
}
