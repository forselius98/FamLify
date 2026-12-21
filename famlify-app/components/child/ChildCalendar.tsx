"use client";

import CalendarView from "@/components/calendar/CalendarView";
import ChildSidebar from "./ChildSidebar";
import { useSearchParams } from "next/navigation";

export default function ChildCalendar() {
  const searchParams = useSearchParams();
  const selectedChild = searchParams.get("child") || "Child 1";

  return (
    <div className="md:flex">
      <ChildSidebar />
      <div className="flex-1">
        <CalendarView role="child" selectedChild={selectedChild} />
      </div>
    </div>
  );
}
