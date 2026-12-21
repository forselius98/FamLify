import { Suspense } from "react";
import ChildDashboard from "@/components/child/ChildDashboard";

export default function ChildPage() {
  return (
    <Suspense fallback={<div className="p-6">Loading...</div>}>
      <ChildDashboard />
    </Suspense>
  );
}
