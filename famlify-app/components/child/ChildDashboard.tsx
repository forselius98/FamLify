"use client";

import ChildTaskList from "./ChildTaskList";
import ChildSidebar from "./ChildSidebar";
import { useReadContract } from "wagmi";
import { keccak256, stringToHex } from "viem";
import { FAMILY_POINTS_ADDRESS, FAMILY_POINTS_ABI } from "@/lib/familyPoints";
import { useSearchParams } from "next/navigation";

export default function ChildDashboard() {
  const searchParams = useSearchParams();
  const selectedChild = searchParams.get("child") || "Child 1";
  const childId = keccak256(stringToHex(selectedChild));
  const { data: points, isLoading } = useReadContract({
    address: FAMILY_POINTS_ADDRESS,
    abi: FAMILY_POINTS_ABI,
    functionName: "getPoints",
    args: [childId],
  });

  return (
    <div className="min-h-screen bg-[#F8F7F4] md:flex">
      <ChildSidebar />

      <main className="flex-1 p-6 md:p-10">
        <h1 className="text-2xl font-bold text-[#344054]">
          Welcome back, {selectedChild}!
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Here are your tasks and activities.
        </p>

        <div className="mt-6 rounded-2xl bg-white border border-[#EAE7EF] p-5">
          <p className="text-sm text-gray-500">Your points</p>
          <p className="mt-2 text-3xl font-bold text-[#8B7DBE]">
            {isLoading
              ? "Loading..."
              : points !== undefined
              ? points.toString()
              : "0"}
          </p>
          <p className="mt-2 text-sm text-gray-500">Keep up the great work!</p>
        </div>

        <ChildTaskList selectedChild={selectedChild} />
      </main>
    </div>
  );
}
