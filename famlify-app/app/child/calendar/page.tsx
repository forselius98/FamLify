import { Suspense } from "react";
import ChildCalendar from "@/components/child/ChildCalendar";

export default function ChildCalendarPage() {
  return (
    <Suspense fallback={<div className="p-6">Loading...</div>}>
      <ChildCalendar />
    </Suspense>
  );
}
