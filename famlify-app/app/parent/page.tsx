import ParentAccessGuard from "@/components/parent/ParentAccessGuard";
import ParentDashboard from "@/components/parent/ParentDashboard";

export default function ParentPage() {
  return (
    <ParentAccessGuard>
      <ParentDashboard />
    </ParentAccessGuard>
  );
}
